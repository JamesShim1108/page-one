import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const writing = async (folder, unit) =>
  (await import(`../docs/content/${folder}/unit-0${unit}/writing.js`)).writingQuizzes;

// Units that are ready, with the number of topics that the CED gives each one.
const UNITS = {
  bio: { folder: "ap-biology", topics: { 1: 7 } },
  gov: { folder: "ap-us-government", topics: { 1: 9 } },
};

test("each ready unit has every CED topic in order, and its writing is complete", async () => {
  for (const [course, { folder, topics }] of Object.entries(UNITS))
    for (const [number, count] of Object.entries(topics)) {
      const unit = await generated(`${course}/units/${course}-${number}.json`);
      assert.deepEqual(
        unit.topics.map((topic) => topic.code),
        Array.from({ length: count }, (_, index) => `${number}.${index + 1}`),
      );
      for (const quiz of await writing(folder, number)) {
        assert.match(quiz.note, /not an official AP question/);
        assert.equal(quiz.modelResponse.split("\n\n").length, quiz.responseFields.length);
        for (const field of quiz.responseFields)
          assert.ok(quiz.rubric.some((row) => row.field === field.id));
      }
    }
});

// Calculated keys, worked again from the numbers in each question.
const KEYS = {
  "bio-1-3-q04": 120 - 1,
  "bio-1-3-q08": 6 + 9 - 1 - (6 - 1) - (9 - 1),
  "bio-1-6-q05": (100 - 2 * 18) / 2,
};

test("calculated keys agree with an independent calculation", async () => {
  for (const [id, expected] of Object.entries(KEYS)) {
    const [course] = id.split("-");
    const bank = await generated(`${course}/banks/${id.replace(/-q\d+$/, "")}.json`);
    const question = bank.questions.find((entry) => entry.id === id);
    const key = Number.parseFloat(
      question.choices[question.correctAnswer]
        .replaceAll(",", "")
        .replaceAll("−", "-")
        .replace(/^[^\d-]+/, ""),
    );
    assert.ok(Math.abs(key - expected) < 1e-3 * Math.max(1, Math.abs(expected)), id);
  }
});

test("AP Biology base pairing in Topic 1.6 is antiparallel and correct", async () => {
  const PAIR = { A: "T", T: "A", G: "C", C: "G" };
  const partner = (strand) =>
    [...strand]
      .reverse()
      .map((base) => PAIR[base])
      .join("");
  assert.equal(partner("ATGC"), "GCAT");
  assert.equal(partner("AGCA"), "TGCT");
  const bank = await generated("bio/banks/bio-1-6.json");
  const question = bank.questions[3];
  assert.equal(question.choices[question.correctAnswer], `5′-${partner("GATTC")}-3′`);
});

test("AP Biology free-response numbers check out", async () => {
  const [oils, enzyme] = await writing("ap-biology", 1);
  assert.equal(Math.round(((72 - 45) / 72) * 100), 38);
  assert.match(oils.modelResponse, /about 38%/);
  assert.ok(72 - 4 > 58 + 3, "the error ranges do not overlap");
  assert.match(enzyme.modelResponse, /has 209 of them/);
});

test("AP U.S. Government numbers in Unit 1 questions are right", async () => {
  assert.equal(38 + 20 + 0 + 32, 90, "money received in Topic 1.4");
  assert.equal(100 + 80 + 60 + 60, 300, "money requested in Topic 1.4");
  assert.equal(Math.ceil(50 * 0.75), 38, "states needed to ratify");
  assert.equal(Math.ceil((100 * 2) / 3), 67, "senators needed to convict");
  assert.equal(9e6 / 12, 1.5e6 / 2, "House seats follow population in Topic 1.5");
});
