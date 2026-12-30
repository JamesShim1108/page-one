import { bank as build, question, stimulus, table } from "../../../kit.js";

const rates = stimulus(
  table(
    "Rates per 1,000 people per year (data made up for practice)",
    ["Country", "Births", "Deaths", "Immigrants", "Emigrants"],
    [
      ["V", "11", "9", "6", "1"],
      ["W", "38", "10", "0", "3"],
    ],
  ),
);

export const bank = build("3.8", [
  question(
    "rule-of-70",
    6,
    "easy",
    "A population grows at 1.4 percent per year. About how long will it take to double?",
    [
      ["50 years", null],
      ["98 years", "This multiplies 70 by 1.4. Divide."],
      ["5,000 years", "This divides by 0.014. Use the percent, 1.4."],
      ["14 years", "This is not 70 ÷ 1.4."],
    ],
    "B",
    "70 ÷ 1.4 = 50 years.",
    "The rule of 70 always divides, and it uses the percent rather than the decimal.",
  ),
  question(
    "growth-rate",
    6,
    "easy",
    "A country has a crude birth rate of 24 and a crude death rate of 9. What is its natural growth rate?",
    [
      ["15%", "15 per 1,000 is 1.5 per 100."],
      ["3.3%", "This adds births and deaths."],
      ["0.15%", "Divide 15 by 10 rather than by 100."],
      ["1.5%", null],
    ],
    "A",
    "(24 − 9) ÷ 10 = 1.5% per year.",
    "Crude rates are per 1,000 people, and a percent is per 100.",
  ),
  question(
    "limits-on-people",
    1,
    "easy",
    "What did Thomas Malthus predict?",
    [
      [
        "Population would stop growing by itself.",
        "He thought that shortages would stop it.",
      ],
      ["Population would grow faster than food production.", null],
      [
        "Food production would grow faster than population.",
        "This is the reverse of his idea.",
      ],
      ["Wealthy countries would have the most children.", "This was not his argument."],
    ],
    "C",
    "He argued that population grows exponentially and food production more slowly, so famine would follow.",
    "Remember which of the two he thought would grow faster.",
  ),
  question(
    "growth-rate",
    6,
    "medium",
    "Based on the table, what is the total growth rate of country V, with migration included?",
    [
      ["0.2%", "This omits migration."],
      ["2.7%", "This adds all four numbers."],
      ["0.7%", null],
      ["7%", "7 per 1,000 is 0.7 per 100."],
    ],
    "A",
    "((11 + 6) − (9 + 1)) ÷ 10 = (17 − 10) ÷ 10 = 0.7%.",
    "Immigrants are added with births. Emigrants are subtracted with deaths.",
    rates,
  ),
  question(
    "rule-of-70",
    6,
    "medium",
    "Based on the table, about how long will the population of country W take to double, with migration included?",
    [
      ["25 years", "This omits emigration."],
      ["28 years", null],
      ["2.8 years", "The growth rate is 2.5% rather than 25%."],
      ["175 years", "This multiplies 70 by 2.5."],
    ],
    "A",
    "(38 − 10 − 3) ÷ 10 = 2.5%, and 70 ÷ 2.5 = 28 years.",
    "There are two steps. Find the growth rate first, and then the doubling time.",
    rates,
  ),
  question(
    "limits-on-people",
    1,
    "medium",
    "Which of the following is a density-dependent limit on a human population?",
    [
      ["An earthquake", "It does not depend on the number of people."],
      [
        "A drought that affects a whole region",
        "The weather does not depend on how crowded the region is.",
      ],
      ["A volcanic eruption", "It does not depend on the number of people."],
      ["A shortage of clean water in a crowded city", null],
    ],
    "B",
    "The more people share a supply of water, the less there is for each person.",
    "Natural events come at any density. Shortages get worse with crowding.",
  ),
  question(
    "rule-of-70",
    6,
    "hard",
    "A city has 300,000 people and grows at 3.5 percent per year. About how many people will it have in 40 years?",
    [
      ["1,200,000", null],
      ["600,000", "This is the population after 20 years."],
      [
        "720,000",
        "This adds 3.5% of 300,000 each year and does not let the growth build up.",
      ],
      ["2,400,000", "This is three doublings. There is time for two."],
    ],
    "C",
    "70 ÷ 3.5 = 20 years for each doubling. In 40 years, it doubles twice: 300,000 → 600,000 → 1,200,000.",
    "Divide the years by the doubling time to find the number of doublings.",
  ),
  question(
    "growth-rate",
    5,
    "hard",
    "Between 1950 and 1970, a country’s birth rate remained at 40 per 1,000, and its death rate fell from 28 to 12. What happened to its growth rate?",
    [
      ["It fell from 2.8% to 1.2%.", "These are the death rates divided by 10."],
      [
        "It remained the same, because the birth rate did not change.",
        "Growth depends on deaths as well.",
      ],
      ["It rose from 1.2% to 2.8%.", null],
      ["It rose from 4.0% to 5.2%.", "Deaths are subtracted from births."],
    ],
    "A",
    "At first it was (40 − 28) ÷ 10 = 1.2%, and later it was (40 − 12) ÷ 10 = 2.8%.",
    "Work out both rates. A fall in deaths has the same effect as a rise in births.",
  ),
]);
