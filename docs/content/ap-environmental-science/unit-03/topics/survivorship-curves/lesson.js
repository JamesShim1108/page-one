import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary: "Three curves that show when the members of a species usually die.",
  minutes: 7,
  learningGoals: ["ERT-3.C Explain survivorship curves."],
  bigIdea:
    "Follow a group that was born at the same time. The shape of the curve shows whether most of them die young, die old, or die at a steady rate.",
  context:
    "K-selected and r-selected species reproduce in different ways. Survivorship curves show what happens to the offspring.",
  sections: [
    section(
      "three-types",
      "Type I, Type II, and Type III.",
      [
        "A cohort is a group of individuals born at the same time. A survivorship curve shows how many of them are still alive at each age. The vertical axis uses a scale of 10, 100, 1,000, because the numbers change so much.",
        graph(
          "Three survivorship curves",
          "Three lines that begin at 1,000 survivors. Type I stays high and falls steeply at the end. Type II is a straight line that slopes down. Type III falls steeply at first and then levels off.",
          [0, 125],
          [0, 3.3],
          {
            axisLabels: { x: "age (%)", y: "survivors" },
            ticks: {
              x: 20,
              y: [
                { at: 0, label: "1" },
                { at: 1, label: "10" },
                { at: 2, label: "100" },
                { at: 3, label: "1,000" },
              ],
            },
            curves: [
              {
                through: [
                  [0, 3],
                  [30, 2.97],
                  [60, 2.88],
                  [80, 2.55],
                  [92, 1.6],
                  [100, 0],
                ],
                label: "Type I",
                labelAt: 62,
                labelPosition: "ne",
              },
              {
                through: [
                  [0, 3],
                  [50, 1.5],
                  [100, 0],
                ],
                color: 2,
                label: "Type II",
                labelAt: 50,
                labelPosition: "ne",
              },
              {
                through: [
                  [0, 3],
                  [5, 1.4],
                  [15, 0.8],
                  [40, 0.4],
                  [70, 0.2],
                  [100, 0],
                ],
                color: 3,
                label: "Type III",
                labelAt: 20,
                labelPosition: "ne",
              },
            ],
          },
        ),
        table(
          "What each curve means",
          ["Type", "When most die", "Examples"],
          [
            ["I", "In old age", "Humans, elephants. Often K-selected"],
            [
              "II",
              "At a steady rate, at every age",
              "Many birds, some rodents and lizards",
            ],
            [
              "III",
              "Very young. The few that survive may live a long time",
              "Oysters, trees, most fish. Often r-selected",
            ],
          ],
        ),
        [
          "A flat part means that few are dying",
          "A steep part means that many are dying. On a Type I curve, the flat part comes first. On a Type III curve, it comes last.",
        ],
      ],
      "Type I: die old. Type II: steady. Type III: die young.",
    ),
    section(
      "explain-the-shape",
      "Explain the shape.",
      [
        "Care explains much of the difference. Parents of a Type I species protect and feed their young, so most of them survive childhood. Type III parents give little or no care, and predators eat most of the young.",
        "In a Type II species, the chance of dying is about the same at any age. A robin may be caught by a cat in its first year or in its fifth.",
        sort(
          "Which type of curve?",
          "Match each description with a curve.",
          ["Type I", "Type II", "Type III"],
          [
            [
              "An oak drops 10,000 acorns, and one becomes a tree.",
              2,
              "Nearly all of the losses come at the start.",
            ],
            [
              "Most calves in a herd live to old age.",
              0,
              "Losses are low until late in life.",
            ],
            [
              "About 40 percent of a bird population dies each year, at every age.",
              1,
              "The rate is constant.",
            ],
            [
              "A salmon lays 4,000 eggs, and two become adults.",
              2,
              "Most of the young die.",
            ],
          ],
        ),
      ],
      "More care for the young pushes the curve up at the start.",
    ),
  ],
  terms: {
    Cohort: "A group of individuals born at the same time.",
    "Survivorship curve":
      "A graph of how many members of a cohort are alive at each age.",
    "Type I curve": "A curve that shows most deaths in old age.",
    "Type II curve": "A curve that shows a steady death rate at every age.",
    "Type III curve": "A curve that shows most deaths very early in life.",
  },
  connections: [
    {
      type: "Compare",
      title: "Two topics, one story",
      body: "K-selected species usually have Type I or Type II curves, because parents care for a few young. r-selected species usually have Type III curves, because they have many young and give little care.",
      transferQuestion:
        "Better health care for infants spreads through a country. How would the start of its survivorship curve change?",
      feedback:
        "The first part would become flatter and stay higher, because fewer children would die. The curve would look more like Type I.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
