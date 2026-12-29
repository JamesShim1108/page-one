import assert from "node:assert/strict";
import test from "node:test";

import { parseNotation } from "../docs/app/math/notation.js";
import { bookText, curlQuotes } from "../docs/app/typography.js";
import { validateGraph } from "../scripts/lib/validate-graph.mjs";
import { graphModel, sumShapes } from "../docs/app/graph/render.js";

test("integrals, sums, and limits are split from the text around them", () => {
  const parts = parseNotation("So ∫[0, π/2] cos x dx = 1.");
  assert.equal(parts[0], "So ");
  assert.deepEqual([parts[1].low, parts[1].high], ["0", "π/2"]);
  assert.equal(parts[1].spoken, "the integral from 0 to π/2 of ");
  assert.equal(parts[2], "cos x dx = 1.");
  const [limit, sum] = parseNotation("lim[n → ∞] Σ[k = 1, n] k");
  assert.equal(limit.spoken, "the limit as n approaches ∞ of ");
  assert.equal(sum.spoken, "the sum from k equals 1 to n of ");
});

test("text without limits is left alone", () => {
  for (const text of ["∫ 2x dx = x² + C", "the interval [0, 2]", "∫[0] x dx", ""])
    assert.deepEqual(
      parseNotation(text).filter((part) => typeof part !== "string"),
      [],
    );
});

const block = {
  type: "graph",
  caption: "A curve with a shaded region",
  alt: "A parabola used by the automated tests.",
  window: { x: [-1, 4], y: [-1, 10] },
  functions: [{ expr: "x^2" }],
};

test("a graph can shade a region and draw a Riemann sum", () => {
  const area = (rule) => {
    const [sum] = graphModel({
      ...block,
      rectangles: [{ expr: "x^2", from: 0, to: 3, count: 3, rule }],
    }).rectangles;
    return sumShapes(sum).reduce(
      (total, [[a], [, left], [b, right]]) => total + ((left + right) / 2) * (b - a),
      0,
    );
  };
  assert.equal(area("left"), 5);
  assert.equal(area("right"), 14);
  assert.equal(area("trapezoid"), 9.5);
  assert.equal(area("midpoint"), 8.75);
  validateGraph({ ...block, regions: [{ expr: "x^2", from: 0, to: 2 }] }, "test");
  assert.throws(
    () => validateGraph({ ...block, regions: [{ expr: "x^2", from: 2, to: 0 }] }, "test"),
    /from must be less than to/,
  );
  assert.throws(
    () =>
      validateGraph(
        {
          ...block,
          rectangles: [{ expr: "x^2", from: 0, to: 2, count: 4, rule: "middle" }],
        },
        "test",
      ),
    /rule must be/,
  );
});

test("typed quotes and dashes are shown as a printed book would show them", () => {
  assert.equal(bookText('"Broken!" she said--"broken."'), "“Broken!” she said—“broken.”");
  assert.equal(
    bookText("Miss A.'s dogs, off th' meshes"),
    "Miss A.’s dogs, off th’ meshes",
  );
  assert.equal(bookText("'Tis late, 'he said'"), "’Tis late, ‘he said’");
  assert.equal(
    bookText("“Already curly” isn’t changed"),
    "“Already curly” isn’t changed",
  );
  const typed = "He said, \"It isn't ('so').\"";
  assert.equal(curlQuotes(typed).length, typed.length);
  assert.equal(curlQuotes(typed), "He said, “It isn’t (‘so’).”");
});
