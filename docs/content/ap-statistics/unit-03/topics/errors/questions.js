import { bank as build, question } from "../../../kit.js";

export const bank = build("3.8", [
  question(
    "two-errors",
    4,
    "easy",
    "What is a Type I error?",
    [
      ["Rejecting the null hypothesis although it is really true", null],
      ["Failing to reject a null hypothesis that is false", "This is a Type II error."],
      [
        "Using a sample that is too small for the test",
        "This is a problem with the conditions.",
      ],
      [
        "Making a mistake in the calculation of z",
        "This is a mistake but not one of the two errors.",
      ],
    ],
    "B",
    "You find evidence of something that is not there.",
    "Consider a false alarm.",
  ),
  question(
    "how-likely",
    3,
    "easy",
    "A test uses α = 0.01. If the null hypothesis is true, what is the probability of a Type I error?",
    [
      ["0.99", "This is the probability of a correct decision when the null is true."],
      ["0.05", "This would be correct if α were 0.05."],
      ["0.01", null],
      [
        "It cannot be found without the power.",
        "Power concerns what happens when the null is false.",
      ],
    ],
    "D",
    "The probability of a Type I error is equal to α.",
    "What does α measure?",
  ),
  question(
    "how-likely",
    3,
    "easy",
    "A test has power 0.85 against a certain alternative. What is the probability of a Type II error for this alternative?",
    [
      ["0.05", "This may be α, but it is not the probability of a Type II error."],
      ["0.15", null],
      ["0.85", "This is the probability of rejecting correctly."],
      ["1.85", "A probability cannot be greater than 1."],
    ],
    "C",
    "1 − 0.85 = 0.15.",
    "When the null is false, you reject it or you do not.",
  ),
  question(
    "in-context",
    4,
    "medium",
    "A school tests whether a new schedule raises the proportion of students who arrive on time. What would a Type II error be?",
    [
      [
        "The school finds evidence that it helps, and it does not help.",
        "This is a Type I error.",
      ],
      [
        "The school finds evidence that it helps, and it does help.",
        "This is a correct decision.",
      ],
      [
        "The school finds no convincing evidence that it helps, and it does not help.",
        "This is a correct decision.",
      ],
      ["The school finds no convincing evidence that it helps, but it does help.", null],
    ],
    "A",
    "The alternative is true, and the test missed it.",
    "Type II: you miss something real.",
  ),
  question(
    "how-likely",
    2,
    "medium",
    "Which change raises the power of a test and does not raise the probability of a Type I error?",
    [
      [
        "Raising α from 0.01 to 0.05",
        "This raises power, but it raises Type I errors as well.",
      ],
      ["Lowering α from 0.05 to 0.01", "This lowers power."],
      ["Taking a larger random sample", null],
      ["Taking a sample from people who volunteer", "This adds bias."],
    ],
    "A",
    "A larger sample makes p̂ vary less, so a real difference is easier to see, and α remains the same.",
    "Which change does not touch α?",
  ),
  question(
    "in-context",
    4,
    "medium",
    "A company tests a parachute strap. H₀: the straps meet the safety standard. Hₐ: they do not. Which error is more serious, and why?",
    [
      ["Type II, because unsafe straps would be used", null],
      [
        "Type II, because safe straps would be discarded",
        "This is the result of a Type I error.",
      ],
      [
        "Type I, because unsafe straps would be used",
        "In a Type I error, the straps are safe.",
      ],
      [
        "Type I, because safe straps would be discarded",
        "This is a real cost, but it is not as serious as a strap that fails.",
      ],
    ],
    "D",
    "In a Type II error, the straps are unsafe and the test does not show it.",
    "Match each error to what happens to the straps.",
  ),
  question(
    "two-errors",
    4,
    "hard",
    "A researcher rejected the null hypothesis. Later, better data showed that the null was true. What happened, and was the researcher careless?",
    [
      [
        "It was a Type II error, and the researcher must have been careless.",
        "The null was true and was rejected, so it was a Type I error.",
      ],
      [
        "It was a Type I error, and it can happen even if everything is done correctly.",
        null,
      ],
      [
        "It was a Type I error, and it shows that a condition was not checked.",
        "Errors happen by chance, even when all conditions are met.",
      ],
      [
        "It was a Type II error, and it can happen even if everything is done correctly.",
        "A Type II error is a failure to reject a false null.",
      ],
    ],
    "C",
    "With α = 0.05, about 5% of tests of true null hypotheses will reject by chance.",
    "Name the error first. Then ask what causes it.",
  ),
  question(
    "how-likely",
    3,
    "hard",
    "Two tests of H₀: p = 0.50 use the same α and the same sample size. Test A will be used where p is actually 0.55, and Test B where p is actually 0.70. Which has more power?",
    [
      [
        "Test A, because 0.55 is closer to the null value",
        "A small difference is harder to detect.",
      ],
      [
        "Both have the same power, because α is the same",
        "Power also depends on the true value.",
      ],
      [
        "Neither, because power depends only on the sample size",
        "It depends on three things, and sample size is one.",
      ],
      ["Test B, because 0.70 is farther from the null value", null],
    ],
    "A",
    "A large difference from the null value is easier to see.",
    "Which is easier to notice: a small change or a large one?",
  ),
]);
