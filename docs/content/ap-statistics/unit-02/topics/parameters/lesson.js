import { chances, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "How to calculate and interpret the mean and standard deviation of a random variable.",
  minutes: 7,
  learningGoals: [
    "2.9.A Calculate the mean and the standard deviation of a discrete random variable.",
    "2.9.B Interpret the mean and the standard deviation in context.",
  ],
  bigIdea:
    "The mean is a long-run average. It does not have to be a value that can ever happen.",
  context:
    "In Unit 1, you found the mean and the standard deviation of data. This is the same idea for chance.",
  sections: [
    section(
      "mean",
      "The mean: weigh each value.",
      [
        "To find the mean, multiply each value by its probability, and add. It is also called the expected value.",
        "μ = Σ x · P(x)",
        table(
          "X = number of siblings",
          ["x", "P(x)", "x · P(x)"],
          [
            ["0", "0.20", "0"],
            ["1", "0.40", "0.40"],
            ["2", "0.25", "0.50"],
            ["3", "0.10", "0.30"],
            ["4", "0.05", "0.20"],
            ["Sum", "1.00", "1.40"],
          ],
        ),
        [
          "Do not round it",
          "No one has 1.4 siblings. That is fine. If you chose many students at random, the average number of siblings would be close to 1.4.",
        ],
      ],
      "Value times probability, added up.",
    ),
    section(
      "spread",
      "The standard deviation: a typical distance.",
      [
        "The standard deviation tells you how far values usually are from the mean. Take each distance from the mean, square it, weigh it by its probability, and add. This is the variance. Then take the square root.",
        "σ = √(Σ (x − μ)² · P(x))",
        "For the siblings, σ is about 1.07. The number of siblings of a randomly chosen student typically varies from the mean of 1.4 by about 1.07.",
        chances(
          "The siblings again. The mean is 1.4.",
          "A probability histogram with bars of 0.20 at 0, 0.40 at 1, 0.25 at 2, 0.10 at 3, and 0.05 at 4.",
          { values: [0.2, 0.4, 0.25, 0.1, 0.05], unit: "siblings" },
        ),
      ],
      "Square the distances, weigh them, add, and take the root.",
    ),
    section(
      "interpret",
      "Say what it means.",
      [
        "The exam often asks you to interpret, and a good sentence has three parts: the long run, the average, and the context.",
        sort(
          "Good interpretation?",
          "The mean number of tickets that a random driver gets in ten years is 1.2.",
          ["Good", "Not good"],
          [
            [
              "Over many randomly chosen drivers, the average number of tickets is about 1.2.",
              0,
              "It has the long run, the average, and the context.",
            ],
            ["Every driver gets 1.2 tickets.", 1, "Nobody can. The mean is an average."],
            [
              "A driver will probably get 1 ticket.",
              1,
              "The mean is not the most likely value.",
            ],
            [
              "If we sampled many drivers, they would have a mean of about 1.2 tickets each.",
              0,
              "This says the same thing in other words.",
            ],
          ],
        ),
      ],
      "Many tries, on average, in context.",
    ),
  ],
  terms: {
    "Mean of a random variable": "The long-run average value, μ = Σ x · P(x).",
    "Expected value": "Another name for the mean of a random variable.",
    "Standard deviation of a random variable":
      "A typical distance of the values from the mean.",
    Variance: "The square of the standard deviation.",
    Parameter: "A number that describes a population or a random variable.",
  },
  connections: [
    {
      type: "Money",
      title: "Is this ticket worth $2?",
      body: "A raffle sells 500 tickets for $2 each. One ticket wins $400, and four win $25. The rest win nothing.",
      transferQuestion:
        "What is the mean amount that a ticket wins? What does it tell you?",
      feedback:
        "400(1/500) + 25(4/500) = 0.80 + 0.20 = $1.00. Over many such raffles, a ticket wins $1 on average and costs $2, so a buyer loses $1 a ticket on average.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
