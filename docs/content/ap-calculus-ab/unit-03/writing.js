// Free-response practice in the AP Calculus format. Keys are checked in tests/frq.test.mjs.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "A tilted ellipse",
    headline: "Differentiate a curve implicitly, and find its tangent lines.",
    kind: "Implicit differentiation",
    prompt: "Consider the curve given by the equation x² − xy + y² = 12.",
    blocks: [
      {
        type: "graph",
        caption: "The curve x² − xy + y² = 12",
        alt: "An ellipse centered at the origin and stretched along the line y = x. It passes through (4, 4), (−4, −4), (2, −2), and (−2, 2).",
        window: { x: [-6, 6], y: [-6, 6] },
        ticks: { x: 2, y: 2 },
        height: 432,
        functions: [
          { expr: "(x + sqrt(48 - 3x^2))/2", domain: [-4, 4] },
          { expr: "(x - sqrt(48 - 3x^2))/2", domain: [-4, 4] },
        ],
        points: [{ at: [2, -2], label: "(2, −2)", position: "se" }],
      },
    ],
    parts: [
      {
        id: "a",
        ask: "Show that dy/dx = (y − 2x)/(2y − x).",
        points: [
          [
            "Implicit differentiation",
            "Earn the point for 2x − y − x · dy/dx + 2y · dy/dx = 0, with the product rule used on xy.",
          ],
          [
            "Verification",
            "Earn the point for collecting the terms with dy/dx and reaching the given expression with no gaps.",
          ],
        ],
        answer:
          "Differentiate both sides: 2x − (y + x · dy/dx) + 2y · dy/dx = 0. Collect the terms with dy/dx: (2y − x) · dy/dx = y − 2x. Divide: dy/dx = (y − 2x)/(2y − x).",
        review: ["3.2", "the-method", "Implicit differentiation"],
      },
      {
        id: "b",
        ask: "Write an equation for the line tangent to the curve at the point (2, −2).",
        points: [
          ["Slope", "Earn the point for (−2 − 4)/(−4 − 2) = 1."],
          [
            "Equation",
            "Earn the point for y + 2 = 1(x − 2), or an equivalent equation such as y = x − 4.",
          ],
        ],
        answer:
          "At (2, −2), dy/dx = (−2 − 4)/(−4 − 2) = 1. The tangent line is y + 2 = x − 2, or y = x − 4.",
        review: ["3.2", "tangent-lines", "Tangent lines to a curve"],
      },
      {
        id: "c",
        ask: "Find the coordinates of all points on the curve at which the tangent line is horizontal. Show the work that leads to your answer.",
        points: [
          ["Condition", "Earn the point for setting y − 2x = 0, or y = 2x."],
          [
            "Substitution",
            "Earn the point for substituting into the equation of the curve to get 3x² = 12.",
          ],
          ["Both points", "Earn the point for (2, 4) and (−2, −4)."],
        ],
        answer:
          "The tangent line is horizontal where y − 2x = 0 and 2y − x ≠ 0. Substitute y = 2x: x² − 2x² + 4x² = 12, so 3x² = 12 and x = ±2. The points are (2, 4) and (−2, −4). At these points 2y − x is 6 and −6, so the slope is 0.",
        review: ["3.2", "tangent-lines", "Horizontal tangents"],
      },
      {
        id: "d",
        ask: "Let y = f(x) be the part of the curve near the point (2, −2), and let g(x) = e^(2f(x) + 4). Find g′(2).",
        points: [
          ["Chain rule", "Earn the point for g′(x) = e^(2f(x) + 4) · 2f′(x)."],
          ["Answer", "Earn the point for g′(2) = 2, using f(2) = −2 and f′(2) = 1."],
        ],
        answer:
          "g′(x) = e^(2f(x) + 4) · 2f′(x). Since f(2) = −2 and f′(2) = 1, g′(2) = e⁰ · 2(1) = 2.",
        review: ["3.1", "tables-and-layers", "The chain rule with layers"],
      },
    ],
    alternate:
      "In (a), you can multiply both sides by −1 first, which gives (2x − y)/(x − 2y). This is the same expression. Show the step that turns it into the form given.",
    errors: [
      "Differentiating xy as dy/dx, without the product rule.",
      "Forgetting to distribute the minus sign to both terms from xy.",
      "Stopping at x = 2 and x = −2 in part (c), without the y-coordinates.",
      "Leaving out the factor f′(x) in part (d).",
    ],
  }),
];
