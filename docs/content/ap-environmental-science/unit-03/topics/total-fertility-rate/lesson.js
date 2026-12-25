import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary: "The average number of children per woman, and what raises or lowers it.",
  minutes: 7,
  learningGoals: [
    "EIN-1.B Explain factors that affect total fertility rate in human populations.",
  ],
  bigIdea:
    "The number of children that families have depends largely on education, health care, and opportunity.",
  context:
    "Topic 3.6 showed what a wide base means. This topic explains why some countries have one.",
  sections: [
    section(
      "tfr",
      "What TFR measures.",
      [
        "Total fertility rate, or TFR, is the average number of children that a woman has during her reproductive years.",
        "Replacement level is the TFR at which a population just replaces itself. In more developed countries it is about 2.1 children per woman. Two children replace the two parents, and the extra 0.1 makes up for children who die before they can have children of their own.",
        "Where more children die young, replacement level is higher than 2.1.",
        table(
          "What TFR predicts, without migration",
          ["TFR", "Over time, the population will"],
          [
            ["Above replacement level", "Grow"],
            ["At replacement level", "Become stable"],
            ["Below replacement level", "Shrink"],
          ],
        ),
        [
          "TFR and birth rate are different",
          "TFR counts children per woman over her life. Birth rate counts births per 1,000 people in one year. A country with few young women can have a low birth rate and a high TFR.",
        ],
      ],
      "Above 2.1, a population grows over time. Below 2.1, it shrinks.",
    ),
    section(
      "what-changes-it",
      "What raises or lowers TFR.",
      [
        sort(
          "Raises TFR, or lowers it?",
          "Decide how each change usually affects total fertility rate.",
          ["Raises TFR", "Lowers TFR"],
          [
            [
              "More girls finish secondary school.",
              1,
              "Women who stay in school longer usually have their first child later and have fewer children.",
            ],
            [
              "Family planning becomes easy to get.",
              1,
              "People can choose when to have children and how many to have.",
            ],
            [
              "Women usually marry at 16.",
              0,
              "There are more years in which to have children.",
            ],
            [
              "More babies survive their first year.",
              1,
              "Parents have fewer children when they expect them to live.",
            ],
            [
              "Families need children to work on farms and to care for them in old age.",
              0,
              "Children help to support the family.",
            ],
            [
              "The government pays families for each new child.",
              0,
              "This is a policy that encourages births.",
            ],
          ],
        ),
        "Infant mortality rate is the number of babies who die before age 1 for every 1,000 live births. It falls when mothers and babies have clean water, good food, and health care. When it falls, TFR usually falls some years later.",
        "Governments can influence TFR. Some encourage larger families with payments, child care, or paid leave. Others have encouraged smaller families through education, health services, or limits.",
      ],
      "Education and health care for women and children are the strongest forces that lower TFR.",
    ),
  ],
  terms: {
    "Total fertility rate":
      "The average number of children that a woman has during her reproductive years.",
    "Replacement level fertility":
      "The TFR at which a population just replaces itself, about 2.1 in more developed countries.",
    "Infant mortality rate": "Deaths of babies under age 1 for every 1,000 live births.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain the link, step by step",
      body: "“Education lowers TFR” is only a claim. Add the reason: women who stay in school longer often start work and have their first child later, so they have fewer years in which to have children.",
      transferQuestion: "How can better health care for babies lead to a lower TFR?",
      feedback:
        "When more babies survive, parents do not need to have extra children to be sure that some will live, so they choose to have fewer.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
