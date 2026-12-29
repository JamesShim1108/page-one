import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How to differentiate a polynomial term by term, and how to find lines and horizontal tangents from it.",
  minutes: 9,
  learningGoals: ["FUN-3.A Calculate derivatives of familiar functions."],
  bigIdea:
    "Constants multiply through and sums split apart, so any polynomial can be differentiated one term at a time.",
  context:
    "The power rule handles xʳ alone. Four short rules let you use it on whole expressions.",
  sections: [
    section(
      "term-by-term",
      "Four rules for combining.",
      [
        table(
          "k is a constant, and f and g are differentiable",
          ["Rule", "In symbols"],
          [
            ["Constant", "d/dx [k] = 0"],
            ["Constant multiple", "d/dx [k·f(x)] = k·f′(x)"],
            ["Sum", "d/dx [f(x) + g(x)] = f′(x) + g′(x)"],
            ["Difference", "d/dx [f(x) − g(x)] = f′(x) − g′(x)"],
          ],
        ),
        "These come from the limit laws of Topic 1.5: a limit of a sum is the sum of the limits, and a constant factor can move outside.",
        "For f(x) = 4x³ − 5x + 9, differentiate each term: f′(x) = 12x² − 5. The 9 disappears, because moving a graph up does not change its slope.",
        graph(
          "Move the graph up and down",
          "The curve y = x³ − 3x + c with its tangent line at x = 1.5. A slider changes c. The slope of the tangent line stays the same.",
          [-3, 3],
          [-6, 7],
          {
            ticks: { x: 1, y: 2 },
            sliders: [{ name: "c", label: "c", min: -3, max: 3, step: 1, value: 0 }],
            functions: [
              { expr: "x^3 - 3x + c", label: "f", labelAt: -1, labelPosition: "n" },
              { expr: "3.75*(x - 1.5) - 1.125 + c", color: 2, dashed: true },
            ],
            points: [{ at: [1.5, "c - 1.125"], label: "slope 3.75", position: "se" }],
          },
        ),
        [
          "There is no matching rule for products",
          "Sums split, but products do not. (x²)(x³) = x⁵ has derivative 5x⁴, while (2x)(3x²) = 6x³. Until Topic 2.8, multiply out first.",
        ],
        "Expand or divide before differentiating when you can: (2x − 1)² = 4x² − 4x + 1, and (x³ + 2x)/x = x² + 2 for x ≠ 0.",
      ],
      "Differentiate each term, keep the coefficients, and drop the constants.",
    ),
    section(
      "lines-and-horizontal-tangents",
      "Put the derivative to work.",
      [
        "A horizontal tangent line has slope 0. To find where a graph has one, solve f′(x) = 0.",
        order(
          "Where does f(x) = x³ − 12x + 5 have horizontal tangents?",
          "Put the steps in order.",
          [
            "Differentiate: f′(x) = 3x² − 12",
            "Set the derivative equal to 0: 3x² − 12 = 0",
            "Solve: x² = 4",
            "Both roots count: x = −2 and x = 2",
            "Use f for the heights: f(−2) = 21 and f(2) = −11",
          ],
          "Use f′ to find the inputs and f to find the heights.",
        ),
        "For the tangent line at a given input, you need the same two facts as in Topic 2.2. For f(x) = 2x³ − x² + 4 at x = 1, f(1) = 5 and f′(1) = 6 − 2 = 4, so the line is y − 5 = 4(x − 1).",
      ],
      "f gives heights. f′ gives slopes.",
    ),
  ],
  terms: {
    "Constant multiple rule":
      "The derivative of a constant times a function is the constant times the derivative.",
    "Sum rule": "The derivative of a sum is the sum of the derivatives.",
    "Horizontal tangent": "A tangent line with slope 0, found where f′(x) = 0.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Rules work on tables too",
      body: "If f′(2) = 3 and g′(2) = −4, and h(x) = 2f(x) − 5g(x), then h′(2) = 2(3) − 5(−4) = 26. No formula for f or g is needed.",
      transferQuestion: "Differentiate y = 6√x − 8/x.",
      feedback: "Rewrite as 6x^(1/2) − 8x⁻¹. Then y′ = 3x^(−1/2) + 8x⁻² = 3/√x + 8/x².",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
