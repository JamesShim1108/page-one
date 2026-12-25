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

// Unit 5 keys, checked by scanning the function on a fine grid instead of using
// derivatives. Each entry: question ID, the key's exact text, and the scanned value.
const grid = (low, high, steps = 60000) =>
  Array.from({ length: steps + 1 }, (_, index) => low + ((high - low) * index) / steps);
const lowest = (f, low, high) => grid(low, high).reduce((a, b) => (f(b) < f(a) ? b : a));
const highest = (f, low, high) => lowest((x) => -f(x), low, high);
// Inputs in (low, high) where f changes direction, or where its slope does (bend).
const turns = (f, low, high) => {
  const xs = grid(low, high, 6000);
  const found = [];
  for (let i = 1; i < xs.length - 1; i += 1) {
    const before = f(xs[i]) - f(xs[i - 1]);
    const after = f(xs[i + 1]) - f(xs[i]);
    if (before * after < 0) found.push(xs[i]);
  }
  return found;
};
const bends = (f, low, high) => turns((x) => near(f, x, 1e-3), low, high);
const EXTREMA = [
  ["5-1-q05", "2/√3", 2 / sqrt(3), root((c) => near((x) => x ** 3 - x, c) - 3, 0, 2)],
  ["5-4-q01", "A relative maximum"],
  ["5-4-q02", "x = −4", -4, lowest((x) => x * x + 8 * x, -9, 9)],
  ["5-4-q04", "x = −2", -2, highest((x) => x ** 3 - 12 * x + 1, -3, 1)],
  ["5-4-q08", "x = 0", 0, highest((x) => cbrt(x) ** 2 * (x - 5), -1, 1)],
  ["5-5-q05", "x = π/3", Math.PI / 3, lowest((x) => x - 2 * sin(x), 0, Math.PI)],
  ["5-10-q06", "x = 2", 2, highest((x) => x * (12 - 2 * x) ** 2, 0, 6)],
  ["5-10-q08", "(7/2, √(7/2))", 3.5, lowest((x) => Math.hypot(x - 4, sqrt(x)), 0, 9)],
  ["5-11-q02", "$20", 20, highest((x) => -2 * x * x + 80 * x - 300, 0, 60)],
  ["5-11-q05", "r = 2 inches", 2, lowest((r) => 2 * r * r + 32 / r, 0.1, 9)],
  ["5-11-q08", "∛32 feet", cbrt(32), lowest((x) => 2 * x * x + 128 / x, 0.5, 9)],
];
const VALUES = [
  ["5-1-q02", "3", root((c) => near((x) => x * x, c) - 6, 0, 9)],
  ["5-5-q03", "5", Math.max(...grid(0, 5).map((x) => x * x - 4 * x))],
  ["5-5-q04", "0", Math.max(...grid(0, 3).map((x) => x ** 3 - 12 * x))],
  ["5-7-q07", "12", Math.min(...grid(0.1, 9).map((x) => x * x + 16 / x))],
  ["5-10-q04", "12", Math.min(...grid(0.1, 36).map((x) => x + 36 / x))],
  [
    "5-11-q04",
    "800 square meters",
    Math.max(...grid(0, 40).map((x) => x * (80 - 2 * x))),
  ],
  [
    "5-11-q06",
    "2/3 gram per liter",
    Math.max(...grid(0, 30).map((t) => (4 * t) / (t * t + 9))),
  ],
  // The upper branch of y² − x² = 9, differentiated twice.
  ["5-12-q05", "9/125", near((x) => near((u) => sqrt(9 + u * u), x, 1e-3), 4, 1e-3)],
];
const TURNS = [
  [
    "5-3-q04",
    "x < −4 and x > 2",
    [-4, 2],
    turns((x) => x ** 3 + 3 * x * x - 24 * x, -7, 6),
  ],
  ["5-3-q05", "x < 1", [1], turns((x) => x * exp(-x), -1, 4)],
  ["5-3-q07", "0 < x < 2", [2], turns((x) => x + 4 / x, 0.5, 6)],
  ["5-6-q02", "x = 2", [2], bends((x) => x ** 3 - 6 * x * x + 5, -3, 7)],
  ["5-6-q04", "−1 < x < 1", [-1, 1], bends((x) => x ** 4 - 6 * x * x, -3, 3)],
  ["5-6-q07", "x < −2", [-2], bends((x) => x * exp(x), -5, 1)],
];

test("AP Calculus Unit 5 keys match a search of each function", async () => {
  for (const [id, text, exact, scanned] of EXTREMA) {
    assert.equal(await keyOf(id), text);
    if (exact !== undefined) assert.ok(abs(exact - scanned) < 2e-3, `${id}: ${scanned}`);
  }
  for (const [id, text, scanned] of VALUES) {
    assert.equal(await keyOf(id), text);
    assert.ok(abs(numeric(text.split(" ")[0]) - scanned) < 2e-3, `${id}: ${scanned}`);
  }
  for (const [id, text, exact, found] of TURNS) {
    assert.equal(await keyOf(id), text);
    assert.equal(found.length, exact.length, `${id}: ${found}`);
    exact.forEach((x, index) => assert.ok(abs(x - found[index]) < 5e-3, id));
  }
});

test("AP Calculus Unit 5 free-response keys match the functions they describe", async () => {
  // The graph of f′ in the first question, as three segments.
  const prime = (x) => (x <= 2 ? 2 * x - 2 : x <= 4 ? 6 - 2 * x : x - 6);
  assert.deepEqual([prime(0), prime(2), prime(4), prime(8)], [-2, 2, -2, 2]);
  assert.deepEqual([1, 3, 6].map(prime), [0, 0, 0]);
  const f = (x) => x ** 3 - 6 * x * x + 9 * x + 2;
  assert.deepEqual([0, 1, 3, 5].map(f), [2, 6, 2, 22]);
  assert.deepEqual(
    turns(f, 0.0003, 4.9).map((x) => Math.round(x)),
    [1, 3],
  );
  assert.deepEqual(
    bends(f, 0, 5).map((x) => Math.round(x)),
    [2],
  );
});

test("AP Calculus AB and BC Unit 5 have all 12 CED topics in order", async () => {
  for (const course of ["calcab", "calcbc"]) {
    const unit = await generated(`${course}/units/${course}-5.json`);
    assert.deepEqual(
      unit.topics.map((topic) => topic.code),
      Array.from({ length: 12 }, (_, index) => `5.${index + 1}`),
    );
    assert.ok(unit.topics.every((topic) => topic.status === "ready"));
  }
});
