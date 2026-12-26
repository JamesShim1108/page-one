import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.10", {
  summary:
    "This is the last test for means. If you can do this one, you can do the others.",
  minutes: 7,
  learningGoals: [
    "4.10.A Calculate an appropriate test statistic and p-value.",
    "4.10.B Interpret the p-value.",
    "4.10.C Justify a claim about the populations.",
  ],
  bigIdea: "How many standard errors from 0 is the difference that you saw?",
  context:
    "Name, hypotheses, and conditions are done. What is left is t, p, and a careful sentence.",
  sections: [
    section(
      "statistic",
      "The statistic",
      [
        "t = (x̄₁ − x̄₂ − 0)/√(s₁²/n₁ + s₂²/n₂). The 0 is there because H₀ says that the difference is 0.",
        order(
          "Work it through",
          "Group 1: mean 81, s = 10, n = 50. Group 2: mean 76, s = 10, n = 50. Put the steps in order.",
          [
            "Difference: 81 − 76 = 5.",
            "Standard error: √(100/50 + 100/50) = √4 = 2.",
            "t = 5/2 = 2.5.",
            "With 98 degrees of freedom, the two-sided p-value is about 0.014.",
            "0.014 is less than 0.05, so reject H₀.",
          ],
          "There is convincing evidence that the two population means differ.",
        ),
      ],
      "Difference ÷ standard error.",
    ),
    section(
      "output",
      "Read a printout",
      [
        table(
          "Two-sample t-test (made up for practice)",
          ["Measure", "Group 1", "Group 2", "Test"],
          [
            ["Mean", "48.2", "45.1", "—"],
            ["Standard deviation", "7.9", "8.6", "—"],
            ["n", "40", "44", "—"],
            ["t", "—", "—", "1.72"],
            ["df", "—", "—", "82.0"],
            ["p-value", "—", "—", "0.089"],
          ],
        ),
        "Find three things: t, df, and the p-value. Check whether the p-value is for the same alternative as yours. If the computer gives a two-sided value and your test is one-sided, cut it in half, as long as the difference is in the direction that you expected.",
      ],
      "t, df, p, and the direction.",
    ),
    section(
      "pvalue",
      "Say what p means",
      [
        "“If the mean recovery times for the two treatments are equal, the probability of a t at least this far from 0, in either direction, is 0.03.” Begin with the assumption, and end with the probability.",
        "A two-sided test at α = 0.05 and a 95% confidence interval agree. If the p-value is below 0.05, the interval leaves out 0.",
      ],
      "Assume that the means are equal.",
    ),
    section(
      "decision",
      "Decide, and then conclude",
      [
        sort(
          "What went wrong?",
          "Each conclusion has a mistake. Name it.",
          [
            "Accepts H₀",
            "Claims proof",
            "Claims a cause without random assignment",
            "Leaves out the context",
          ],
          [
            [
              "“The p-value is 0.41, so the means are equal.”",
              0,
              "Failing to reject is not the same as accepting.",
            ],
            [
              "“This proves that treatment A is better.”",
              1,
              "Say “convincing evidence.”",
            ],
            [
              "“Coffee drinkers reported more stress, so coffee causes stress.”",
              2,
              "They chose coffee for themselves.",
            ],
            ["“Reject H₀. There is evidence for Hₐ.”", 3, "What means? Of whom?"],
          ],
        ),
        "Here is one that would earn the point. “Because 0.004 is less than 0.05, we reject H₀. There is convincing evidence that, for students like those in the study, the mean score is lower with music than without it.” Since the students were assigned at random, you may add that music caused the difference.",
      ],
      "Compare, decide, conclude, in context.",
    ),
  ],
  terms: {
    "Two-sample t-statistic":
      "The difference between two sample means divided by its standard error.",
    "Reject H₀":
      "Decide that the data give convincing evidence against the null hypothesis.",
    "Fail to reject H₀":
      "Decide that the data do not give convincing evidence against the null hypothesis.",
  },
  connections: [
    {
      type: "Review",
      title: "The whole unit on one page",
      body: "Estimate or test? One list, pairs, or two groups?",
      transferQuestion:
        "Name the procedure for each: (1) estimate the mean height of oak trees in a forest, (2) test whether a class improved from fall to spring, (3) test whether two brands of battery last equally long.",
      feedback:
        "(1) One-sample t-interval for a mean. (2) One-sample t-test for a mean difference, since each student has two scores. (3) Two-sample t-test for a difference in means.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
