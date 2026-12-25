import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

// Calculated keys in Unit 1, worked again from the numbers in each question.
const KEYS = {
  "1-7-q07": 1400 * 0.025 * 0.01,
  "1-8-q01": 5200 - 3100,
  "1-8-q05": 9000 / (1 - 0.6),
  "1-8-q07": 5 + 3,
  "1-10-q01": 50000 * 0.1 ** 2,
  "1-10-q03": 60 * 10 ** 3,
  "1-10-q04": (960 / 8000) * 100,
};

test("AP Environmental Science Unit 1 calculated keys agree with an independent calculation", async () => {
  for (const [id, expected] of Object.entries(KEYS)) {
    const bank = await generated(`apes/banks/apes-${id.replace(/-q\d+$/, "")}.json`);
    const question = bank.questions.find((entry) => entry.id === `apes-${id}`);
    const key = Number.parseFloat(
      question.choices[question.correctAnswer].replaceAll(",", ""),
    );
    assert.ok(
      Math.abs(key - expected) / expected < 0.001,
      `${id}: ${key} vs ${expected}`,
    );
  }
});

test("AP Environmental Science Unit 1 has all 11 CED topics in order", async () => {
  const unit = await generated("apes/units/apes-1.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 11 }, (_, index) => `1.${index + 1}`),
  );
});

// Learning tools that every course built with course-kit.js promises.
test("every kit lesson has an activity, key terms, and a quick check in each course", async () => {
  for (const [course, topics] of [
    ["psych", 6],
    ["calcab", 16],
    ["calcbc", 16],
    ["chem", 8],
    ["apes", 11],
  ])
    for (let number = 1; number <= topics; number += 1) {
      const { lesson } = await generated(`${course}/topics/${course}-1-${number}.json`);
      const types = lesson.sections.flatMap((section) =>
        section.blocks.map((block) => block.type),
      );
      assert.ok(
        types.some((type) => ["sort", "order", "graph"].includes(type)),
        `${lesson.id} needs something to do or explore`,
      );
      assert.ok(lesson.vocabulary.length >= 2, `${lesson.id} needs key terms`);
      const bank = await generated(`${course}/banks/${course}-1-${number}.json`);
      const letters = new Set(bank.questions.map((question) => question.correctAnswer));
      assert.equal(letters.size, 4, `${lesson.id} should use every answer position`);
    }
});
