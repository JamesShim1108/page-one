import { bank as build, question } from "../../../kit.js";

export const bank = build("3.12", [
  question(
    "hypotheses",
    1,
    "easy",
    "What is the null hypothesis in a test of a difference between two proportions?",
    [
      ["p̂₁ = p̂₂", "Hypotheses are about populations."],
      ["p₁ ≠ p₂", "This is a two-sided alternative."],
      ["p₁ > p₂", "This is a one-sided alternative."],
      ["p₁ = p₂", null],
    ],
    "A",
    "The null says that there is no difference.",
    "Parameters, with an equal sign.",
  ),
  question(
    "pool",
    3,
    "easy",
    "Sample 1 has 30 successes in 100. Sample 2 has 50 successes in 100. What is the pooled proportion?",
    [
      ["0.20", "This is the difference."],
      ["0.40", null],
      ["0.80", "Divide by 200 rather than by 100."],
      ["0.50", "This is p̂₂ alone."],
    ],
    "C",
    "(30 + 50)/(100 + 100) = 80/200 = 0.40.",
    "Add the successes, and divide by everyone.",
  ),
  question(
    "pool",
    4,
    "easy",
    "Why does a two-sample z-test use a pooled proportion?",
    [
      ["The null says that the two proportions are equal.", null],
      ["The two samples always have the same size.", "They do not have to."],
      ["The pooled proportion is easier to calculate.", "Ease is not the reason."],
      [
        "The alternative says that the two are different.",
        "The test assumes the null rather than the alternative.",
      ],
    ],
    "D",
    "If they are equal, both samples estimate one number, so we join them.",
    "What do you assume while you test?",
  ),
  question(
    "hypotheses",
    1,
    "medium",
    "A clinic wants to determine whether a new cream clears a rash in a greater proportion of patients than the old cream. Group 1 receives the new cream. What is the alternative hypothesis?",
    [
      ["p₁ − p₂ = 0", "This is the null hypothesis."],
      ["p₁ − p₂ < 0", "This would mean that the old cream works better."],
      ["p₁ − p₂ > 0", null],
      ["p̂₁ − p̂₂ > 0", "This concerns the samples."],
    ],
    "B",
    "“Greater” for the new cream, which is group 1, means that p₁ − p₂ is positive.",
    "Which group should be higher?",
  ),
  question(
    "pool",
    3,
    "medium",
    "In one sample, 12 of 40 people succeed. In another, 78 of 160 do. What is the pooled proportion?",
    [
      [
        "0.39",
        "This is close to the average of 0.30 and 0.4875, but the samples have different sizes.",
      ],
      ["0.45", null],
      ["0.30", "This is the first sample alone."],
      ["0.4875", "This is the second sample alone."],
    ],
    "A",
    "(12 + 78)/(40 + 160) = 90/200 = 0.45.",
    "Do not average the two proportions.",
  ),
  question(
    "conditions",
    2,
    "medium",
    "A student will compare two random samples, of 50 and 60 people. The pooled proportion is 0.15. Is the large counts condition met?",
    [
      [
        "Yes, because both samples have at least 30 people",
        "This is not the rule for proportions.",
      ],
      [
        "Yes, because 0.15 is greater than 0.10",
        "Compare counts with 10 rather than proportions with 0.10.",
      ],
      ["No, because the samples have different sizes", "They may differ."],
      ["No, because 50 × 0.15 is less than 10", null],
    ],
    "B",
    "50 × 0.15 = 7.5, and 60 × 0.15 = 9. Both are less than 10.",
    "Multiply each sample size by p̂c.",
  ),
  question(
    "hypotheses",
    4,
    "hard",
    "A study has H₀: p₁ − p₂ = 0 and Hₐ: p₁ − p₂ ≠ 0, for men (1) and women (2) who apply to a program. Which question was the study asking?",
    [
      [
        "Is the proportion admitted higher for women?",
        "This would give a one-sided alternative.",
      ],
      ["Is the proportion admitted different for men and for women?", null],
      [
        "Is the proportion admitted equal to 0?",
        "The 0 is the difference rather than a proportion.",
      ],
      [
        "Is the number of men who apply different from the number of women?",
        "The parameters are proportions admitted rather than counts of people.",
      ],
    ],
    "D",
    "The alternative says only that the difference is not zero, so it has no direction.",
    "What does ≠ say about direction?",
  ),
  question(
    "conditions",
    2,
    "hard",
    "To compare two apps, 80 people each use both of them, and each says of each app if it was easy. Why is a two-sample z-test not appropriate?",
    [
      ["The two samples are not independent, since the same people are in both.", null],
      [
        "The sample is too small, since each app needs at least 100 people.",
        "There is no such rule.",
      ],
      [
        "The variable is quantitative, since people gave a rating.",
        "They said only whether it was easy.",
      ],
      [
        "The test can be used only in an experiment with a placebo.",
        "It can be used for any two independent groups.",
      ],
    ],
    "D",
    "A person who finds one app easy may find most apps easy, so the two sets of answers are linked.",
    "How many different people are there?",
  ),
]);
