import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("10.6", {
  summary:
    "This series looks a lot like one that I know. Two tests turn that feeling into a proof.",
  minutes: 8,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea:
    "Smaller than a convergent series: converges. Larger than a divergent series: diverges.",
  context:
    "You know geometric series and p-series. Most other series on the exam behave like one of these in the long run.",
  sections: [
    section(
      "direct",
      "Smaller than finite, larger than infinite",
      [
        "Take Σ 1/(n² + 5). Each term is positive and smaller than 1/n², and Σ 1/n² converges. A smaller total must also be finite, so this series converges.",
        "Take Σ 1/(√n − 1), starting at n = 2. Each term is larger than 1/√n, and Σ 1/√n diverges. So this one diverges.",
        table(
          "What a comparison proves",
          ["Your terms are…", "The other converges", "The other diverges"],
          [
            ["smaller", "yours converges", "nothing"],
            ["larger", "nothing", "yours diverges"],
          ],
        ),
        [
          "Two of the four boxes say “nothing”",
          "1/(n + 5) is smaller than 1/n, and Σ 1/n diverges. That does not help. Being smaller than infinity is no achievement.",
        ],
      ],
      "Check which way the inequality points.",
    ),
    section(
      "limit",
      "When the inequality points the wrong way",
      [
        "Compare the sizes with a limit. If lim[n → ∞] aₙ/bₙ is a positive, finite number, then the two series do the same thing. Both series must have positive terms.",
        order(
          "Test Σ (3n + 1)/(n³ + 2)",
          "Put the steps in order.",
          [
            "Keep the largest powers: the terms act like 3n/n³ = 3/n².",
            "Choose bₙ = 1/n².",
            "Find lim[n → ∞] aₙ/bₙ = lim[n → ∞] (3n³ + n²)/(n³ + 2) = 3.",
            "Say that 3 is positive and finite.",
            "Σ 1/n² converges (p = 2), so this series converges by the limit comparison test.",
          ],
          "Name the series that you compare with, and say what it does.",
        ),
      ],
      "Positive and finite: same fate.",
    ),
    section(
      "choose",
      "Choose the partner",
      [
        sort(
          "Which series would you compare with?",
          "Keep only the parts that grow the fastest.",
          ["Σ 1/n", "Σ 1/n²", "Σ (2/3)ⁿ"],
          [
            ["Σ n/(n² + 4)", 0, "n/n² = 1/n. It diverges."],
            ["Σ 5/(2n² − 1)", 1, "It acts like a multiple of 1/n². It converges."],
            ["Σ 2ⁿ/(3ⁿ + n)", 2, "3ⁿ is much larger than n. It converges."],
            ["Σ sin(1/n)", 0, "For a small angle, sin x is close to x. It diverges."],
          ],
        ),
      ],
      "Largest part of the top over largest part of the bottom.",
    ),
  ],
  terms: {
    "Comparison test":
      "If 0 ≤ aₙ ≤ bₙ, then Σ aₙ converges when Σ bₙ does, and Σ bₙ diverges when Σ aₙ does.",
    "Limit comparison test":
      "If aₙ/bₙ has a positive, finite limit, and all terms are positive, then both series converge or both diverge.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say it completely",
      body: "A student writes, “It’s like 1/n², so it converges.”",
      transferQuestion: "What is missing?",
      feedback:
        "The test by name, the inequality or the limit that shows why the comparison works, and the reason that Σ 1/n² converges (it is a p-series with p = 2).",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
