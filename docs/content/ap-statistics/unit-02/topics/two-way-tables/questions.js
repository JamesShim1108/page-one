import { bank as build, question, stimulus, table } from "../../../kit.js";

const pets = stimulus(
  table(
    "Home and pet of 150 families (made up for practice)",
    ["Home", "Has a dog", "No dog", "Total"],
    [
      ["House", "54", "36", "90"],
      ["Apartment", "18", "42", "60"],
      ["Total", "72", "78", "150"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "tables",
    4,
    "easy",
    "What does the number 42 in the table mean?",
    [
      ["42 families live in apartments.", "This total is 60."],
      ["42 families have no dog.", "This total is 78."],
      ["42 families live in apartments and have no dog.", null],
      ["42% of the families have no dog.", "42 is a count."],
    ],
    "A",
    "It is in the row for apartments and the column for no dog.",
    "A cell always tells you two things.",
    pets,
  ),
  question(
    "graphs",
    4,
    "easy",
    "In a mosaic plot, what does the width of a bar show?",
    [
      ["The size of the group", null],
      [
        "The most common answer in the group",
        "This is shown by the largest part of the bar.",
      ],
      ["The number of categories", "This is the number of parts."],
      [
        "The percent of the group in one category",
        "This is shown by heights within the bar.",
      ],
    ],
    "D",
    "A group with twice as many people has a bar that is twice as wide.",
    "This is what a segmented bar chart omits.",
  ),
  question(
    "association",
    4,
    "easy",
    "In a segmented bar chart, the bars for four cities are split in almost the same places. What does this suggest?",
    [
      [
        "The cities have the same number of people.",
        "The bars show percents rather than sizes.",
      ],
      [
        "There is a strong association between city and answer.",
        "The splits would be in different places.",
      ],
      [
        "The survey was carried out badly.",
        "This is a possible result of a good survey.",
      ],
      ["There is little or no association between city and answer.", null],
    ],
    "B",
    "Knowing the city does not help you to guess the answer.",
    "Compare the splits.",
  ),
  question(
    "association",
    4,
    "medium",
    "Which of the following statements gives the best evidence of an association between type of home and having a dog?",
    [
      [
        "54 families have a house and a dog, and 18 have an apartment and a dog.",
        "The groups have different sizes, so compare percents.",
      ],
      ["60% of families in houses have a dog, compared with 30% in apartments.", null],
      [
        "90 families live in houses, and 60 live in apartments.",
        "This is about one variable.",
      ],
      ["48% of all of the families have a dog.", "This is about one variable."],
    ],
    "A",
    "54/90 = 0.60 and 18/60 = 0.30. The two groups differ greatly.",
    "Which statement compares the two groups fairly?",
    pets,
  ),
  question(
    "graphs",
    4,
    "medium",
    "Which graph of these data would have a bar for houses that is 1.5 times as wide as the bar for apartments?",
    [
      ["A side-by-side bar chart", "Its bars all have the same width."],
      ["A segmented bar chart", "Its bars all have the same width."],
      ["A histogram", "This is for a quantitative variable."],
      ["A mosaic plot", null],
    ],
    "B",
    "90 families is 1.5 times 60 families, and a mosaic plot shows this in its widths.",
    "Only one type of graph uses width for size.",
    pets,
  ),
  question(
    "association",
    4,
    "medium",
    "A survey finds that people who own bicycles are more likely to say that they are in good health. Which of the following conclusions is justified?",
    [
      ["Owning a bicycle and saying that one is in good health are associated.", null],
      ["Owning a bicycle improves a person’s health.", "This is a claim about cause."],
      [
        "Good health causes people to buy bicycles.",
        "This is a claim about cause in the other direction.",
      ],
      [
        "Most people who own bicycles are in good health.",
        "“More likely” does not mean “most.”",
      ],
    ],
    "B",
    "A survey can show that two variables go together. It cannot show why.",
    "Which statement remains closest to the result?",
  ),
  question(
    "graphs",
    4,
    "hard",
    "Two segmented bars show the answers of 40 teachers and 400 students. In each bar, the part for “yes” is 50%. Which of the following statements must be true?",
    [
      [
        "The same number of teachers and students said yes.",
        "It was 20 teachers and 200 students.",
      ],
      ["Ten times as many students as teachers said yes.", null],
      [
        "Being a teacher and saying yes are associated.",
        "The splits are in the same place.",
      ],
      ["More teachers than students said yes.", "It was 20 teachers and 200 students."],
    ],
    "A",
    "Half of 40 is 20, and half of 400 is 200.",
    "Equal percents of unequal groups give unequal counts.",
  ),
  question(
    "tables",
    3,
    "hard",
    "Of 100 people, 60 are adults, and 45 like tea. If 30 of the adults like tea, how many people are not adults and do not like tea?",
    [
      ["15", "This is the number who are not adults and like tea."],
      ["30", "This is the number of adults who do not like tea."],
      ["25", null],
      ["40", "This is the number who are not adults."],
    ],
    "A",
    "There are 40 who are not adults. Of these, 45 − 30 = 15 like tea, so 40 − 15 = 25 do not.",
    "Draw the table, and fill in what you know.",
  ),
]);
