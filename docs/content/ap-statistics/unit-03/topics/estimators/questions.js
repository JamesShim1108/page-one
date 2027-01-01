import { bank as build, question } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "statistic-parameter",
    4,
    "easy",
    "In a random sample of 80 voters, 52 support a plan. What is the point estimate of the proportion of all voters who support it?",
    [
      ["0.35", "This is the proportion who do not support it."],
      ["0.52", "This is the count with a decimal point."],
      ["0.65", null],
      ["0.80", "This is the sample size with a decimal point."],
    ],
    "B",
    "p̂ = 52/80 = 0.65.",
    "Divide the number who support it by the number in the sample.",
  ),
  question(
    "statistic-parameter",
    1,
    "easy",
    "Which symbol stands for the proportion in a population?",
    [
      ["p", null],
      ["p̂", "This is the proportion in a sample."],
      ["x̄", "This is the mean of a sample."],
      ["n", "This is the size of a sample."],
    ],
    "B",
    "p is the parameter, and p̂ is the statistic that estimates it.",
    "A “hat” means an estimate.",
  ),
  question(
    "bias-variability",
    4,
    "easy",
    "What does it mean that an estimator is unbiased?",
    [
      [
        "Every sample gives the exact value of the parameter.",
        "Estimates still vary from sample to sample.",
      ],
      [
        "The estimates do not vary from one sample to another.",
        "This concerns variability, and it is never quite true.",
      ],
      [
        "The person who collects the data has no opinion about the result.",
        "In statistics, bias concerns the method rather than opinions.",
      ],
      ["Its sampling distribution is centered at the parameter.", null],
    ],
    "A",
    "On average, it is neither too high nor too low.",
    "Consider the center of many estimates.",
  ),
  question(
    "bias-variability",
    2,
    "medium",
    "A researcher takes many random samples of 50 and then many random samples of 500 from the same population. How do the two sets of sample proportions compare?",
    [
      ["The larger samples have less bias.", "Both are random, so both are unbiased."],
      ["The larger samples have less variability.", null],
      [
        "The larger samples have proportions that are higher.",
        "Both sets are centered at the same value.",
      ],
      [
        "The two sets have the same center and the same spread.",
        "The spread is smaller for the larger samples.",
      ],
    ],
    "A",
    "Both sets are centered at p, but those from samples of 500 are closer together.",
    "What does sample size change: the center, or the spread?",
  ),
  question(
    "bias-variability",
    2,
    "medium",
    "A school asks students in its library how many hours they study. What is the most likely result?",
    [
      ["An estimate that is too high, because of bias", null],
      [
        "An estimate that is too low, because of bias",
        "Students in a library probably study more than others do.",
      ],
      [
        "An unbiased estimate, because students were asked at school",
        "They were not chosen at random from all students.",
      ],
      [
        "An unbiased estimate, if enough students in the library are asked",
        "A larger sample of the wrong group keeps the bias.",
      ],
    ],
    "D",
    "Students in the library are not like all students, so the estimates miss in the same direction.",
    "How might students in a library differ from the rest?",
  ),
  question(
    "bias-variability",
    3,
    "medium",
    "Four methods are used many times to estimate a parameter that equals 40. Which results show high bias and low variability?",
    [
      ["39, 40, 41, 40, 40", "These are close together and centered at 40."],
      ["25, 55, 38, 47, 35", "These spread widely around 40."],
      ["51, 50, 52, 51, 51", null],
      ["45, 70, 58, 62, 80", "These are too high, but they also spread widely."],
    ],
    "D",
    "They are close together, near 51, but far from 40.",
    "Identify numbers that agree with each other and are incorrect.",
  ),
  question(
    "bias-variability",
    4,
    "hard",
    "Polls A and B both used random samples from one city. Poll A had 400 people, and Poll B had 1,600. Poll A gave 0.52, and Poll B gave 0.55. The true proportion was 0.53. What is the best conclusion?",
    [
      [
        "Poll B must have been biased, because its estimate was farther from the truth.",
        "One estimate cannot show bias.",
      ],
      [
        "Poll A used a better method, because smaller samples have less variability.",
        "Smaller samples have more variability.",
      ],
      [
        "Poll B should have been exact, because its sample was four times as large.",
        "Even large samples vary.",
      ],
      [
        "Poll A was closer this time, although Poll B’s method has less variability.",
        null,
      ],
    ],
    "A",
    "Both methods are unbiased. The larger sample is closer on average but not in every case.",
    "Judge a method by many samples rather than by one.",
  ),
  question(
    "statistic-parameter",
    1,
    "hard",
    "“We surveyed all 214 employees of the company, and 61% take the bus.” Why is no inference needed to say what proportion of the employees take the bus?",
    [
      ["The survey used a random sample of the employees.", "It used all of them."],
      [
        "The 61% is a parameter and not an estimate, because every employee was surveyed.",
        null,
      ],
      ["The sample is large enough to be normal.", "Size and shape are not the reason."],
      [
        "The 61% is an unbiased estimate of the proportion at all companies.",
        "It does not address other companies.",
      ],
    ],
    "D",
    "A census measures the entire population, so nothing must be estimated.",
    "Who was excluded from the survey?",
  ),
]);
