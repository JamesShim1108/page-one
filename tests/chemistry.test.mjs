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
};
const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function firstNumber(text) {
  const plain = text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (digit) => SUPERSCRIPTS.indexOf(digit));
  const power = /^([\d.]+) × 10(\d+)/.exec(plain);
  return power ? Number(power[1]) * 10 ** Number(power[2]) : Number.parseFloat(plain);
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
