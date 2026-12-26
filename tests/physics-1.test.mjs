import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { forces } from "../docs/content/ap-physics-1/kit.js";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

const g = 10;
const { sqrt, sin, tan, PI } = Math;
const rad = (degrees) => (degrees * PI) / 180;

// Calculated keys, worked again from the numbers in each question, with g = 10 as on the
// exam. Each is compared with the first number in the keyed choice.
const KEYS = {
  "1-1-q02": 12 - 7,
  "1-1-q05": 40 - 65 + 10,
  "1-1-q08": 8 - 5,
  "1-2-q01": (300 - 100) / 80,
  "1-2-q02": (26 - 8) / 12,
  "1-2-q06": 120 / (60 / 30 + 60 / 60),
  "1-2-q07": (6 - 3) * 4,
  "1-2-q08": (-4 - 6) / 0.05,
  "1-3-q01": 6 / 2,
  "1-3-q02": (2 * 6) / 2 + 3 * 6 + (3 * 6) / 2,
  "1-3-q04": 24 ** 2 / (2 * 48),
  "1-3-q05": 4,
  "1-3-q08": ((12 - 8) / 2) * 4,
  "1-4-q01": 9 - 2,
  "1-4-q02": 35 + 25,
  "1-4-q05": 18 - 27,
  "1-4-q07": 60 / (2 + 1) + 60 / (2 - 1),
  "1-5-q01": 25 * 0.8,
  "1-5-q03": 2 * sqrt((2 * 1.25) / g),
  "1-5-q06": sqrt(12 ** 2 + (g * 0.5) ** 2),
  "1-5-q07": 8 * 2 * (15 / g),
  "1-5-q08": sqrt(4),
  "2-1-q02": (6 * 8) / 8,
  "2-1-q08": (20 * 2) / 80,
  "2-2-q03": 80 * sin(rad(30)),
  "2-2-q08": 20 * sin(rad(60)),
  "2-3-q04": (40 * 3) / 80,
  "2-3-q08": 2 * g,
  "2-4-q02": 90,
  "2-4-q03": 40 / (2 * sin(rad(30))),
  "2-4-q05": sqrt(30 ** 2 + 40 ** 2),
  "2-4-q08": 50 * 0.6,
  "2-5-q01": 24 / 6,
  "2-5-q02": (40 - 15) / 5,
  "2-5-q03": 10 * g + 30,
  "2-5-q04": (16 / 8) * 6,
  "2-5-q06": (1 * g) / 5,
  "2-5-q08": g * sin(rad(30)),
  "2-6-q02": (10 * 2) / 4,
  "2-6-q03": 60 * (g + 2),
  "2-7-q01": 0.2 * 15 * g,
  "2-7-q02": 20,
  "2-7-q04": tan(rad(35)),
  "2-7-q06": 0.2 * (10 * g - 50 * 0.6),
  "2-7-q07": 18 / (6 * g),
  "2-7-q08": g * 0.6 - 0.25 * g * 0.8,
  "2-8-q01": 250 * 0.08,
  "2-8-q02": (0.5 * g) / (0.25 - 0.2),
  "2-8-q07": (30 / 12) * 4,
  "2-8-q08": (3 * (g + 2)) / 200,
  "2-9-q01": 9 / 4.5,
  "2-9-q04": sqrt(g * 10),
  "2-9-q05": 50 * g + (50 * 100) / 20,
  "2-9-q06": sqrt(4 ** 3),
  "3-1-q01": (4 * 5 ** 2) / 2,
  "3-1-q02": (30 / 10) ** 2,
  "3-1-q04": sqrt(1 / 2),
  "3-1-q06": sqrt((2 * 40) / 0.2),
  "3-2-q01": 50 * 6,
  "3-2-q03": sqrt(4 ** 2 + (2 * 30) / 3),
  "3-2-q04": 10 * 4 + (10 * 2) / 2 - (10 * 2) / 2,
  "3-2-q07": 30 * 0.8 * 20 - 10 * 20,
  "3-2-q08": 20 * (30 / 15) ** 2,
  "3-3-q01": 2 * g * 1.5,
  "3-3-q02": (400 * 0.1 ** 2) / 2,
  "3-3-q05": 3 * (6 / 2) ** 2,
  "3-4-q01": sqrt(2 * g * 5),
  "3-4-q04": 2 * g * 4 - (2 * 6 ** 2) / 2,
  "3-4-q05": sqrt((200 * 0.1 ** 2) / 0.5),
  "3-4-q08": 2 * g + (2 * 2 * g * 0.45) / 1,
  "3-5-q01": 6000 / 20,
  "3-5-q03": 25 * 8,
  "3-5-q04": (800 * g * 15) / 10,
  "3-5-q07": (800 - 600) / 4,
  "3-5-q08": 1000 * g * (20 / 10),
  "4-1-q01": 60 * 5,
  "4-1-q02": 3 * 4 - 2 * 5,
  "4-1-q05": (5 * 0.6) / 0.05,
  "4-1-q08": 4 / sqrt(4),
  "4-2-q01": 20 * 3,
  "4-2-q02": 0.5 * (-6 - 8),
  "4-2-q04": (10 * 2 + (2 * 10) / 2) / 2,
  "4-2-q08": 70 * g + (70 * 6) / 0.35,
  "4-3-q01": (3 * 4) / 4,
  "4-3-q02": (50 * 3) / 75,
  "4-3-q06": (4 * 5 - 6 * 2 + 4 * 1) / 6,
  "4-3-q08": (2000 * 6) / 3000,
  "4-4-q02": (1 * 6 ** 2) / 2 - (3 * (6 / 3) ** 2) / 2,
  "4-4-q08": (8 / 4) ** 2 / (2 * g),
};
const firstNumber = (text) =>
  Number(
    text
      .replaceAll("−", "-")
      .replaceAll(",", "")
      .match(/-?\d+(\.\d+)?/)[0],
  );

test("calculated keys agree with the numbers in each question", async () => {
  const banks = new Map();
  for (const [key, value] of Object.entries(KEYS)) {
    const [unit, topic, question] = key.split("-");
    const id = `phys1-${unit}-${topic}`;
    if (!banks.has(id))
      banks.set(id, (await generated(`phys1/banks/${id}.json`)).questions);
    const record = banks.get(id).find((item) => item.id === `${id}-${question}`);
    const shown = firstNumber(record.choices[record.correctAnswer]);
    // Choices carry two significant figures.
    assert.ok(
      Math.abs(shown - value) <= 0.03 * Math.abs(value),
      `${key}: the key says ${shown}, and the numbers give ${value}`,
    );
  }
});

test("forces() draws each force from the dot, in its direction", () => {
  const block = forces("Test", "Test", [
    ["F_g", 270, 3],
    ["F_T", 0, 2, "ne", 0.2],
  ]);
  const [down, right] = block.segments;
  assert.deepEqual(down.from, [0, 0]);
  assert.ok(Math.abs(down.to[0]) < 0.01 && down.to[1] === -3);
  assert.deepEqual(right.from, [0, 0.2]);
  assert.deepEqual(right.to, [2, 0.2]);
  assert.ok(block.segments.every((segment) => segment.arrow));
  // One unit is as long across as it is up, so angles look right.
  const wide = block.window.x[1] - block.window.x[0];
  const tall = block.window.y[1] - block.window.y[0];
  assert.ok(Math.abs(392 / wide - (block.height - 40) / tall) < 0.1);
});
