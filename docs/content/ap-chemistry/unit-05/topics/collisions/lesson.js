import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "Molecules in a gas collide billions of times each second. Almost none of these collisions do anything.",
  minutes: 7,
  learningGoals: [
    "5.5.A Explain the relationship between the rate of an elementary reaction and the frequency, energy, and orientation of molecular collisions.",
  ],
  bigIdea:
    "To react, particles must collide with enough energy and from the right direction.",
  context: "This topic is the reason behind everything so far in the unit.",
  sections: [
    section(
      "three",
      "Three conditions",
      [
        "First, the particles have to meet. Second, they have to hit hard enough to start breaking bonds. Third, they have to face the right way.",
        "Picture NO and O₃. The nitrogen atom of NO must hit an oxygen atom at the end of O₃. If the oxygen end of NO hits first, the two bounce apart.",
        sort(
          "Which condition explains it?",
          "Match each observation.",
          ["Frequency", "Energy", "Orientation"],
          [
            [
              "Twice the concentration gives twice the rate.",
              0,
              "There are more collisions each second.",
            ],
            [
              "Large molecules with one small reactive spot react slowly.",
              2,
              "Most collisions miss the spot.",
            ],
            [
              "A mixture of H₂ and O₂ can sit for years at 25°C.",
              1,
              "Almost no collision is hard enough.",
            ],
            [
              "Grinding a solid speeds up its reaction.",
              0,
              "More particles are exposed, so there are more collisions.",
            ],
          ],
        ),
      ],
      "Often enough, hard enough, right way around.",
    ),
    section(
      "distribution",
      "How many are fast enough?",
      [
        graph(
          "The same gas at two temperatures",
          "Two curves of the number of molecules against kinetic energy. The curve for 300 K has a tall peak at low energy. The curve for 400 K has a lower peak farther to the right and a higher tail. A dashed vertical line marks the activation energy, and the area to its right is larger for 400 K.",
          [0, 10],
          [0, 0.62],
          {
            height: 280,
            tickLabels: false,
            axisLabels: { x: "kinetic energy", y: "molecules" },
            interactive: false,
            functions: [
              { expr: "1.128sqrt(x)exp(-x)", color: 4, label: "300 K", labelAt: 0.75 },
              { expr: "0.733sqrt(x)exp(-0.75x)", color: 3, label: "400 K", labelAt: 2.1 },
            ],
            regions: [
              { expr: "0.733sqrt(x)exp(-0.75x)", from: 4.5, to: 10, color: 3 },
              { expr: "1.128sqrt(x)exp(-x)", from: 4.5, to: 10, color: 4 },
            ],
            asymptotes: [{ x: 4.5 }],
            points: [{ mark: false, at: [4.5, 0.5], label: "Eₐ", position: "e" }],
          },
        ),
        "The activation energy, Eₐ, is the least energy that a collision needs. Only the molecules to the right of the dashed line have it.",
        "Heat the gas, and the curve becomes lower and wider. The average energy rises only a little, but the shaded tail grows a lot. That is why a small rise in temperature can double a rate.",
        [
          "The peak moves right, and down",
          "The number of molecules does not change, so the area under the curve stays the same. A wider curve has to be lower.",
        ],
      ],
      "Heat makes the tail thicker.",
    ),
  ],
  terms: {
    "Collision model":
      "The idea that particles react only when they collide with enough energy and the right orientation.",
    "Activation energy":
      "The least energy that a collision needs in order to lead to a reaction, Eₐ.",
    "Maxwell-Boltzmann distribution":
      "A curve that shows how kinetic energy is spread among the particles of a sample.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two reasons, one is bigger",
      body: "Heating a gas raises the number of collisions each second and the share of them that are hard enough.",
      transferQuestion: "Which one matters more?",
      feedback:
        "The share that is hard enough. A rise of 10°C raises the number of collisions by only about 2%, but it can double the fraction with energy above Eₐ. In an answer, say “a larger fraction of collisions have energy greater than or equal to the activation energy.”",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
