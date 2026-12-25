import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "How to differentiate two functions multiplied together, from formulas, tables, and graphs.",
  minutes: 9,
  learningGoals: [
    "FUN-3.B Calculate derivatives of products and quotients of differentiable functions.",
  ],
  bigIdea:
    "When both factors change, the product changes for two reasons, so its derivative has two terms.",
  context:
    "Topic 2.6 warned that products do not split like sums. Here is the rule that works.",
  sections: [
    section(
      "the-rule",
      "Take turns differentiating.",
      [
        "If f and g are differentiable, then d/dx [f(x)g(x)] = f′(x)g(x) + f(x)g′(x). Differentiate one factor and keep the other, then switch, and add.",
        "Think of a rectangle with sides f and g. If both sides grow a little, the area gains one strip along each side. One strip is (change in f)·g, and the other is f·(change in g). The small corner where they meet is too small to matter in the limit.",
        order(
          "Differentiate y = x² sin x",
          "Put the steps in order.",
          [
            "Name the factors: f = x² and g = sin x",
            "Find both derivatives: f′ = 2x and g′ = cos x",
            "Write the rule: f′g + fg′",
            "Substitute: y′ = 2x sin x + x² cos x",
          ],
          "Writing the four pieces first makes it hard to lose a term.",
        ),
        [
          "Not the product of the derivatives",
          "(fg)′ is not f′g′. Test it on x · x = x². The derivative is 2x, but 1 · 1 = 1.",
        ],
        "Factoring helps when you need zeros. For y = x·eˣ, y′ = eˣ + x·eˣ = eˣ(1 + x). Since eˣ is never 0, the only horizontal tangent is at x = −1.",
      ],
      "(fg)′ = f′g + fg′.",
    ),
    section(
      "tables-and-graphs",
      "Use the rule without formulas.",
      [
        table(
          "Values of f, g, and their derivatives (practice data)",
          ["x", "f(x)", "f′(x)", "g(x)", "g′(x)"],
          [
            ["1", "4", "3", "2", "−1"],
            ["2", "7", "2", "1", "−2"],
          ],
        ),
        "Let p(x) = f(x)g(x). Then p′(1) = f′(1)g(1) + f(1)g′(1) = (3)(2) + (4)(−1) = 2.",
        "From a graph, read heights for f and g, and read slopes for f′ and g′.",
        graph(
          "Two linear graphs",
          "The line f passes through (0, 1) and (4, 3). The line g passes through (0, 5) and (4, 1).",
          [-1, 6],
          [-1, 6],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "0.5x + 1", label: "f", labelAt: 5, labelPosition: "n" },
              {
                expr: "5 - x",
                color: 2,
                dashed: true,
                label: "g",
                labelAt: 0.6,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "At x = 2, f(2) = 2 and g(2) = 3, with slopes 1/2 and −1. So (fg)′(2) = (1/2)(3) + (2)(−1) = −1/2.",
      ],
      "Heights are values and slopes are derivatives. Use two of each.",
    ),
  ],
  terms: {
    "Product rule": "(fg)′ = f′g + fg′ for differentiable functions f and g.",
    Factor: "One of the expressions being multiplied.",
  },
  connections: [
    {
      type: "Strategy",
      title: "Sometimes you can skip the rule",
      body: "If expanding is quick, expand. x²(x + 3) = x³ + 3x² has derivative 3x² + 6x. The product rule gives the same result: 2x(x + 3) + x². Doing both is a good check.",
      transferQuestion: "Differentiate y = x³ ln x.",
      feedback: "y′ = 3x² ln x + x³ · (1/x) = 3x² ln x + x².",
    },
  ],
  sourceIds: ["khan-2", "fiveable-2", "albert-2"],
});
