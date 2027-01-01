import { bank as build, question, stimulus, table } from "../../../kit.js";

const three = stimulus(
  table(
    "Three countries (made up for practice)",
    ["Country", "GNI per capita", "Life expectancy", "Average years of school"],
    [
      ["P", "$52,000", "71 years", "8.1"],
      ["Q", "$48,000", "83 years", "13.4"],
      ["R", "$2,100", "62 years", "4.9"],
    ],
  ),
);

export const bank = build("7.3", [
  question(
    "money",
    1,
    "easy",
    "What does gross domestic product measure?",
    [
      ["The number of people in a country with a job", "This is employment."],
      ["The value of all that a country makes in a year", null],
      ["The amount of money that a government owes", "This is public debt."],
      ["The average number of years that people live", "This is life expectancy."],
    ],
    "A",
    "It counts what is made inside the borders, no matter who owns the company.",
    "What does “domestic” mean?",
  ),
  question(
    "hdi",
    1,
    "easy",
    "Which three components make up the Human Development Index?",
    [
      ["Crime, climate, and population", "None of these is included."],
      ["Trade, tourism, and taxes", "None of these is included either."],
      ["Income, land area, and natural resources", "Only the first is included."],
      ["Income, education, and life expectancy", null],
    ],
    "C",
    "It combines three measures in one number between 0 and 1.",
    "What do people need besides money for a long and full life?",
  ),
  question(
    "money",
    3,
    "easy",
    "Why is GNI per capita more useful than total GNI for comparing how people live?",
    [
      ["It takes the number of people into account", null],
      ["It counts only the money that people save", "It counts income."],
      ["It never changes from one year to the next", "It changes every year."],
      ["It omits all of the wealthy people", "It includes everyone."],
    ],
    "B",
    "India’s total is far larger than Norway’s, but the average Norwegian has a much higher income.",
    "“Per capita” means for each person.",
  ),
  question(
    "limits",
    3,
    "medium",
    "In many poorer countries, much of the work is in the informal economy. How does this affect the figures for GDP?",
    [
      [
        "They are too high, because this work is counted twice",
        "It is usually not counted at all.",
      ],
      ["They are exact, because everyone pays taxes", "Informal workers usually do not."],
      ["They are too low, because this work is often not recorded", null],
      [
        "They cannot be compared with any other data from that country",
        "They can, with care.",
      ],
    ],
    "A",
    "Street sellers, home workers, and small farmers may produce a great deal that no office ever counts.",
    "Would a government know what a street seller earned today?",
  ),
  question(
    "limits",
    3,
    "medium",
    "Two countries have the same GNI per capita. In one, a few families own nearly everything. What would show this difference?",
    [
      [
        "The total population of each country",
        "This does not address who has the money.",
      ],
      ["The literacy rate", "This may differ, but it does not measure income."],
      ["The area of the country", "This is not related."],
      ["The distribution of income", null],
    ],
    "C",
    "An average can hide great inequality.",
    "What does an average fail to show?",
  ),
  question(
    "hdi",
    3,
    "medium",
    "Which country in the table probably has the highest Human Development Index?",
    [
      ["Country P", "Its income is the highest, but its health and schooling are not."],
      ["Country Q", null],
      ["They all have the same", "The figures are very different."],
      ["Country R", "It is the lowest on all three measures."],
    ],
    "D",
    "It has the longest lives and the most schooling, and its income is close to the highest.",
    "The index uses three measures. Which country does well on all three?",
    three,
  ),
  question(
    "hdi",
    3,
    "hard",
    "On the Gender Inequality Index, what does a value close to 0 mean?",
    [
      ["Women have almost no rights", "A value near 1 would mean this."],
      ["No data are available for women", "Missing data are not shown as 0."],
      ["Men and women are nearly equal", null],
      ["The country is one of the poorest", "The index is not a measure of income."],
    ],
    "A",
    "The GII measures inequality, so low is good. For the HDI, high is good.",
    "Read the name of the index. How much of it would you want?",
  ),
  question(
    "limits",
    3,
    "hard",
    "A country’s infant mortality rate fell from 90 to 20 in 30 years. What is the most reasonable conclusion?",
    [
      ["Its health care and nutrition have probably improved", null],
      [
        "Its birth rate must have doubled in those same 30 years",
        "It has more likely fallen.",
      ],
      ["Every family now has a doctor of its own", "The data cannot show this."],
      [
        "The country has become the wealthiest in the world",
        "The rate does not show this.",
      ],
    ],
    "C",
    "This rate is a good sign of general conditions, since babies depend on clean water, food, and care.",
    "What keeps babies alive?",
  ),
]);
