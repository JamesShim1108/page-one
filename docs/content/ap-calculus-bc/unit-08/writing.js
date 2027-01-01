// The two AB questions, and one that uses BC-only topics.
import { writingQuizzes as shared } from "../../ap-calculus-ab/unit-08/writing.js";
import { fromAB } from "../from-ab.js";
import { frq } from "../kit.js";

export const writingQuizzes = [
  ...fromAB(shared),
  frq(8, 3, {
    title: "A curve, a horn, and a line",
    headline:
      "Find an arc length, the volume of an unbounded solid, and a function from its arc length.",
    kind: "Arc length and an improper volume, BC only",
    prompt:
      "The three parts of this question are about different functions. Show the work that leads to each answer.",
    parts: [
      {
        id: "a",
        ask: "Let f(x) = (1/3)(x² + 2)^(3/2). Find the length of the graph of f from x = 0 to x = 3.",
        points: [
          ["Derivative", "Earn the point for f′(x) = x√(x² + 2)."],
          ["Integrand", "Earn the point for √(1 + x²(x² + 2)) = x² + 1."],
          ["Answer", "Earn the point for 12."],
        ],
        answer:
          "f′(x) = (1/2)(x² + 2)^(1/2)(2x) = x√(x² + 2). Then 1 + (f′(x))² = 1 + x⁴ + 2x² = (x² + 1)². The length is ∫[0, 3] (x² + 1) dx = 9 + 3 = 12.",
        review: ["8.13", "compute", "The ones that you can do by hand"],
      },
      {
        id: "b",
        ask: "The region under the graph of y = 1/(x + 1) and above the x-axis, for x ≥ 0, is revolved about the x-axis. Find the volume of the solid, or show that it is not finite.",
        points: [
          [
            "Integral",
            "Earn the point for π times the integral of 1/(x + 1)² from 0 to infinity, written as a limit.",
          ],
          ["Antiderivative", "Earn the point for −1/(x + 1)."],
          ["Answer", "Earn the point for π."],
        ],
        answer:
          "Volume = lim(b→∞) π ∫[0, b] 1/(x + 1)² dx = lim(b→∞) π(−1/(b + 1) + 1) = π.",
        review: ["8.9", "radius", "Circles, all the way along"],
      },
      {
        id: "c",
        ask: "A differentiable function g is decreasing, and g(0) = 1. For every x > 0, the length of the graph of g from 0 to x is 5x/4. Find g(x).",
        points: [
          ["Equation for g′", "Earn the point for √(1 + (g′(x))²) = 5/4."],
          [
            "Value of g′",
            "Earn the point for g′(x) = −3/4, with the negative sign because g is decreasing.",
          ],
          ["Answer", "Earn the point for g(x) = 1 − 3x/4."],
        ],
        answer:
          "The length is ∫[0, x] √(1 + (g′(t))²) dt = 5x/4. Differentiating both sides gives √(1 + (g′(x))²) = 5/4, so (g′(x))² = 25/16 − 1 = 9/16. Since g is decreasing, g′(x) = −3/4. With g(0) = 1, g(x) = 1 − 3x/4.",
        review: ["8.13", "formula", "Pythagoras, many times"],
      },
    ],
    alternate:
      "In (c), you can also state that a graph whose length grows at a constant rate, with a slope that never changes sign, has a constant slope, and use a right triangle with sides 3, 4, and 5.",
    errors: [
      "Squaring f in place of f′ in part (a).",
      "Using infinity as if it were a number in part (b). Write a limit.",
      "Giving g′(x) = 3/4. The question says that g is decreasing.",
      "Stopping at g′ in part (c).",
    ],
  }),
];
