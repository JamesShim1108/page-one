import { chances, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.10", {
  summary:
    "How to calculate probabilities, the mean, and the standard deviation for a binomial distribution.",
  minutes: 9,
  learningGoals: [
    "2.10.A Justify whether a random variable is binomial.",
    "2.10.B Calculate the mean and the standard deviation of a binomial distribution.",
    "2.10.C Interpret the mean, the standard deviation, and probabilities in context.",
    "2.10.D Estimate binomial probabilities by simulation.",
    "2.10.E Calculate binomial probabilities.",
  ],
  bigIdea:
    "Check four things first. If all four hold, you know the whole distribution from two numbers, n and p.",
  context: "A mistake that teachers see often is using this model without checking it.",
  sections: [
    section(
      "check",
      "Four checks.",
      [
        table(
          "The word BINS can help you to remember",
          ["Letter", "Check", "10 free throws, 70% shooter"],
          [
            ["B", "Binary: each try is a success or a failure", "Made or missed"],
            ["I", "Independent tries", "One shot does not affect the next"],
            ["N", "Number of tries is fixed", "10"],
            ["S", "Same probability of success", "0.7 each time"],
          ],
        ),
        sort(
          "Binomial or not?",
          "Is the random variable binomial?",
          ["Binomial", "Not binomial"],
          [
            [
              "The number of sixes in 20 rolls of a fair die",
              0,
              "All four checks hold: n = 20 and p = 1/6.",
            ],
            [
              "The number of rolls until the first six",
              1,
              "The number of tries is not fixed.",
            ],
            [
              "The number of aces in 5 cards dealt from one deck",
              1,
              "The draws are not independent, because no card is put back.",
            ],
            [
              "The number of heads in 50 flips of a bent coin",
              0,
              "The coin may be unfair, but p is the same each time.",
            ],
          ],
        ),
      ],
      "Binary, independent, a fixed number, and the same p.",
    ),
    section(
      "formula",
      "The formula, in three pieces.",
      [
        "P(X = x) = C(n, x) · pˣ · (1 − p)ⁿ⁻ˣ",
        table(
          "Exactly 2 made of 3 tries, with p = 0.7",
          ["Piece", "Meaning", "Value"],
          [
            ["C(n, x)", "How many orders", "C(3, 2) = 3"],
            ["pˣ", "The successes", "0.7² = 0.49"],
            ["(1 − p)ⁿ⁻ˣ", "The failures", "0.3¹ = 0.3"],
            ["Product", "P(X = 2)", "3(0.49)(0.3) = 0.441"],
          ],
        ),
        "A calculator can do this too. On the exam, name the distribution and its numbers: “X is binomial with n = 3 and p = 0.7, and P(X = 2) = 0.441.” Calculator commands alone may not earn the points.",
      ],
      "Orders × successes × failures.",
    ),
    section(
      "center-spread",
      "The mean and the spread.",
      [
        "For a binomial variable, there are shortcuts: μ = np and σ = √(np(1 − p)).",
        "For 10 free throws at 70%, μ = 10(0.7) = 7 and σ = √(10 · 0.7 · 0.3), or about 1.45. In many sets of 10 shots, she would make about 7 on average, and the number made would typically vary from 7 by about 1.45.",
        chances(
          "Binomial with n = 10 and p = 0.7",
          "A probability histogram for 0 to 10 made shots. The bars are almost 0 up to 3, then 0.04 at 4, 0.10 at 5, 0.20 at 6, 0.27 at 7, 0.23 at 8, 0.12 at 9, and 0.03 at 10.",
          {
            values: [
              0.000006, 0.000138, 0.0014, 0.009, 0.0368, 0.1029, 0.2001, 0.2668, 0.2335,
              0.1211, 0.0282,
            ],
            unit: "made",
          },
        ),
      ],
      "Mean np, standard deviation √(np(1 − p)).",
    ),
  ],
  terms: {
    "Binomial random variable":
      "The number of successes in a fixed number of independent tries with the same probability of success.",
    "Binomial distribution":
      "The probability distribution of a binomial random variable.",
    Success: "The result that you are counting. It does not have to be good.",
    "Binomial coefficient":
      "C(n, x), the number of orders in which x successes can happen in n tries.",
  },
  connections: [
    {
      type: "School",
      title: "Guessing on a quiz",
      body: "A quiz has 10 multiple-choice questions with four choices each. A student who has not studied guesses on all of them.",
      transferQuestion:
        "How many would you expect the student to get right, and how likely is a score of 6 or more?",
      feedback:
        "The number right is binomial with n = 10 and p = 0.25, so the mean is 2.5. The probability of 6 or more is only about 0.02. Guessing is a poor plan.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
