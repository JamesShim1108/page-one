import { bank as build, question, stimulus, table } from "../../../kit.js";

const rates = stimulus(
  table(
    "Rates for every 1,000 people in one year (made up for practice)",
    ["Country", "Births", "Deaths", "People who moved in", "People who moved out"],
    [
      ["Gala", "42", "14", "1", "3"],
      ["Hesk", "9", "12", "8", "2"],
      ["Isto", "17", "7", "2", "2"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "rates",
    1,
    "easy",
    "What does a total fertility rate of 3.2 mean?",
    [
      ["The population grows by 3.2 percent each year.", "This would be a growth rate."],
      [
        "There are 3.2 births each year for every 1,000 people.",
        "This would be a crude birth rate.",
      ],
      [
        "There are 3.2 children in every family.",
        "It is an average for women and does not count families.",
      ],
      ["The average woman will have about 3.2 children.", null],
    ],
    "B",
    "It is the number of children for each woman over her lifetime.",
    "Ask “for each what?” Here it is each woman.",
  ),
  question(
    "growth",
    1,
    "easy",
    "Which is left out of the rate of natural increase?",
    [
      ["Births", "Births are the first part of it."],
      ["Migration", null],
      ["Deaths among older people", "All deaths are counted."],
      ["Deaths among infants", "All deaths are counted."],
    ],
    "D",
    "“Natural” means births and deaths only.",
    "Consider which change does not come from birth or death.",
  ),
  question(
    "rates",
    1,
    "easy",
    "What happens if a country’s fertility rate remains below 2.1 for many years with no migration?",
    [
      ["Its population will shrink in time.", null],
      [
        "Its population will double in 70 years.",
        "It would need to grow by 1 percent each year.",
      ],
      [
        "Its population will stay exactly the same size.",
        "This occurs at replacement level.",
      ],
      ["Its population will become younger.", "It will become older."],
    ],
    "C",
    "Each generation is smaller than the one before it.",
    "2.1 is the level at which people replace themselves.",
  ),
  question(
    "growth",
    3,
    "medium",
    "What is Gala’s rate of natural increase?",
    [
      [
        "28%",
        "The rates are per 1,000. Divide the difference by 10 to obtain a percent.",
      ],
      ["5.6%", "This adds births and deaths."],
      ["2.8%", null],
      ["2.6%", "This includes migration."],
    ],
    "D",
    "(42 − 14) ÷ 10 = 2.8.",
    "Use only births and deaths, and then change “per 1,000” to a percent.",
    rates,
  ),
  question(
    "growth",
    3,
    "medium",
    "Which of the following statements about Hesk is correct?",
    [
      [
        "It has a positive rate of natural increase, and it is growing.",
        "It has more deaths than births.",
      ],
      ["It has a negative rate of natural increase, but it is growing.", null],
      [
        "It has a negative rate of natural increase, and it is shrinking.",
        "Migration adds 6 for every 1,000, which is more than the loss of 3.",
      ],
      [
        "It has a rate of natural increase of zero, and it is stable.",
        "9 − 12 is −3 rather than zero.",
      ],
    ],
    "C",
    "Births minus deaths is −3. Moves in minus moves out is +6. The total is +3 for every 1,000 people.",
    "Work out natural change first, and then add migration.",
    rates,
  ),
  question(
    "growth",
    3,
    "medium",
    "About how long would Isto’s population take to double if it grew only by natural increase?",
    [
      ["7 years", "This divides 70 by 10 and forgets to change the rate to a percent."],
      [
        "100 years",
        "At 1 percent a year, growth builds on itself, so it takes less than 100 years.",
      ],
      ["35 years", "This would need a rate of 2 percent."],
      ["70 years", null],
    ],
    "B",
    "The rate is (17 − 7) ÷ 10 = 1 percent, and 70 ÷ 1 = 70.",
    "Find the percent, and divide 70 by it.",
    rates,
  ),
  question(
    "causes",
    1,
    "hard",
    "A country improves its water supply and vaccinates its children. Which change will most likely come first?",
    [
      [
        "A sharp fall in the birth rate",
        "Families usually change their size later, when they see that more children survive.",
      ],
      [
        "A sharp rise in the birth rate",
        "Clean water does not cause people to have more children.",
      ],
      ["A sharp fall in the death rate", null],
      [
        "A sharp rise in the average age",
        "With more children surviving, the population becomes younger at first.",
      ],
    ],
    "A",
    "Fewer people die of disease almost at once. Birth rates take a generation or more to follow.",
    "Determine which rate responds directly to health.",
  ),
  question(
    "rates",
    3,
    "hard",
    "A wealthy country has a higher crude death rate than a poorer one. What is the most likely reason?",
    [
      [
        "It has a much larger share of older people, who are more likely to die in any year.",
        null,
      ],
      [
        "Its hospitals are worse than those in the poorer country.",
        "Wealthy countries usually have better care.",
      ],
      [
        "It has more people, so more of them die each year.",
        "The rate is per 1,000, so size does not matter.",
      ],
      [
        "Its infants are more likely to die in their first year.",
        "Infant mortality is usually lower in wealthy countries.",
      ],
    ],
    "C",
    "The crude rate counts everyone. A country with many people over 75 will have more deaths even if it is very healthy.",
    "“Crude” means that age is not taken into account.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "causes",
    2,
    "medium",
    "More girls in a country finish secondary school than in the past. Which change is most likely to follow?",
    [
      [
        "The death rate rises, because fewer people work on farms.",
        "Education is linked to better health and a lower death rate.",
      ],
      [
        "Neither rate changes, because schooling affects only migration.",
        "The schooling of girls is one of the strongest causes of a lower birth rate.",
      ],
      [
        "The birth rate rises, because families have more income for children.",
        "As education and income rise, families usually have fewer children.",
      ],
      ["The birth rate falls, because women tend to marry later.", null],
    ],
    "C",
    "Women with more schooling tend to marry later, have more work options, and have fewer children.",
    "Name the rate first, and then the reason.",
    { bookOnly: true },
  ),
]);
