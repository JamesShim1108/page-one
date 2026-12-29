import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Births, deaths, and moves. Three things change a population, and a little arithmetic tracks them.",
  minutes: 7,
  learningGoals: [
    "2.4 (IMP-2.A) Explain factors that account for contemporary and historical trends in population growth and decline.",
  ],
  bigIdea:
    "A small yearly rate becomes a large change when it is repeated for a lifetime.",
  context:
    "You will use these rates for the rest of the unit, starting with the demographic transition model.",
  sections: [
    section(
      "rates",
      "The rates to know.",
      [
        table(
          "Measures of population change",
          ["Measure", "What it means"],
          [
            ["Crude birth rate (CBR)", "Births each year for every 1,000 people"],
            ["Crude death rate (CDR)", "Deaths each year for every 1,000 people"],
            ["Total fertility rate (TFR)", "Children that the average woman will have"],
            [
              "Infant mortality rate (IMR)",
              "Deaths before age 1 for every 1,000 live births",
            ],
          ],
        ),
        "A total fertility rate of about 2.1 is called replacement level. At that rate, each couple is replaced in the next generation. It is a little above 2 because some children die before they have children.",
        sort(
          "Which rate?",
          "Match each statement to a measure.",
          ["Birth rate", "Total fertility rate", "Infant mortality rate"],
          [
            [
              "“There were 31 births for every 1,000 people last year.”",
              0,
              "It counts births against the whole population.",
            ],
            [
              "“Women there have 4.6 children on average.”",
              1,
              "It counts children for each woman.",
            ],
            [
              "“Four of every 1,000 babies died in their first year.”",
              2,
              "It counts deaths among babies.",
            ],
            [
              "“The number has fallen to 1.3, below replacement level.”",
              1,
              "Replacement level is a fertility rate.",
            ],
          ],
        ),
      ],
      "Birth and death rates are per 1,000 people. Fertility is per woman.",
    ),
    section(
      "growth",
      "How fast is it growing?",
      [
        "The rate of natural increase (RNI) is the birth rate minus the death rate, written as a percent. Since birth and death rates are per 1,000, divide the difference by 10.",
        table(
          "One country, step by step",
          ["Step", "Work"],
          [
            ["Birth rate", "35 per 1,000"],
            ["Death rate", "7 per 1,000"],
            ["Difference", "35 − 7 = 28 per 1,000"],
            ["RNI", "28 ÷ 10 = 2.8%"],
            ["Doubling time", "70 ÷ 2.8 = 25 years"],
          ],
        ),
        [
          "“Natural” leaves out migration",
          "RNI counts only births and deaths. A country with a negative RNI can still grow if enough people move in.",
        ],
        "Doubling time is the number of years in which a population would double at its present rate. A quick estimate is 70 divided by the percent.",
      ],
      "RNI is birth rate minus death rate, divided by 10.",
    ),
    section(
      "causes",
      "What moves the rates.",
      [
        "Rates change with the way that people live. Clean water, vaccines, and enough food lower the death rate. Schooling for girls, jobs in cities, and birth control lower the birth rate.",
        table(
          "Four kinds of causes",
          ["Kind", "Example"],
          [
            ["Economic", "In cities, children cost money and do little work"],
            ["Social", "People marry later"],
            ["Cultural", "A religion encourages large families"],
            ["Political", "A government pays parents, or a war breaks out"],
          ],
        ),
      ],
      "Name the rate that changed, and then the cause.",
    ),
  ],
  terms: {
    "Crude birth rate": "The number of live births in a year for every 1,000 people.",
    "Crude death rate": "The number of deaths in a year for every 1,000 people.",
    "Total fertility rate":
      "The average number of children that a woman will have in her lifetime.",
    "Replacement level":
      "The total fertility rate, about 2.1, at which a population replaces itself without migration.",
    "Infant mortality rate":
      "The number of deaths under age 1 for every 1,000 live births.",
    "Rate of natural increase":
      "The percent by which a population grows in a year, counting births and deaths but not migration.",
    "Doubling time":
      "The number of years that a population takes to double at its present rate.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "A slower rate is not a smaller population",
      body: "The world’s growth rate peaked in the 1960s at about 2 percent. It is now below 1 percent. Yet the world has more than twice as many people as it did then, and it is still adding tens of millions each year.",
      transferQuestion: "How can the rate fall while the population goes up?",
      feedback:
        "The rate is the speed of growth. As long as it is above zero, the total rises, only more slowly. And a small percent of 8 billion is still a great many people.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
