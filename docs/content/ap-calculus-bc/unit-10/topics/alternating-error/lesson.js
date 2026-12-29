import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.10", {
  summary:
    "Stop adding early, and you will be off by a little. For an alternating series, you know how little.",
  minutes: 6,
  learningGoals: ["LIM-7.B Approximate the sum of a series."],
  bigIdea:
    "For an alternating series that passes the test, the error is at most the size of the first term that you left out.",
  context:
    "You can rarely find an exact sum. But a good estimate, with a promise about its error, is almost as useful.",
  sections: [
    section(
      "bound",
      "Look at the next term",
      [
        graph(
          "Each total misses the sum by less than the next step",
          "Partial sums of 1 − 1/4 + 1/9 − 1/16 + ⋯ are plotted for n from 1 to 6: 1, 0.75, 0.861, 0.799, 0.839, and 0.811. They alternate around a dashed line at 0.822.",
          [0, 7],
          [0.68, 1.04],
          {
            height: 240,
            ticks: { x: 1, y: 0.1 },
            axisLabels: { x: "n", y: "Sₙ" },
            interactive: false,
            asymptotes: [{ y: 0.8225 }],
            segments: [
              { from: [1, 1], to: [2, 0.75], color: 4 },
              { from: [2, 0.75], to: [3, 0.8611], color: 4 },
              { from: [3, 0.8611], to: [4, 0.7986], color: 4 },
              { from: [4, 0.7986], to: [5, 0.8386], color: 4 },
              { from: [5, 0.8386], to: [6, 0.8108], color: 4 },
            ],
            points: [
              { at: [1, 1] },
              { at: [2, 0.75] },
              { at: [3, 0.8611], label: "S₃", position: "n" },
              { at: [4, 0.7986], label: "S₄", position: "s" },
              { at: [5, 0.8386] },
              { at: [6, 0.8108] },
            ],
          },
        ),
        "The sum lies between any two totals in a row. So the distance from Sₙ to the sum is no more than the next step, which is the size of the next term.",
        "For 1 − 1/4 + 1/9 − 1/16 + ⋯, S₃ = 31/36, about 0.861. The first term left out has a size of 1/16. So S₃ is off by at most 1/16, or 0.0625. It is really off by about 0.039.",
        [
          "First, the conditions",
          "This works only if the series passes the alternating series test: the signs alternate, and the sizes decrease to 0. Say so before you use the bound.",
        ],
      ],
      "The error is no more than the next term.",
    ),
    section(
      "over",
      "Too high or too low?",
      [
        "If the last term that you added was positive, the next step goes down, so your total is too high. If the last term was negative, it is too low.",
        sort(
          "Is the estimate too high or too low?",
          "The series is 1 − 1/4 + 1/9 − 1/16 + ⋯.",
          ["Too high", "Too low"],
          [
            ["S₁ = 1", 0, "The next term is −1/4."],
            ["S₂ = 3/4", 1, "The next term is +1/9."],
            ["S₅", 0, "The fifth term is positive, and the next one is negative."],
            ["S₁₀", 1, "The tenth term is negative, and the next one is positive."],
          ],
        ),
      ],
      "The next sign tells you.",
    ),
    section(
      "howmany",
      "How many terms do you need?",
      [
        order(
          "How many terms of Σ[n = 1, ∞] (−1)ⁿ⁺¹/n³ give an error below 0.01?",
          "Put the steps in order.",
          [
            "The error after n terms is at most 1/(n + 1)³.",
            "Ask for 1/(n + 1)³ < 0.01, so (n + 1)³ > 100.",
            "4³ = 64 is too small, and 5³ = 125 is enough.",
            "n + 1 = 5, so 4 terms are enough.",
          ],
          "The fifth term is the first one that you leave out.",
        ),
      ],
      "Make the next term small enough.",
    ),
  ],
  terms: {
    "Alternating series error bound":
      "|S − Sₙ| ≤ |aₙ₊₁|, for a series that meets the conditions of the alternating series test.",
    "Truncation error": "The difference between the full sum and a partial sum.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show that…",
      body: "Exam questions often say, “Show that this estimate is within 1/50 of the exact value.”",
      transferQuestion: "The first term that you left out is 1/120. What do you write?",
      feedback:
        "“The series alternates, and its terms decrease in size to 0. By the alternating series error bound, the error is at most 1/120, and 1/120 < 1/50.” Finish with the inequality, because it is what the question asks for.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
