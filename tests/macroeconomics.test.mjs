import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { sketch } from "../docs/content/ap-macroeconomics/kit.js";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

// Calculated keys, worked again from the numbers in each question. Each is compared with
// the first number in the keyed choice.
const KEYS = {
  "1-2-q04": 27 - 20,
  "1-3-q04": 40 / 20,
  "1-6-q04": 75 - 45,
  "2-1-q04": 500 + 80 + 30 + 10 + 150 + 70 - 90,
  "2-1-q05": 80 + 30 + 10,
  "2-1-q06": 30 + (70 - 30) + (200 - 70),
  "2-3-q03": (3 / (57 + 3)) * 100,
  "2-3-q04": ((57 + 3) / (57 + 3 + 40)) * 100,
  "2-3-q06": 8 - 5,
  "2-4-q02": ((206 - 200) / 200) * 100,
  "2-4-q04": ((25 * 5 + 5 * 20) / (25 * 4 + 5 * 20)) * 100,
  "2-4-q05": ((25 * 5 + 5 * 25) / (25 * 5 + 5 * 20) - 1) * 100,
  "2-4-q06": (33 / 120) * 100,
  "2-6-q03": (900 / 150) * 100,
  "2-6-q04": 12 * 100 + 50 * 20,
  "2-6-q05": ((12 * 110 + 50 * 24) / (12 * 100 + 50 * 20)) * 100,
  "2-6-q06": 7 - 3,
  "2-7-q05": 480 - 500,
  "3-2-q01": 1 - 750 / 1000,
  "3-2-q02": 1 / (1 - 0.9),
  "3-2-q04": (0.8 / 0.2) * 50,
  "3-2-q05": 120 / (1 / (1 - 0.75)),
  "3-2-q08": 60 / 0.2 - (60 * 0.8) / 0.2,
  "3-5-q06": 820 - 790,
  "3-8-q04": 240 / (0.8 / 0.2),
  "4-2-q01": 9 - 4,
  "4-2-q02": 2 + 3,
  "4-2-q04": 6 - 5,
  "4-2-q06": 7 - 3,
  "4-2-q07": 3 - 1,
  "4-3-q04": 400 + 900 + 1700,
  "4-4-q02": 1 / 0.05,
  "4-4-q04": 60000 - 0.2 * 200000,
  "4-4-q05": (60000 - 0.2 * 200000) / 0.2,
  "4-4-q06": (2000 * 0.9) / 0.1,
  "4-6-q05": 6 / 0.25,
  "4-7-q04": 700 - 150,
  "4-7-q06": 460 - 400,
  "5-3-q02": 3000 / 750,
  "5-3-q04": 9 - 2,
  "5-4-q02": 150 + 80 - 200,
  "5-4-q04": 150 + 75 - 210,
  "5-6-q04": (660 / 21 / (600 / 20) - 1) * 100,
  "5-6-q08": 4 - 3,
  "6-1-q04": 180 - 230 + 15 - 5,
  "6-1-q05": -(180 - 230 + 15 - 5),
  "6-2-q02": 260 / 20,
  "6-2-q04": 1 / 0.8,
  "6-2-q05": 600 * 1200,
  "6-6-q06": 900 - 760,
};
const firstNumber = (text) =>
  Number(
    text
      .replaceAll("−", "-")
      .replaceAll(",", "")
      .match(/-?\$?\d+(\.\d+)?/)[0]
      .replace("$", ""),
  );

test("calculated keys agree with the numbers in each question", async () => {
  const banks = new Map();
  for (const [key, value] of Object.entries(KEYS)) {
    const [unit, topic, question] = key.split("-");
    const id = `macro-${unit}-${topic}`;
    if (!banks.has(id))
      banks.set(id, (await generated(`macro/banks/${id}.json`)).questions);
    const record = banks.get(id).find((item) => item.id === `${id}-${question}`);
    const shown = firstNumber(record.choices[record.correctAnswer]);
    assert.ok(
      Math.abs(shown - value) <= Math.max(0.005 * Math.abs(value), 0.05),
      `${key}: the key says ${shown}, and the numbers give ${value}`,
    );
  }
});

test("sketch() marks the point where two curves cross", () => {
  const block = sketch(
    "Test",
    "Test",
    ["Real GDP", "Price level"],
    [
      ["AD", "down", 9],
      ["SRAS", "up", 1],
      ["LRAS", "vertical", 6],
    ],
    [
      ["AD", "SRAS", "E", "Y₁", "PL₁"],
      ["LRAS", null, "", "Yf"],
    ],
  );
  assert.deepEqual(block.points[0].at, [4, 5]);
  assert.deepEqual(
    block.ticks.x.map((tick) => tick.label),
    ["Yf", "Y₁"],
  );
  assert.throws(() => sketch("Test", "Test", ["x", "y"], [], [["AD", "SRAS"]]));
});
