import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "You do not know μ. That is why you are sampling. You do not know σ either, and that takes a new curve.",
  minutes: 9,
  learningGoals: [
    "4.2.A Describe t-distributions.",
    "4.2.B Identify an appropriate confidence interval procedure for a population mean or mean difference.",
    "4.2.C Verify the conditions.",
    "4.2.D Calculate the confidence interval.",
    "4.2.E Calculate the standard error and the margin of error.",
  ],
  bigIdea: "Use s in place of σ, and pay for it with t in place of z.",
  context:
    "An interval for a mean has the same form as one for a proportion: estimate ± critical value × standard error.",
  sections: [
    section(
      "t-curve",
      "Why t?",
      [
        "The formula for the spread of x̄ uses σ, which you almost never know. So you use the standard deviation of your sample, s. But s varies from sample to sample too. The t-distribution allows for this extra uncertainty.",
        image(
          "t-curves",
          "Three bell-shaped curves centered at 0. The normal curve is dashed. The curve for t with 8 degrees of freedom is slightly lower with slightly wider tails. The curve for t with 2 degrees of freedom is lower still, with much wider tails.",
          "Fewer degrees of freedom mean wider tails. Original drawing by Page One.",
          [
            "What would the t-curve with 200 degrees of freedom look like?",
            "Almost exactly like the normal curve. A large sample gives a good estimate of σ, so there is little left to allow for.",
          ],
        ),
        "For one sample, df = n − 1. With 25 values, use 24 degrees of freedom.",
      ],
      "Wider tails, because s is only an estimate.",
    ),
    section(
      "choose",
      "One list or pairs?",
      [
        "Use a one-sample t-interval for a population mean when you have one sample of numbers. Use the same procedure for matched pairs. Subtract within each pair, and you have one list of differences.",
        sort(
          "One mean or a mean difference?",
          "Choose the parameter for each study.",
          ["A population mean, μ", "A population mean difference, μd"],
          [
            [
              "A random sample of 50 trees is measured to estimate their height.",
              0,
              "There is one value for each tree.",
            ],
            [
              "The same 30 patients are tested before and after a treatment.",
              1,
              "Subtract to get one change for each patient.",
            ],
            [
              "The waiting times of 80 random callers are recorded.",
              0,
              "There is one list of times.",
            ],
            [
              "Each of 25 people tries two chairs and rates both.",
              1,
              "Each person gives a pair of ratings.",
            ],
          ],
        ),
        [
          "Say which way you subtract",
          "Define the difference: after − before, or before − after. The sign of the interval has no meaning without it.",
        ],
      ],
      "Pairs become one list of differences.",
    ),
    section(
      "conditions",
      "Three conditions",
      [
        table(
          "What to check",
          ["Condition", "How to check it"],
          [
            ["Randomization", "a random sample, or a randomized experiment"],
            ["10%", "n is at most 10% of the population (not needed for an experiment)"],
            [
              "Sample data",
              "the population is approximately normal, or n ≥ 30, or the graph shows no strong skewness or outliers",
            ],
          ],
        ),
        "With fewer than 30 values, look at the graph and say what you see. For pairs, look at the graph of the differences.",
      ],
      "Random, 10%, and shape.",
    ),
    section(
      "build",
      "Build one",
      [
        "A random sample of 16 batteries has x̄ = 50 hours and s = 6 hours, and the graph shows no strong skew or outliers. For 95% confidence and 15 degrees of freedom, t* = 2.131.",
        order(
          "From the data to the interval",
          "Put the steps in order.",
          [
            "Name it: a one-sample t-interval for a mean.",
            "Check the conditions.",
            "Standard error: 6/√16 = 1.5.",
            "Margin of error: 2.131(1.5) = 3.20.",
            "Interval: 50 ± 3.20, or (46.80, 53.20).",
          ],
          "On the exam, a calculator can find the interval. You still have to name the procedure, check the conditions, and interpret the result.",
        ),
      ],
      "x̄ ± t*(s/√n).",
    ),
  ],
  terms: {
    "t-distribution":
      "A symmetric, bell-shaped distribution with wider tails than the normal curve, used when σ is unknown.",
    "Degrees of freedom":
      "The number that decides which t-curve to use. For one sample, it is n − 1.",
    "Standard error of the mean": "The estimated standard deviation of x̄, s/√n.",
    "Matched pairs":
      "Data in which each value in one list belongs with one value in the other.",
    "Margin of error": "The critical value times the standard error.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name it completely",
      body: "A student writes, “I will use a t-interval.”",
      transferQuestion:
        "What should be added so that the reader knows exactly which procedure and parameter are meant?",
      feedback:
        "“I will use a one-sample t-interval for μd, the mean difference in reaction time (with music − without music) for all drivers like those in the study.” Give the number of samples, the parameter, the order of subtraction, and the population.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
