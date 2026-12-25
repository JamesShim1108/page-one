import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary: "Why populations grow fast at first and then slow down.",
  minutes: 8,
  learningGoals: ["ERT-3.F Explain how resource availability affects population growth."],
  bigIdea:
    "When resources are plentiful, a population grows faster and faster. As each individual’s share shrinks, births fall, deaths rise, and growth slows.",
  context:
    "Topic 3.4 described the limit. This topic follows a population on its way there.",
  sections: [
    section(
      "two-shapes",
      "J-shaped and S-shaped growth.",
      [
        "With unlimited resources, a population shows exponential growth. The more individuals there are, the more are born, so the curve gets steeper and steeper, like the letter J.",
        "Real resources run short. Logistic growth starts out like exponential growth, slows down, and levels off near the carrying capacity. Its curve looks like a stretched letter S.",
        graph(
          "Exponential and logistic growth from the same start",
          "Two curves that begin together at 20. The exponential curve rises more and more steeply and leaves the top of the graph. The logistic curve bends over and levels off at 800.",
          [0, 14],
          [0, 1200],
          {
            axisLabels: { x: "years", y: "number" },
            ticks: { x: 2, y: 200 },
            functions: [
              {
                expr: "20*exp(0.7x)",
                label: "exponential",
                labelAt: 5.1,
                labelPosition: "w",
              },
              {
                expr: "800/(1 + 39exp(-0.7x))",
                color: 2,
                label: "logistic",
                labelAt: 8,
                labelPosition: "se",
              },
            ],
            asymptotes: [{ y: 800 }],
          },
        ),
        "In logistic growth, the population adds the most individuals per year when it is at about half of the carrying capacity. At that point there are many parents, and there is still enough food.",
      ],
      "J: plenty of everything. S: limits begin to matter.",
    ),
    section(
      "limits",
      "Limits that depend on crowding, and limits that do not.",
      [
        "When resources shrink, each individual gets less. Fewer young are born, more die, and some individuals leave.",
        table(
          "Two kinds of limiting factors",
          ["Kind", "How it works", "Examples"],
          [
            [
              "Density-dependent",
              "Its effect is stronger when the population is crowded",
              "Competition for food, disease, predation",
            ],
            [
              "Density-independent",
              "Its effect is the same at any density",
              "Hurricane, drought, fire, frost",
            ],
          ],
        ),
        sort(
          "Does crowding matter?",
          "Decide whether each factor is density-dependent or density-independent.",
          ["Density-dependent", "Density-independent"],
          [
            [
              "A virus spreads quickly through a crowded colony of bats.",
              0,
              "It passes more easily when animals are close together.",
            ],
            [
              "A late frost kills most of the insects in a field.",
              1,
              "The frost comes however many insects there are.",
            ],
            [
              "Birds fight for a limited number of nesting holes.",
              0,
              "Competition grows with the number of birds.",
            ],
            [
              "A flood sweeps away the nests along a river.",
              1,
              "The flood does not depend on the number of nests.",
            ],
          ],
        ),
      ],
      "Ask whether the factor would act differently on a small population.",
    ),
  ],
  terms: {
    "Exponential growth":
      "Growth that gets faster and faster because resources are plentiful.",
    "Logistic growth": "Growth that slows and levels off near the carrying capacity.",
    "Density-dependent factor":
      "A limit whose effect is stronger in a crowded population.",
    "Density-independent factor": "A limit whose effect does not depend on crowding.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Calculate a growth rate",
      body: "Growth rate = (births − deaths) ÷ starting population × 100%. If animals also move in or out, add those who arrive to births, and add those who leave to deaths.",
      transferQuestion:
        "A population of 500 has 80 births and 55 deaths in a year. What is its growth rate?",
      feedback: "(80 − 55)/500 × 100% = 5% per year.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
