import { bank as build, question, stimulus, table } from "../../../kit.js";

const plots = stimulus(
  table(
    "Four random samples from large populations (made up for practice)",
    ["Sample", "n", "What the graph or the population shows"],
    [
      ["1", "45", "Skewed to the right"],
      ["2", "14", "Roughly symmetric, with no outliers"],
      ["3", "11", "Strongly skewed, with one outlier"],
      ["4", "8", "The population is known to be approximately normal"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "t-curve",
    4,
    "easy",
    "How is a t-distribution different from the standard normal distribution?",
    [
      ["It is skewed to the right", "It is symmetric."],
      ["It has more area in its tails", null],
      ["It has a mean that is greater than 0", "Its mean is 0."],
      ["It is used only for proportions", "It is used for means."],
    ],
    "A",
    "The extra area allows for the uncertainty that comes from using s in place of σ.",
    "Picture a bell that is lower in the middle.",
  ),
  question(
    "t-curve",
    3,
    "easy",
    "A random sample has 25 values. How many degrees of freedom are used for a one-sample t-interval?",
    [
      ["5", "This is the square root of 25."],
      ["25", "You must subtract 1."],
      ["26", "You subtract 1 and do not add it."],
      ["24", null],
    ],
    "C",
    "For one sample, df = n − 1 = 24.",
    "The formula is n minus something.",
  ),
  question(
    "choose",
    2,
    "easy",
    "Forty students take a test before and after a course. A teacher wants to estimate the mean gain. Which procedure fits?",
    [
      ["A one-sample t-interval for a mean difference", null],
      [
        "A two-sample t-interval for a difference in means",
        "The two sets of scores come from the same students.",
      ],
      ["A chi-square test for independence", "This is for two categorical variables."],
      ["A one-sample z-interval for a proportion", "A test score is quantitative."],
    ],
    "B",
    "Each student has two scores. Subtract them, and work with one list of 40 gains.",
    "Are there two groups of people, or one group measured twice?",
  ),
  question(
    "build",
    3,
    "medium",
    "A random sample of 16 batteries has a mean life of 50 hours and a standard deviation of 6 hours. What is the standard error of the mean?",
    [
      ["0.375 hours", "This divides 6 by 16."],
      [
        "2.13 hours",
        "This is close to the critical value rather than the standard error.",
      ],
      ["1.5 hours", null],
      ["6 hours", "This is the standard deviation of single batteries."],
    ],
    "A",
    "SE = s/√n = 6/√16 = 1.5 hours.",
    "Divide s by √n.",
  ),
  question(
    "build",
    3,
    "medium",
    "For the same 16 batteries, with x̄ = 50 and SE = 1.5, the critical value for 95% confidence is t* = 2.131. What is the interval?",
    [
      ["(47.06, 52.94)", "This uses 1.96 in place of t*."],
      ["(48.5, 51.5)", "This goes only one standard error each way."],
      ["(37.2, 62.8)", "This uses s = 6 in place of the standard error."],
      ["(46.80, 53.20)", null],
    ],
    "C",
    "50 ± 2.131(1.5) = 50 ± 3.20.",
    "Multiply the critical value by the standard error, and then go both ways from 50.",
  ),
  question(
    "conditions",
    4,
    "medium",
    "A one-sample t-interval needs a check of the sample data. For which sample in the table is the condition NOT met?",
    [
      ["Sample 1", "It has 45 values, and 45 is at least 30."],
      ["Sample 3", null],
      ["Sample 4", "The population is known to be approximately normal."],
      ["Sample 2", "It is small but roughly symmetric with no outliers."],
    ],
    "D",
    "It has only 11 values, and they are strongly skewed with an outlier.",
    "If n is less than 30, what must the graph look like?",
    plots,
  ),
  question(
    "build",
    3,
    "hard",
    "For a given sample, why is a 95% t-interval wider than an interval that uses 1.96?",
    [
      ["The t-interval uses a larger sample", "The sample is the same."],
      ["The t-interval is not centered on x̄", "Both are centered on x̄."],
      ["The critical value t* is greater than 1.96", null],
      ["The standard error is larger for t", "Both use s/√n."],
    ],
    "A",
    "With wider tails, you have to go farther from the center to hold 95% of the area.",
    "Which part of the formula is different?",
  ),
  question(
    "conditions",
    4,
    "hard",
    "Researchers choose 20 volunteers and assign each one at random to try two keyboards, in random order. Why do they not need to check the 10% condition?",
    [
      ["It is an experiment and not a sample from a population", null],
      ["The 10% condition is only for proportions", "It applies to means as well."],
      ["Volunteers are always a random sample", "They are not."],
      [
        "Twenty is always less than 10% of people",
        "This is not the reason, and it is not always true.",
      ],
    ],
    "C",
    "The 10% condition is about sampling without replacement. Random assignment meets the randomization condition here.",
    "Were the people sampled, or were treatments assigned?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "choose",
    2,
    "medium",
    "Which study calls for a one-sample t-interval for a mean difference?",
    [
      ["Each of 25 runners is timed in two kinds of shoes.", null],
      [
        "25 runners are timed in one kind of shoe, and 25 others in another kind.",
        "These are two separate groups, so a two-sample interval fits.",
      ],
      [
        "The heights of 25 runners are measured once.",
        "This gives one list, but there are no pairs to subtract.",
      ],
      [
        "25 runners are asked whether they like their shoes.",
        "This is a categorical variable, so a proportion fits.",
      ],
    ],
    "B",
    "Each runner gives a pair of times. Subtracting within the pairs gives one list of differences.",
    "Ask whether each person gives one number or two.",
    { bookOnly: true },
  ),
]);
