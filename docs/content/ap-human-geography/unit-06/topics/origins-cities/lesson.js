import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "New Orleans is built on a swamp, below sea level, in the path of hurricanes. So why is there a city there at all?",
  minutes: 6,
  learningGoals: [
    "PSO-6.A Explain the processes that initiate and drive urbanization and suburbanization.",
  ],
  bigIdea:
    "Site is what a place is like. Situation is what it is connected to. Cities need at least one of the two to be good.",
  context:
    "In Unit 5, farms grew larger and needed fewer people. This unit is about where the people went.",
  sections: [
    section(
      "site",
      "Site and situation",
      [
        "The site of a city is the physical character of the spot it stands on: its hills, water, soil, and climate. The situation is where it lies in relation to other places: roads, rivers, neighbors, and markets.",
        "New Orleans has a terrible site and an excellent situation. It sits near the mouth of a river that drains more than a third of the United States. Every boat that carried grain or cotton down the Mississippi had to pass it.",
        sort(
          "Site or situation?",
          "Sort each fact about a city.",
          ["Site", "Situation"],
          [
            [
              "It stands on an island that was easy to defend.",
              0,
              "Paris began in this way.",
            ],
            [
              "It is halfway between the mines and the port.",
              1,
              "This compares it with other places.",
            ],
            [
              "It has the only fresh water in the valley.",
              0,
              "This is a feature of the place itself.",
            ],
            [
              "Two highways and a railway cross there.",
              1,
              "These are links to other places.",
            ],
            [
              "Its harbor is deep and does not freeze.",
              0,
              "The harbor is part of the place.",
            ],
            [
              "A new canal has put it on the main shipping route.",
              1,
              "A new link has changed its position.",
            ],
          ],
        ),
        [
          "Which one can change?",
          "A site changes little. A situation can change overnight. A highway that passes 20 miles away can turn a busy town into a quiet one.",
        ],
      ],
      "Site: the place. Situation: the links.",
    ),
    section(
      "drivers",
      "What makes cities grow",
      [
        "Urbanization is the growth in the share of people who live in cities. In 1900, about one person in seven did. Now it is more than half.",
        table(
          "Five drivers in the course description",
          ["Driver", "Example"],
          [
            [
              "Transportation and communication",
              "streetcars in 1900 and highways in 1960 let people live farther out",
            ],
            [
              "Population growth",
              "a falling death rate leaves more young people looking for work",
            ],
            [
              "Migration",
              "drought pushes people off farms, and jobs pull them to the city",
            ],
            [
              "Economic development",
              "factories, and later offices, bring workers together",
            ],
            [
              "Government policy",
              "China made Shenzhen a special economic zone in 1980, and a town became a city of many millions",
            ],
          ],
        ),
      ],
      "Transport, people, migration, jobs, and policy.",
    ),
  ],
  terms: {
    Site: "The physical character of a place, such as its land, water, and climate.",
    Situation:
      "The location of a place in relation to other places and its links with them.",
    Urbanization: "The growth in the share of a population that lives in cities.",
    Suburbanization:
      "The movement of people from the center of a city to areas around it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One city, two reasons",
      body: "Singapore is a small, hot island with little fresh water. It is on the strait that joins the Indian and Pacific Oceans.",
      transferQuestion:
        "Explain the growth of Singapore with the terms site and situation.",
      feedback:
        "Its site has few natural advantages apart from a good harbor. Its situation is excellent, because ships between Europe, India, and East Asia pass through the Strait of Malacca. Trade, and not farmland or minerals, made it rich.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
