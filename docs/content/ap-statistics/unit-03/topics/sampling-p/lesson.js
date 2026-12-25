import { histogram, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "Every random sample gives a different p-hat. Together, they make a pattern that you can predict.",
  minutes: 7,
  learningGoals: [
    "3.2.A Calculate the mean and standard deviation of a sampling distribution for a sample proportion.",
    "3.2.B Determine if the sampling distribution of a sample proportion is approximately normal.",
    "3.2.C Interpret probabilities and parameters for a sampling distribution of a sample proportion.",
  ],
  bigIdea:
    "If you know p and n, you know which values of p̂ are ordinary and which are surprising.",
  context: "Every interval and test in this unit rests on this one distribution.",
  sections: [
    section(
      "center-spread",
      "Center and spread.",
      [
        "Suppose that 30% of all students at a large school walk there, so p = 0.30. You take a random sample of 84 students and find p̂. Then you do it again, 1,000 times.",
        histogram(
          "Students who walk, in 1,000 random samples of 84 (simulated)",
          "Histogram of the number who walk in each of 1,000 samples of 84 students, from 14 to 39. It is shaped like a bell and centered at about 25.",
          {
            start: 13,
            width: 3,
            counts: [7, 47, 144, 245, 270, 186, 81, 17, 3],
            unit: "number who walk",
            rise: 100,
          },
        ),
        "The center is about 25 students, and 25/84 is about 0.30. The sample proportions gather around p.",
        table(
          "The two formulas",
          ["For p̂", "Formula", "Here"],
          [
            ["Mean", "p", "0.30"],
            ["Standard deviation", "√(p(1 − p)/n)", "√(0.30 × 0.70/84) = 0.05"],
          ],
        ),
        "So most samples of 84 will give a p̂ within 0.05 of 0.30, and nearly all will be within 0.10.",
      ],
      "Center: p. Spread: √(p(1 − p)/n).",
    ),
    section(
      "conditions",
      "Three conditions.",
      [
        table(
          "Check before you calculate",
          ["Condition", "What to check", "Why"],
          [
            ["Random", "The data come from a random sample", "So that p̂ is unbiased"],
            [
              "10%",
              "n is less than 10% of the population, when you sample without replacement",
              "So that the formula for the standard deviation works",
            ],
            [
              "Normal (large counts)",
              "np ≥ 10 and n(1 − p) ≥ 10",
              "So that the shape is close to normal",
            ],
          ],
        ),
        sort(
          "Is the shape close to normal?",
          "Multiply. Both counts must be at least 10.",
          ["Approximately normal", "Not normal enough"],
          [
            ["n = 50, p = 0.40", 0, "The counts are 20 and 30."],
            ["n = 50, p = 0.10", 1, "The counts are 5 and 45, and 5 is too small."],
            ["n = 200, p = 0.95", 0, "The counts are 190 and 10. Ten is just enough."],
            ["n = 30, p = 0.80", 1, "The counts are 24 and 6."],
          ],
        ),
        [
          "Expected successes and failures",
          "“np” is the number of successes that you expect, and “n(1 − p)” is the number of failures. You need at least 10 of each.",
        ],
      ],
      "Random, 10%, and at least 10 of each.",
    ),
    section(
      "probability",
      "How surprising is this sample?",
      [
        order(
          "Find P(p̂ > 0.40) for the walkers",
          "Put the steps in order.",
          [
            "Check the conditions: 84 × 0.30 = 25.2 and 84 × 0.70 = 58.8, and both are at least 10",
            "Find the mean, 0.30, and the standard deviation, 0.05",
            "Find z = (0.40 − 0.30)/0.05 = 2",
            "Find the area above z = 2, which is about 0.023",
          ],
          "If p really is 0.30, only about 2 samples in 100 would have more than 40% who walk. If you got such a sample, you might begin to doubt that p is 0.30. This is the idea behind a significance test.",
        ),
      ],
      "Center, spread, z-score, area.",
    ),
  ],
  terms: {
    "Sampling distribution of p̂":
      "The distribution of the sample proportion over all random samples of one size.",
    "Standard deviation of p̂":
      "The typical distance between p̂ and p, equal to √(p(1 − p)/n).",
    "10% condition":
      "The sample is less than 10% of the population, when sampling without replacement.",
    "Large counts condition": "At least 10 expected successes and 10 expected failures.",
  },
  connections: [
    {
      type: "Think",
      title: "Four times the sample",
      body: "With n = 84, the standard deviation of p̂ was 0.05.",
      transferQuestion:
        "What would it be with a sample four times as large, and what does this cost?",
      feedback:
        "With n = 336, it is √(0.21/336) = 0.025, which is half as large. You have to ask four times as many people to cut the spread in half, because n is under a square root.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
