import { bank as build, question, stimulus, table } from "../../../kit.js";

const blood = stimulus(
  table(
    "Probability that a randomly chosen donor at a clinic has each blood type (made up for practice)",
    ["Type", "Probability"],
    [
      ["O", "0.45"],
      ["A", "0.38"],
      ["B", "0.12"],
      ["AB", "?"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "rules",
    3,
    "easy",
    "What is the probability that a donor has type AB blood?",
    [
      ["0.25", "The four types are not equally likely."],
      ["0.95", "This is the probability of not having type AB."],
      ["0.05", null],
      ["0.12", "This is type B."],
    ],
    "B",
    "The probabilities add to 1, and 1 − (0.45 + 0.38 + 0.12) = 0.05.",
    "What must the four values sum to?",
    blood,
  ),
  question(
    "sample-space",
    3,
    "easy",
    "A letter is chosen at random from the word BANANA. What is the probability that it is an A?",
    [
      [
        "1/3",
        "This counts each different letter once. The six positions are the equally likely outcomes.",
      ],
      ["1/2", null],
      ["1/6", "There is more than one A."],
      ["1/26", "The letter is chosen from the word rather than from the alphabet."],
    ],
    "A",
    "Three of the six letters are A: 3/6 = 1/2.",
    "Count the letters, repeats and all.",
  ),
  question(
    "rules",
    3,
    "easy",
    "Which number could NOT be a probability?",
    [
      ["0", "This is an event that never occurs."],
      ["1", "This is an event that always occurs."],
      ["0.003", "This is small but allowed."],
      ["1.2", null],
    ],
    "C",
    "No event can happen more than 100% of the time.",
    "Every probability is from 0 to 1.",
  ),
  question(
    "complement",
    3,
    "medium",
    "A fair coin is flipped 5 times. What is the probability of at least one tail?",
    [
      ["31/32", null],
      ["1/32", "This is the probability of no tails."],
      ["5/32", "This is the probability of exactly one tail."],
      ["1/2", "This is the probability of a tail on one flip."],
    ],
    "B",
    "There are 2⁵ = 32 equally likely outcomes, and only one has no tails: 1 − 1/32.",
    "Find the probability of none first.",
  ),
  question(
    "sample-space",
    3,
    "medium",
    "Two fair dice are rolled. What is the probability that the sum is 10 or more?",
    [
      ["1/12", "This is the probability of exactly 10."],
      ["3/11", "The 11 sums are not equally likely."],
      ["1/6", null],
      ["1/4", "This counts 9 outcomes. There are 3 + 2 + 1."],
    ],
    "A",
    "There are 3 ways to get 10, 2 ways to get 11, and 1 way to get 12: 6/36 = 1/6.",
    "Count pairs of dice rather than sums.",
  ),
  question(
    "rules",
    3,
    "medium",
    "A donor is chosen at random. What is the probability that the donor has neither type O nor type A?",
    [
      ["0.83", "This is the probability of having one of them."],
      ["0.17", null],
      ["0.12", "This omits type AB."],
      ["0.55", "This is the probability of not having type O."],
    ],
    "C",
    "1 − (0.45 + 0.38) = 0.17.",
    "What is left when O and A are taken away?",
    blood,
  ),
  question(
    "sample-space",
    4,
    "hard",
    "A student says, “A person either wins the lottery or does not, so the probability of winning is 1/2.” What is the best response?",
    [
      [
        "The student is correct, because there are two outcomes.",
        "Two outcomes do not have to be equally likely.",
      ],
      [
        "The student is incorrect, because the probability must be 0.",
        "It is very small but not 0.",
      ],
      [
        "The student is incorrect, because the outcomes cannot be listed.",
        "They can be listed.",
      ],
      [
        "The student is incorrect, because the two outcomes are not equally likely.",
        null,
      ],
    ],
    "C",
    "Counting outcomes works only when each one has the same chance.",
    "What must be true before you may count and divide?",
  ),
  question(
    "complement",
    3,
    "hard",
    "The probability that a certain machine has no breakdowns in a month is 0.82. The probability of exactly one breakdown is 0.13. What is the probability of two or more?",
    [
      ["0.05", null],
      ["0.18", "This is the probability of at least one."],
      ["0.87", "This is the probability that it is not exactly one."],
      ["0.95", "This is the probability of none or one."],
    ],
    "B",
    "The complement of “two or more” is “none or one”: 1 − (0.82 + 0.13) = 0.05.",
    "What are all of the other possibilities?",
  ),
]);
