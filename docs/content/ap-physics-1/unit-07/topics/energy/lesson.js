import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("7.4", {
  summary: "Energy sloshes between the spring and the motion, and the total never moves.",
  minutes: 7,
  learningGoals: ["7.4.A Describe the mechanical energy of a system in SHM."],
  bigIdea:
    "E = ½kA². At the ends it is all potential, and in the middle it is all kinetic.",
  context:
    "Unit 3 taught you energy conservation. An oscillator is a perfect place to use it.",
  sections: [
    section(
      "trade",
      "Energy goes back and forth",
      [
        "Without friction, the total mechanical energy of an oscillator is constant: E = K + U. At the ends the object stops, so K = 0 and U has its largest value. In the middle U has its smallest value, and K has its largest.",
        "For a spring, U = ½kx². At the end x = A, so the total is E = ½kA².",
        graph(
          "Energy and position",
          "For a spring with k = 200 N/m and an amplitude of 0.2 m. A parabola U opens up from 0 at the middle to 4 J at both ends. A parabola K opens down from 4 J in the middle to 0 at both ends. A dashed line at 4 J is the total. A slider moves two points along the curves.",
          [-0.24, 0.24],
          [0, 5],
          {
            height: 310,
            ticks: { x: 0.1, y: 1 },
            axisLabels: { x: "x (m)", y: "energy (J)" },
            functions: [
              {
                expr: "100x^2",
                domain: [-0.2, 0.2],
                label: "U",
                labelAt: 0.19,
                labelPosition: "e",
              },
              {
                expr: "4 - 100x^2",
                domain: [-0.2, 0.2],
                color: 2,
                label: "K",
                labelAt: -0.06,
                labelPosition: "nw",
              },
              { expr: "4", domain: [-0.2, 0.2], dashed: true, color: 4 },
            ],
            points: [{ at: ["s", "100*s^2"] }, { at: ["s", "4 - 100*s^2"], color: 2 }],
            sliders: [
              {
                name: "s",
                min: -0.2,
                max: 0.2,
                step: 0.02,
                value: 0.1,
                label: "Position (m)",
              },
            ],
          },
        ),
        [
          "Halfway out is not half the energy",
          "At x = A/2, U = ½k(A/2)² = E/4. Three quarters of the energy is still kinetic. K and U are equal at x = 0.71A.",
        ],
      ],
      "E = ½kA².",
    ),
    section(
      "speed",
      "Find the greatest speed",
      [
        "In the middle all the energy is kinetic: ½mv_max² = ½kA², so v_max = A√(k/m). Twice the amplitude gives twice the greatest speed and four times the energy. The period stays the same: the object goes twice as far, twice as fast.",
        "A 0.50 kg block on a spring with k = 200 N/m is let go 0.10 m from equilibrium. E = ½(200)(0.01) = 1.0 J, and v_max = 0.10√400 = 2.0 m/s.",
        sort(
          "The amplitude doubles",
          "Same block, same spring. What happens to each quantity?",
          ["The same", "2 times", "4 times"],
          [
            ["The period", 0, "It does not depend on the amplitude."],
            ["The total energy", 2, "E = ½kA²."],
            ["The greatest speed", 1, "v_max = A√(k/m)."],
            ["The greatest force", 1, "F_max = kA."],
            ["The frequency", 0, "f = 1/T."],
          ],
        ),
        "For a pendulum the pattern is the same, with gravitational potential energy. From a height h above its lowest point, the bob passes the bottom at v = √(2gh).",
      ],
      "v_max = A√(k/m).",
    ),
  ],
  terms: {
    "Total energy of an oscillator":
      "The constant sum of kinetic and potential energy. For a mass on a spring it equals ½kA².",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "Clay on the block",
      body: "A block on a spring passes through equilibrium. At that moment a lump of clay with the same mass falls straight down onto it and sticks.",
      transferQuestion: "What happens to the energy and the amplitude?",
      feedback:
        "Momentum: the speed falls to half. The kinetic energy ½(2m)(v/2)² is half of what it was. E = ½kA², so the amplitude becomes A/√2, or about 0.71A.",
    },
  ],
  sourceIds: ["ced", "albert7", "fiveable", "princeton"],
});
