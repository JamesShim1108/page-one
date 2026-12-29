import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.7", {
  summary: "A reaction that will not go by itself can be carried along by one that will.",
  minutes: 6,
  learningGoals: [
    "9.7.A Explain the relationship between external sources of energy or coupled reactions and their ability to drive thermodynamically unfavorable processes.",
  ],
  bigIdea:
    "Add a strongly favored reaction, and the sum of the ΔG° values can be negative.",
  context:
    "Plants build sugar, and batteries can be charged. Both of these processes have ΔG° > 0.",
  sections: [
    section(
      "outside",
      "Push from outside",
      [
        "Energy from outside can drive a process that is not favored. An electric current splits water and charges a phone. Light drives photosynthesis.",
        sort(
          "What drives it?",
          "Each process has ΔG° > 0.",
          ["Electricity", "Light", "Another reaction"],
          [
            ["Charging a car battery", 0, "A current runs the reaction backward."],
            ["Making glucose in a leaf", 1, "Light energy is absorbed by chlorophyll."],
            ["Building a protein in a cell", 2, "ATP is broken down at the same time."],
            ["Making aluminum from its ore", 0, "Aluminum is made by electrolysis."],
          ],
        ),
      ],
      "Current, light, or a partner.",
    ),
    section(
      "couple",
      "Join it with a partner",
      [
        "Two reactions are coupled when they share a substance. The product of one is a reactant of the other. Add the equations, and add the ΔG° values.",
        order(
          "Can Cu₂O be turned into copper with carbon at 375°C?",
          "Put the steps in order.",
          [
            "Cu₂O(s) → 2 Cu(s) + ½ O₂(g) has ΔG° = +120 kJ/mol. It is not favored.",
            "C(s) + ½ O₂(g) → CO(g) has ΔG° = −168 kJ/mol.",
            "Add them. O₂ cancels: Cu₂O + C → 2 Cu + CO.",
            "Add the values: 120 − 168 = −48 kJ/mol.",
            "The sum is negative, so the coupled reaction is favored.",
          ],
          "Oxygen is the shared substance. Carbon uses it up as soon as it forms. (The values are estimated from standard tables.)",
        ),
        "In your cells, the partner is usually ATP → ADP + phosphate, with ΔG° of about −30 kJ/mol. The two reactions share an intermediate, often a molecule that carries the phosphate group for a moment.",
        [
          "They have to be linked",
          "A favored reaction in another beaker is no help. The two must share a substance.",
        ],
      ],
      "Share a substance, and add ΔG°.",
    ),
  ],
  terms: {
    "Coupled reactions":
      "Reactions that share a substance, so that a favored one drives an unfavored one.",
    ATP: "The molecule that cells use to drive unfavored reactions. Its breakdown to ADP is favored.",
  },
  connections: [
    {
      type: "Connection",
      title: "K values multiply",
      body: "When you add reactions, ΔG° values add and K values multiply.",
      transferQuestion:
        "Reaction 1 has K = 10⁻⁵, and reaction 2 has K = 10⁸. Is the coupled reaction favored?",
      feedback:
        "Yes. K = 10⁻⁵ × 10⁸ = 10³, which is greater than 1. So ΔG° for the sum is negative.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
