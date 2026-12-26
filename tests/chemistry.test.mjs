import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const generated = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const N = 6.022e23;

// Calculated keys, worked again from the numbers in each question. Values are
// compared to the first number in the keyed choice, within 1%.
const KEYS = {
  "1-1-q01": 36 / 12,
  "1-1-q03": (8 / 32) * N,
  "1-1-q04": 0.5 * N * 3,
  "1-1-q06": 40.08 + 2 * 14.01 + 6 * 16,
  "1-1-q08": (1.2e23 / 6 / N) * 180.16,
  "1-2-q02": 20 * 0.9 + 22 * 0.1,
  "1-2-q03": 50 * 0.1 + 52 * 0.6 + 54 * 0.3,
  "1-2-q06": ((109 - 107.9) / 2) * 100,
  "1-3-q06": ((2 * 14.01) / 80.04) * 100,
  "1-4-q03": (6.4 / 0.4 / 20) * 100,
  "1-4-q07": ((57.4 - 47.6) / (60.7 - 47.6)) * 100,
  "1-4-q08": 1.8 / ((9 * 12.01) / 180.16),
  "1-6-q08": 120 - 36,
  "2-3-q05": 6 * 2,
  "2-4-q08": ((50 - 35) / 50) * 100,
  "2-5-q01": 5 + 3 * 7,
  "2-5-q03": 6 + 4 * 6 + 2,
  "2-5-q08": (8 + 4 * 7 - 4 * 2 - 4 * 6) / 2,
  "2-6-q02": 5 - 0 - 4,
  "3-3-q08": (18 / 30600) * 100,
  "3-4-q01": (3 * 4) / 6,
  "3-4-q02": 0.6 + 0.3 + 0.15,
  "3-4-q03": 25 + 273,
  "3-4-q04": (0.25 * 0.08206 * 400) / 5,
  "3-4-q05": (3 / 10) * 5,
  "3-4-q07": 2 * (1 / 0.5) * (240 / 300),
  "3-7-q01": 0.6 / 1.5,
  "3-7-q02": 0.3 * 2,
  "3-7-q04": (8 * 25) / 200,
  "3-7-q06": 0.2 * 0.5 * 180.16,
  "3-7-q08": (0.1 * 0.2 + 0.1 * 0.2 * 2) / 0.2,
  "3-9-q01": 3 / 7.5,
  "3-12-q02": 3e8 / 3e-7,
  "3-13-q01": 0.3 * 3,
  "3-13-q04": 0.9 / (1.2 / 0.1),
  "3-13-q05": 1.2 * 0.5,
  "3-13-q08": (0.5 / 250) * (100 / 10),
  "4-5-q01": 2.5 * 2,
  "4-5-q03": (15 / 20) * 100,
  "4-5-q04": (14 / 28.02) * 2 * 17.03,
  "4-5-q05": Math.min(4, 3 * (2 / 3)),
  "4-5-q06": ((10 / 100.1) * 0.08206 * 300) / 1,
  "4-5-q07": 0.05 * 0.2 * 143.3,
  "4-6-q03": (30 * 0.1) / 25,
  "4-6-q04": (40 * 0.1) / 2 / 20,
  "4-6-q05": (20.1 + 19.9 + 20) / 3,
  "4-9-q06": 0.004 * 5,
  "5-1-q02": 0.04 / 2,
  "5-1-q04": (1 - 0.6) / 10,
  "5-1-q06": 0.6 * (3 / 2),
  "5-2-q04": 0.003 / (0.1 * 0.1 ** 2),
  "5-3-q02": Math.log(2) / 0.0693,
  "5-3-q05": 0.6 * Math.exp(-0.05 * 20),
  "5-3-q07": 0.5 / 0.02,
  "5-3-q08": Math.log(1 / 0.25) / 60,
  "5-6-q01": 115 - 30,
  "5-6-q03": 115 - 55,
  "5-6-q07": 50 + 120,
  "5-10-q03": 130 - 45,
  "5-11-q08": 50 + 30,
  "6-2-q05": 110 - 40,
  "6-4-q01": 25 * 4.18 * 12,
  "6-4-q03": 80 * 4.18 * 5,
  "6-4-q04": 1080 / (40 * (95 - 25)),
  "6-4-q08": (50 * 80 + 100 * 20) / 150,
  "6-5-q03": 3 * 6.01,
  "6-5-q05": (9 / 18) * 40.7,
  "6-6-q01": 0.5 * 2220,
  "6-6-q04": (22 / 44) * 2220,
  "6-6-q05": (740 / 2220) * 3,
  "6-6-q07": 0.7 / 0.025,
  "6-6-q08": (1 / 2) * 852,
  "6-7-q02": 436 + 193,
  "6-7-q08": (150 + 240 + 90) / 2,
  "6-8-q05": 2 * -393.5 + 2 * -285.8 + 1411,
  "6-8-q08": (5.6 / 28) * (393.5 - 110.5),
};
const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

// The size of the first number in a choice, without its sign: "−2.7 kJ" gives 2.7, and
// "Ka = 1.8 × 10⁻⁵" gives 0.000018.
function firstNumber(text) {
  const plain = text
    .replaceAll(",", "")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (digit) => SUPERSCRIPTS.indexOf(digit))
    .replace("⁻", "-");
  const [, digits, exponent] = /(\d[\d.]*)(?: × 10(-?\d+))?/.exec(plain);
  return Number.parseFloat(digits) * 10 ** Number(exponent ?? 0);
}

