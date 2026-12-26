import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How many standard errors is your sample from the claim? That is all a t-statistic says.",
  minutes: 8,
  learningGoals: [
    "4.5.A Calculate an appropriate test statistic and p-value.",
    "4.5.B Interpret the p-value.",
    "4.5.C Justify a claim about the population based on the results of a hypothesis test.",
  ],
  bigIdea:
    "A result far from μ₀, measured in standard errors, would be rare if H₀ were true. That is evidence against H₀.",
  context:
    "The setup is done. Now the arithmetic, which is short, and the conclusion, which needs care.",
  sections: [
    section(
      "statistic",
      "The test statistic",
      [
        "t = (x̄ − μ₀)/(s/√n), with n − 1 degrees of freedom. The top is how far the sample is from the claim. The bottom is how far samples usually are.",
        table(
          "Three samples, with μ₀ = 50",
          ["x̄", "s", "n", "Standard error", "t"],
          [
            ["52", "9", "36", "1.5", "1.33"],
            ["52", "9", "144", "0.75", "2.67"],
            ["52", "18", "36", "3", "0.67"],
          ],
        ),
        "The sample mean is 52 each time. More data, or less variation, makes the same distance more convincing.",
      ],
      "Distance ÷ standard error.",
    ),
    section(
      "pvalue",
      "The p-value",
      [
        "The p-value is the probability of a t at least as extreme as yours, in the direction of Hₐ, if H₀ is true. Find it with technology or a table. For a two-sided test, double the area in one tail.",
        "To interpret it, begin with the assumption. “If the mean battery life is really 8 hours, there is a 7% chance of getting a sample mean this low or lower, by chance alone.”",
        [
          "What it is not",
          "It is not the probability that H₀ is true. It is a statement about data, made while we pretend that H₀ is true.",
        ],
      ],
      "“If H₀ is true, …”",
    ),
    section(
      "decision",
      "The decision",
      [
        "If the p-value is at most α, reject H₀. If it is greater, fail to reject H₀. Never accept H₀. A trial that ends in “not guilty” has not proved that the person is innocent.",
      ],
      "At most α: reject.",
    ),
    section(
      "conclusion",
      "The conclusion",
      [
        order(
          "A full conclusion",
          "Put the parts in order.",
          [
            "Compare: because 0.012 is less than α = 0.05,",
            "decide: we reject H₀.",
            "Conclude: there is convincing evidence that",
            "the mean time that all customers wait is greater than 20 minutes.",
          ],
          "Compare, decide, and conclude in context, in the words of Hₐ. Leave out any of these, and a point may go with it.",
        ),
        sort(
          "Which conclusions could earn the point?",
          "Each one follows a test. Sort them.",
          ["Could earn it", "Would lose it"],
          [
            [
              "“There is not convincing evidence that the mean speed goes up.”",
              0,
              "It is careful, and it is about Hₐ.",
            ],
            [
              "“The test proves that the mean is 20 minutes.”",
              1,
              "A test never proves H₀, or anything else.",
            ],
            ["“We accept H₀, since the p-value is large.”", 1, "Say “fail to reject.”"],
            [
              "“There is convincing evidence that the mean weight of all boxes is less than 500 grams.”",
              0,
              "It names the parameter, the population, and the direction.",
            ],
          ],
        ),
        [
          "Significant is not the same as important",
          "In a sample of 10,000, a change of 0.2 points can have a tiny p-value. The evidence for a change is strong. Whether 0.2 points matters is a question for a doctor.",
        ],
      ],
      "Compare, decide, and say it in context.",
    ),
  ],
  terms: {
    "t-statistic":
      "The number of standard errors between a sample mean and the value in the null hypothesis.",
    "p-value":
      "The probability of a result at least as extreme as the one observed, if the null hypothesis is true.",
    "Significance level": "The cutoff, α, that the p-value is compared with.",
    "Statistically significant":
      "Unlikely to have come from chance alone if the null hypothesis were true.",
  },
  connections: [
    {
      type: "Compare",
      title: "A test and an interval",
      body: "A two-sided test of μ = 50 gives a p-value of 0.20.",
      transferQuestion: "Would a 95% confidence interval from the same data contain 50?",
      feedback:
        "Yes. The test does not reject 50 at the 5% level, so 50 is still plausible, and the 95% interval contains it. If the p-value had been below 0.05, the interval would have left 50 out.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
