import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { firm, market } from "../docs/content/economics-graphs.js";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

const triangle = (base, height) => (base * height) / 2;

// Calculated keys, worked again from the numbers in each question. Each is compared with
// the numbers in the keyed choice, in order.
const KEYS = {
  "1-3-q03": 24 / 8,
  "1-3-q04": 14 - 8,
  "1-3-q07": 14 - 10,
  "1-3-q08": [10, 18 - 14],
  "1-4-q03": 10 / 2,
  "1-4-q06": 12 / 4,
  "1-5-q04": 60000 + 24000,
  "1-5-q06": 80 + 6,
  "1-5-q07": 220000 - 170000 - (300000 - 260000),
  "1-5-q08": 12 - 5,
  "1-6-q07": 20 - 23,
  "2-1-q03": 3 + 3 + 2,
  "2-2-q03": 20 + 15,
  "2-3-q03": 15 / ((2 / 20) * 100),
  "2-3-q08": 0.2 * 30,
  "2-4-q03": 4 / 40 / (50 / 200),
  "2-5-q04": 9 / 5,
  "2-5-q06": 12 / -20,
  "2-6-q02": [20 - 2 * 6, 6],
  "2-6-q03": triangle(6, 20 - 8),
  "2-6-q04": triangle(6, 20 - 2),
  "2-6-q06": [20 - 2 * 5, 2 + 5],
  "2-6-q07": 30 - 10 + (30 - 20) + (30 - 30),
  "2-6-q08": 40 - 20,
  "2-7-q01": 90 - 50,
  "2-7-q07": [7, 100 - 40],
  "2-7-q08": [triangle(8, 20 - 12), triangle(10, 20 - 10)],
  "2-8-q03": 16 - 12,
  "2-8-q04": (8 - 4) * 4,
  "2-8-q05": triangle(6 - 4, 4),
  "2-8-q07": [16 / 2, 16 - 8],
  "2-8-q08": 7 - 4,
  "2-9-q03": 18 - 5 - (5 - 2),
  "2-9-q05": 2 * (18 - 7 - (7 - 2)),
  "2-9-q06": 2 * triangle(2, 2),
  "2-9-q08": 10 - 5,
  "3-1-q03": 75 - 50,
  "3-1-q04": 90 / 4,
  "3-1-q08": 6 * 28 - 5 * 30,
  "3-2-q02": 30,
  "3-2-q03": 76 - 60,
  "3-2-q04": (100 - 30) / 5,
  "3-2-q08": ((15 - 11) * 20) / 40,
  "3-4-q03": 150000 - 85000,
  "3-4-q04": 150000 - 85000 - 50000 - 3000,
  "3-4-q06": 55000 - 40000,
  "3-5-q03": 4,
  "3-5-q04": 4 * 9 - 31,
  "3-5-q07": 26 - 20,
  "3-6-q04": 500,
  "3-6-q08": (18 - 12) * 100 - (18 - 15) * 100,
  "3-7-q05": (4 - 4.5) * 1000,
  "4-1-q04": 11 * 21 - 12 * 20,
  "4-2-q03": 3 * 40 - 2 * 45,
  "4-2-q04": [3, 40],
  "4-2-q08": triangle(20 - 10, 20 - 10),
  "4-3-q03": 18 - (18 - 2) / 2,
  "4-3-q07": [(12 - 2) / 2, 12 - 2],
  "4-3-q08": [18 - (18 - 2) / 2],
  "4-5-q04": [400, 300],
  "4-5-q08": Math.max(400 - 200, 700 - 500, 300 - 250, 600 - 450) + 1,
  "5-1-q03": (20 - 14) * 30,
  "5-1-q06": 110 * 7.5 - 100 * 8,
  "5-3-q03": [9, 8, 7, 6, 5, 4].filter((product) => product * 20 >= 110).length,
  "5-3-q04": [9, 8, 7, 6, 5, 4].filter((product) => product * 25 >= 110).length,
  "5-4-q03": 3 * 10 - 2 * 9,
  "5-4-q04": [4, 11],
  "5-4-q05": [(26 - 2) / 3, 2 + (26 - 2) / 3],
  "5-4-q06": triangle(12 - 8, 18 - 10),
  "5-4-q07": 26 - 14,
  "5-4-q08": 26 - 8,
  "6-1-q03": triangle(8 - 4, 14 - 6),
  "6-1-q04": 8,
  "6-2-q03": 12 - 6,
  "6-2-q04": triangle(12 - 9, 6),
  "6-2-q05": 6,
  "6-2-q08": [10, (40 + 10 - 10) / 2],
  "6-4-q04": 16 * (4 + 48 / 16 - 4),
  "6-4-q08": [(40 - 4) / 2, 40 - (40 - 4) / 2],
};
const numbers = (text) =>
  [
    ...text
      .replaceAll("−", "-")
      .replaceAll(",", "")
      .matchAll(/-?\$?\d+(?:\.\d+)?/g),
  ].map(([match]) => Number(match.replace("$", "")));

test("calculated keys agree with the numbers in each question", async () => {
  const banks = new Map();
  for (const [key, value] of Object.entries(KEYS)) {
    const [unit, topic, question] = key.split("-");
    const id = `micro-${unit}-${topic}`;
    if (!banks.has(id))
      banks.set(id, (await generated(`micro/banks/${id}.json`)).questions);
    const record = banks.get(id).find((item) => item.id === `${id}-${question}`);
    const keyed = record.choices[record.correctAnswer];
    const expected = [value].flat();
    const shown = numbers(keyed);
    expected.forEach((number, index) =>
      assert.ok(
        Math.abs(number - shown[index]) < 0.006,
        `${key}: ${number} is not in “${keyed}”`,
      ),
    );
  }
});

test("a price taker’s drawing puts MR = MC at the price and MC at the lowest ATC", () => {
  const curve = (block, label) => {
    const expr = block.functions
      .find((item) => item.label === label)
      .expr.replaceAll("^", "**");
    return new Function("x", `return ${expr.replace("0x", "0*x")}`);
  };
  const block = firm("Firm", "A firm", { price: "break-even" });
  const [q, p] = block.points[0].at;
  const [MC, ATC] = [curve(block, "MC"), curve(block, "ATC")];
  assert.ok(Math.abs(MC(q) - p) < 0.01);
  assert.ok(Math.abs(ATC(q) - p) < 0.01);
  assert.ok(ATC(q - 0.3) > ATC(q) && ATC(q + 0.3) > ATC(q));
  const seller = firm("Seller", "A firm with market power", {
    demand: [10, 0.8],
    fixed: 9,
  });
  const [at, charged] = seller.points[0].at;
  assert.ok(Math.abs(curve(seller, "MR")(at) - MC(at)) < 0.02);
  assert.ok(Math.abs(curve(seller, "D")(at) - charged) < 0.01);
});

test("a market drawing shades the areas of a tax", () => {
  const block = market("Tax", "A tax", {
    demand: [14, 1],
    supply: [2, 1],
    window: [12, 16],
    ticks: [2, 2],
    q: 4,
    buyers: 10,
    sellers: 6,
    shade: ["CS", "Tax", "PS", "DWL"],
  });
  const names = block.points.map((point) => point.label);
  assert.deepEqual(names, ["CS", "Tax", "PS", "DWL"]);
  const loss = block.regions.at(-1);
  assert.deepEqual([loss.from, loss.to], [4, 6]);
});
