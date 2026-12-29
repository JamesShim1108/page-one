import { graph, lesson as build, section, sort, table } from "../../../kit.js";

const speeds = (molar, temperature) =>
  `4000pi*(${molar}/(16628pi*${temperature}))^1.5*x^2*exp(-${molar}*x^2/(16628*${temperature}))`;

export const lesson = build("3.5", {
  summary: "How the motion of particles explains pressure and temperature.",
  minutes: 10,
  learningGoals: [
    "3.5.A Explain the relationship between the motion of particles and the macroscopic properties of gases.",
  ],
  bigIdea:
    "Kelvin temperature measures the average kinetic energy of particles. At the same temperature, all gases have the same average kinetic energy, and lighter particles move faster.",
  context: "The ideal gas law says what gases do. The kinetic molecular theory says why.",
  sections: [
    section(
      "the-theory",
      "Four ideas about an ideal gas.",
      [
        "The kinetic molecular theory describes an ideal gas in four statements.",
        {
          type: "list",
          items: [
            "The particles are in constant, random motion.",
            "The particles are so far apart that their own volume hardly matters.",
            "The particles do not attract or repel each other.",
            "Their average kinetic energy is proportional to the kelvin temperature.",
          ],
        },
        "Pressure comes from particles hitting the walls. It rises when they hit more often or harder.",
        sort(
          "Why does the pressure rise?",
          "Choose the best explanation in terms of particles.",
          ["They hit the walls more often only", "They hit more often and harder"],
          [
            [
              "The volume is made smaller at a constant temperature.",
              0,
              "Their speed is the same, but the walls are closer.",
            ],
            ["The gas is heated in a rigid container.", 1, "The particles move faster."],
            [
              "The gas is moved to a smaller container and is also heated.",
              1,
              "The walls are closer, and the particles are faster.",
            ],
            [
              "More gas is added at a constant temperature and volume.",
              0,
              "There are more particles with the same speed.",
            ],
          ],
        ),
      ],
      "Pressure depends on how often and how hard particles hit the walls.",
    ),
    section(
      "energy-and-speed",
      "Same temperature, same energy, different speeds.",
      [
        "Kinetic energy is KE = ½mv². At the same temperature, a heavy particle and a light one have the same average kinetic energy. So the light one must be moving faster.",
        table(
          "Three gases at 300 K",
          ["Gas", "Molar mass (g/mol)", "Average kinetic energy", "Average speed"],
          [
            ["He", "4", "The same", "Fastest"],
            ["N₂", "28", "The same", "Middle"],
            ["CO₂", "44", "The same", "Slowest"],
          ],
        ),
        [
          "Watch the word",
          "Questions often use both “energy” and “speed.” For energy, look only at temperature. For speed, look at temperature and mass.",
        ],
      ],
      "Temperature sets the average energy. Mass then sets the speed.",
    ),
    section(
      "the-distribution",
      "The Maxwell-Boltzmann distribution.",
      [
        "Particles in a gas do not all move at the same speed. The Maxwell-Boltzmann distribution shows how many particles have each speed.",
        graph(
          "Change the temperature and the molar mass",
          "A solid curve that rises to a peak and falls to a long tail on the right, and a dashed curve for nitrogen at 300 K. A higher temperature or a smaller molar mass makes the solid curve lower, wider, and farther right.",
          [0, 2500],
          [0, 3.4],
          {
            axisLabels: { x: "speed (m/s)", y: "share" },
            ticks: { x: 500, y: 1 },
            sliders: [
              {
                name: "T",
                label: "Temperature (K)",
                min: 200,
                max: 1000,
                step: 100,
                value: 600,
              },
              {
                name: "M",
                label: "Molar mass (g/mol)",
                min: 4,
                max: 44,
                step: 4,
                value: 28,
              },
            ],
            functions: [
              { expr: speeds("M", "T") },
              {
                expr: speeds("28", "300"),
                color: 2,
                dashed: true,
                label: "N₂, 300 K",
                labelAt: 420,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "When the gas is heated, the peak moves right and gets lower. The area under the curve stays the same, because the number of particles has not changed.",
        "The long tail on the right matters. At a higher temperature, many more particles have very high speeds. Unit 5 will use this to explain why reactions go faster when they are heated.",
      ],
      "Hotter or lighter: lower, wider, and farther right. The area stays the same.",
    ),
  ],
  terms: {
    "Kinetic molecular theory":
      "A model that explains gases by the constant, random motion of their particles.",
    "Average kinetic energy":
      "The mean energy of motion of the particles, proportional to the kelvin temperature.",
    "Maxwell-Boltzmann distribution":
      "A curve that shows how the speeds or energies of particles are spread out.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Sketch a second curve",
      body: "To add a curve for a higher temperature, start at the origin, put the peak lower and to the right, and make the tail higher than the first one. The two curves cross once.",
      transferQuestion:
        "Two samples of the same gas are at 300 K and 500 K. Whose curve has the higher peak, and why?",
      feedback:
        "The sample at 300 K. Its speeds are less spread out, so more particles are close to the most common speed. The areas are equal.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
