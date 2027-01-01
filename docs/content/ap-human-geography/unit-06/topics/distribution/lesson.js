import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "How the rank-size rule, primate cities, gravity, and central place theory explain the distribution of cities.",
  minutes: 10,
  learningGoals: [
    "PSO-6.C Identify the different urban concepts that are useful for explaining the distribution, size, and interaction of cities.",
  ],
  bigIdea:
    "Four ideas explain how large cities are, how far apart they are, and how much they interact.",
  context:
    "This topic has some arithmetic, all of it simple. The exam does not allow a calculator, so practice with easy numbers.",
  sections: [
    section(
      "sizes",
      "How large? Two patterns",
      [
        image(
          "rank-size",
          "Two bar charts of the five largest cities of a country. In the first, labeled rank-size rule, they have 8, 4, 2.7, 2, and 1.6 million people. In the second, labeled primate city, they have 8, 1.5, 1.2, 1, and 0.8 million.",
          "Two kinds of city system, with data made up for practice. Original drawing by Page One.",
          [
            "In the second chart, how many times as large as the second city is the first?",
            "8 ÷ 1.5 is more than 5 times. A primate city is more than twice as large as the next one.",
          ],
        ),
        "The rank-size rule says that the nth-largest city has 1/n as many people as the largest. If the first has 12 million, the second should have 6 million, the third 4 million, and the fourth 3 million. The United States comes fairly close.",
        "In other countries, one city is far larger than all others and leads in politics, culture, and money. This is a primate city. Mexico City, Paris, and Bangkok are examples. Services and jobs gather there, and people in other regions have to go to the capital for a specialist or a career.",
      ],
      "Divide by the rank, or look for one giant.",
    ),
    section(
      "places",
      "How far apart? Central places",
      [
        image(
          "central-places",
          "A map covered with small hexagons. Villages are at the corners of medium hexagons, each of which has a town in its center. A large hexagon joins six towns around one city. Villages sell bread and gas, towns have clothes and a dentist, and the city has surgery and an opera.",
          "Central place theory. Original drawing by Page One.",
          [
            "Why are there so many villages and only one city?",
            "A village needs few customers, so there is room for many. A city sells things that need customers from a very large area, so cities are few and far apart.",
          ],
        ),
        "Walter Christaller, a German geographer, asked why towns are spaced as they are. In 1933, he published central place theory. Two words carry most of it.",
        table(
          "Two words to keep apart",
          ["Word", "It measures", "Bread", "Heart surgery"],
          [
            [
              "Threshold",
              "the people needed to keep a business open",
              "small",
              "very large",
            ],
            ["Range", "how far people will travel for it", "short", "long"],
          ],
        ),
        sort(
          "Threshold or range?",
          "Which idea does each fact show?",
          ["Threshold", "Range"],
          [
            [
              "A movie theater closes because only 900 people live nearby.",
              0,
              "There were too few customers.",
            ],
            [
              "No one will drive more than 10 minutes for a gallon of milk.",
              1,
              "It is about distance.",
            ],
            [
              "Families fly across the country to see a famous surgeon.",
              1,
              "The range is very long.",
            ],
            [
              "A baseball team will not move to a city with fewer than a million people.",
              0,
              "It needs many people to fill the stadium.",
            ],
          ],
        ),
        "Why hexagons? Circles would overlap or leave gaps. Hexagons fit together. Real towns seldom make such a neat pattern, because of rivers, mountains, and highways, but on flat land such as Iowa you can see traces of it.",
      ],
      "Threshold: customers. Range: distance.",
    ),
    section(
      "gravity",
      "How much contact? The gravity model",
      [
        "The model takes an idea from physics. Two places interact more if they are large, and less if they are far apart. New York and Philadelphia exchange a great many people, calls, and trucks. New York and Boise exchange few.",
        "The model helps to predict travel, trade, and migration. It does not know about borders, languages, or cheap flights. Many people move from Mexico to Chicago, although closer cities exist, because their relatives are there.",
      ],
      "Large and near means more contact.",
    ),
  ],
  terms: {
    "Rank-size rule":
      "The pattern in which the nth-largest city has 1/n of the population of the largest.",
    "Primate city":
      "A country’s largest city when it is more than twice as large as the next and far more influential.",
    "Central place theory":
      "A model that explains the size and spacing of settlements by the services they offer.",
    Threshold: "The number of people needed to keep a business or service open.",
    Range: "The greatest distance that people will travel for a good or service.",
    "Gravity model":
      "A model that predicts more interaction between places that are large and close together.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Test the rule",
      body: "The four largest cities of a country have 9.0, 1.5, 1.2, and 0.9 million people.",
      transferQuestion:
        "Does the country follow the rank-size rule? Give numbers, and name one likely effect.",
      feedback:
        "No. The rule predicts 4.5 million for the second city, and it has 1.5 million. The largest city is 6 times as large, so it is a primate city. Investment and skilled workers are likely to gather there, and other regions may fall behind.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
