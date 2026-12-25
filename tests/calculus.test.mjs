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
  "4-7-q01": [(x) => (exp(x) - 1) / x, 0],
  "4-7-q03": [(x) => sin(3 * x) / (5 * x), 0],
  "4-7-q04": [(x) => Math.log(x) / x, Infinity],
  "4-7-q05": [(x) => (1 - cos(x)) / (x * x), 0],
  "4-7-q07": [(x) => (x * x + 4) / (x + 2), 2],
};

// Units 2 and 3 numeric keys, checked with a symmetric difference quotient. Each entry: question
// ID, function, and input.
const { log, cbrt } = Math;
// Solves g(x) = 0 by bisection, for functions defined by an equation.
function root(g, low = -10, high = 10) {
  const rising = g(high) > 0;
  for (let step = 0; step < 80; step += 1) {
    const middle = (low + high) / 2;
    if (g(middle) > 0 === rising) high = middle;
    else low = middle;
  }
  return (low + high) / 2;
}
const near = (f, a, h = 1e-5) => (f(a + h) - f(a - h)) / (2 * h);
const DERIVATIVES = {
  "2-1-q04": [(x) => x * x - 3 * x, 2],
  "2-1-q07": [(x) => 1 / x, 2],
  "2-2-q05": [sqrt, 9],
  "2-2-q07": [(x) => (x * x) / 2 + 2, 2],
  "2-3-q03": [(x) => (x * x) / 4, 4],
  "2-5-q03": [sqrt, 16],
  "2-5-q04": [(x) => cbrt(x) ** 5, 8],
  "2-5-q08": [(x) => x ** 10, 1],
  "2-6-q07": [(x) => (2 * x - 1) ** 2, 3],
  "2-7-q03": [(x) => 5 * log(x), 10],
  "2-7-q04": [sin, Math.PI],
  "2-7-q05": [(x) => 2 * sin(x) - cos(x), Math.PI / 2],
  "2-8-q04": [(x) => x * log(x), exp(2)],
  "2-8-q05": [(x) => (x * x + 1) * cos(x), 0],
  "2-8-q07": [(x) => (0.5 * x + 2) * (5 - x), 2],
  "2-9-q05": [(x) => (x * x + 3) / x, 3],
  "2-10-q04": [(x) => 1 / tan(x), Math.PI / 4],
  "2-10-q07": [tan, Math.PI / 4],
  "3-1-q05": [(x) => log(x * x + 1), 3],
  "3-1-q06": [(x) => sqrt(4 * x + 1), 2],
  "3-2-q02": [(x) => sqrt(25 - x * x), 3],
  "3-2-q04": [(x) => (-x + sqrt(28 - 3 * x * x)) / 2, 1],
  "3-3-q04": [(y) => root((x) => x ** 3 + x - y), 10],
  "3-4-q08": [(x) => Math.atan(exp(x)), 0],
  "3-5-q08": [(x) => root((y) => x ** 3 + y ** 3 - 6 * x * y, 2.6, 3.4), 3],
  "3-6-q05": [(x) => 1 / x, 3],
  "3-6-q07": [(x) => -x / sqrt(25 - x * x), 3],
  // Unit 4: each quantity is written as a function of time (or of its input).
  "4-1-q08": [(t) => 5 * t * t, 3],
  "4-2-q01": [(t) => t * t - 4 * t + 3, 3],
  "4-2-q05": [(t) => 3 * t * t - 6 * t, 2],
  "4-3-q03": [(t) => 200 + 10 * t * t, 3],
  "4-4-q04": [(t) => (2 + 5 * t) ** 3, 0],
  "4-4-q07": [(t) => 100 / (5 + t), 0],
  "4-5-q02": [(t) => sqrt(169 - (5 + 2 * t) ** 2), 0],
  "4-5-q04": [(t) => Math.hypot(40 * t, 30 * t), 2],
  "4-5-q07": [(t) => (2 / 3) * 5 * t, 1],
  "4-5-q08": [(t) => Math.atan((5 * t) / 100), 20],
};
// Keys that are formulas, checked at two inputs: the key as code, and the function.
const FORMULAS = {
  "2-2-q03": ["2x + 5", (x) => 2 * x + 5, (x) => x * x + 5 * x],
  "2-5-q01": ["7x⁶", (x) => 7 * x ** 6, (x) => x ** 7],
  "2-5-q02": ["−3/x⁴", (x) => -3 / x ** 4, (x) => x ** -3],
  "2-5-q05": ["−1/(2x√x)", (x) => -1 / (2 * x * sqrt(x)), (x) => 1 / sqrt(x)],
  "2-6-q01": ["12x² − 5", (x) => 12 * x * x - 5, (x) => 4 * x ** 3 - 5 * x + 9],
  "2-6-q02": ["3/√x", (x) => 3 / sqrt(x), (x) => 6 * sqrt(x)],
  "2-6-q03": ["2x", (x) => 2 * x, (x) => (x ** 3 + 2 * x) / x],
  "2-7-q08": ["1/x", (x) => 1 / x, (x) => log(5 * x)],
  "2-8-q01": [
    "2x sin x + x² cos x",
    (x) => 2 * x * sin(x) + x * x * cos(x),
    (x) => x * x * sin(x),
  ],
  "2-8-q03": ["eˣ(x + 1)", (x) => exp(x) * (x + 1), (x) => x * exp(x)],
  "2-9-q01": ["1/(x + 1)²", (x) => 1 / (x + 1) ** 2, (x) => x / (x + 1)],
  "2-9-q03": [
    "(x cos x − sin x)/x²",
    (x) => (x * cos(x) - sin(x)) / (x * x),
    (x) => sin(x) / x,
  ],
  "2-9-q08": ["−20/x⁵", (x) => -20 / x ** 5, (x) => 5 / x ** 4],
  "3-1-q01": ["15(3x + 1)⁴", (x) => 15 * (3 * x + 1) ** 4, (x) => (3 * x + 1) ** 5],
  "3-1-q02": ["4 cos(4x)", (x) => 4 * cos(4 * x), (x) => sin(4 * x)],
  "3-4-q03": ["3/(1 + 9x²)", (x) => 3 / (1 + 9 * x * x), (x) => Math.atan(3 * x)],
  "3-5-q05": [
    "2x/(x² + 1) − 3/x",
    (x) => (2 * x) / (x * x + 1) - 3 / x,
    (x) => log((x * x + 1) / x ** 3),
  ],
  "3-5-q06": ["1/(1 + cos x)", (x) => 1 / (1 + cos(x)), (x) => sin(x) / (1 + cos(x))],
  "3-5-q07": [
    "−6 cos(3x) sin(3x)",
    (x) => -6 * cos(3 * x) * sin(3 * x),
    (x) => cos(3 * x) ** 2,
  ],
  "3-6-q01": ["12x² − 6", (x) => 12 * x * x - 6, (x) => 4 * x ** 3 - 6 * x],
  "3-6-q06": ["eˣ(x + 2)", (x) => exp(x) * (x + 2), (x) => exp(x) * (x + 1)],
  "2-10-q01": ["sec² x", (x) => 1 / cos(x) ** 2, tan],
  "2-10-q02": ["−csc x cot x", (x) => -cos(x) / sin(x) ** 2, (x) => 1 / sin(x)],
  "2-10-q06": ["tan x + x sec² x", (x) => tan(x) + x / cos(x) ** 2, (x) => x * tan(x)],
};

async function keyOf(id) {
  const bank = await generated(`calcab/banks/calcab-${id.replace(/-q\d+$/, "")}.json`);
  const question = bank.questions.find((entry) => entry.id === `calcab-${id}`);
  return question.choices[question.correctAnswer];
}

test("AP Calculus Units 2 and 3 derivative keys match numerical derivatives", async () => {
  for (const [id, [f, a]] of Object.entries(DERIVATIVES)) {
    const key = numeric(await keyOf(id));
    assert.ok(abs(near(f, a) - key) < 1e-4, `${id}: ${near(f, a)} and ${key}`);
  }
  for (const [id, [text, derivative, f]] of Object.entries(FORMULAS)) {
    assert.equal(await keyOf(id), text);
    for (const x of [0.7, 1.3])
      assert.ok(abs(near(f, x) - derivative(x)) < 1e-3, `${id} at ${x}`);
  }
});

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
