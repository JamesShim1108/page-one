import { bank as build, question } from "../../../kit.js";

export const bank = build("3.6", [
  question(
    "what-it-is",
    4,
    "easy",
    "Which question does a p-value answer?",
    [
      [
        "How likely is it that the null hypothesis is true?",
        "The p-value assumes that it is true.",
      ],
      ["If the null is true, how likely is a result this extreme?", null],
      [
        "How large is the difference between the groups?",
        "A p-value does not measure size.",
      ],
      ["How many people should be in the sample?", "This is decided before the study."],
    ],
    "A",
    "It measures how surprising the data would be if nothing were going on.",
    "Identify the word “if.”",
  ),
  question(
    "which-tail",
    4,
    "easy",
    "Which p-value gives the strongest evidence against the null hypothesis?",
    [
      ["0.51", "This result would be very ordinary."],
      ["0.20", "This would happen one time in five."],
      ["0.049", "This is fairly strong, but another is smaller."],
      ["0.003", null],
    ],
    "C",
    "The smaller the p-value, the more surprising the data would be if the null were true.",
    "Which result would be the rarest?",
  ),
  question(
    "what-it-is",
    3,
    "easy",
    "In a simulation of a true null hypothesis, 18 of 600 samples gave a result at least as extreme as the one observed. What is the p-value?",
    [
      ["0.03", null],
      ["0.18", "Divide 18 by 600."],
      ["0.30", "The decimal point is in the wrong place."],
      ["0.97", "This is the share of samples that were less extreme."],
    ],
    "C",
    "18/600 = 0.03.",
    "What fraction of the simulated samples were as extreme?",
  ),
  question(
    "which-tail",
    3,
    "medium",
    "A test of H₀: p = 0.30 against Hₐ: p ≠ 0.30 gives z = 2.0. The area to the right of 2.0 is about 0.023. What is the p-value?",
    [
      ["0.023", "This counts only one tail."],
      ["0.012", "This cuts the area in half instead of doubling it."],
      ["0.046", null],
      ["0.954", "This is the area in the middle."],
    ],
    "A",
    "The alternative is two-sided, so results as far below 0.30 count too: 2(0.023) = 0.046.",
    "How many tails does ≠ use?",
  ),
  question(
    "say-it",
    4,
    "medium",
    "A test of whether more than 40% of a town’s adults own a dog has a p-value of 0.12. Which is the best interpretation?",
    [
      [
        "There is a 12% chance that 40% of adults own a dog.",
        "A p-value is not the probability of the null.",
      ],
      [
        "If 40% of adults own a dog, a sample proportion this high or higher would occur about 12% of the time.",
        null,
      ],
      [
        "About 12% of the adults in the town own a dog.",
        "The p-value is not an estimate of p.",
      ],
      [
        "If more than 40% own a dog, the test will be incorrect 12% of the time.",
        "The p-value assumes the null rather than the alternative.",
      ],
    ],
    "D",
    "It assumes the null, gives the direction, and is in context.",
    "Check that it starts with the null.",
  ),
  question(
    "say-it",
    4,
    "medium",
    "A p-value is 0.74. What can be concluded?",
    [
      ["The null hypothesis is true.", "A test never proves the null."],
      [
        "The alternative hypothesis is false.",
        "It might be true, but these data do not show it.",
      ],
      [
        "The null has a 74% chance of being true.",
        "A p-value is not a probability about a hypothesis.",
      ],
      ["The data are consistent with the null hypothesis.", null],
    ],
    "A",
    "A result like this would be common if the null were true, so there is no convincing evidence against it.",
    "What does “not guilty” mean?",
  ),
  question(
    "what-it-is",
    4,
    "hard",
    "A coin is flipped 100 times and lands heads 61 times. Which event is used for the p-value in a test of Hₐ: p > 0.5?",
    [
      ["61 or more heads, if the coin is fair", null],
      [
        "Exactly 61 heads, if the coin is fair",
        "“At least as extreme” includes higher counts.",
      ],
      [
        "61 or more heads, if the coin favors heads",
        "The p-value assumes the null rather than the alternative.",
      ],
      [
        "39 or fewer heads, or 61 or more, if the coin is fair",
        "This would be correct for a two-sided alternative.",
      ],
    ],
    "D",
    "It assumes that the null is true and counts results as far as 61, or farther, in the direction of Hₐ.",
    "Which way does Hₐ point?",
  ),
  question(
    "which-tail",
    4,
    "hard",
    "For the same data, a one-sided test gives a p-value of 0.04, and the sample proportion is on the side that Hₐ predicts. What would a two-sided test give?",
    [
      ["0.02", "The two-sided p-value is larger rather than smaller."],
      ["0.04", "The two-sided test counts a second tail."],
      ["0.08", null],
      ["0.96", "This is one minus the one-sided p-value."],
    ],
    "A",
    "It doubles, because results just as far on the other side count as well.",
    "Add the matching area in the other tail.",
  ),
]);
