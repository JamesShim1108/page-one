import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.15", {
  summary:
    "How to determine the limits of a function at infinity, and how to identify the dominant term.",
  minutes: 10,
  learningGoals: [
    "LIM-2.D Interpret the behavior of functions using limits involving infinity.",
  ],
  bigIdea:
    "For very large x, only the fastest-growing terms matter. Compare them, and you know the end behavior.",
  context:
    "Topic 1.14 had infinite outputs. This topic has infinite inputs, and it gives horizontal asymptotes.",
  sections: [
    section(
      "horizontal-asymptotes",
      "Limits at infinity give horizontal asymptotes.",
      [
        "If lim x→∞ f(x) = L or lim x→−∞ f(x) = L, then the line y = L is a horizontal asymptote of f.",
        "The starting point is that lim x→∞ 1/x = 0. The same is true of 1/x², 1/x³, and so on.",
        "A graph can cross its horizontal asymptote. The asymptote describes the far ends and not the middle.",
        graph(
          "Graph of f(x) = (3x² − 2x)/(x² + 1)",
          "A curve that dips below the x-axis near 0, rises above y = 3 on the left, and approaches y = 3 on both ends.",
          [-12, 12],
          [-2, 6],
          {
            ticks: { x: 3, y: 1 },
            functions: [{ expr: "(3x^2 - 2x)/(x^2 + 1)", label: "f" }],
            asymptotes: [{ y: 3 }],
          },
        ),
      ],
      "A finite limit as x→∞ or x→−∞ gives a horizontal asymptote.",
    ),
    section(
      "rational-functions",
      "For rational functions, compare the degrees.",
      [
        "Divide every term by the highest power of x in the denominator. For (3x² − 2x)/(x² + 1), dividing by x² gives (3 − 2/x)/(1 + 1/x²), which approaches 3/1 = 3.",
        table(
          "The shortcut",
          ["Compare degrees", "Limit as x→∞"],
          [
            ["Top is lower", "0"],
            ["Degrees are equal", "Ratio of the leading coefficients"],
            ["Top is higher", "∞ or −∞, so there is no horizontal asymptote"],
          ],
        ),
        [
          "Square roots need care",
          "√(x²) = |x|. For x > 0 that is x, but for x < 0 it is −x. So (√(4x² + 1))/x approaches 2 as x→∞ and −2 as x→−∞. A function can have two horizontal asymptotes.",
        ],
      ],
      "Lower over higher gives 0. Equal degrees give the ratio of the leading coefficients.",
    ),
    section(
      "growth",
      "Exponentials beat powers, and powers beat logarithms.",
      [
        "As x→∞, eˣ eventually grows faster than any power of x, and any positive power of x grows faster than ln x.",
        order(
          "Slowest to fastest",
          "For large x, rank these from slowest growth to fastest.",
          ["ln x", "√x", "x", "x³", "eˣ"],
          "Logarithms are slowest, and then powers in order of their exponents, and then exponentials.",
        ),
        "So lim x→∞ (ln x)/x = 0, lim x→∞ x³/eˣ = 0, and lim x→∞ eˣ/x³ = ∞.",
        sort(
          "Find the limit as x→∞",
          "Compare how fast the top and the bottom grow.",
          ["0", "A nonzero number", "∞"],
          [
            ["(5x + 1)/(x² − 3)", 0, "The bottom has the higher degree."],
            [
              "(4x³ + x)/(2x³ − 7)",
              1,
              "The degrees are equal, and the limit is 4/2 = 2.",
            ],
            ["eˣ/x¹⁰", 2, "An exponential outgrows every power."],
            ["(ln x)/√x", 0, "A power outgrows a logarithm."],
            ["(x² + 1)/(3x)", 2, "The top has the higher degree."],
          ],
        ),
      ],
      "To compare two functions, look at the limit of their ratio.",
    ),
  ],
  terms: {
    "Limit at infinity":
      "The value that a function approaches as x increases or decreases without bound.",
    "Horizontal asymptote": "A line y = L where f(x) approaches L as x→∞ or x→−∞.",
    "End behavior": "What a function does as x→∞ and as x→−∞.",
    "Relative growth": "How the sizes of two functions compare for very large inputs.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "A second method is coming",
      body: "Unit 4 introduces L’Hospital’s Rule, which handles forms like ∞/∞ with derivatives. The comparisons here will still be faster for most problems.",
      transferQuestion:
        "A drug’s concentration t hours after a dose is C(t) = 6t/(t² + 4). What happens to it in the long run?",
      feedback:
        "The bottom has the higher degree, so lim t→∞ C(t) = 0. In the long run, the drug leaves the body.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
