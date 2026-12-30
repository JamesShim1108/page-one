import { bank as build, question } from "../../../kit.js";

export const bank = build("3.13", [
  question(
    "calculate",
    3,
    "easy",
    "In a two-sample z-test, the difference in sample proportions is 0.12, and the pooled standard error is 0.05. What is z?",
    [
      ["0.006", "This is 0.12 × 0.05."],
      ["0.17", "This is 0.12 + 0.05."],
      ["2.4", null],
      ["0.42", "This divides the wrong way."],
    ],
    "D",
    "z = 0.12/0.05 = 2.4.",
    "How many standard errors is 0.12?",
  ),
  question(
    "interpret",
    4,
    "easy",
    "A two-sample z-test gives a p-value of 0.30, and α = 0.05. What is the conclusion?",
    [
      ["There is convincing evidence of a difference.", "0.30 is greater than 0.05."],
      [
        "The two population proportions must be equal.",
        "A test does not prove the null.",
      ],
      [
        "The two sample proportions are equal to each other.",
        "They may differ, but not by enough.",
      ],
      ["There is not convincing evidence of a difference.", null],
    ],
    "B",
    "The p-value is large, so we fail to reject the null.",
    "Compare 0.30 with 0.05.",
  ),
  question(
    "test-interval",
    4,
    "easy",
    "A researcher wants to estimate the size of the difference between two proportions. What should be calculated?",
    [
      ["A confidence interval", null],
      ["A p-value", "It does not measure size."],
      ["A pooled proportion", "This is one estimate for both groups."],
      ["A significance level", "This is chosen rather than calculated."],
    ],
    "C",
    "An interval gives a range of plausible differences.",
    "Which one gives a range?",
  ),
  question(
    "calculate",
    3,
    "medium",
    "Group 1 has 50 successes in 100, and group 2 has 30 in 100. Which expression is the pooled standard error?",
    [
      [
        "√(0.5 × 0.5/100 + 0.3 × 0.7/100)",
        "This is the unpooled standard error, for an interval.",
      ],
      ["√(0.4 × 0.6 × (1/100 + 1/100))", null],
      ["√(0.4 × 0.6/100)", "This omits one of the samples."],
      [
        "√(0.2 × 0.8 × (1/100 + 1/100))",
        "0.2 is the difference rather than the pooled proportion.",
      ],
    ],
    "A",
    "p̂c = 80/200 = 0.4.",
    "Find p̂c first.",
  ),
  question(
    "interpret",
    4,
    "medium",
    "A test compares the proportions of cats and dogs that are adopted within a week, with Hₐ: p₁ ≠ p₂. The p-value is 0.04. Which is the best interpretation?",
    [
      [
        "There is a 4% chance that cats and dogs are adopted at the same rate.",
        "A p-value is not the probability of the null.",
      ],
      [
        "If the two rates were equal, a difference at least this large in either direction would occur about 4% of the time.",
        null,
      ],
      [
        "The proportions of cats and of dogs that are adopted within a week differ by 4 percentage points.",
        "The p-value is not the difference.",
      ],
      [
        "If the two rates were different, this result would occur about 4% of the time in studies like this one.",
        "The p-value assumes that they are equal.",
      ],
    ],
    "A",
    "It assumes the null, and “either direction” fits the two-sided alternative.",
    "Begin with “if the two rates were equal.”",
  ),
  question(
    "test-interval",
    4,
    "medium",
    "A 95% interval for p₁ − p₂ is (0.04, 0.18). What would a two-sided test of H₀: p₁ = p₂ at α = 0.05 most likely show?",
    [
      ["It would reject H₀, because 0 is not in the interval.", null],
      [
        "It would fail to reject H₀, because 0 is not in the interval.",
        "Omitting 0 is evidence of a difference.",
      ],
      [
        "It would reject H₀, because 0.18 is greater than 0.05.",
        "The ends of the interval are not compared with α.",
      ],
      [
        "It would fail to reject H₀, because the interval is narrow.",
        "Width does not decide this.",
      ],
    ],
    "B",
    "Zero is not a plausible difference.",
    "Where is 0?",
  ),
  question(
    "interpret",
    4,
    "hard",
    "Two random samples show that a greater proportion of coffee drinkers than of other adults sleep poorly, with a p-value of 0.001. Which of the following conclusions is justified?",
    [
      [
        "Coffee causes poor sleep in adults.",
        "Nobody was assigned at random to drink coffee.",
      ],
      [
        "Coffee drinkers in the samples slept poorly, but nothing can be said about others.",
        "Random samples let us speak about the populations.",
      ],
      [
        "Poor sleep causes adults to drink coffee.",
        "This might be true, but this study cannot show it.",
      ],
      [
        "There is convincing evidence that a greater proportion of coffee drinkers sleep poorly.",
        null,
      ],
    ],
    "A",
    "Random samples allow a claim about the two populations. Without random assignment, we cannot say what causes the difference.",
    "Was there random assignment?",
  ),
  question(
    "calculate",
    3,
    "hard",
    "Two studies find the same difference, 0.06, with about the same pooled proportion. Study A had 100 people in each group, and Study B had 900. How do their z-statistics compare?",
    [
      [
        "They are equal, because the differences are equal.",
        "The standard errors are not equal.",
      ],
      ["B’s is 9 times as large.", "n is under a square root."],
      ["B’s is 3 times as large.", null],
      [
        "A’s is 3 times as large.",
        "The larger study has the smaller standard error, so its z is larger.",
      ],
    ],
    "B",
    "With 9 times as many people, the standard error is 1/√9 = 1/3 as large, so z is 3 times as large.",
    "How does the standard error change with n?",
  ),
]);
