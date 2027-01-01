import { bank as build, question } from "../../../kit.js";

export const bank = build("3.4", [
  question(
    "two-sentences",
    4,
    "easy",
    "What does a 90% confidence level mean?",
    [
      [
        "About 90% of the people in the population were in the sample.",
        "The level does not address the share of people sampled.",
      ],
      ["About 90% of intervals made in this way would contain the parameter.", null],
      [
        "The interval contains 90% of the values in the population.",
        "The interval estimates one number.",
      ],
      [
        "The estimate is 90% correct.",
        "The level describes the method rather than the quality of one estimate.",
      ],
    ],
    "C",
    "It is the long-run success rate of the method.",
    "Think of many samples rather than of one.",
  ),
  question(
    "use-it",
    4,
    "easy",
    "A 95% confidence interval for p is (0.31, 0.39). Which of the following claims do the data give convincing evidence against?",
    [
      ["p = 0.33", "This is inside the interval."],
      ["p = 0.35", "This is the center of the interval."],
      ["p = 0.38", "This is inside the interval."],
      ["p = 0.45", null],
    ],
    "C",
    "0.45 is outside the interval, so it is not a plausible value.",
    "Which value is not in the range?",
  ),
  question(
    "wrong-sentences",
    4,
    "easy",
    "Why is it wrong to say, “There is a 95% probability that p is in this interval”?",
    [
      ["p is a fixed number and does not vary.", null],
      [
        "The probability is really 5%.",
        "No probability applies once the interval has been made.",
      ],
      ["p is always in the interval.", "About 5% of intervals miss it."],
      ["The interval is too narrow for probability.", "The width is not relevant here."],
    ],
    "C",
    "Before you sample, the method has a 95% chance of success. Afterward, p is in the interval or it is not.",
    "What moves from sample to sample: p, or the interval?",
  ),
  question(
    "two-sentences",
    4,
    "medium",
    "From a random sample of a city’s adults, a 95% confidence interval for the proportion who exercise daily is (0.24, 0.32). Which is the best interpretation?",
    [
      [
        "95% of the city’s adults exercise between 24% and 32% of the time.",
        "This concerns time rather than a proportion of adults.",
      ],
      [
        "We are 95% confident that between 24% and 32% of the adults in the sample exercise daily.",
        "We know the proportion in the sample exactly.",
      ],
      [
        "We are 95% confident that the interval (0.24, 0.32) contains the proportion of all adults in the city who exercise daily.",
        null,
      ],
      [
        "95% of samples of this size will have a sample proportion between 0.24 and 0.32.",
        "The interval estimates p and does not describe other samples.",
      ],
    ],
    "B",
    "It names the parameter, the population, and the variable.",
    "Check that the sentence is about all adults in the city.",
  ),
  question(
    "use-it",
    4,
    "medium",
    "A 95% confidence interval for the proportion of residents who support a tax is (0.47, 0.55). The mayor says that most residents support it. What is the best response?",
    [
      [
        "The claim is supported, because the center of the interval is 0.51.",
        "The center alone is not enough. Consider the entire interval.",
      ],
      [
        "The claim is false, because the interval includes 0.47.",
        "The interval also includes values above 0.50, so the claim may be true.",
      ],
      [
        "The claim is supported, because most of the interval is above 0.50.",
        "Values below 0.50 are still plausible.",
      ],
      ["The claim is not supported, because values below 0.50 are plausible.", null],
    ],
    "C",
    "“Most” means more than 0.50. The interval includes 0.47 to 0.50, so there is not convincing evidence.",
    "Is every value in the interval above 0.50?",
  ),
  question(
    "two-sentences",
    3,
    "medium",
    "Two hundred students each take a random sample from the same population and make a 95% confidence interval for p. About how many of the intervals will miss p?",
    [
      ["5", "5 is a percent here rather than a count."],
      ["10", null],
      ["95", "This is the percent that contain p."],
      ["190", "This is the number that contain p."],
    ],
    "A",
    "About 5% miss, and 5% of 200 is 10.",
    "What percent of the intervals miss?",
  ),
  question(
    "use-it",
    4,
    "hard",
    "A 99% confidence interval for p does not contain 0.60. What must be true of a 90% confidence interval from the same data?",
    [
      ["It does not contain 0.60 either.", null],
      ["It contains 0.60, because it is wider.", "It is narrower."],
      ["It may or may not contain 0.60.", "It lies completely inside the 99% interval."],
      ["It has a different center, so nothing can be said.", "Both are centered at p̂."],
    ],
    "C",
    "The 90% interval has the same center and is narrower, so any value outside the 99% interval is outside it as well.",
    "Draw one interval inside the other.",
  ),
  question(
    "wrong-sentences",
    4,
    "hard",
    "A student writes, “We are 95% confident that p̂ is between 0.40 and 0.48.” What is the error?",
    [
      ["The interval should be written with percents.", "Either form is acceptable."],
      [
        "The student should have written “95% certain.”",
        "“Confident” is the usual word.",
      ],
      ["The interval is about p, and p̂ is known exactly.", null],
      [
        "The confidence level must be chosen after the interval has been calculated.",
        "It is chosen before.",
      ],
    ],
    "D",
    "p̂ is 0.44, the center of the interval. The unknown is p.",
    "Which of the two numbers do we not know?",
  ),
]);
