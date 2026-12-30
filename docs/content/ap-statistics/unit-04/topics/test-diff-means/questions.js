import { bank as build, question, stimulus, table } from "../../../kit.js";

const printout = stimulus(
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
);

export const bank = build("4.10", [
  question(
    "statistic",
    3,
    "easy",
    "A difference in sample means is 6, and its standard error is 2.4. What is the test statistic for H₀: μ₁ − μ₂ = 0?",
    [
      ["0.4", "This divides the wrong way."],
      ["2.5", null],
      ["3.6", "This subtracts."],
      ["14.4", "This multiplies."],
    ],
    "A",
    "t = (6 − 0)/2.4 = 2.5.",
    "Divide the difference by the standard error.",
  ),
  question(
    "decision",
    4,
    "easy",
    "A two-sample t-test gives a p-value of 0.41 with α = 0.05. What is the decision?",
    [
      ["Reject H₀, because 0.41 is greater than 0.05", "You reject when it is less."],
      ["Accept H₀, because the means are equal", "The test cannot show this."],
      ["Accept Hₐ, because 0.41 is close to 0.5", "This is not how a decision is made."],
      ["Fail to reject H₀, because 0.41 is greater than 0.05", null],
    ],
    "C",
    "The data are not surprising if the means are equal.",
    "Is the p-value at most α?",
  ),
  question(
    "decision",
    4,
    "easy",
    "In a two-sample t-test, what does a very small p-value suggest?",
    [
      ["The data would be unlikely if the means were equal", null],
      [
        "The difference between the means is very large",
        "It may be small if the samples are large.",
      ],
      ["H₀ has now been proved to be true", "It is evidence against H₀."],
      ["The two samples are the same size", "The p-value does not address this."],
    ],
    "B",
    "The p-value is computed as if the population means were equal.",
    "Start with “If the means were equal…”",
  ),
  question(
    "statistic",
    3,
    "medium",
    "Group 1 has x̄₁ = 81, s₁ = 10, and n₁ = 50. Group 2 has x̄₂ = 76, s₂ = 10, and n₂ = 50. What is t?",
    [
      ["0.5", "This divides 5 by 10."],
      ["0.35", "This omits the sample sizes."],
      ["2.5", null],
      ["3.54", "This uses the standard error of only one group."],
    ],
    "A",
    "SE = √(100/50 + 100/50) = √4 = 2, so t = 5/2 = 2.5.",
    "Find the standard error of the difference first.",
  ),
  question(
    "pvalue",
    4,
    "medium",
    "A test compares the mean recovery time of patients with two treatments, with Hₐ: μ₁ ≠ μ₂. The p-value is 0.03. Which interpretation is correct?",
    [
      [
        "There is a 3% chance that the treatments are equal",
        "This is not what a p-value measures.",
      ],
      [
        "3% of the patients did not recover from either one",
        "It is not about single patients.",
      ],
      [
        "The means of the two treatments differ by 3%",
        "It is not the size of the difference.",
      ],
      ["If the means are equal, a t this extreme has a 3% chance", null],
    ],
    "C",
    "Both directions count, since the alternative is two-sided.",
    "Which one states the assumption that H₀ is true?",
  ),
  question(
    "output",
    3,
    "medium",
    "A computer gives the output in the table for a test with Hₐ: μ₁ ≠ μ₂. With α = 0.05, what should be concluded?",
    [
      [
        "The population mean for group 1 is higher by exactly 3.1",
        "This is an estimate.",
      ],
      ["There is no convincing evidence of a difference", null],
      ["The two population means are exactly equal", "This cannot be shown by a test."],
      [
        "There is convincing evidence of a difference",
        "The p-value is greater than 0.05.",
      ],
    ],
    "D",
    "The p-value is 0.089, which is greater than 0.05, so we fail to reject H₀.",
    "Find the p-value in the table.",
    printout,
  ),
  question(
    "pvalue",
    2,
    "hard",
    "A two-sided test of H₀: μ₁ − μ₂ = 0 gives a p-value of 0.02. What must be true of the 95% confidence interval for μ₁ − μ₂ from the same data?",
    [
      ["It contains 0", "This would correspond to a p-value above 0.05."],
      ["Its center is 0.02", "The center is x̄₁ − x̄₂."],
      ["It does not contain 0", null],
      ["It is exactly 0.02 wide", "The p-value does not give the width."],
    ],
    "A",
    "For a two-sided test with α = 0.05, rejecting H₀ matches a 95% interval that omits 0.",
    "The test says that 0 is not plausible. What would the interval say?",
  ),
  question(
    "output",
    4,
    "hard",
    "In an experiment, 70 students are assigned at random to study with or without music. The p-value is 0.004, and the mean score is lower with music. Which of the following conclusions is justified?",
    [
      ["There is convincing evidence that music lowered the mean score", null],
      [
        "Music is linked to lower scores, but nothing can be said about cause",
        "Random assignment allows a claim about cause.",
      ],
      ["Students who like music tend to score lower", "Liking music was not measured."],
      ["Music lowers the score of every student", "The result concerns means."],
    ],
    "C",
    "The p-value is small, and the random assignment makes music the likely cause for students like these.",
    "What does random assignment allow you to say?",
  ),
]);
