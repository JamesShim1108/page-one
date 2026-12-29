import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("10.1", {
  summary:
    "Can you add forever and still get a finite number? Sometimes. Watch the running total.",
  minutes: 7,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea: "A series converges to S when its partial sums have the limit S.",
  context:
    "An improper integral adds up infinitely many slices. A series adds up infinitely many numbers, one after another, and the idea is the same: stop early, and then take a limit.",
  sections: [
    section(
      "partial",
      "Keep a running total",
      [
        "Eat half of a pizza. Then eat half of what is left, and half of what is left after that. The pieces are 1/2, 1/4, 1/8, and so on. You never finish, but you never eat more than one pizza.",
        table(
          "The running total of 1/2 + 1/4 + 1/8 + ⋯",
          ["n", "Term aₙ", "Partial sum Sₙ"],
          [
            ["1", "1/2", "1/2"],
            ["2", "1/4", "3/4"],
            ["3", "1/8", "7/8"],
            ["4", "1/16", "15/16"],
          ],
        ),
        "The partial sum Sₙ is the sum of the first n terms. Here Sₙ = 1 − 1/2ⁿ, and its limit is 1. So the series converges, and its sum is 1.",
      ],
      "Sₙ is the total after n terms.",
    ),
    section(
      "meaning",
      "Converge or diverge?",
      [
        graph(
          "Partial sums of three series",
          "Dots show partial sums for n from 1 to 8. One set rises quickly toward the dashed line y = 1. A second set keeps climbing slowly past 2.7. A third set jumps back and forth between −1 and 0.",
          [0, 9],
          [-1.6, 3.4],
          {
            height: 300,
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "n", y: "Sₙ" },
            interactive: false,
            asymptotes: [{ y: 1 }],
            points: [
              { at: [1, 0.5] },
              { at: [2, 0.75] },
              { at: [3, 0.875] },
              { at: [4, 0.9375] },
              { at: [5, 0.969] },
              { at: [6, 0.984] },
              { at: [7, 0.992] },
              { at: [8, 0.996], label: "Σ 1/2ⁿ", position: "s" },
              { at: [2, 1.5], open: true },
              { at: [3, 1.833], open: true },
              { at: [4, 2.083], open: true },
              { at: [5, 2.283], open: true },
              { at: [6, 2.45], open: true },
              { at: [7, 2.593], open: true },
              { at: [8, 2.718], open: true, label: "Σ 1/n", position: "n" },
              { at: [1, -1], open: true },
              { at: [2, 0], open: true },
              { at: [3, -1], open: true },
              { at: [4, 0], open: true },
              { at: [5, -1], open: true },
              { at: [6, 0], open: true },
              { at: [7, -1], open: true },
              { at: [8, 0], open: true },
              { mark: false, at: [7, -1], label: "Σ (−1)ⁿ", position: "s" },
            ],
          },
        ),
        "The first series settles down to 1. The second grows without limit, although slowly. The third never settles. Only the first one converges.",
        sort(
          "Does the series converge?",
          "You are given a formula for the partial sums.",
          ["Converges", "Diverges"],
          [
            ["Sₙ = 5 − 2/n", 0, "The limit is 5."],
            ["Sₙ = n/4", 1, "It grows without limit."],
            ["Sₙ = 3 + (−1)ⁿ", 1, "It jumps between 2 and 4."],
            ["Sₙ = (6n + 1)/(2n)", 0, "The limit is 3."],
          ],
        ),
        [
          "Two lists, two limits",
          "Do not mix up aₙ, the terms, with Sₙ, the totals. For the pizza, aₙ goes to 0, and Sₙ goes to 1. The sum is the limit of Sₙ.",
        ],
      ],
      "The sum is the limit of the totals.",
    ),
    section(
      "telescoping",
      "A sum that folds up",
      [
        "In a few series, almost everything cancels. Write out 1/n − 1/(n + 1): (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ⋯. After n terms, only 1 − 1/(n + 1) is left. The limit is 1.",
        order(
          "Find the sum of Σ[n = 1, ∞] (1/n − 1/(n + 1))",
          "Put the steps in order.",
          [
            "Write out the first few terms.",
            "Cancel the parts that add up to 0.",
            "Write what is left: Sₙ = 1 − 1/(n + 1).",
            "Take the limit as n → ∞: the sum is 1.",
          ],
          "This is one of the few times that you can find a formula for Sₙ.",
        ),
      ],
      "Write it out, and cancel.",
    ),
  ],
  terms: {
    "Infinite series": "A sum of infinitely many terms, written Σ[n = 1, ∞] aₙ.",
    "Partial sum": "Sₙ, the sum of the first n terms.",
    Converge: "To approach a finite limit. A series converges when its partial sums do.",
    Diverge: "To fail to converge, by growing without limit or by never settling.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From totals back to terms",
      body: "Suppose that Sₙ = 4 − 1/n.",
      transferQuestion: "How would you find the third term, a₃?",
      feedback:
        "Subtract two totals: a₃ = S₃ − S₂ = (4 − 1/3) − (4 − 1/2) = 1/6. In general, aₙ = Sₙ − Sₙ₋₁.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
