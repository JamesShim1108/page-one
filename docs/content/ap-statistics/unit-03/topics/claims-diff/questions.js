import { bank as build, question } from "../../../kit.js";

export const bank = build("3.11", [
  question(
    "zero",
    4,
    "easy",
    "A 95% interval for p₁ − p₂ is (−0.06, 0.10). What does it show?",
    [
      [
        "Convincing evidence that p₁ is greater",
        "The interval includes negative values.",
      ],
      [
        "Convincing evidence that p₂ is greater",
        "The interval includes positive values.",
      ],
      ["No convincing evidence of a difference", null],
      ["Proof that the two are equal", "Many other differences are plausible as well."],
    ],
    "D",
    "Zero is inside the interval, so no difference is plausible.",
    "Is zero in the interval?",
  ),
  question(
    "say-it",
    4,
    "easy",
    "A 95% interval for p₁ − p₂ is (−0.30, −0.12). Which group has the higher proportion, according to the data?",
    [
      ["Group 2", null],
      ["Group 1", "A negative difference means that p₁ is smaller."],
      ["Neither, because the numbers are negative", "The sign tells which is higher."],
      ["Both, because zero is not in the interval", "One is higher than the other."],
    ],
    "B",
    "p₁ − p₂ is less than 0, so p₂ is greater.",
    "When is a difference negative?",
  ),
  question(
    "zero",
    4,
    "easy",
    "Which value of p₁ − p₂ means that the two proportions are equal?",
    [
      ["1", "This would mean that p₁ is 1 and p₂ is 0."],
      ["0.5", "This is a difference of 50 points."],
      ["−1", "This would mean that p₁ is 0 and p₂ is 1."],
      ["0", null],
    ],
    "B",
    "If the two are equal, their difference is 0.",
    "Subtract a number from itself.",
  ),
  question(
    "say-it",
    4,
    "medium",
    "Random samples of adults in Ohio (group 1) and Utah (group 2) give a 95% interval of (0.03, 0.11) for the difference in the proportions who own a boat. Which is the best interpretation?",
    [
      [
        "95% of the adults in Ohio own 3 to 11 more boats than the adults in Utah.",
        "The interval concerns proportions rather than numbers of boats.",
      ],
      [
        "We are 95% confident that the interval contains the difference in the proportions of all adults in Ohio and in Utah who own a boat.",
        null,
      ],
      [
        "We are 95% confident that between 3% and 11% of all the adults in the two states taken together own a boat.",
        "This is one proportion rather than a difference.",
      ],
      [
        "There is a 95% chance that the difference in the two samples is between 0.03 and 0.11.",
        "The difference in the samples is known.",
      ],
    ],
    "C",
    "It names the parameter, both populations, and the variable.",
    "Identify “difference,” “all adults,” and both states.",
  ),
  question(
    "zero",
    4,
    "medium",
    "A 95% interval for (new design − old design) in the proportion of visitors who buy is (0.01, 0.05). The designer says that the new design raises sales by at least 5 percentage points. What is the best response?",
    [
      [
        "The claim is supported, because the interval does not contain 0.",
        "This supports some increase, but not one of 5 points or more.",
      ],
      [
        "The claim is supported, because 0.05 is in the interval.",
        "Smaller values, such as 0.02, are plausible as well.",
      ],
      [
        "The claim is not supported, because most of the plausible increases are smaller than 5 points.",
        null,
      ],
      [
        "The claim is not supported, because the interval shows that the new design is worse.",
        "All of the values are positive, so the new design is better.",
      ],
    ],
    "B",
    "The data show an increase, but one of 1 or 2 points is plausible.",
    "Is every plausible value at least 0.05?",
  ),
  question(
    "not-proof",
    4,
    "medium",
    "A small study gives a 95% interval of (−0.02, 0.24) for the difference between a treatment and a placebo. What is the best next step?",
    [
      ["Repeat the study with a larger sample.", null],
      ["Report that the treatment has no effect.", "A large effect is still plausible."],
      ["Report that the treatment works.", "Zero is still plausible."],
      [
        "Change the confidence level until 0 is left out.",
        "Choosing the level to obtain an answer is not honest.",
      ],
    ],
    "D",
    "A larger sample gives a narrower interval, which may omit zero or show that any effect is small.",
    "What makes an interval narrower?",
  ),
  question(
    "zero",
    4,
    "hard",
    "A 90% interval for p₁ − p₂ is (0.01, 0.13). What can be concluded about the 99% interval from the same data?",
    [
      ["It must also omit 0.", "It is wider, so it may reach 0."],
      ["It must contain 0.13 but not 0.01.", "It contains the whole 90% interval."],
      ["It must have a larger center.", "The center remains at 0.07."],
      ["It is wider, and it contains 0.", null],
    ],
    "A",
    "The 90% margin is 0.06, so the standard error is 0.06/1.645 = 0.036. The 99% margin is 2.576 × 0.036 = 0.094, and 0.07 − 0.094 is less than 0.",
    "Find the center and the margin, and then make the margin larger.",
  ),
  question(
    "say-it",
    4,
    "hard",
    "Patients who volunteered were assigned at random to two groups. The interval for the difference omits 0. Which of the following conclusions is justified?",
    [
      [
        "The treatment caused a difference for all patients in the country.",
        "The volunteers were not a random sample of all patients.",
      ],
      ["The treatment caused a difference for patients like those in the study.", null],
      [
        "The treatment is associated with a difference, but it may not be the cause.",
        "Random assignment supports a claim about cause.",
      ],
      [
        "Nothing can be concluded, because the patients volunteered.",
        "This limits who the result applies to, but not the claim about cause.",
      ],
    ],
    "C",
    "Random assignment allows a claim about cause. Without random sampling, it applies only to similar people.",
    "There are two questions: cause, and for whom?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "not-proof",
    4,
    "medium",
    "A 95% confidence interval for p₁ − p₂ is (−0.03, 0.11). Which conclusion is justified?",
    [
      [
        "The interval is wrong, because a difference cannot be negative.",
        "A negative value means that p₂ is greater than p₁.",
      ],
      ["There is not convincing evidence of a difference.", null],
      [
        "There is convincing evidence that the proportions are equal.",
        "The interval includes 0, but it also includes 0.11. It cannot prove equality.",
      ],
      [
        "There is convincing evidence that p₁ is greater, because most of the interval is above 0.",
        "The whole interval has to be above 0 for this conclusion.",
      ],
    ],
    "C",
    "0 is a plausible value, so a difference has not been shown. Other values are also plausible, so equality has not been shown.",
    "Separate “no evidence of a difference” from “evidence of no difference.”",
    { bookOnly: true },
  ),
]);
