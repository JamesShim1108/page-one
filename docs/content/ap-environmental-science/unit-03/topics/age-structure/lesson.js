import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary: "How to predict population change from the shape of an age structure diagram.",
  minutes: 7,
  learningGoals: ["EIN-1.A Explain age structure diagrams."],
  bigIdea:
    "The children of today are the parents of tomorrow. A population with a large share of children will grow for decades.",
  context:
    "The first half of this unit was about all living things. From here on, it is about people.",
  sections: [
    section(
      "read-the-shape",
      "Read the base first.",
      [
        "An age structure diagram shows how many people are in each age group, with males on one side and females on the other. The youngest are at the bottom.",
        image(
          "age-structure",
          "Three diagrams made of stacked bars, with the youngest group at the bottom. A: bars get narrower from a very wide base to a point, like a triangle. B: bars are about the same width until the oldest groups. C: the bottom bars are narrower than those in the middle.",
          "Three age structure diagrams, drawn by Page One.",
          [
            "Which population will grow the fastest, and which will shrink?",
            "A will grow the fastest, because it has many children. C will shrink, because its youngest groups are smaller than the groups of adults who are having children now.",
          ],
        ),
        table(
          "What the shape predicts",
          ["Shape", "Future", "Often found in"],
          [
            ["Wide base, like a triangle", "Rapid growth", "Less developed countries"],
            [
              "Sides that are nearly straight",
              "Slow growth or a stable size",
              "More developed countries",
            ],
            [
              "Base narrower than the middle",
              "Decline",
              "Some highly developed countries",
            ],
          ],
        ),
        [
          "It predicts, and it does not count",
          "A wide base does not mean that the country is large today. It means that the population will grow. The scale at the bottom tells you the size.",
        ],
      ],
      "Wide base: growing. Straight sides: stable. Narrow base: shrinking.",
    ),
    section(
      "momentum",
      "Three age groups, and momentum.",
      [
        "People are often placed in three groups: pre-reproductive (0 to 14), reproductive (15 to 44), and post-reproductive (45 and older). The size of the first group tells you how many parents there will be in 15 to 30 years.",
        "A population with many young people keeps growing even after families become smaller, because so many people are entering the reproductive years. This is population momentum.",
        "The shape also shows what a country will need. A wide base means more schools, and jobs later on. A wide top means more health care and pensions, with fewer workers to pay for them.",
        sort(
          "Which shape?",
          "Match each description with the shape of a diagram.",
          ["Wide base", "Nearly straight sides", "Narrow base"],
          [
            ["Nearly half of the people are under 15.", 0, "There are many children."],
            [
              "Each age group under 65 has about the same number of people.",
              1,
              "Births just replace the parents.",
            ],
            [
              "There are more people aged 50 than aged 5.",
              2,
              "Few children are being born.",
            ],
            [
              "Women have an average of five children.",
              0,
              "Each generation is much larger than the one before.",
            ],
          ],
        ),
      ],
      "Momentum: growth goes on for a generation after families shrink.",
    ),
  ],
  terms: {
    "Age structure diagram":
      "A graph of the number of males and females in each age group.",
    "Pre-reproductive group": "People from 0 to 14 years old.",
    "Reproductive group": "People from 15 to 44 years old.",
    "Population momentum":
      "Growth that goes on after families become smaller, because many people are young.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Compare two diagrams",
      body: "When a question shows two diagrams, compare the same part of each. “Country A has a wider base than country B, so a larger share of its people will soon have children, and it will grow faster.”",
      transferQuestion:
        "In a certain country, people aged 0 to 14 make up 12% of the population and people over 65 make up 29%. What shape does the diagram have, and what does it predict?",
      feedback:
        "The base is narrower than the upper part, so the population is likely to shrink.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
