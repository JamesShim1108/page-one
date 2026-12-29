// Free-response practice in the AP Statistics format (10 points for each question).
// The arithmetic was checked with a computer.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "Is the park wanted?",
    headline: "Test a claim about one proportion, and then estimate it.",
    kind: "Practices 3 and 4",
    prompt:
      "A city has 60,000 adults. The mayor will build a dog park only if there is convincing evidence that more than half of all adults in the city want one. In a random sample of 400 adults, 224 say that they want the park. (The data are made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Name the test that the mayor should use, and state the hypotheses. Define the parameter.",
        points: [
          [
            "Procedure",
            "Earn the point for a one-sample z-test for a population proportion.",
          ],
          [
            "Hypotheses",
            "Earn the point for H₀: p = 0.50 and Hₐ: p > 0.50, where p is the proportion of all adults in the city who want the park.",
          ],
        ],
        answer:
          "Use a one-sample z-test for a population proportion. Let p be the proportion of all adults in the city who want the dog park. H₀: p = 0.50, and Hₐ: p > 0.50.",
        review: ["3.5", "two-hypotheses", "Two hypotheses"],
      },
      {
        id: "b",
        ask: "Check the conditions for the test.",
        points: [
          [
            "Conditions",
            "Earn the point for all three: a random sample; 400 is less than 10% of 60,000; and 400(0.50) = 200 successes and 200 failures, both at least 10.",
          ],
        ],
        answer:
          "The sample is random. 400 is less than 10% of 60,000, which is 6,000. The expected counts are 400(0.50) = 200 and 400(0.50) = 200, and both are at least 10.",
        review: ["3.5", "conditions", "Name the test and check it"],
      },
      {
        id: "c",
        ask: "Calculate the test statistic and the p-value.",
        points: [
          [
            "Test statistic",
            "Earn the point for z = (0.56 − 0.50)/√(0.50 × 0.50/400) = 2.4.",
          ],
          ["p-value", "Earn the point for about 0.008."],
        ],
        answer:
          "p̂ = 224/400 = 0.56. The standard deviation is √(0.50 × 0.50/400) = 0.025, so z = 0.06/0.025 = 2.4. The area to the right of 2.4 is about 0.008.",
        review: ["3.7", "the-statistic", "The test statistic"],
      },
      {
        id: "d",
        ask: "State a conclusion, with α = 0.05.",
        points: [
          [
            "Conclusion",
            "Earn the point for comparing 0.008 with 0.05 and saying in context that there is convincing evidence that more than half of all adults in the city want the park.",
          ],
        ],
        answer:
          "Because 0.008 is less than 0.05, we reject H₀. There is convincing evidence that more than half of all adults in the city want the dog park.",
        review: ["3.7", "conclude", "Write the conclusion"],
      },
      {
        id: "e",
        ask: "Construct and interpret a 95% confidence interval for the proportion of all adults in the city who want the park.",
        points: [
          [
            "Setup",
            "Earn the point for 0.56 ± 1.96√(0.56 × 0.44/400), with p̂ under the square root.",
          ],
          ["Interval", "Earn the point for about (0.511, 0.609)."],
          [
            "Interpretation",
            "Earn the point for “We are 95% confident that the interval contains the proportion of all adults in the city who want the park.”",
          ],
        ],
        answer:
          "0.56 ± 1.96√(0.56 × 0.44/400) = 0.56 ± 1.96(0.0248) = 0.56 ± 0.049, or (0.511, 0.609). We are 95% confident that the interval (0.511, 0.609) contains the proportion of all adults in the city who want the dog park.",
        review: ["3.3", "do-one", "Do one from start to finish"],
      },
      {
        id: "f",
        ask: "Describe a Type I error in this context, and give one consequence of it.",
        points: [
          [
            "Type I error",
            "Earn the point for finding convincing evidence that more than half want the park when half or fewer do, with a consequence such as money spent on a park that few people wanted.",
          ],
        ],
        answer:
          "The mayor would find convincing evidence that more than half of all adults want the park when in fact this is not so. The city would then spend money on a park that most adults did not want.",
        review: ["3.8", "in-context", "Say what it would mean"],
      },
    ],
    alternate:
      "In (c), a calculator gives z = 2.4 and a p-value of 0.0082. If you use one, name the test and write down z and the p-value.",
    errors: [
      "Writing the hypotheses with p̂. They are about p.",
      "Using 0.56 under the square root in part (c). A test uses the null value.",
      "Using 0.50 under the square root in part (e). An interval uses p̂.",
      "Writing “95% probability” in part (e).",
      "Describing a Type I error with no context, or with no consequence.",
    ],
  }),
  frq(3, 2, {
    title: "Which reminder works?",
    headline:
      "Use a chi-square test on an experiment, and then compare two of the groups.",
    kind: "Practices 2, 3, and 4",
    prompt:
      "Researchers want to know if reminders help people to keep a new habit. They assign 240 volunteers at random to three groups of 80: an app, a daily text message, or no reminder. After 8 weeks, they record who has kept the habit. (The data are made up for practice.)",
    blocks: [
      table(
        "Reminders and habits",
        ["Group", "Kept the habit", "Did not", "Total"],
        [
          ["App", "48", "32", "80"],
          ["Text", "40", "40", "80"],
          ["No reminder", "32", "48", "80"],
          ["Total", "120", "120", "240"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Name the test that compares the three groups, and state the hypotheses.",
        points: [
          ["Procedure", "Earn the point for a chi-square test for homogeneity."],
          [
            "Hypotheses",
            "Earn the point for H₀: the distribution of the outcome is the same for all three treatments, and Hₐ: it is not the same for all three.",
          ],
        ],
        answer:
          "Use a chi-square test for homogeneity. H₀: for people like these volunteers, the proportion who keep the habit is the same for all three treatments. Hₐ: the proportion is not the same for all three.",
        review: ["3.14", "which-test", "Two tests, one table"],
      },
      {
        id: "b",
        ask: "Show how to find the expected count for the app group and “kept the habit,” and check the conditions.",
        points: [
          ["Expected count", "Earn the point for 80 × 120/240 = 40."],
          [
            "Conditions",
            "Earn the point for random assignment and for saying that every expected count is 40, which is greater than 5.",
          ],
        ],
        answer:
          "The expected count is 80 × 120/240 = 40. Volunteers were assigned at random. All six expected counts are 40, and this is greater than 5. The 10% condition is not needed in an experiment.",
        review: ["3.15", "expected", "Expected counts"],
      },
      {
        id: "c",
        ask: "Calculate the chi-square statistic, the degrees of freedom, and the p-value.",
        points: [
          [
            "Statistic",
            "Earn the point for χ² = 6.4, from four parts of 8²/40 = 1.6 and two parts of 0.",
          ],
          [
            "p-value",
            "Earn the point for 2 degrees of freedom and a p-value of about 0.041.",
          ],
        ],
        answer:
          "The app and no-reminder cells each differ from 40 by 8, so each adds 8²/40 = 1.6. The two text cells add 0. χ² = 4(1.6) = 6.4. The degrees of freedom are (3 − 1)(2 − 1) = 2. The p-value is about 0.041.",
        review: ["3.15", "calculate", "The statistic and the p-value"],
      },
      {
        id: "d",
        ask: "State a conclusion, with α = 0.05.",
        points: [
          [
            "Conclusion",
            "Earn the point for comparing 0.041 with 0.05 and saying in context that there is convincing evidence that the proportion who keep the habit is not the same for all three treatments.",
          ],
        ],
        answer:
          "Because 0.041 is less than 0.05, we reject H₀. There is convincing evidence that the proportion of people like these who keep the habit is not the same for the app, the text, and no reminder.",
        review: ["3.15", "conclude", "Say what you found"],
      },
      {
        id: "e",
        ask: "Construct a 95% confidence interval for the difference in the proportions who keep the habit (app − no reminder). Does it support the claim that the app helps?",
        points: [
          [
            "Interval",
            "Earn the point for 0.20 ± 1.96√(0.6 × 0.4/80 + 0.4 × 0.6/80), or about (0.048, 0.352).",
          ],
          [
            "Claim",
            "Earn the point for yes, because every value in the interval is greater than 0.",
          ],
        ],
        answer:
          "0.60 − 0.40 = 0.20, and the standard error is √(0.6 × 0.4/80 + 0.4 × 0.6/80) = 0.077. The interval is 0.20 ± 1.96(0.077), or about (0.048, 0.352). Every plausible difference is greater than 0, so there is convincing evidence that a greater proportion of people like these keep the habit with the app than with no reminder.",
        review: ["3.11", "zero", "Zero, and other claims"],
      },
      {
        id: "f",
        ask: "Can the researchers conclude that the app caused the difference, and for whom? Explain.",
        points: [
          [
            "Scope",
            "Earn the point for yes to cause, because of random assignment, but only for people like these volunteers, because they were not a random sample of a larger population.",
          ],
        ],
        answer:
          "Yes. The treatments were assigned at random, so the groups should be alike in other ways, and the difference can be put down to the app. But the volunteers were not a random sample of all adults, so the conclusion applies only to people like them.",
        review: ["3.11", "say-it", "Say what it means"],
      },
    ],
    alternate:
      "In (a), you may write the hypotheses with symbols: H₀: p₁ = p₂ = p₃, and Hₐ: at least one of them is different. Define each p.",
    errors: [
      "Calling it a test for independence. The researchers made the groups.",
      "Writing in (a) that all three proportions are different. It is enough that they are not all the same.",
      "Checking observed counts instead of expected counts.",
      "Pooling the two proportions in part (e). An interval keeps them separate.",
      "Applying the result to “everyone” in part (f).",
    ],
  }),
];
