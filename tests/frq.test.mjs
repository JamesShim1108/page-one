import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const load = async (course, unit) =>
  (await import(`../docs/content/${course}/unit-0${unit}/writing.js`)).writingQuizzes;
const near = (actual, expected, message, tolerance = 1e-3) =>
  assert.ok(Math.abs(actual - expected) < tolerance, `${message}: ${actual}`);
const slope = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const paragraph = (quiz, id) => {
  const index = quiz.responseFields.findIndex((field) => field.id === id);
  return quiz.modelResponse.split("\n\n")[index];
};
const says = (quiz, id, ...texts) => {
  for (const text of texts)
    assert.ok(paragraph(quiz, id).includes(text), `${quiz.id} (${id}) says ${text}`);
};

const COURSES = {
  "ap-calculus-ab": [1, 2, 3, 4],
  "ap-calculus-bc": [1, 2, 3, 4],
  "ap-chemistry": [1, 2, 3],
  "ap-environmental-science": [1, 2, 3],
  "ap-psychology": [1, 2, 3],
};

test("every kit free-response question is complete and labeled as original", async () => {
  for (const [course, units] of Object.entries(COURSES))
    for (const unit of units)
      for (const quiz of await load(course, unit)) {
        assert.match(quiz.note, /not an official AP question/);
        assert.equal(
          quiz.modelResponse.split("\n\n").length,
          quiz.responseFields.length,
          `${quiz.id} answers every part`,
        );
        for (const field of quiz.responseFields)
          assert.ok(
            quiz.rubric.some((row) => row.field === field.id),
            `${quiz.id} scores ${field.id}`,
          );
        const ids = quiz.rubric.map((row) => row.id);
        assert.equal(new Set(ids).size, ids.length);
      }
});

test("BC free-response questions carry BC identity", async () => {
  for (const unit of COURSES["ap-calculus-bc"])
    for (const quiz of await load("ap-calculus-bc", unit)) {
      assert.equal(quiz.courseId, "calcbc");
      assert.doesNotMatch(JSON.stringify(quiz), /calcab/);
    }
});

test("Calculus free-response keys match numerical work", async () => {
  const [one] = await load("ap-calculus-ab", 1);
  near(((3 - 1e-6) ** 2 - (3 - 1e-6) - 6) / -1e-6, 5, "limit from the left");
  says(one, "a", "is 3 + 2 = 5");
  near(2 * 3 - 1, 5, "k = 2 joins the pieces");
  says(one, "b", "k = 2");
  near((6e12 + 1e6) / (2e12 - 8), 3, "horizontal asymptote");
  says(one, "c", "y = 3", "26 at x = 2", "22 at x = −2");
  const h = (x) => x ** 3 + x - 5;
  assert.deepEqual([h(1), h(2)], [-3, 5]);

  const [two] = await load("ap-calculus-ab", 2);
  says(two, "a", `= ${(55 - 34) / 3} degrees`);
  near(
    slope((t) => 20 + 24 * Math.sqrt(t), 4),
    6,
    "G′(4)",
  );
  says(two, "c", "= 6 degrees");
  says(two, "d", `= ${55 + 5 * 6}.`);

  const [three] = await load("ap-calculus-ab", 3);
  const lower = (x) => (x - Math.sqrt(48 - 3 * x * x)) / 2;
  const upper = (x) => (x + Math.sqrt(48 - 3 * x * x)) / 2;
  near(lower(2), -2, "point on the curve");
  near(slope(lower, 2), 1, "tangent slope");
  near(slope(upper, 2), 0, "horizontal at (2, 4)");
  near(slope(lower, -2), 0, "horizontal at (−2, −4)");
  near(
    slope((x) => Math.exp(2 * lower(x) + 4), 2),
    2,
    "g′(2)",
  );
  says(three, "c", "(2, 4) and (−2, −4)");

  const [motion, sand] = await load("ap-calculus-ab", 4);
  const x = (t) => t ** 3 - 9 * t * t + 24 * t + 1;
  const v = (t) => slope(x, t);
  near(v(2), 0, "at rest at 2");
  near(v(4), 0, "at rest at 4");
  near(v(3.5), -2.25, "v(3.5)");
  near(slope(v, 3.5, 1e-3), 3, "a(3.5)", 1e-2);
  near((3 * 0.001 * (0.001 - 2)) / (2.001 ** 2 - 4), -1.5, "the limit", 1e-2);
  says(motion, "d", "−3/2");
  const height = (t) => Math.cbrt((3 * (12 * t + (Math.PI / 3) * 8)) / Math.PI);
  near(height(0), 2, "2 feet high");
  near(slope(height, 0), 3 / Math.PI, "dh/dt");
  near(
    slope((t) => Math.PI * height(t) ** 2, 0),
    12,
    "dA/dt",
  );
  near(2 + 0.3 / Math.PI, 2.095, "tangent line");
  assert.ok(2 + 0.3 / Math.PI > height(0.1), "overestimate");
  says(sand, "d", "2.095", "overestimate");
});

test("Chemistry and Environmental Science calculations are correct", async () => {
  const [oxide] = await load("ap-chemistry", 1);
  near(6.99 / 55.85, 0.125, "mol Fe");
  near(3.01 / 16, 0.188, "mol O");
  near((3.01 / 16 / (6.99 / 55.85)) * 2, 3, "O per 2 Fe", 0.02);
  near(
    53.94 * 0.058 + 55.93 * 0.918 + 56.94 * 0.021 + 57.93 * 0.003,
    55.84,
    "average mass",
    0.01,
  );
  says(oxide, "c", "= 55.84 amu");
  near(3.15 / 0.699, 4.51, "mass of compound", 0.005);
  near((4.51 / 5) * 100, 90.2, "purity", 0.05);
  says(oxide, "e", "90.2%");

  const [tank, purple] = await load("ap-chemistry", 3);
  near((1.25 * 0.08206 * 300) / 10, 3.08, "total pressure", 0.005);
  near((0.25 / 1.25) * 3.08, 0.616, "partial pressure");
  says(tank, "a3", "= 0.616 atm");
  near((0.001 * 100) / 0.02, 5, "volume of stock");
  near((0.96 / 2.4) * 0.001, 4e-4, "unknown", 1e-6);
  says(purple, "b", "4.0 × 10⁻⁴ M");

  const [jars] = await load("ap-environmental-science", 1);
  says(jars, "c1", `= ${8000 / 100} kcal`);
  const [forest] = await load("ap-environmental-science", 2);
  says(forest, "c1", `= ${1200 - 36 * 10} hectares`);
  says(forest, "c2", `= ${840 / 3.5} pairs`);
  says(forest, "c3", `= ${(360 / 1200) * 100}%`);
  const [people] = await load("ap-environmental-science", 3);
  const rate = (36 - 8) / 10;
  says(people, "b1", `= ${rate}% per year`);
  says(people, "b2", `= ${70 / rate} years`);
  says(people, "b3", `= ${12 * 2 ** (50 / (70 / rate))} million`);
  near(12 * 1.028 ** 50, 47.7, "compound growth", 0.05);
});
