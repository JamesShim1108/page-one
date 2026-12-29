import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "How much longer? How much heavier? An interval for a difference answers with a range.",
  minutes: 6,
  learningGoals: [
    "4.7.A Identify an appropriate confidence interval procedure for the difference between two population means.",
    "4.7.B Verify the conditions.",
    "4.7.C Calculate the interval.",
    "4.7.D Calculate the standard error and margin of error.",
  ],
  bigIdea: "Difference ± t* × standard error, for two independent groups.",
  context:
    "Same form as always. The new parts are the standard error and the degrees of freedom.",
  sections: [
    section(
      "choose",
      "Two groups, or pairs?",
      [
        sort(
          "Which interval?",
          "Can you draw a line from each value in one list to a partner in the other?",
          ["Two-sample t", "One-sample t for paired differences"],
          [
            [
              "80 cars are assigned at random to two kinds of gas, 40 each.",
              0,
              "No car is linked to another.",
            ],
            [
              "40 people drive the same car once with each kind of gas.",
              1,
              "Each driver gives a pair.",
            ],
            [
              "Random samples of nurses and of teachers report their sleep.",
              0,
              "The two samples are separate.",
            ],
            [
              "Each patient’s left eye gets one drop and the right eye another.",
              1,
              "The two eyes belong to one person.",
            ],
          ],
        ),
        "The name to write is “two-sample t-interval for the difference between two population means.”",
      ],
      "No partners: two-sample t.",
    ),
    section(
      "conditions",
      "Check both samples",
      [
        "Randomization, the 10% condition for each sample, and the shape of each sample. If either n is below 30 and the populations are not known to be normal, look at both graphs for strong skewness and outliers. Two samples of 18 and 50 do not count as 68.",
      ],
      "Everything twice.",
    ),
    section(
      "build",
      "Build one",
      [
        "Sample 1 has a mean of 64, s₁ = 12, and n₁ = 36. Sample 2 has a mean of 56, s₂ = 15, and n₂ = 45. Technology gives 79.0 degrees of freedom and t* = 1.99 for 95% confidence.",
        order(
          "Five lines",
          "Put the work in order.",
          [
            "Point estimate: 64 − 56 = 8.",
            "Standard error: √(144/36 + 225/45) = √9 = 3.",
            "Margin of error: 1.99(3) = 5.97.",
            "Interval: 8 ± 5.97.",
            "Result: (2.0, 14.0).",
          ],
          "0 is not in the interval. Topic 4.8 says what to do with this fact.",
        ),
      ],
      "(x̄₁ − x̄₂) ± t*√(s₁²/n₁ + s₂²/n₂).",
    ),
    section(
      "df",
      "Degrees of freedom",
      [
        "The formula for the degrees of freedom is long, so let technology do it. The answer is often a decimal. It always falls between the smaller of n₁ − 1 and n₂ − 1 and the sum n₁ + n₂ − 2. If you have no technology, use the smaller value. The interval will be slightly too wide, which is the safe direction.",
      ],
      "From technology, or the smaller n − 1.",
    ),
  ],
  terms: {
    "Two-sample t-interval":
      "A confidence interval for the difference between the means of two populations, from independent samples.",
    "Standard error of x̄₁ − x̄₂":
      "The estimated standard deviation of the difference, √(s₁²/n₁ + s₂²/n₂).",
    "Point estimate":
      "The single best guess for a parameter. For a difference in means, it is x̄₁ − x̄₂.",
  },
  connections: [
    {
      type: "Compare",
      title: "Why pair at all?",
      body: "Two studies compare running shoes. In one, 40 runners wear both kinds. In the other, 80 runners are split into two groups.",
      transferQuestion: "Which study will probably give the narrower interval, and why?",
      feedback:
        "Probably the paired one. Runners differ greatly in speed, and in the second study this variation goes into both groups. When each runner is compared with himself or herself, the differences between runners drop out, so the standard error is usually smaller.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
