import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.10", {
  summary:
    "How to represent a multistep reaction with an energy profile and identify the rate-limiting step.",
  minutes: 6,
  learningGoals: [
    "5.10.A Represent the activation energy and overall energy change in a multistep reaction with a reaction energy profile.",
  ],
  bigIdea: "Peaks are transition states, and valleys between them are intermediates.",
  context: "Put a mechanism and an energy profile together, and you get a landscape.",
  sections: [
    section(
      "read",
      "Peaks and valleys",
      [
        graph(
          "A reaction in two steps",
          "Potential energy against reaction coordinate. The curve starts at 40, climbs to a first peak at 120, falls to a valley at 70, climbs to a second, lower peak at 100, and falls to 10.",
          [0, 12],
          [0, 145],
          {
            height: 290,
            ticks: { x: [], y: 20 },
            axisLabels: { x: "reaction coordinate", y: "kJ/mol" },
            interactive: false,
            curves: [
              {
                through: [
                  [0, 40],
                  [1.2, 40],
                  [3.6, 120],
                  [6, 70],
                  [8.2, 100],
                  [10.8, 10],
                  [12, 10],
                ],
              },
            ],
            points: [
              { mark: false, at: [1.8, 40], label: "reactants", position: "s" },
              { at: [3.6, 120], label: "TS 1", position: "n" },
              { at: [6, 70], label: "intermediate", position: "s" },
              { at: [8.2, 100], label: "TS 2", position: "n" },
              { mark: false, at: [11, 10], label: "products", position: "n" },
            ],
          },
        ),
        "Each peak is the transition state of one step, so two peaks mean two steps. The valley between them is the intermediate. It sits in a dip, so it can exist for a short time.",
        "The first step climbs from 40 to 120, so Eₐ = 80 kJ/mol. The second step climbs from the valley, from 70 to 100, so Eₐ = 30 kJ/mol. The first step has the larger activation energy, so it is slower.",
      ],
      "Count the peaks.",
    ),
    section(
      "compare",
      "Measure each climb from its own start",
      [
        order(
          "Find the slow step on an energy profile",
          "Put the steps in order.",
          [
            "Count the peaks to find the number of steps.",
            "Find where each step starts: the reactants, or the valley before it.",
            "Subtract to find each activation energy.",
            "Choose the step with the largest one.",
          ],
          "Do not measure every peak from the reactants.",
        ),
        sort(
          "What is it?",
          "Use the profile above.",
          [
            "Transition state",
            "Intermediate",
            "Overall energy change",
            "Activation energy",
          ],
          [
            ["The point at 100 kJ/mol", 0, "It is the top of the second hill."],
            ["The point at 70 kJ/mol", 1, "It is in the valley."],
            [
              "10 − 40 = −30 kJ/mol",
              2,
              "Products minus reactants. The middle does not matter.",
            ],
            ["100 − 70 = 30 kJ/mol", 3, "It is the climb of the second step."],
          ],
        ),
      ],
      "Valley to peak, each time.",
    ),
    section(
      "match",
      "Match a mechanism with a picture",
      [
        "Suppose that a mechanism has a fast first step and a slow second step. Its profile has a small first hill and a large second climb. If the overall reaction is exothermic, the right end is lower than the left end.",
        [
          "The steps, and the total",
          "The energy changes of the steps add up to the overall change. Here they are +30 and −60 kJ/mol, and the total is −30.",
        ],
      ],
      "Slow step, big climb.",
    ),
  ],
  terms: {
    "Multistep energy profile":
      "An energy profile with one peak for each elementary step.",
    "Overall energy change":
      "The energy of the products minus the energy of the reactants.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Draw one",
      body: "A mechanism has two steps. The first is fast and endothermic. The second is slow. The overall reaction is exothermic.",
      transferQuestion: "Describe the profile.",
      feedback:
        "It starts at a middle level, has a low first peak, falls to a valley that is above the starting level, climbs a long way to a second, higher peak, and ends below the starting level.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
