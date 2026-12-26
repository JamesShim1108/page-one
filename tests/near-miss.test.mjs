import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

import { missNotes } from "../docs/app/quiz/views.js";

// "The tariff choice is close because…" has to sit beside the choice about the tariff.
test("each near-miss note belongs to the choice that it names", async () => {
  const root = new URL("../docs/generated/", import.meta.url);
  const files = (await readdir(root, { recursive: true })).filter((path) =>
    /^[^/]+\/banks\/.+\.json$/.test(path),
  );
  const mismatched = [];
  let checked = 0;
  for (const file of files) {
    const bank = JSON.parse(await readFile(new URL(file, root), "utf8"));
    for (const question of bank.questions || []) {
      const name = /^The [“"]?(.+?)[”"]? (?:choice|answer|option)/i.exec(
        question.distinguisher || "",
      )?.[1];
      if (!name || question.nearMissIndex === undefined) continue;
      const words = name
        .toLowerCase()
        .split(/[^\p{L}\d]+/u)
        .filter((word) => word.length > 2);
      const score = (choice) =>
        words.filter((word) => choice.toLowerCase().includes(word)).length;
      const scores = question.choices.map((choice, index) =>
        index === question.correctAnswer ? -1 : score(choice),
      );
      const best = Math.max(...scores);
      if (best < 1 || best <= words.length / 2) continue;
      checked += 1;
      if (scores[question.nearMissIndex] < best) mismatched.push(question.id);
    }
  }
  assert.ok(checked > 400);
  assert.deepEqual(mismatched, []);
});

test("a miss explains the student's own choice, and a near miss gets one more note", () => {
  const question = {
    choices: ["a", "b", "c", "d"],
    correctAnswer: 2,
    nearMissIndex: 0,
    choiceExplanations: ["Too early.", "Wrong place.", "Yes.", "Wrong person."],
    distinguisher: "The tariff choice is close because both were taxes.",
  };
  const near = missNotes(question, 0);
  assert.match(near, /Too early\./);
  assert.match(near, /Your choice is close because both were taxes\./);
  const other = missNotes(question, 1);
  assert.match(other, /Wrong place\./);
  assert.doesNotMatch(other, /Tell them apart/);
  const hint = {
    ...question,
    distinguisher: "Check the date.",
    distinguisherIsHint: true,
  };
  assert.match(missNotes(hint, 1), /Next time:.*Check the date\./);
});
