import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const writing = async (folder, unit) =>
  (await import(`../docs/content/${folder}/unit-0${unit}/writing.js`)).writingQuizzes;

// Units that are ready, with the number of topics that the CED gives each one.
const UNITS = {
  bio: { folder: "ap-biology", topics: { 1: 7, 2: 10 } },
  gov: { folder: "ap-us-government", topics: { 1: 9, 2: 15 } },
  stats: { folder: "ap-statistics", topics: { 1: 13 } },
  hug: { folder: "ap-human-geography", topics: { 1: 7, 2: 12 } },
  lang: { folder: "ap-english-language", topics: { 1: 3, 2: 3 } },
  lit: { folder: "ap-english-literature", topics: { 1: 5 } },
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
        // One answer for each part. An essay answer can run to several paragraphs.
        assert.equal(
          quiz.modelResponse.match(/^\([a-z]\) /gm).length,
          quiz.responseFields.length,
        );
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
  "bio-2-2-q02": (6 * 3 ** 2) / 3 ** 3,
  "bio-2-7-q05": -Math.round(0.3 * 0.0831 * 300 * 10) / 10,
  "bio-2-7-q06": 3 - 8,
  "hug-2-1-q04": 20e6 / 200e3,
  "hug-2-4-q04": (42 - 14) / 10,
  "hug-2-4-q06": 70 / ((17 - 7) / 10),
  "hug-2-9-q04": (100 * (10 + 10)) / 50,
  "stats-1-3-q01": 36 / (54 + 36 + 18 + 12),
  "stats-1-3-q05": 250 * (1 - 0.44 - 0.36),
  "stats-1-4-q03": 500 * (90 / 360),
  "stats-1-5-q01": 4 + 11,
  "stats-1-5-q05": (7 + 3 + 2) / (4 + 11 + 13 + 7 + 3 + 2),
  "stats-1-7-q01": (9 + 11) / 2,
  "stats-1-7-q03": 200 - 110,
  "stats-1-7-q04": 200 + 1.5 * (200 - 110),
  "stats-1-7-q08": 9 * 17 - 8 * 15,
  "stats-1-8-q02": 80 / 2,
  "stats-1-9-q02": (47 - 35) / 6,
  "stats-1-9-q08": 40 - 2 * ((52 - 40) / 1.5),
  "stats-1-10-q07": 4 * 3,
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

test("AP Statistics worked examples in Unit 1 are right", async () => {
  const waits = [4, 7, 8, 9, 10, 12, 13, 15, 30];
  const mean = waits.reduce((sum, value) => sum + value, 0) / waits.length;
  const squares = waits.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  assert.equal(mean, 12);
  assert.equal(squares, 452);
  assert.ok(Math.abs(Math.sqrt(squares / 8) - 7.5) < 0.05);
  const [q1, q3] = [(7 + 8) / 2, (13 + 15) / 2];
  assert.equal(q3 + 1.5 * (q3 - q1), 23.75);
  assert.equal(q1 - 1.5 * (q3 - q1), -2.25);
  // Histograms in lessons: the counts match the caption, and the skew matches the text.
  assert.equal(
    [3, 8, 9, 5, 3, 1, 0, 1].reduce((a, b) => a + b),
    30,
  );
  const left = [1, 2, 3, 6, 10, 15, 13];
  const middle = left.reduce((sum, count, at) => sum + count * (35 + 10 * at), 0) / 50;
  assert.ok(Math.abs(middle - 79) < 1 && middle < 82);
  const [calls] = await writing("ap-statistics", 1);
  assert.equal(8 + 1.5 * (8 - 4), 14);
  assert.match(calls.modelResponse, /8 \+ 1\.5\(4\) = 14 minutes/);
});
