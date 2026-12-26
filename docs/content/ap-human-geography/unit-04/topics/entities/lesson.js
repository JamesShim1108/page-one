import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "In everyday speech, nation, state, and country mean the same thing. In this course, they do not.",
  minutes: 7,
  learningGoals: [
    "PSO-4.A Define the different types of political entities on world political maps.",
  ],
  bigIdea:
    "A nation is a people. A state is a government with land. The two rarely match.",
  context:
    "Look at a map of the world with each country in its own color. This unit asks who drew those lines, who agrees with them, and who does not.",
  sections: [
    section(
      "two-words",
      "Two words to keep apart",
      [
        "A state has land with borders, people who live there, a government, and sovereignty, which means that no one above it can tell it what to do. Japan is a state. Texas, in this sense, is not.",
        "A nation is a group of people who share a culture, and often a language and a history, and who feel that they belong together. The Kurds are a nation. So are the Navajo.",
        [
          "The easy way to lose a point",
          "Never use nation when you mean state. If you can draw a border around it and it has a government, it is a state. If you could belong to it while living on the other side of the world, it is a nation.",
        ],
      ],
      "People, or place with a government?",
    ),
    section(
      "combinations",
      "How they fit together",
      [
        "Take the two words apart, and the longer terms explain themselves. Ask how many nations there are and how many states.",
        table(
          "Five terms from two words",
          ["Term", "What it means", "Example"],
          [
            ["Nation-state", "one nation, one state", "Iceland, Japan (nearly)"],
            [
              "Multinational state",
              "several nations in one state",
              "the United Kingdom, Nigeria",
            ],
            [
              "Multistate nation",
              "one nation in several states",
              "Koreans, in the North and the South",
            ],
            ["Stateless nation", "a nation with no state", "the Kurds"],
            [
              "Autonomous region",
              "part of a state that runs many of its own affairs",
              "Native American reservations, Hong Kong",
            ],
          ],
        ),
        sort(
          "Which one is it?",
          "Choose the best term for each case.",
          [
            "Nation-state",
            "Multinational state",
            "Multistate nation",
            "Stateless nation",
          ],
          [
            [
              "Nearly everyone in the country shares one language, one history, and one identity.",
              0,
              "One nation and one state cover the same land.",
            ],
            [
              "A country has 250 ethnic groups and one government.",
              1,
              "Nigeria is like this.",
            ],
            [
              "A people live in four countries and rule none of them.",
              3,
              "The Kurds are the best-known example.",
            ],
            [
              "A people form the majority in two neighboring countries.",
              2,
              "They have more than one state.",
            ],
            [
              "English, Scottish, and Welsh people elect one parliament.",
              1,
              "The United Kingdom has several nations.",
            ],
          ],
        ),
      ],
      "Count the nations. Count the states.",
    ),
    section(
      "in-between",
      "Not quite a state",
      [
        "Some places govern themselves in part. A reservation such as the Navajo Nation has its own government, police, and courts, but it is inside the United States, and Congress can limit its powers. Geographers call such places autonomous or semiautonomous. The second word means that they have less freedom.",
        "Others say that they are states, but not everyone agrees. Taiwan has its own government, army, and money. China says that it is a province. Fewer than 15 countries have official relations with it. On a map, a label can be a political act.",
      ],
      "Between a state and a province there are many steps.",
    ),
  ],
  terms: {
    State: "A place with borders, a permanent population, and a sovereign government.",
    Nation:
      "A group of people who share a culture and an identity and feel that they belong together.",
    "Nation-state": "A state whose borders match the area where one nation lives.",
    "Multinational state": "A state with more than one nation inside its borders.",
    "Multistate nation":
      "A nation whose people live in, and hold power in, more than one state.",
    "Stateless nation": "A nation that has no state of its own.",
    "Autonomous region": "A part of a state that governs many of its own affairs.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Define, and then point",
      body: "A question asks you to define “stateless nation” and to give an example.",
      transferQuestion:
        "Write one sentence for each part, and make sure that both words are explained.",
      feedback:
        "“A stateless nation is a people with a shared culture and identity who do not have a sovereign state of their own. The Kurds, who live in Turkey, Iraq, Iran, and Syria, are an example.” Naming the countries shows that you know where they live.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
