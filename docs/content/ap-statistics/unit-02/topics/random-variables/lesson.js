import { chances, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary: "How to represent the probability distribution of a discrete random variable.",
  minutes: 6,
  learningGoals: [
    "2.8.A Represent the probability distribution of a discrete random variable.",
  ],
  bigIdea:
    "A probability distribution is the full list: every value that can happen, and the probability of each one.",
  context:
    "Until now, events had names, such as “heads.” From here on, they have numbers, so you can average them.",
  sections: [
    section(
      "what-is-it",
      "A number decided by chance.",
      [
        "A random variable gives a number to each outcome of a random process. Let X be the number of heads in two flips of a fair coin. X can be 0, 1, or 2. A discrete random variable has values that you can list, such as counts.",
        sort(
          "Discrete or not?",
          "Can you list the possible values?",
          ["Discrete", "Continuous"],
          [
            [
              "The number of texts that you get today",
              0,
              "It is a count: 0, 1, 2, and so on.",
            ],
            ["The exact weight of a newborn baby", 1, "It can be any number in a range."],
            ["The number of red lights on your way to school", 0, "It is a count."],
            [
              "The time until the next bus comes",
              1,
              "It can be any number of minutes, with any fraction.",
            ],
          ],
        ),
      ],
      "If you can list the values, it is discrete.",
    ),
    section(
      "distribution",
      "Show every value and its chance.",
      [
        table(
          "X = number of siblings of a random student at a school (hypothetical data)",
          ["x", "P(X = x)"],
          [
            ["0", "0.20"],
            ["1", "0.40"],
            ["2", "0.25"],
            ["3", "0.10"],
            ["4", "0.05"],
          ],
        ),
        chances(
          "The same distribution as a graph",
          "A probability histogram. The bars are 0.20 at 0, 0.40 at 1, 0.25 at 2, 0.10 at 3, and 0.05 at 4. The tail goes to the right.",
          { values: [0.2, 0.4, 0.25, 0.1, 0.05], unit: "siblings" },
        ),
        "The probabilities must add to 1. If one is missing, subtract the others from 1 to find it.",
        [
          "Big X and little x",
          "X is the random variable, a number that you do not know yet. The small x is one value that it might have. P(X = 2) is read “the probability that X is 2.”",
        ],
      ],
      "Every value, every probability, and a sum of 1.",
    ),
    section(
      "cumulative",
      "Add as you go.",
      [
        "A cumulative distribution gives P(X ≤ x), the chance of getting x or less. Add the probabilities up to and including x. Here, P(X ≤ 1) = 0.20 + 0.40 = 0.60.",
        table(
          "Words and symbols",
          ["Words", "Symbols", "Siblings"],
          [
            ["At most 1", "P(X ≤ 1)", "0.60"],
            ["Fewer than 1", "P(X < 1)", "0.20"],
            ["At least 1", "P(X ≥ 1)", "0.80"],
            ["More than 1", "P(X > 1)", "0.40"],
          ],
        ),
        [
          "The end counts",
          "For a discrete variable, ≤ and < are not the same. Ask if the end value is included.",
        ],
      ],
      "At most: ≤. At least: ≥.",
    ),
  ],
  terms: {
    "Random variable": "A variable whose value is a number decided by a random process.",
    "Discrete random variable": "A random variable whose possible values can be listed.",
    "Probability distribution":
      "All of the possible values of a random variable with the probability of each.",
    "Cumulative probability distribution":
      "The probability that a random variable is less than or equal to each value.",
  },
  connections: [
    {
      type: "Business",
      title: "How many bagels to bake",
      body: "A baker writes down how many bagels she sells each morning for a year. Then she knows how often she sells 40 or fewer, 50 or fewer, and so on.",
      transferQuestion: "Which kind of distribution is this, and how could it help her?",
      feedback:
        "It is a cumulative distribution. If she sells 60 or fewer on 95% of mornings, then baking 60 means that she runs out only about 5% of the time.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
