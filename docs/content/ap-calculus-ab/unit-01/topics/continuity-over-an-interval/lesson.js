import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.12", {
  summary:
    "How to tell where a function is continuous, using families of functions and their domains.",
  minutes: 7,
  learningGoals: ["LIM-2.B Determine intervals over which a function is continuous."],
  bigIdea:
    "You do not have to check every point. Familiar functions are continuous everywhere in their domains, so look for the points that are left out.",
  context: "Topic 1.11 tested one point at a time. This topic handles whole intervals.",
  sections: [
    section(
      "families",
      "Familiar functions are continuous on their domains.",
      [
        "A function is continuous on an interval if it is continuous at every point in the interval.",
        table(
          "Where common functions are continuous",
          ["Type", "Continuous", "Example"],
          [
            ["Polynomial", "Everywhere", "x³ − 5x"],
            ["Rational", "Where the denominator is not 0", "1/(x − 2), for x ≠ 2"],
            ["Even root", "Where the inside is not negative", "√(x − 3), for x ≥ 3"],
            ["Exponential", "Everywhere", "eˣ"],
            ["Logarithmic", "Where the inside is positive", "ln x, for x > 0"],
            ["Sine and cosine", "Everywhere", "sin x"],
            [
              "Tangent",
              "Where cos x ≠ 0",
              "tan x, for x ≠ π/2 + kπ, where k is an integer",
            ],
          ],
        ),
        "Sums, differences, products, and composites of continuous functions are continuous wherever they are defined. So are quotients, wherever the denominator is not 0.",
        "For f(x) = ln(x − 1)/(x − 4), the logarithm needs x > 1, and the denominator needs x ≠ 4. So f is continuous on (1, 4) and on (4, ∞).",
      ],
      "Find the domain, and you have found where a familiar function is continuous.",
    ),
    section(
      "endpoints",
      "At an endpoint, check only one side.",
      [
        "For a closed interval [a, b], f must be continuous at every point inside. At the ends, use one-sided limits: lim x→a⁺ f(x) = f(a) and lim x→b⁻ f(x) = f(b).",
        graph(
          "f(x) = √(4 − x²) on [−2, 2]",
          "The upper half of a circle with radius 2, from (−2, 0) to (2, 0).",
          [-3, 3],
          [-1, 3],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              {
                expr: "sqrt(4 - x^2)",
                domain: [-2, 2],
                endpoints: ["closed", "closed"],
                label: "f",
                labelAt: 1.2,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "The function √(4 − x²) is continuous on [−2, 2]. It is not defined to the left of −2, so there is no left-hand limit to check there.",
        "A piecewise function may be continuous inside each piece and still break at a boundary, so check every boundary.",
        sort(
          "Continuous on [0, 5]?",
          "Decide whether each function is continuous on the whole closed interval.",
          ["Continuous on [0, 5]", "Not continuous on [0, 5]"],
          [
            ["x² − 6", 0, "Polynomials are continuous everywhere."],
            ["1/(x − 3)", 1, "It is undefined at 3, which is inside the interval."],
            [
              "1/(x + 3)",
              0,
              "It is undefined only at −3, which is outside the interval.",
            ],
            ["ln x", 1, "It is undefined at 0, an endpoint of the interval."],
            ["√x", 0, "It is defined for x ≥ 0, and at 0 only the right side is needed."],
          ],
        ),
      ],
      "Closed intervals need one-sided continuity at each end. Check every boundary of a piecewise function.",
    ),
  ],
  terms: {
    "Continuous on an interval":
      "Continuous at every point of the interval, using one-sided limits at included endpoints.",
    Domain: "The set of inputs for which a function is defined.",
  },
  connections: [
    {
      type: "Link",
      title: "Why the interval matters",
      body: "The theorems you will use need continuity on a specific closed interval. A break outside that interval does no harm.",
      transferQuestion:
        "Can you use a theorem that needs continuity on [1, 2] with f(x) = 1/x?",
      feedback: "Yes. The only break is at x = 0, which is not in [1, 2].",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
