import { bank as build, question } from "../../../kit.js";

export const bank = build("3.14", [
  question(
    "the-curve",
    3,
    "easy",
    "Which describes every chi-square distribution?",
    [
      [
        "It is symmetric and centered at 0.",
        "This describes the standard normal distribution.",
      ],
      [
        "It is skewed left and is never a positive number.",
        "Chi-square values are never negative.",
      ],
      ["It is flat between 0 and 1.", "This describes a uniform distribution."],
      ["It is skewed right and never negative.", null],
    ],
    "A",
    "It begins at 0 and has a long tail to the right.",
    "Squares cannot be negative.",
  ),
  question(
    "which-test",
    2,
    "easy",
    "One random sample of 300 adults is sorted by age group and by favorite season. Which test looks for an association?",
    [
      [
        "A chi-square test for homogeneity",
        "This compares several samples or treatments.",
      ],
      ["A chi-square test for independence", null],
      ["A one-sample z-test", "This concerns a single proportion."],
      ["A two-sample z-interval", "This estimates one difference."],
    ],
    "A",
    "There is one sample, and there are two variables.",
    "Count the samples.",
  ),
  question(
    "set-up",
    2,
    "easy",
    "What is the large counts condition for a chi-square test?",
    [
      ["Every expected count is greater than 5.", null],
      [
        "Every observed count is greater than 5.",
        "The condition concerns expected counts.",
      ],
      ["The total is greater than 30.", "This is not the rule."],
      ["Every row has the same total.", "Row totals may differ."],
    ],
    "B",
    "Expected counts are what the null hypothesis predicts.",
    "Observed or expected?",
  ),
  question(
    "which-test",
    2,
    "medium",
    "A researcher takes separate random samples of nurses, teachers, and drivers and asks each person how he or she commutes to work. Which null hypothesis is appropriate?",
    [
      [
        "There is no association between age and way of getting to work.",
        "Age was not measured.",
      ],
      ["The proportion of nurses who drive is 0.5.", "This is for a one-sample test."],
      ["The distribution of ways to get to work is the same for all three jobs.", null],
      [
        "The distribution of ways to get to work is different for each of the three jobs.",
        "This is close to the alternative.",
      ],
    ],
    "D",
    "There are three samples and one variable, so this is a test for homogeneity.",
    "The null says “the same.”",
  ),
  question(
    "the-curve",
    4,
    "medium",
    "In a chi-square test, χ² is very close to 0. What does this mean?",
    [
      ["The table is close to what the null predicts.", null],
      [
        "The null hypothesis has now been proved to be true.",
        "A test never proves the null.",
      ],
      ["The p-value is close to 0.", "The p-value would be close to 1."],
      [
        "The two variables have a strong association.",
        "A strong association makes χ² large.",
      ],
    ],
    "C",
    "χ² sums the gaps between observed and expected counts, so small gaps give a small value.",
    "What does χ² measure?",
  ),
  question(
    "set-up",
    2,
    "medium",
    "A table has expected counts of 12.4, 7.6, 9.3, and 4.2. Which of the following statements is correct?",
    [
      [
        "The condition is met, because the total is greater than 30.",
        "Each expected count is checked.",
      ],
      [
        "The condition is met, because most of the counts are greater than 5.",
        "All of them must be.",
      ],
      [
        "The condition is not met, because the counts are not whole numbers.",
        "Expected counts need not be whole numbers.",
      ],
      ["The condition is not met, because one count is less than 5.", null],
    ],
    "B",
    "4.2 is too small, so the chi-square curve may not fit well.",
    "Check the smallest one.",
  ),
  question(
    "which-test",
    2,
    "hard",
    "240 volunteers are assigned at random to four diets, and after a month each one has lost, kept, or gained weight. Why is this a test for homogeneity and not for independence?",
    [
      [
        "The volunteers are not a random sample of all adults.",
        "This limits who the result applies to, but it does not decide the test.",
      ],
      [
        "The researchers made the four groups and compared one variable across them.",
        null,
      ],
      [
        "The table has more than two rows and two columns.",
        "Both tests can have tables of any size.",
      ],
      [
        "The volunteers were measured only once.",
        "This is true of many studies of both kinds.",
      ],
    ],
    "A",
    "In a test for independence, one sample is taken, and both variables are only observed. Here one of them, the diet, was assigned.",
    "Who decided which diet each person had?",
  ),
  question(
    "set-up",
    1,
    "hard",
    "Which is a correct alternative hypothesis for a test for homogeneity with five cities?",
    [
      [
        "The distribution of answers is different in every pair of cities.",
        "It is enough for one city to differ.",
      ],
      [
        "The distribution of answers is the same in all five cities.",
        "This is the null.",
      ],
      ["The distribution of answers is not the same in all five cities.", null],
      [
        "The distribution of answers in the first city has higher percents than that in the others.",
        "A chi-square test has no direction.",
      ],
    ],
    "A",
    "At least one distribution differs. The test does not say which.",
    "What is the opposite of “all the same”?",
  ),
]);
