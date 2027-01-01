import { bank as build, question, stimulus, table } from "../../../kit.js";

const repairs = stimulus(
  table(
    "X = number of repairs that a new washing machine needs in its first five years (made up for practice)",
    ["x", "P(X = x)"],
    [
      ["0", "0.5"],
      ["1", "0.3"],
      ["2", "0.1"],
      ["3", "0.1"],
    ],
  ),
);

export const bank = build("2.9", [
  question(
    "mean",
    3,
    "easy",
    "What is the mean of X?",
    [
      ["1.5", "This is the mean of 0, 1, 2, and 3 with no weights."],
      ["0", "This is the most likely value."],
      ["0.8", null],
      ["0.25", "This is the mean of the four probabilities."],
    ],
    "A",
    "0(0.5) + 1(0.3) + 2(0.1) + 3(0.1) = 0.8.",
    "Multiply each value by its probability.",
    repairs,
  ),
  question(
    "interpret",
    4,
    "easy",
    "Which is the best interpretation of the mean of X, which is 0.8?",
    [
      ["In the long run, machines like this need about 0.8 repairs on average.", null],
      [
        "Each machine will need 0.8 of a repair.",
        "A mean describes many machines rather than each one.",
      ],
      ["80% of machines will need a repair.", "50% need at least one."],
      ["A machine will most likely need 1 repair.", "The most likely number is 0."],
    ],
    "D",
    "A mean is a long-run average, stated in context.",
    "Identify “average” and “in the long run.”",
    repairs,
  ),
  question(
    "spread",
    4,
    "easy",
    "What does the standard deviation of a random variable measure?",
    [
      ["The most likely value", "This is where the distribution is highest."],
      ["The difference between the largest and smallest values", "This is the range."],
      [
        "The probability of an unusual value",
        "It is a distance rather than a probability.",
      ],
      ["How far values typically are from the mean", null],
    ],
    "B",
    "A larger one means that results vary more from try to try.",
    "It means what it meant for data in Unit 1.",
  ),
  question(
    "mean",
    3,
    "medium",
    "A game costs $3 to play. A player wins $10 with probability 0.2 and nothing otherwise. What is the player’s mean gain per game, after the cost?",
    [
      ["$2", "This is the mean amount won before the cost."],
      ["−$1", null],
      ["$7", "This is the gain when the player wins."],
      ["−$3", "This is the gain when the player loses."],
    ],
    "A",
    "10(0.2) + 0(0.8) − 3 = −1. Over many games, the player loses about $1 per game.",
    "Find the mean amount won, and then take away the cost.",
  ),
  question(
    "spread",
    3,
    "medium",
    "X is 0 with probability 0.5 and 10 with probability 0.5. What are its mean and standard deviation?",
    [
      ["Mean 5, standard deviation 5", null],
      ["Mean 5, standard deviation 25", "This is the variance. Take the square root."],
      ["Mean 5, standard deviation 0", "The values are not all equal to the mean."],
      [
        "Mean 10, standard deviation 5",
        "The two values are equally likely, so the mean is halfway.",
      ],
    ],
    "B",
    "Both values are 5 away from the mean: √(25(0.5) + 25(0.5)) = 5.",
    "How far is each value from the mean?",
  ),
  question(
    "spread",
    4,
    "medium",
    "Two investments have the same mean gain of $50. The standard deviation is $10 for the first and $400 for the second. Which of the following statements is correct?",
    [
      [
        "The second is better, because it will gain more in the long run.",
        "The means are equal.",
      ],
      [
        "The first can never lose money.",
        "The standard deviation does not rule this out.",
      ],
      ["They have equal long-run averages, but results vary more for the second.", null],
      [
        "The second gains $400 more on average.",
        "$400 concerns variation rather than the average.",
      ],
    ],
    "A",
    "The mean tells you about the center, and the standard deviation tells you about the risk.",
    "Read the two numbers separately.",
  ),
  question(
    "spread",
    3,
    "hard",
    "The mean number of repairs is 0.8. What is the standard deviation of X?",
    [
      ["0.96", "This is the variance."],
      ["0.98", null],
      ["1.60", "This is Σ x² · P(x). Subtract the square of the mean."],
      ["1.12", "This is the standard deviation of 0, 1, 2, and 3 with no weights."],
    ],
    "A",
    "0.64(0.5) + 0.04(0.3) + 1.44(0.1) + 4.84(0.1) = 0.96, and √0.96 is about 0.98.",
    "Square each distance from 0.8, weigh it, add, and take the root.",
    repairs,
  ),
  question(
    "mean",
    3,
    "hard",
    "An insurance company charges $300 for a policy that pays $20,000 if a phone tower is hit by lightning. The probability of a hit in a year is 0.008. What is the company’s mean gain on each policy?",
    [
      ["$160", "This is the mean payment."],
      ["$300", "This omits the payments."],
      ["−$19,700", "This is the gain in a year when the tower is hit."],
      ["$140", null],
    ],
    "A",
    "300 − 20,000(0.008) = 300 − 160 = 140.",
    "How much does the company pay out on average?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "interpret",
    4,
    "medium",
    "X is the number of goals that a team scores in a game, and the mean of X is 1.4. Which interpretation is best?",
    [
      ["Over many games, the team averages about 1.4 goals per game.", null],
      [
        "The team will score 1.4 goals in its next game.",
        "No single game can have 1.4 goals. The mean describes the long run.",
      ],
      [
        "In its next 10 games, the team will score exactly 14 goals.",
        "The total for 10 games varies from one set of games to another.",
      ],
      [
        "In most games, the team scores 1 or 2 goals.",
        "The mean does not say which values are most common.",
      ],
    ],
    "D",
    "The mean of a random variable is its average over many repetitions.",
    "Look for the long run, the average, and the context.",
    { bookOnly: true },
  ),
]);
