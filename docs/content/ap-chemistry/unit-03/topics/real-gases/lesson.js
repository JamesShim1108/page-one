import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary: "When and why real gases do not follow PV = nRT exactly.",
  minutes: 7,
  learningGoals: [
    "3.6.A Explain the relationship among non-ideal behaviors of gases, interparticle forces, and/or volumes.",
  ],
  bigIdea:
    "The ideal gas law leaves out two things: attractions between particles, and the space that the particles take up. When either one matters, the law is off.",
  context:
    "Look back at the four ideas in Topic 3.5. Two of them are not quite true for real gases.",
  sections: [
    section(
      "two-reasons",
      "Two things that the ideal model leaves out.",
      [
        table(
          "Why real gases differ",
          ["What was left out", "When it matters", "Effect on the measured pressure"],
          [
            [
              "Particles attract each other",
              "Low temperature, near the point where the gas becomes a liquid",
              "Lower than PV = nRT predicts",
            ],
            [
              "Particles have volume",
              "Very high pressure",
              "Higher than PV = nRT predicts",
            ],
          ],
        ),
        "Attractions: a particle that is about to hit the wall is pulled back by its neighbors, so it hits less hard. When the gas is cold, the particles are slow, and the pull has a greater effect.",
        "Volume: at very high pressure the particles are crowded. They have less empty space to move in than the size of the container suggests, so they hit the walls more often.",
        [
          "Which way is the deviation?",
          "Attractions lower the pressure. Particle volume raises it. Decide which one is more important before you answer.",
        ],
        graph(
          "PV/(nRT) for one mole of three gases",
          "A dashed horizontal line at 1 for an ideal gas. The curve for a gas with strong attractions dips below 1 and then rises above it at high pressure. The curve for a gas with weak attractions rises slowly above 1 from the start.",
          [0, 900],
          [0, 2.2],
          {
            axisLabels: { x: "P (atm)", y: "PV/(nRT)" },
            ticks: { x: 200, y: 0.5 },
            curves: [
              {
                through: [
                  [0, 1],
                  [100, 0.72],
                  [200, 0.68],
                  [350, 0.85],
                  [500, 1.12],
                  [700, 1.5],
                  [880, 1.84],
                ],
                label: "strong attractions",
                labelAt: 430,
                labelPosition: "se",
              },
              {
                through: [
                  [0, 1],
                  [200, 1.12],
                  [400, 1.26],
                  [600, 1.4],
                  [880, 1.6],
                ],
                color: 2,
                label: "weak attractions",
                labelAt: 420,
                labelPosition: "nw",
              },
            ],
            asymptotes: [{ y: 1 }],
          },
        ),
        "The curves are simplified, but real gases follow this pattern. Below 1, attractions matter more. Above 1, particle volume matters more.",
      ],
      "Cold: attractions, pressure too low. Very high pressure: particle volume, pressure too high.",
    ),
    section(
      "most-ideal",
      "Which gas is closest to ideal?",
      [
        "A gas behaves most like an ideal gas at high temperature and low pressure. The particles are fast and far apart, so attractions and volume matter less.",
        "The kind of gas matters too. Small, nonpolar particles with few electrons, such as He and H₂, have the weakest attractions. Molecules with hydrogen bonding, such as NH₃ and H₂O, are far from ideal.",
        sort(
          "Closer to ideal, or farther from it?",
          "Decide how each change affects a real gas.",
          ["Closer to ideal", "Farther from ideal"],
          [
            ["The gas is heated.", 0, "Fast particles are less affected by attractions."],
            [
              "The gas is compressed to 500 atm.",
              1,
              "The particles are crowded, so their volume matters.",
            ],
            [
              "The gas is cooled until it almost becomes a liquid.",
              1,
              "Attractions have a strong effect on slow particles.",
            ],
            [
              "The gas is allowed to expand into a larger container.",
              0,
              "The particles are farther apart.",
            ],
          ],
        ),
      ],
      "Most ideal: hot, low pressure, and weak forces.",
    ),
  ],
  terms: {
    "Real gas": "A gas whose particles take up space and attract each other.",
    "Ideal gas": "A model of a gas with no attractions and no particle volume.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say which reason, and which way",
      body: "“Because it is a real gas” does not earn a point. Name the attraction or the particle volume, and say how it changes the collisions with the walls.",
      transferQuestion:
        "Why is the pressure of NH₃ at 240 K lower than PV = nRT predicts?",
      feedback:
        "NH₃ molecules attract each other through hydrogen bonding. At a low temperature they move slowly, so the attractions make them hit the walls less often and less hard.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
