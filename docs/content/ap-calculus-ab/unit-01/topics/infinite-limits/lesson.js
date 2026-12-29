import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("1.14", {
  summary:
    "How to describe unbounded behavior near a vertical asymptote with one-sided limits.",
  minutes: 8,
  learningGoals: [
    "LIM-2.D Interpret the behavior of functions using limits involving infinity.",
  ],
  bigIdea:
    "Writing lim x→c⁺ f(x) = ∞ does not give the limit a value. It describes how the limit fails: the outputs grow without bound.",
  context:
    "You know that a leftover factor in the denominator gives a vertical asymptote. Now you will say what happens on each side.",
  sections: [
    section(
      "notation",
      "Infinity describes and does not count.",
      [
        "If f(x) grows larger than any number as x approaches c from the right, write lim x→c⁺ f(x) = ∞. If it falls below every number, write −∞.",
        "Infinity is not a real number, so these limits do not exist as real numbers. The notation says why.",
        "The line x = c is a vertical asymptote of f if at least one of the one-sided limits at c is ∞ or −∞.",
        graph(
          "Graph of f(x) = 1/(x − 2)",
          "Two branches with a vertical asymptote at x = 2. The left branch falls without bound, and the right branch rises without bound.",
          [-3, 7],
          [-6, 6],
          {
            ticks: { x: 1, y: 2 },
            functions: [{ expr: "1/(x - 2)", label: "f" }],
            asymptotes: [{ x: 2 }],
          },
        ),
        "Here lim x→2⁻ f(x) = −∞ and lim x→2⁺ f(x) = ∞. The two sides go opposite ways.",
      ],
      "∞ and −∞ describe unbounded behavior. One infinite one-sided limit is enough for a vertical asymptote.",
    ),
    section(
      "sign-analysis",
      "Use signs to find the direction.",
      [
        "When substitution gives a nonzero number over 0, the size of the fraction grows without bound. Only the sign is left to find.",
        "For lim x→3⁻ (x + 1)/(x − 3), imagine x = 2.99. The numerator is near 4 and positive. The denominator is −0.01, small and negative. So the fraction is large and negative, and the limit is −∞.",
        order(
          "Find an infinite limit",
          "Put the steps in order.",
          [
            "Factor and cancel anything in common",
            "Substitute, and see a nonzero number over 0",
            "Choose an input just to the correct side of c",
            "Find the sign of each factor there",
            "Combine the signs and write ∞ or −∞",
          ],
          "Cancel first. Otherwise you might report an asymptote where there is only a hole.",
        ),
        sort(
          "Which direction?",
          "Find each one-sided limit.",
          ["∞", "−∞"],
          [
            [
              "lim x→0⁺ 1/x",
              0,
              "A small positive denominator gives a large positive result.",
            ],
            [
              "lim x→0⁻ 1/x",
              1,
              "A small negative denominator gives a large negative result.",
            ],
            ["lim x→5⁻ 1/(x − 5)²", 0, "A square is positive on both sides."],
            [
              "lim x→1⁺ −3/(x − 1)",
              1,
              "The numerator is negative and the denominator is positive.",
            ],
            [
              "lim x→0⁺ ln x",
              1,
              "The logarithm falls without bound as x approaches 0 from the right.",
            ],
          ],
        ),
        [
          "Check both sides",
          "An odd power of x − c in the denominator changes sign at c, so the sides go opposite ways. An even power keeps its sign, so they go the same way.",
        ],
      ],
      "The size is unbounded, and the signs of the factors give the direction.",
    ),
  ],
  terms: {
    "Infinite limit":
      "A description of outputs that grow without bound, written with ∞ or −∞.",
    "Vertical asymptote":
      "A line x = c where at least one one-sided limit of the function is ∞ or −∞.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Justify an asymptote with a limit",
      body: "To justify that x = c is a vertical asymptote, write a one-sided limit equal to ∞ or −∞. “The denominator is 0” is not enough, because it is also true at a hole.",
      transferQuestion:
        "Justify that x = 4 is a vertical asymptote of f(x) = (x + 2)/(x − 4).",
      feedback:
        "lim x→4⁺ (x + 2)/(x − 4) = ∞, because the numerator approaches 6 and the denominator approaches 0 through positive values.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
