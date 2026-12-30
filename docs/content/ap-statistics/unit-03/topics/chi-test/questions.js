import { bank as build, question, stimulus, table } from "../../../kit.js";

const pets = stimulus(
  table(
    "Pet and home, for one random sample of 200 families (made up for practice)",
    ["Home", "Dog", "Cat", "No pet", "Total"],
    [
      ["House", "50", "20", "50", "120"],
      ["Apartment", "10", "20", "50", "80"],
      ["Total", "60", "40", "100", "200"],
    ],
  ),
);

export const bank = build("3.15", [
  question(
    "expected",
    3,
    "easy",
    "What is the expected count for families in a house with a dog?",
    [
      ["50", "This is the observed count."],
      ["60", "This is the column total."],
      ["36", null],
      ["33.3", "This divides the table total into six equal cells."],
    ],
    "A",
    "120 × 60/200 = 36.",
    "Row total times column total, divided by the table total.",
    pets,
  ),
  question(
    "calculate",
    3,
    "easy",
    "How many degrees of freedom does this table have?",
    [
      ["2", null],
      ["6", "This is the number of cells."],
      ["12", "This counts the totals."],
      ["199", "This would be used for a mean rather than for a table."],
    ],
    "B",
    "(2 − 1)(3 − 1) = 2.",
    "Omit the totals.",
    pets,
  ),
  question(
    "calculate",
    3,
    "easy",
    "A cell has an observed count of 24 and an expected count of 16. What does it add to χ²?",
    [
      ["0.5", "This does not square the difference."],
      ["2.67", "This divides by the observed count."],
      ["64", "This is not divided by the expected count."],
      ["4", null],
    ],
    "B",
    "(24 − 16)²/16 = 64/16 = 4.",
    "Square the difference, and divide by the expected count.",
  ),
  question(
    "expected",
    4,
    "medium",
    "What does an expected count of 36 for “house and dog” mean?",
    [
      [
        "The survey planned to find 36 such families.",
        "The researcher did not choose the number.",
      ],
      [
        "If home and pet were not associated, about 36 of the 200 families would be in this cell.",
        null,
      ],
      [
        "In all, 36% of families in houses have a dog.",
        "It is a count rather than a percent.",
      ],
      [
        "The next sample of 200 families will have exactly 36 families in this cell.",
        "Samples vary, and the null may not be true.",
      ],
    ],
    "D",
    "Expected counts show what the null hypothesis predicts.",
    "“Expected” if what were true?",
    pets,
  ),
  question(
    "conclude",
    4,
    "medium",
    "A chi-square test on this table gives a p-value of less than 0.001. Which of the following conclusions is best, with α = 0.05?",
    [
      [
        "There is convincing evidence that living in a house causes families to get a dog.",
        "This was not an experiment.",
      ],
      [
        "There is not convincing evidence of an association between home and pet.",
        "The p-value is less than 0.05.",
      ],
      [
        "There is convincing evidence of an association between home and pet in the population.",
        null,
      ],
      [
        "There is convincing evidence that the distribution of pets is the same for both types of home.",
        "This is the reverse of what a small p-value shows.",
      ],
    ],
    "A",
    "One random sample was sorted by two variables, so this is a test for independence.",
    "Which test is it, and what does its alternative say?",
    pets,
  ),
  question(
    "calculate",
    3,
    "medium",
    "Which cell adds the most to χ² in this table?",
    [
      ["Apartment, dog", null],
      [
        "House, dog",
        "Its difference is the same size, 14, but it is divided by 36 rather than by 24.",
      ],
      ["House, cat", "Its difference is only 4."],
      ["Apartment, no pet", "Its difference is 10, and it is divided by 40."],
    ],
    "B",
    "The expected count is 80 × 60/200 = 24, so the part is (10 − 24)²/24, or about 8.2.",
    "Identify a large difference and a small expected count.",
    pets,
  ),
  question(
    "conclude",
    4,
    "hard",
    "A test for homogeneity with three schools rejects H₀. Which is true?",
    [
      [
        "All three distributions must differ from one another.",
        "It is enough for one to differ.",
      ],
      ["The largest school must be the one that differs.", "Size does not show this."],
      [
        "The distributions are not all the same, but the test alone does not say which differ.",
        null,
      ],
      [
        "The three distributions are the same except for differences that are due to chance.",
        "This is the null.",
      ],
    ],
    "A",
    "To see where the differences are, look at the parts of χ².",
    "What exactly does Hₐ say?",
  ),
  question(
    "calculate",
    3,
    "hard",
    "Every count in a two-way table is multiplied by 10, so that the percents remain the same. What happens to χ²?",
    [
      [
        "It remains the same, because the percents are the same.",
        "χ² depends on counts.",
      ],
      ["It is multiplied by 10.", null],
      [
        "It is multiplied by 100.",
        "The squared difference is multiplied by 100, but the expected count is multiplied by 10.",
      ],
      [
        "It is divided by 10.",
        "A larger sample with the same pattern is stronger evidence.",
      ],
    ],
    "C",
    "Each part becomes (10d)²/(10E) = 10 × d²/E. The same pattern in a larger sample is stronger evidence.",
    "Test this with one cell: (24 − 16)²/16 and (240 − 160)²/160.",
  ),
]);
