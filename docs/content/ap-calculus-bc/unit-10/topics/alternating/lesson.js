import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.7", {
  summary:
    "Two steps forward, one step back. If the steps shrink to nothing, you end up somewhere.",
  minutes: 6,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea: "If the sizes of the terms decrease to 0, an alternating series converges.",
  context:
    "The tests so far were for positive terms. Now the signs take turns: plus, minus, plus, minus.",
  sections: [
    section(
      "why",
      "Closing in from both sides",
      [
        graph(
          "Partial sums of 1 − 1/2 + 1/3 − 1/4 + ⋯",
          "Dots for n from 1 to 10 alternate above and below the dashed line at 0.693, and each one is closer to the line than the one before it. They begin at 1, 0.5, 0.83, and 0.58.",
          [0, 11],
          [0.3, 1.15],
          {
            height: 260,
            ticks: { x: 1, y: 0.2 },
            axisLabels: { x: "n", y: "Sₙ" },
            interactive: false,
            asymptotes: [{ y: 0.6931 }],
            curves: [],
            segments: [
              { from: [1, 1], to: [2, 0.5], color: 4 },
              { from: [2, 0.5], to: [3, 0.8333], color: 4 },
              { from: [3, 0.8333], to: [4, 0.5833], color: 4 },
              { from: [4, 0.5833], to: [5, 0.7833], color: 4 },
              { from: [5, 0.7833], to: [6, 0.6167], color: 4 },
              { from: [6, 0.6167], to: [7, 0.7595], color: 4 },
              { from: [7, 0.7595], to: [8, 0.6345], color: 4 },
              { from: [8, 0.6345], to: [9, 0.7456], color: 4 },
              { from: [9, 0.7456], to: [10, 0.6456], color: 4 },
            ],
            points: [
              { at: [1, 1] },
              { at: [2, 0.5] },
              { at: [3, 0.8333] },
              { at: [4, 0.5833] },
              { at: [5, 0.7833] },
              { at: [6, 0.6167] },
              { at: [7, 0.7595] },
              { at: [8, 0.6345] },
              { at: [9, 0.7456] },
              { at: [10, 0.6456] },
            ],
          },
        ),
        "Each step goes back over the last one but not as far. The totals above come down, the totals below go up, and the gap closes. The sum is trapped between them.",
      ],
      "Each step is shorter than the last.",
    ),
    section(
      "test",
      "Two things to check",
      [
        "Write the series as Σ (−1)ⁿbₙ, with each bₙ positive. The alternating series test says that it converges if (1) bₙ decreases and (2) lim[n → ∞] bₙ = 0.",
        order(
          "Test Σ (−1)ⁿ/√n",
          "Put the steps in order.",
          [
            "Take off the sign: bₙ = 1/√n.",
            "Show that it decreases: √(n + 1) > √n, so 1/√(n + 1) < 1/√n.",
            "Find the limit: lim[n → ∞] 1/√n = 0.",
            "Conclude: it converges by the alternating series test.",
          ],
          "Both conditions have to be on the page.",
        ),
        "The sign can hide. cos(nπ) is −1, 1, −1, 1, and so on, which is the same as (−1)ⁿ.",
      ],
      "Decreasing, and going to 0.",
    ),
    section(
      "fail",
      "If a condition fails",
      [
        sort(
          "What can you say?",
          "Look at the terms without their signs.",
          ["Converges by this test", "Diverges by the nth term test"],
          [
            ["Σ (−1)ⁿ/(n + 3)", 0, "1/(n + 3) decreases to 0."],
            [
              "Σ (−1)ⁿ · n/(2n + 1)",
              1,
              "The sizes go to 1/2, so the terms do not go to 0.",
            ],
            ["Σ (−1)ⁿ/ln n, from n = 2", 0, "1/(ln n) decreases to 0."],
            ["Σ (−1)ⁿ · 1.2ⁿ", 1, "The sizes grow without limit."],
          ],
        ),
        [
          "Failing this test does not prove divergence",
          "If bₙ does not go to 0, use the nth term test to show that the series diverges. If bₙ goes to 0 but does not decrease, this test says nothing.",
        ],
      ],
      "Not 0? Switch to the nth term test.",
    ),
  ],
  terms: {
    "Alternating series": "A series whose terms change sign each time.",
    "Alternating series test":
      "If the sizes of the terms decrease to 0, then the alternating series converges.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Decreasing from some point on",
      body: "The terms (ln n)/n go up at first and then down.",
      transferQuestion: "How can you show that they decrease in the long run?",
      feedback:
        "Let f(x) = (ln x)/x. Then f′(x) = (1 − ln x)/x², which is negative for x > e. So the terms decrease from n = 3 on, and that is enough.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
