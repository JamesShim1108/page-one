import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "Two horizontal lines are enough to show whether a process releases or absorbs energy.",
  minutes: 5,
  learningGoals: [
    "6.2.A Represent a chemical or physical transformation with an energy diagram.",
  ],
  bigIdea: "Products lower than reactants: exothermic. Products higher: endothermic.",
  context:
    "You drew energy profiles in Unit 5 to find activation energies. Here, only the two ends matter.",
  sections: [
    section(
      "levels",
      "Up or down?",
      [
        graph(
          "Two processes on one energy diagram",
          "Two pairs of horizontal lines. On the left, reactants at 80 and products at 30, with a line going down. On the right, reactants at 30 and products at 65, with a line going up.",
          [0, 10],
          [0, 105],
          {
            height: 270,
            ticks: { x: [], y: 20 },
            axisLabels: { x: "", y: "kJ/mol" },
            interactive: false,
            segments: [
              { from: [0.6, 80], to: [2.4, 80] },
              { from: [2.6, 30], to: [4.4, 30] },
              { from: [2.5, 80], to: [2.5, 30], dashed: true, color: 3 },
              { from: [5.6, 30], to: [7.4, 30] },
              { from: [7.6, 65], to: [9.4, 65] },
              { from: [7.5, 30], to: [7.5, 65], dashed: true, color: 4 },
            ],
            points: [
              { mark: false, at: [1.5, 80], label: "reactants", position: "n" },
              { mark: false, at: [3.5, 30], label: "products", position: "s" },
              { mark: false, at: [6.5, 30], label: "reactants", position: "s" },
              { mark: false, at: [8.5, 65], label: "products", position: "n" },
              { mark: false, at: [2.6, 55], label: "−50", position: "e" },
              { mark: false, at: [7.4, 48], label: "+35", position: "w" },
            ],
          },
        ),
        "On the left, the products have less energy than the reactants. The difference, 50 kJ/mol, goes to the surroundings, so the change is −50 kJ/mol. On the right, the products have more energy. The system took in 35 kJ/mol, so the change is +35.",
        sort(
          "Exothermic or endothermic?",
          "Compare the two levels.",
          ["Exothermic", "Endothermic"],
          [
            ["Reactants at 120 kJ/mol, products at 40", 0, "The change is −80."],
            ["Ice at the bottom, liquid water above it", 1, "Melting takes energy in."],
            ["The arrow points down.", 0, "The energy of the system falls."],
            ["Products at 90 kJ/mol, reactants at 65", 1, "The change is +25."],
          ],
        ),
      ],
      "Down is minus. Up is plus.",
    ),
    section(
      "signs",
      "What the sign means",
      [
        "The sign belongs to the system. A negative change means that the system has lost energy, and the surroundings have gained the same amount. No energy disappears.",
        order(
          "Draw an energy diagram for the condensation of steam",
          "Put the steps in order.",
          [
            "Label the vertical axis with energy.",
            "Draw a high line for the gas, because its particles are far apart.",
            "Draw a lower line for the liquid.",
            "Draw an arrow down from the gas to the liquid.",
            "Label the change with a negative sign.",
          ],
          "Reverse the arrow, and you have the diagram for boiling.",
        ),
        [
          "Start and end only",
          "This diagram says nothing about speed. For that, you need the hill between the two levels.",
        ],
      ],
      "The sign is about the system.",
    ),
  ],
  terms: {
    "Energy diagram":
      "A drawing that shows the energy of a system before and after a change.",
    "Potential energy": "Stored energy that depends on how the particles are arranged.",
  },
  connections: [
    {
      type: "Connection",
      title: "Same picture, more detail",
      body: "The energy profile in Topic 5.6 has the same two ends.",
      transferQuestion: "What does the profile show that this diagram does not?",
      feedback:
        "The transition state and the activation energy, which tell you about speed. The difference between the two ends is the same in both.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
