import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

// Calculated keys, worked again from the numbers in each question.
const KEYS = {
  "1-7-q07": 1400 * 0.025 * 0.01,
  "1-8-q01": 5200 - 3100,
  "1-8-q05": 9000 / (1 - 0.6),
  "1-8-q07": 5 + 3,
  "1-10-q01": 50000 * 0.1 ** 2,
  "1-10-q03": 60 * 10 ** 3,
  "1-10-q04": (960 / 8000) * 100,
  "2-1-q06": (60 / (60 + 25 + 15)) * 100,
  "2-2-q04": ((200 - 150) / 200) * 100,
  "2-3-q08": 48 - 9 + 6,
  "2-4-q08": 0.8 * (1 - 0.35),
  "2-6-q03": 85 - 10,
  "3-3-q05": (790 / 1000) * 100,
  "3-4-q05": Math.round(((720 - 310) / 720) * 100),
  "3-5-q03": ((200 - 120) / 800) * 100,
  "3-8-q01": 70 / 1.4,
  "3-8-q02": (24 - 9) / 10,
  "3-8-q04": (11 + 6 - 9 - 1) / 10,
  "3-8-q05": 70 / ((38 - 10 - 3) / 10),
  "4-1-q06": (160 * 1e5) / 2e6,
  "4-2-q04": 48 / 0.8,
  "4-3-q06": ((250 - 50 - 75) / 250) * 100,
  "4-4-q06": (14 + 50) / 10,
  "4-6-q05": 2e7 * 0.05 * 0.6,
  "4-8-q05": ((90 - 18) / 90) * 100,
  "4-9-q05": ((8 - 2.2) / 8) * 100,
  "9-2-q06": 3 * 10000,
  "9-3-q06": 12000 * 25,
  "9-6-q06": Math.round(((48 - 19) / 48) * 100),
  "9-8-q05": Math.round(((14 - 1) / 14) * 100),
  "9-9-q06": Math.log2(8000 / 1000),
};

test("AP Environmental Science calculated keys agree with an independent calculation", async () => {
  for (const [id, expected] of Object.entries(KEYS)) {
    const bank = await generated(`apes/banks/apes-${id.replace(/-q\d+$/, "")}.json`);
    const question = bank.questions.find((entry) => entry.id === `apes-${id}`);
    const key = Number.parseFloat(
      question.choices[question.correctAnswer].replaceAll(",", "").replace(/^\D+/, ""),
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

test("AP Environmental Science Unit 4 has all nine CED topics in order", async () => {
  const unit = await generated("apes/units/apes-4.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 9 }, (_, index) => `4.${index + 1}`),
  );
  assert.ok(unit.topics.every((topic) => topic.status === "ready"));
});

// Learning tools that every course built with course-kit.js promises.
test("every kit lesson has an activity, key terms, and a quick check in each course", async () => {
  const catalog = await generated("catalog.json");
  for (const course of [
    "psych",
    "calcab",
    "calcbc",
    "chem",
    "apes",
    "bio",
    "gov",
    "stats",
    "hug",
    "lang",
    "lit",
  ]) {
    const entry = catalog.courses.find((item) => item.id === course);
    const codes = [];
    for (let unit = 1; ; unit += 1) {
      const record = await generated(`${course}/units/${course}-${unit}.json`).catch(
        () => null,
      );
      if (!record?.topics?.length) break;
      codes.push(...record.topics.map((topic) => topic.id));
    }
    assert.equal(codes.length, entry.readyTopicCount, `${course} topics are all checked`);
    for (const id of codes) {
      const { lesson } = await generated(`${course}/topics/${id}.json`);
      const types = lesson.sections.flatMap((section) =>
        section.blocks.map((block) => block.type),
      );
      assert.ok(
        types.some((type) => ["sort", "order", "graph"].includes(type)),
        `${lesson.id} needs something to do or explore`,
      );
      assert.ok(lesson.vocabulary.length >= 2, `${lesson.id} needs key terms`);
      const bank = await generated(`${course}/banks/${id}.json`);
      const letters = new Set(bank.questions.map((question) => question.correctAnswer));
      assert.equal(letters.size, 4, `${lesson.id} should use every answer position`);
    }
  }
});

test("AP Environmental Science Unit 9 has all ten CED topics in order", async () => {
  const unit = await generated("apes/units/apes-9.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 10 }, (_, index) => `9.${index + 1}`),
  );
  assert.ok(unit.topics.every((topic) => topic.status === "ready"));
});
