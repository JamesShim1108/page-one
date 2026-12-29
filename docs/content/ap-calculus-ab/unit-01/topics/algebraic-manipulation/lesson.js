import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "What to do with 0/0: factor and cancel, multiply by a conjugate, combine fractions, or use an identity.",
  minutes: 11,
  learningGoals: [
    "LIM-1.E Determine the limits of functions using equivalent expressions for the function or the squeeze theorem.",
  ],
  bigIdea:
    "If two expressions agree everywhere except at c, they have the same limit at c. So replace a difficult expression with a simpler one that agrees with it near c.",
  context:
    "Topic 1.5 ended with a warning: 0/0 is not an answer. This topic shows what to do next.",
  sections: [
    section(
      "factor-and-cancel",
      "Factor and cancel.",
      [
        "Consider lim x→3 (x² − 9)/(x² − x − 6). Substitution gives 0/0. When a polynomial is 0 at x = 3, it has a factor of x − 3, so factor both.",
        {
          type: "list",
          ordered: true,
          items: [
            "Write the fraction as ((x − 3)(x + 3))/((x − 3)(x + 2)).",
            "Cancel x − 3. This is allowed because x is near 3 but never equal to it.",
            "Substitute into what is left: (3 + 3)/(3 + 2) = 6/5.",
          ],
        },
        graph(
          "Graph of f(x) = (x² − 9)/(x² − x − 6)",
          "A curve that passes through an open circle at (3, 1.2) and has a vertical asymptote at x = −2.",
          [-6, 8],
          [-4, 6],
          {
            ticks: { x: 2, y: 2 },
            functions: [{ expr: "(x^2 - 9)/(x^2 - x - 6)", label: "f" }],
            asymptotes: [{ x: -2 }],
            points: [{ at: [3, 1.2], open: true }],
          },
        ),
        "The canceled factor leaves a hole at x = 3. The factor that did not cancel, x + 2, gives a vertical asymptote at x = −2.",
      ],
      "If substitution gives 0/0 in a rational function, a common factor is hiding. Factor, cancel, and substitute.",
    ),
    section(
      "conjugates",
      "Multiply by a conjugate.",
      [
        "With a square root, multiply the numerator and denominator by the conjugate, which is the same two terms with the opposite sign between them.",
        "For lim x→0 (√(x + 4) − 2)/x, multiply by (√(x + 4) + 2)/(√(x + 4) + 2). The numerator becomes (x + 4) − 4 = x. That leaves x/(x(√(x + 4) + 2)), which simplifies to 1/(√(x + 4) + 2). The limit is 1/4.",
        [
          "Leave the other part alone",
          "Multiply out the conjugate pair, but keep the rest factored. You are waiting for an x to cancel.",
        ],
        order(
          "A conjugate limit",
          "Put the steps for lim x→9 (√x − 3)/(x − 9) in order.",
          [
            "Substitute 9 and get 0/0",
            "Multiply the top and bottom by √x + 3",
            "Simplify the numerator to x − 9",
            "Cancel x − 9 to get 1/(√x + 3)",
            "Substitute 9 to get 1/6",
          ],
          "Substitution comes first, to show that work is needed, and last, to finish.",
        ),
      ],
      "A conjugate turns a difference with a square root into a difference without one, and then something cancels.",
    ),
    section(
      "other-rewrites",
      "Combine fractions, or use an identity.",
      [
        "For fractions inside a fraction, find a common denominator. In lim x→0 (1/(x + 2) − 1/2)/x, the numerator is (2 − (x + 2))/(2(x + 2)) = −x/(2(x + 2)). Dividing by x leaves −1/(2(x + 2)), so the limit is −1/4.",
        "For trigonometric functions, rewrite with an identity. In lim x→0 sin(2x)/sin x, use sin(2x) = 2 sin x cos x. After sin x cancels, the limit is 2 cos 0 = 2.",
        table(
          "Which rewrite?",
          ["What you see with 0/0", "Try"],
          [
            ["Polynomials on top and bottom", "Factor and cancel"],
            ["A square root plus or minus a term", "Conjugate"],
            ["Small fractions inside a big one", "Common denominator"],
            ["Trigonometric functions", "An identity, or a known limit from Topic 1.8"],
          ],
        ),
      ],
      "Every method has one goal: make the factor that causes 0/0 cancel.",
    ),
  ],
  terms: {
    Conjugate:
      "An expression with the same two terms and the opposite sign between them, such as √x + 3 and √x − 3.",
    "Equivalent expression": "An expression equal to another wherever both are defined.",
    "Removable factor":
      "A common factor in the numerator and denominator that produces 0/0 and can be canceled.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Every derivative starts as 0/0",
      body: "In Unit 2 you find derivatives with the limit of (f(x + h) − f(x))/h as h→0. It always starts as 0/0, so you will use these rewrites again.",
      transferQuestion: "What is lim h→0 ((5 + h)² − 25)/h?",
      feedback:
        "Expand the numerator to 10h + h². Dividing by h gives 10 + h, which approaches 10.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
