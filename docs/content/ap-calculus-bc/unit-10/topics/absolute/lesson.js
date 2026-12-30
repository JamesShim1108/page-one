import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("10.9", {
  summary:
    "How to determine whether a series converges absolutely, converges conditionally, or diverges.",
  minutes: 6,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea: "Test Σ |aₙ| first. If it converges, so does Σ aₙ, absolutely.",
  context:
    "The alternating harmonic series converges, but take away its minus signs, and it diverges. This topic gives that a name.",
  sections: [
    section(
      "three",
      "Three possible answers",
      [
        table(
          "Three kinds of series",
          ["Kind", "Σ |aₙ|", "Σ aₙ"],
          [
            ["Absolutely convergent", "converges", "converges"],
            ["Conditionally convergent", "diverges", "converges"],
            ["Divergent", "diverges", "diverges"],
          ],
        ),
        "If Σ |aₙ| converges, then Σ aₙ must converge too, because the signs can only make the total smaller. The other direction does not work.",
      ],
      "Absolute is the stronger one.",
    ),
    section(
      "steps",
      "Two questions, in order",
      [
        order(
          "Classify Σ (−1)ⁿ/√n",
          "Put the steps in order.",
          [
            "Take away the signs: Σ 1/√n.",
            "It is a p-series with p = 1/2, so it diverges.",
            "So the series does not converge absolutely.",
            "Go back to the signs: 1/√n decreases to 0, so Σ (−1)ⁿ/√n converges.",
            "Conclude: it converges conditionally.",
          ],
          "If the first series had converged, you could have stopped at once.",
        ),
        sort(
          "Which kind is it?",
          "Test the series without its signs first.",
          ["Absolutely convergent", "Conditionally convergent", "Divergent"],
          [
            ["Σ (−1)ⁿ/n³", 0, "Σ 1/n³ converges."],
            [
              "Σ (−1)ⁿ/(n + 1)",
              1,
              "Σ 1/(n + 1) diverges, but the alternating series converges.",
            ],
            ["Σ (−1)ⁿ · n/(n + 2)", 2, "The sizes of the terms go to 1."],
            ["Σ (−2/5)ⁿ", 0, "Σ (2/5)ⁿ is geometric and converges."],
          ],
        ),
        [
          "The word is on the exam",
          "If a question says “converges absolutely, converges conditionally, or diverges,” one test is usually not enough. Say what both series do.",
        ],
      ],
      "Without signs first, and then with them.",
    ),
    section(
      "rearrange",
      "Can you change the order?",
      [
        "You can add three numbers in any order. With infinitely many, be careful. If a series converges absolutely, you can regroup or rearrange its terms, and the sum stays the same.",
        "For a conditionally convergent series, this is not true. Its sum depends on the order, because it depends on how the signs cancel.",
      ],
      "Absolute convergence lets you rearrange.",
    ),
  ],
  terms: {
    "Absolute convergence": "When Σ |aₙ| converges. Then Σ aₙ converges too.",
    "Conditional convergence": "When Σ aₙ converges but Σ |aₙ| diverges.",
  },
  connections: [
    {
      type: "Connection",
      title: "The ratio test already knows",
      body: "The ratio test uses |aₙ₊₁/aₙ|, so it never sees the signs.",
      transferQuestion:
        "If the ratio test says that a series converges, which kind of convergence is it?",
      feedback:
        "Absolute. The ratio test gives the same answer for Σ aₙ and Σ |aₙ|, so both converge.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
