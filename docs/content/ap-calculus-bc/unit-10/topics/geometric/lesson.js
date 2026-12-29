import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.2", {
  summary:
    "The most useful series of all. You can tell at a glance whether it converges, and you can find its sum.",
  minutes: 6,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea: "If |r| < 1, then a + ar + ar² + ⋯ = a/(1 − r).",
  context:
    "For most series, you can say only whether they converge. For this kind, you also get the exact sum.",
  sections: [
    section(
      "ratio",
      "Always times the same number",
      [
        "In a geometric series, you multiply by the same number r to get from each term to the next. In 12 − 6 + 3 − 3/2 + ⋯, r = −1/2.",
        "If |r| < 1, the terms shrink fast enough, and the series converges. If |r| ≥ 1, the terms do not go to 0, and it diverges. A negative r is fine.",
        sort(
          "Does it converge?",
          "Find r first.",
          ["Converges", "Diverges"],
          [
            ["Σ 5(−2/3)ⁿ", 0, "|r| = 2/3."],
            ["Σ 0.01(1.1)ⁿ", 1, "r = 1.1. A small first term does not help."],
            ["Σ 3ⁿ/4ⁿ", 0, "r = 3/4."],
            ["1 − 1 + 1 − 1 + ⋯", 1, "|r| = 1."],
          ],
        ),
      ],
      "Is |r| less than 1?",
    ),
    section(
      "sum",
      "First term over 1 − r",
      [
        graph(
          "The partial sums of 1 + 2/3 + 4/9 + ⋯ climb to 3",
          "Dots rise more and more slowly for n from 1 to 8, at heights of 1, 1.67, 2.11, 2.41, 2.60, 2.74, 2.82, and 2.88. They come closer and closer to the dashed line y = 3.",
          [0, 9],
          [0, 3.6],
          {
            height: 240,
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "n", y: "Sₙ" },
            interactive: false,
            asymptotes: [{ y: 3 }],
            points: [
              { at: [1, 1] },
              { at: [2, 1.667] },
              { at: [3, 2.111] },
              { at: [4, 2.407] },
              { at: [5, 2.605] },
              { at: [6, 2.737] },
              { at: [7, 2.824] },
              { at: [8, 2.883] },
            ],
          },
        ),
        "The sum is a/(1 − r), where a is the first term. Here a = 1 and r = 2/3, so the sum is 1/(1/3) = 3.",
        order(
          "Find Σ[n = 1, ∞] 4(1/5)ⁿ",
          "Put the steps in order.",
          [
            "Put in n = 1 to find the first term: 4/5.",
            "Find the ratio: 1/5.",
            "Check that |1/5| < 1.",
            "Divide: (4/5)/(1 − 1/5) = 1.",
          ],
          "The series starts at n = 1, so the first term is 4/5 and not 4.",
        ),
        [
          "a is the first term that is really there",
          "If the counter starts at 1 or 2, put that number in. Do not take the number in front.",
        ],
      ],
      "First term on top, 1 − r below.",
    ),
  ],
  terms: {
    "Geometric series":
      "A series in which each term is the one before it times a constant ratio, r.",
    "Common ratio": "The number r that you multiply by to get the next term.",
  },
  connections: [
    {
      type: "Connection",
      title: "Repeating decimals",
      body: "0.272727… is 27/100 + 27/10,000 + ⋯.",
      transferQuestion: "Which fraction is it?",
      feedback:
        "a = 27/100 and r = 1/100, so the sum is (27/100)/(99/100) = 27/99 = 3/11.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
