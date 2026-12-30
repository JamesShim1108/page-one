import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "The factors that influence where people live, and the methods used to measure population density.",
  minutes: 8,
  learningGoals: [
    "2.1 (PSO-2.A) Identify the factors that influence the distribution of human populations at different scales.",
    "2.1 (PSO-2.B) Define methods geographers use to calculate population density.",
    "2.1 (PSO-2.C) Explain the differences between and the impact of methods used to calculate population density.",
  ],
  bigIdea:
    "A country’s density depends on what you divide by. Change the bottom number, and an empty land can turn into a crowded one.",
  context:
    "This is one of the two topics that Fiveable students miss most in Unit 2. The trouble is nearly always the three kinds of density.",
  sections: [
    section(
      "why-there",
      "Why people live where they do.",
      [
        "People are spread unevenly. Large numbers live in East Asia, South Asia, Southeast Asia, and Europe. Few live in deserts, on high mountains, or in the far north.",
        table(
          "What draws people, or keeps them away",
          ["Kind of factor", "Examples"],
          [
            ["Physical", "Mild climate, flat land, good soil, rivers and coasts"],
            ["Human", "Jobs, history, culture, government, safety"],
          ],
        ),
        sort(
          "Physical or human?",
          "Choose the kind of factor.",
          ["Physical", "Human"],
          [
            [
              "A river that floods each year and leaves rich soil",
              0,
              "It is part of the natural world.",
            ],
            [
              "A capital city that the government built inland",
              1,
              "People made the choice.",
            ],
            [
              "Oil jobs in a frozen region",
              1,
              "The oil is physical, but it is the jobs that bring people.",
            ],
            ["Mountains that are too steep to farm", 0, "It is the shape of the land."],
          ],
        ),
        [
          "The reasons change with scale",
          "At the global scale, climate explains a great deal. Inside a city, climate is the same everywhere, and rents, schools, and trains explain more.",
        ],
      ],
      "Physical factors set the stage, and human factors decide much of the rest.",
    ),
    section(
      "three-densities",
      "Three ways to measure crowding.",
      [
        image(
          "density",
          "The same square of land, drawn three times. It has 12 people, 3 of them farmers, and one quarter of it can be farmed. Arithmetic density counts all the people over all the land. Physiological density counts all the people over only the farmland. Agricultural density counts only the farmers over the farmland.",
          "One place, three densities. Look at what is counted, and over what.",
          [
            "Which of the three will always be at least as large as arithmetic density?",
            "Physiological density. It counts the same people over the same land or less of it.",
          ],
        ),
        table(
          "The three formulas",
          ["Density", "Divide", "What it tells you"],
          [
            ["Arithmetic", "All people ÷ all land", "How spread out people are"],
            [
              "Physiological",
              "All people ÷ arable land",
              "How much pressure there is on farmland",
            ],
            ["Agricultural", "Farmers ÷ arable land", "How much labor farming takes"],
          ],
        ),
        "Arable land is land that can be used to grow crops.",
      ],
      "Say who is counted, and over which land.",
    ),
    section(
      "read-density",
      "What the numbers say.",
      [
        "Egypt has a modest arithmetic density, because most of it is desert. Almost everyone lives along the Nile. Its physiological density is among the highest in the world, so each acre of farmland has to support a great many people.",
        "A high agricultural density often means that farming is done by hand, with many workers on each field. A low one often means machines. Rich countries tend to have low agricultural densities.",
        [
          "Do not say “overpopulated” too soon",
          "The Netherlands is crowded and rich. Crowding alone does not show that a place has too many people. Ask what the land, the money, and the technology can support.",
        ],
      ],
      "High physiological density means pressure on farmland.",
    ),
  ],
  terms: {
    "Population distribution": "The pattern of where people live.",
    "Arable land": "Land that can be used to grow crops.",
    "Arithmetic density": "The total number of people divided by the total land area.",
    "Physiological density":
      "The total number of people divided by the area of arable land.",
    "Agricultural density": "The number of farmers divided by the area of arable land.",
  },
  connections: [
    {
      type: "Work it out",
      title: "Two countries, one density",
      body: "Two made-up countries each have 10 million people on 100,000 square miles. In Alba, half of the land is arable. In Bero, only one twentieth is.",
      transferQuestion: "Compare the arithmetic and physiological densities of the two.",
      feedback:
        "Both have an arithmetic density of 100 people per square mile. Alba’s physiological density is 10,000,000 ÷ 50,000 = 200. Bero’s is 10,000,000 ÷ 5,000 = 2,000. Bero has ten times as much pressure on each square mile of farmland.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