test("AP Chemistry calculated keys agree with an independent calculation", async () => {
  for (const [id, expected] of Object.entries(KEYS)) {
    const bank = await generated(`chem/banks/chem-${id.replace(/-q\d+$/, "")}.json`);
    const question = bank.questions.find((entry) => entry.id === `chem-${id}`);
    const key = firstNumber(question.choices[question.correctAnswer]);
    assert.ok(Math.abs(key - expected) / expected < 0.01, `${id}: ${key} vs ${expected}`);
  }
});

test("photon energy keys in Unit 3 follow from E = hc/λ", async () => {
  const bank = await generated("chem/banks/chem-3-12.json");
  const key = (index) => {
    const question = bank.questions[index];
    const plain = question.choices[question.correctAnswer]
      .replace("⁻", "-")
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (digit) => SUPERSCRIPTS.indexOf(digit));
    const [, mantissa, exponent] = /^([\d.]+) × 10(-?\d+)$/.exec(plain);
    return mantissa * 10 ** exponent;
  };
  const near = (actual, expected) => assert.ok(Math.abs(actual / expected - 1) < 0.01);
  near(key(3), 6.626e-34 * 5e14);
  near(key(4), (6.626e-34 * 3e8) / 400e-9);
  const enough = [500, 700, 400, 300].filter((nm) => 1.99e-25 / (nm * 1e-9) >= 6e-19);
  assert.deepEqual(enough, [300]);
  const question = bank.questions[6];
  assert.match(question.choices[question.correctAnswer], /300 nm/);
});

test("electron configurations in Unit 1 keys have the right number of electrons", async () => {
  const bank = await generated("chem/banks/chem-1-5.json");
  const cores = { Ar: 18, Ne: 10, Kr: 36 };
  const count = (text) =>
    (cores[/\[(\w+)\]/.exec(text)?.[1]] || 0) +
    [...text.matchAll(/[spdf]([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].reduce(
      (sum, [, digits]) =>
        sum + Number([...digits].map((digit) => SUPERSCRIPTS.indexOf(digit)).join("")),
      0,
    );
  const key = (number) => {
    const question = bank.questions[number - 1];
    return question.choices[question.correctAnswer];
  };
  assert.equal(count(key(1)), 15);
  assert.equal(count(key(4)), 23);
  assert.equal(count(bank.questions[6].prompt), 34);
});

test("AP Chemistry Unit 1 has all eight CED topics in order", async () => {
  const unit = await generated("chem/units/chem-1.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 8 }, (_, index) => `1.${index + 1}`),
  );
});

// Reads the atoms and the charge on one side of an equation, such as "2Al + 3Cu²⁺".
function countSide(side) {
  const total = { charge: 0 };
  const digits = (text) =>
    Number(text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => SUPERSCRIPTS.indexOf(d)));
  const add = (key, value) => (total[key] = (total[key] || 0) + value);
  for (const term of side.replace(/\((s|l|g|aq)\)/g, "").split(" + ")) {
    let [, times, formula, size, sign] = /^(\d*)(.+?)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻]?)$/.exec(
      term.trim(),
    );
    times = Number(times || 1);
    if (sign) add("charge", times * digits(size || "¹") * (sign === "⁺" ? 1 : -1));
    if (formula === "e") continue;
    formula = formula.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (d) => "₀₁₂₃₄₅₆₇₈₉".indexOf(d));
    formula = formula.replace(/\(([^)]+)\)(\d+)/g, (_, group, n) =>
      group.repeat(Number(n)),
    );
    for (const [, atom, n] of formula.matchAll(/([A-Z][a-z]?)(\d*)/g))
      add(atom, times * Number(n || 1));
  }
  return Object.fromEntries(Object.entries(total).sort());
}

test("equations in Chemistry Unit 4 explanations balance in atoms and charge", async () => {
  const equations = [
    "CH₄ + 2O₂ → CO₂ + 2H₂O",
    "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    "4Al + 3O₂ → 2Al₂O₃",
    "Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)",
    "Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)",
    "2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu",
    "HC₂H₃O₂ + OH⁻ → C₂H₃O₂⁻ + H₂O",
    "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
    "NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O",
    "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O",
    "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O",
  ];
  let text = "";
  for (let topic = 1; topic <= 9; topic += 1) {
    text += JSON.stringify(await generated(`chem/banks/chem-4-${topic}.json`));
    text += JSON.stringify(await generated(`chem/topics/chem-4-${topic}.json`));
  }
  for (const equation of equations) {
    assert.ok(text.includes(equation), equation);
    const [left, right] = equation.split(/ → /).map(countSide);
    assert.deepEqual(left, right, equation);
  }
  assert.equal(countSide("Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺").charge, 24);
});

test("AP Chemistry Unit 4 has all nine CED topics in order", async () => {
  const unit = await generated("chem/units/chem-4.json");
  assert.deepEqual(
    unit.topics.map((topic) => topic.code),
    Array.from({ length: 9 }, (_, index) => `4.${index + 1}`),
  );
  assert.ok(unit.topics.every((topic) => topic.status === "ready"));
});
