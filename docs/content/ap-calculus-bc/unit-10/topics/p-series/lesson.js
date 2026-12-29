import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("10.5", {
  summary:
    "Σ 1/n diverges, and Σ 1/n² converges. The power makes all the difference, and the border is at 1.",
  minutes: 5,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea: "Σ 1/nᵖ converges when p > 1 and diverges when p ≤ 1.",
  context:
    "With the integral test, you can settle a whole family of series at once. You will compare other series with this family for the rest of the unit.",
  sections: [
    section(
      "harmonic",
      "The slowest climb",
      [
        "The harmonic series is 1 + 1/2 + 1/3 + 1/4 + ⋯. It diverges, but it takes its time. You need 4 terms to pass 2, 31 terms to pass 4, and more than 12,000 terms to pass 10.",
        "Here is a way to see that it has no limit. Group the terms: 1/3 + 1/4 is more than 1/2. The next four terms add up to more than 1/2, and so do the next eight. You can add 1/2 as many times as you like.",
      ],
      "It climbs slowly, but it never stops.",
    ),
    section(
      "powers",
      "One rule for every power",
      [
        graph(
          "Partial sums of Σ 1/n and Σ 1/n²",
          "Dots for n from 1 to 10. For 1 over n squared, they level off below the dashed line at about 1.64. For 1 over n, they keep rising and reach about 2.93.",
          [0, 11],
          [0, 3.4],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "n", y: "Sₙ" },
            interactive: false,
            asymptotes: [{ y: 1.645 }],
            points: [
              { at: [1, 1] },
              { at: [2, 1.25] },
              { at: [3, 1.361] },
              { at: [4, 1.424] },
              { at: [5, 1.464] },
              { at: [6, 1.491] },
              { at: [7, 1.512] },
              { at: [8, 1.527] },
              { at: [9, 1.54] },
              { at: [10, 1.55], label: "p = 2", position: "s" },
              { at: [2, 1.5], open: true },
              { at: [3, 1.833], open: true },
              { at: [4, 2.083], open: true },
              { at: [5, 2.283], open: true },
              { at: [6, 2.45], open: true },
              { at: [7, 2.593], open: true },
              { at: [8, 2.718], open: true },
              { at: [9, 2.829], open: true },
              { at: [10, 2.929], open: true, label: "p = 1", position: "n" },
            ],
          },
        ),
        "A p-series has the form Σ 1/nᵖ. It converges when p > 1. It diverges when p ≤ 1. At exactly p = 1, it is the harmonic series, and it diverges.",
        sort(
          "Converge or diverge?",
          "Write each term as 1/nᵖ, and find p.",
          ["Converges", "Diverges"],
          [
            ["Σ 1/√n", 1, "p = 1/2."],
            ["Σ 1/n^(1.01)", 0, "p = 1.01, which is more than 1."],
            ["Σ √n/n²", 0, "√n/n² = 1/n^(3/2), so p = 3/2."],
            ["Σ 7/n", 1, "It is 7 times the harmonic series."],
          ],
        ),
        [
          "Not the same as a geometric series",
          "In 1/n², the counter is at the bottom of the power. In (1/2)ⁿ, it is the power itself. Ask where the n is.",
        ],
      ],
      "p greater than 1 converges.",
    ),
    section(
      "alternating",
      "Change the signs, and it converges",
      [
        "The alternating harmonic series is 1 − 1/2 + 1/3 − 1/4 + ⋯. Because it steps forward and back, it settles down. It converges to ln 2, about 0.693. You will see why in Topic 10.7.",
      ],
      "Signs can save a series.",
    ),
  ],
  terms: {
    "Harmonic series": "Σ 1/n, which diverges.",
    "p-series": "A series of the form Σ 1/nᵖ. It converges when p > 1.",
    "Alternating harmonic series": "1 − 1/2 + 1/3 − 1/4 + ⋯, which converges.",
  },
  connections: [
    {
      type: "Connection",
      title: "Where the rule comes from",
      body: "Use the integral test on 1/xᵖ.",
      transferQuestion: "Why does ∫[1, ∞] 1/xᵖ dx change its behavior at p = 1?",
      feedback:
        "For p ≠ 1, an antiderivative is x^(1 − p)/(1 − p). If p > 1, the power is negative, and it goes to 0. If p < 1, the power is positive, and it grows without limit. At p = 1, the antiderivative is ln x, which also grows without limit.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
