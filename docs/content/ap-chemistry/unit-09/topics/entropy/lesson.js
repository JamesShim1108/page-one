import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.1", {
  summary:
    "Open a bottle of perfume, and the smell fills the room. It never goes back into the bottle by itself. Entropy explains why.",
  minutes: 6,
  learningGoals: [
    "9.1.A Identify the sign and relative magnitude of the entropy change associated with chemical or physical processes.",
  ],
  bigIdea: "Entropy, S, is larger when matter and energy are more spread out.",
  context:
    "In Unit 6, you followed energy. But some changes happen although they absorb energy. A second quantity must matter.",
  sections: [
    section(
      "matter",
      "When matter spreads out",
      [
        "Entropy measures the number of ways in which particles and energy can be arranged. A gas has far more ways than a liquid, and a liquid has more than a solid.",
        sort(
          "What is the sign of ΔS?",
          "Ask whether the particles become more spread out.",
          ["Positive", "Negative"],
          [
            ["Ice melts.", 0, "Molecules in a liquid can move around."],
            ["Water vapor turns into frost.", 1, "A gas becomes a solid."],
            [
              "A gas expands into a larger box.",
              0,
              "Each particle has more places to be.",
            ],
            ["2 SO₂(g) + O₂(g) → 2 SO₃(g)", 1, "3 mol of gas become 2 mol."],
          ],
        ),
        "For a reaction, count the moles of gas on each side. More gas means more entropy. If the number of moles of gas is equal, ΔS is small, and its sign is hard to guess.",
      ],
      "Count the moles of gas.",
    ),
    section(
      "energy",
      "When energy spreads out",
      [
        graph(
          "Kinetic energy is spread more widely at a higher temperature",
          "Two curves of the number of molecules against kinetic energy. The curve for 300 K is tall and narrow. The curve for 600 K is lower and much wider.",
          [0, 10],
          [0, 0.6],
          {
            height: 250,
            tickLabels: false,
            axisLabels: { x: "kinetic energy", y: "molecules" },
            interactive: false,
            functions: [
              { expr: "1.128sqrt(x)exp(-x)", color: 4, label: "300 K", labelAt: 0.75 },
              { expr: "0.399sqrt(x)exp(-0.5x)", color: 3, label: "600 K", labelAt: 4 },
            ],
          },
        ),
        "Heat a gas, and its particles have a wider range of energies. There are more ways to share the energy, so its entropy is higher.",
        order(
          "Rank 1 mol of water from the lowest entropy to the highest",
          "Think about freedom of motion.",
          [
            "Ice at −10°C",
            "Liquid water at 10°C",
            "Liquid water at 90°C",
            "Steam at 110°C",
          ],
          "The biggest jump is from liquid to gas.",
        ),
      ],
      "Hotter means more spread out.",
    ),
  ],
  terms: {
    Entropy: "S, a measure of how spread out matter and energy are.",
    Dispersal: "The spreading out of matter in space or of energy among particles.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Avoid the word “messy”",
      body: "“It becomes more disordered” is weak. Say what the particles can do.",
      transferQuestion: "Why is ΔS positive for CaCO₃(s) → CaO(s) + CO₂(g)?",
      feedback:
        "A solid turns into a solid and a gas. The particles of a gas are free to move through a large volume, so matter is more dispersed. One mole of gas forms from no gas at all.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
