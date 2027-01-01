import { bank as build, question, stimulus, table } from "../../../kit.js";

const music = stimulus(
  table(
    "Grade and playing an instrument, for 300 students (made up for practice)",
    ["Grade", "Plays", "Does not", "Total"],
    [
      ["11th", "48", "112", "160"],
      ["12th", "42", "98", "140"],
      ["Total", "90", "210", "300"],
    ],
  ),
);

export const bank = build("2.7", [
  question(
    "independent",
    3,
    "easy",
    "A and B are independent. P(A) = 0.3 and P(B) = 0.6. What is P(A ∩ B)?",
    [
      ["0.90", "This adds the two."],
      ["0.72", "This is P(A ∪ B)."],
      ["0.18", null],
      ["0", "This would be true if they were mutually exclusive."],
    ],
    "B",
    "For independent events, multiply: 0.3 × 0.6 = 0.18.",
    "“And” with independent events is the simplest case.",
  ),
  question(
    "union",
    3,
    "easy",
    "P(A) = 0.5, P(B) = 0.4, and P(A ∩ B) = 0.1. What is P(A ∪ B)?",
    [
      ["0.8", null],
      ["0.9", "This counts the overlap twice."],
      ["1.0", "This adds the overlap. Take it away."],
      ["0.2", "This multiplies P(A) by P(B)."],
    ],
    "B",
    "0.5 + 0.4 − 0.1 = 0.8.",
    "Add both, and then subtract what was counted twice.",
  ),
  question(
    "independent",
    4,
    "easy",
    "Which pair of events is independent?",
    [
      ["It rains today, and the grass is wet.", "Rain makes wet grass more likely."],
      ["A person is tall, and the person has large feet.", "The two are linked."],
      [
        "The first card dealt is an ace, and so is the second card.",
        "The first card changes what is left.",
      ],
      ["A coin lands on heads, and a die shows a 6.", null],
    ],
    "C",
    "The coin indicates nothing about the die.",
    "In which pair does one event give no news about the other?",
  ),
  question(
    "independent",
    4,
    "medium",
    "Are being in 12th grade and playing an instrument independent for these students?",
    [
      [
        "No, because more 11th graders than 12th graders play.",
        "The groups have different sizes. Compare proportions.",
      ],
      ["Yes, because P(plays | 12th grade) is 0.30, and P(plays) is also 0.30.", null],
      [
        "No, because 42 students are in both groups.",
        "This shows that they are not mutually exclusive.",
      ],
      ["Yes, because no student is in two grades.", "This concerns grades only."],
    ],
    "A",
    "42/140 = 0.30, and 90/300 = 0.30. Knowing the grade does not change the probability.",
    "Compare a conditional probability with the overall one.",
    music,
  ),
  question(
    "union",
    3,
    "medium",
    "One of the students is chosen at random. What is the probability that the student is in 11th grade or plays an instrument?",
    [
      ["0.83", "This counts the 48 students in both groups twice."],
      ["0.16", "This is the probability of both."],
      ["0.67", null],
      ["0.30", "This is the probability that the student plays."],
    ],
    "A",
    "(160 + 90 − 48)/300 = 202/300, or about 0.67.",
    "Which students are in both groups?",
    music,
  ),
  question(
    "at-least-one",
    3,
    "medium",
    "A smoke alarm works 90% of the time. A house has two alarms that work independently. What is the probability that at least one works in a fire?",
    [
      ["0.99", null],
      ["0.81", "This is the probability that both work."],
      ["0.90", "This is the probability for one alarm."],
      ["0.18", "This is the probability that exactly one works."],
    ],
    "B",
    "P(neither works) = 0.1 × 0.1 = 0.01, and 1 − 0.01 = 0.99.",
    "Find the probability that both fail.",
  ),
  question(
    "not-the-same",
    4,
    "hard",
    "P(A) = 0.4, P(B) = 0.5, and P(A ∪ B) = 0.7. Which of the following statements is true?",
    [
      [
        "A and B are mutually exclusive but not independent.",
        "The overlap is 0.2 rather than 0.",
      ],
      [
        "A and B are neither independent nor mutually exclusive.",
        "Compare the overlap with 0.4 × 0.5.",
      ],
      [
        "A and B are both independent and mutually exclusive.",
        "Events with probabilities greater than 0 cannot be both.",
      ],
      ["A and B are independent but not mutually exclusive.", null],
    ],
    "B",
    "The overlap is 0.4 + 0.5 − 0.7 = 0.2, and 0.4 × 0.5 = 0.2.",
    "Find P(A ∩ B) first.",
  ),
  question(
    "at-least-one",
    3,
    "hard",
    "On each day, a bus is late with probability 0.2, independently of other days. What is the probability that it is late at least once in 5 days?",
    [
      ["0.33", "This is the probability that it is never late."],
      ["0.67", null],
      ["1.00", "Adding 0.2 five times does not work, because the events overlap."],
      ["0.41", "This is the probability that it is late exactly once."],
    ],
    "C",
    "P(never late) = 0.8⁵, or about 0.33, and 1 − 0.33 = 0.67.",
    "“At least once” is 1 minus “never.”",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "not-the-same",
    3,
    "medium",
    "Events A and B are mutually exclusive, with P(A) = 0.3 and P(B) = 0.6. Are A and B independent?",
    [
      ["Yes, because P(A) + P(B) is less than 1", "The sum does not test independence."],
      [
        "No, because P(A) is not equal to P(B)",
        "Independent events can have different probabilities.",
      ],
      ["No, because P(A ∩ B) = 0 and P(A) × P(B) = 0.18", null],
      [
        "Yes, because the two events have nothing in common",
        "If one happens, the other cannot. So each one changes the chance of the other.",
      ],
    ],
    "D",
    "Independent events need P(A ∩ B) = P(A) × P(B). Here 0 is not equal to 0.18.",
    "If A happens, what does that do to the chance of B?",
    { bookOnly: true },
  ),
]);
