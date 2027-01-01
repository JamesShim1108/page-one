import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary:
    "How to describe the sampling distribution of a difference in sample proportions.",
  minutes: 6,
  learningGoals: [
    "3.9.A Calculate the mean and standard deviation of a sampling distribution for the difference between two sample proportions.",
    "3.9.B Determine if the sampling distribution is approximately normal.",
    "3.9.C Interpret probabilities and parameters for the difference.",
  ],
  bigIdea: "Subtract the proportions. Add the variances.",
  context:
    "This is Topic 3.2 again, with two samples. You met the rule for adding variances in Topic 2.9.",
  sections: [
    section(
      "mean-sd",
      "The mean and the spread.",
      [
        "At North High, 60% of students play a sport. At South High, 50% do. You take a random sample of 150 from North and, separately, 100 from South, and you find p̂₁ − p̂₂.",
        table(
          "The formulas",
          ["For p̂₁ − p̂₂", "Formula", "Here"],
          [
            ["Mean", "p₁ − p₂", "0.60 − 0.50 = 0.10"],
            [
              "Standard deviation",
              "√(p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂)",
              "√(0.0016 + 0.0025) = 0.064",
            ],
          ],
        ),
        [
          "Why add when you subtract?",
          "Each sample brings its own luck. When you subtract one from the other, both kinds of luck are still there. So the difference varies more than either proportion alone.",
        ],
      ],
      "Means subtract. Variances add.",
    ),
    section(
      "conditions",
      "The same three conditions, twice.",
      [
        table(
          "Check both groups",
          ["Condition", "Two random samples", "An experiment"],
          [
            [
              "Random",
              "Two independent random samples",
              "Random assignment to two groups",
            ],
            ["10%", "Each sample is less than 10% of its population", "Not needed"],
            [
              "Large counts",
              "n₁p₁, n₁(1 − p₁), n₂p₂, and n₂(1 − p₂) are all at least 10",
              "The same four counts",
            ],
          ],
        ),
        sort(
          "Independent samples or not?",
          "Two groups are needed, and one must not affect the other.",
          ["Two independent groups", "Not independent"],
          [
            [
              "A random sample of teachers and a separate random sample of nurses",
              0,
              "Nobody in one sample affects the other.",
            ],
            [
              "The same 80 people, asked in May and again in June",
              1,
              "Each person is in both groups.",
            ],
            [
              "200 patients, assigned at random to a drug or to a placebo",
              0,
              "Random assignment makes two groups.",
            ],
            [
              "50 husbands and their 50 wives",
              1,
              "The people are in pairs that are alike in many ways.",
            ],
          ],
        ),
      ],
      "Four counts, all at least 10.",
    ),
    section(
      "probability",
      "How likely is a surprise?",
      [
        order(
          "How often would South beat North in your samples?",
          "Find P(p̂₁ − p̂₂ < 0). Put the steps in order.",
          [
            "Check: the four counts are 90, 60, 50, and 50",
            "Find the mean of the difference, 0.10",
            "Find the standard deviation, 0.064",
            "Find z = (0 − 0.10)/0.064 = −1.56",
            "Find the area to the left of −1.56, which is about 0.06",
          ],
          "About 6 times in 100, South’s sample would have a higher proportion than North’s, although North’s population proportion is higher.",
        ),
      ],
      "A sample can point the wrong way.",
    ),
  ],
  terms: {
    "Difference in sample proportions": "The statistic p̂₁ − p̂₂, which estimates p₁ − p₂.",
    "Independent samples": "Two samples chosen so that neither one affects the other.",
    "Random assignment": "Using chance to put people into the groups of an experiment.",
    "Standard deviation of a difference":
      "The square root of the sum of the two variances.",
  },
  connections: [
    {
      type: "Think",
      title: "Order matters",
      body: "One student calculates North − South and gets a mean of 0.10. Another calculates South − North.",
      transferQuestion: "What mean and standard deviation does the second student get?",
      feedback:
        "The mean is −0.10. The standard deviation is the same, 0.064, because the variances are added either way. Either order is fine if you say which it is and keep to it.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
