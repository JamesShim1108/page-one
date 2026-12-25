import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));

// Every numeric key in Unit 1 is checked against a numerical estimate that does not use
// the lesson's algebra. Each entry: question ID, function, input approached, and side.
const { sqrt, abs, sin, cos, exp, tan } = Math;
const LIMITS = {
  "1-1-q03": [(h) => ((3 + h) ** 2 - 9) / h, 0],
  "1-2-q06": [(x) => x + 1, 2],
  "1-4-q04": [(x) => (sqrt(x + 9) - 3) / x, 0],
  "1-5-q02": [(x) => x ** 3 - 2 * x + 4, -1],
  "1-5-q05": [(x) => sqrt(9 + x) + 1, 0],
  "1-5-q08": [(x) => 2 + x * x + 1, 0],
  "1-6-q01": [(x) => (x * x - 25) / (x - 5), 5],
  "1-6-q03": [(x) => (x * x + x - 6) / (x * x - 4), 2],
  "1-6-q04": [(x) => (sqrt(x + 2) - 3) / (x - 7), 7],
  "1-6-q05": [(x) => (1 / (x + 3) - 1 / 3) / x, 0],
  "1-6-q07": [(x) => (1 - cos(x) ** 2) / (sin(x) * (2 + sin(x))), 0],
  "1-7-q02": [(x) => (x * x - 1) / (x + 1), 4],
  "1-7-q05": [(x) => (x * x - 1) / (sqrt(x) - 1), 1],
  "1-7-q06": [(x) => (x < 4 ? (x * x - 6 * x + 8) / (x - 4) : sqrt(x)), 4],
  "1-7-q07": [(h) => ((2 + h) ** 3 - 8) / h, 0],
  "1-8-q02": [(x) => sin(x) / (6 * x), 0],
  "1-8-q04": [(x) => sin(7 * x) / (2 * x), 0],
  "1-8-q07": [(x) => (sin(3 * x) * (1 - cos(x))) / (x * x), 0],
  "1-13-q01": [(x) => (x * x - 36) / (x - 6), 6],
  "1-13-q05": [(x) => (sqrt(x + 1) - 1) / x, 0],
  "1-13-q08": [(x) => (x * x + 3 * x - 10) / (x - 2), 2],
  "1-14-q02": [(x) => 1 / (x - 4), 4, "left"],
  "1-14-q03": [(x) => (x - 1) / (x + 2), -2, "right"],
  "1-14-q07": [tan, Math.PI / 2, "left"],
  "1-15-q01": [(x) => (6 * x * x - x + 4) / (2 * x * x + 5), Infinity],
  "1-15-q03": [(x) => x ** 5 / exp(x), 200],
  "1-15-q04": [(x) => sqrt(9 * x * x + 2) / x, -Infinity],
  "1-15-q07": [(x) => (3 * exp(x) + x * x) / (2 * exp(x) - 7), 200],
};

function numeric(text) {
  const clean = text.replaceAll("−", "-").replace("∞", "Infinity");
  const [top, bottom] = clean.split("/").map(Number);
  return bottom === undefined ? top : top / bottom;
}

test("AP Calculus Unit 1 limit keys match numerical estimates from both sides", async () => {
  for (const [id, [f, c, side]] of Object.entries(LIMITS)) {
    const topic = id.replace(/-q\d+$/, "");
    const bank = await generated(`calcab/banks/calcab-${topic}.json`);
    const question = bank.questions.find((entry) => entry.id === `calcab-${id}`);
    const key = numeric(question.choices[question.correctAnswer]);
    assert.ok(!Number.isNaN(key), `${id} has a numeric key`);
    const step = 1e-5;
    const inputs = Number.isFinite(c)
      ? [...(side === "right" ? [] : [c - step]), ...(side === "left" ? [] : [c + step])]
      : [Math.sign(c) * 1e6];
    for (const x of inputs) {
      const value = f(x);
      if (Number.isFinite(key)) assert.ok(abs(value - key) < 1e-3, `${id}: ${value}`);
      else assert.ok(Math.sign(value) === Math.sign(key) && abs(value) > 1e4, id);
    }
  }
});

test("AP Calculus AB Unit 1 has all 16 CED topics in order", async () => {
  const unit = await generated("calcab/units/calcab-1.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 16 }, (_, index) => `1.${index + 1}`),
  );
  assert.ok(unit.topics.every((topic) => topic.status === "ready"));
  const catalog = await generated("catalog.json");
  assert.equal(catalog.courses.find((entry) => entry.id === "calcab").unitCount ?? 8, 8);
});
