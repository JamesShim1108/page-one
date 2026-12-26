import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "Keep heating a pot of boiling water. The burner is on high, and the thermometer does not move.",
  minutes: 7,
  learningGoals: [
    "6.5.A Explain changes in the heat q absorbed or released by a system undergoing a phase transition based on the amount of the substance in moles and the molar enthalpy of the phase transition.",
  ],
  bigIdea:
    "During a phase change, energy pulls particles apart, and the temperature stays the same.",
  context:
    "So far, adding heat has raised the temperature. There are two places on the way where it does not.",
  sections: [
    section(
      "curve",
      "The heating curve",
      [
        graph(
          "Heating 1 mol of water from ice at −20°C",
          "Temperature against heat added. The line rises to 0°C, stays flat for 6 kJ, rises to 100°C, stays flat for about 41 kJ, and then rises again.",
          [0, 62],
          [-35, 145],
          {
            height: 290,
            ticks: { x: 10, y: 20 },
            axisLabels: { x: "kJ", y: "°C" },
            interactive: false,
            segments: [
              { from: [0, -20], to: [0.75, 0] },
              { from: [0.75, 0], to: [6.76, 0], color: 3 },
              { from: [6.76, 0], to: [14.3, 100] },
              { from: [14.3, 100], to: [55, 100], color: 3 },
              { from: [55, 100], to: [56.5, 140] },
            ],
            points: [
              { mark: false, at: [7.5, 0], label: "melting", position: "se" },
              { mark: false, at: [34, 100], label: "boiling", position: "n" },
            ],
          },
        ),
        "On the sloped parts, the substance is in one phase, and energy makes its particles move faster. Use q = mcΔT there.",
        "On the flat parts, two phases are present. The energy goes into pulling particles apart against their attractions, so it raises potential energy and not kinetic energy. The temperature does not change.",
        sort(
          "What is happening?",
          "Match each part of the curve.",
          ["Kinetic energy rises", "Potential energy rises"],
          [
            ["Ice warms from −20 to 0°C.", 0, "The temperature is rising."],
            ["Ice melts at 0°C.", 1, "The temperature stays the same."],
            ["Water boils at 100°C.", 1, "Molecules are pulled far apart."],
            ["Steam warms from 100 to 140°C.", 0, "The molecules move faster."],
          ],
        ),
      ],
      "Slope: faster. Flat: farther apart.",
    ),
    section(
      "calculate",
      "Moles times enthalpy",
      [
        "For a phase change, use q = nΔH. For water, the enthalpy of fusion is 6.01 kJ/mol, and the enthalpy of vaporization is 40.7 kJ/mol. Boiling takes far more, because the molecules have to be separated completely.",
        order(
          "How much energy turns 36.0 g of ice at 0°C into water at 25°C?",
          "Put the steps in order.",
          [
            "Find the moles: 36.0 ÷ 18.0 = 2.00 mol.",
            "Melt the ice: 2.00 × 6.01 = 12.0 kJ.",
            "Warm the water: 36.0 × 4.18 × 25 = 3,760 J.",
            "Convert: 3.76 kJ.",
            "Add: 15.8 kJ.",
          ],
          "Each part of the curve needs its own equation. Watch out for joules and kilojoules.",
        ),
      ],
      "Flat part: q = nΔH.",
    ),
    section(
      "reverse",
      "The same amount, the other way",
      [
        "Freezing releases exactly as much energy as melting absorbs. So the enthalpy of condensation of water is −40.7 kJ/mol. This is why a burn from steam is worse than a burn from hot water. The steam condenses on your skin and gives up all of that energy.",
      ],
      "Reverse the change, reverse the sign.",
    ),
  ],
  terms: {
    "Enthalpy of fusion": "The energy that melts 1 mol of a solid.",
    "Enthalpy of vaporization": "The energy that turns 1 mol of a liquid into a gas.",
    "Heating curve": "A graph of temperature against the heat that has been added.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a curve without numbers",
      body: "On one heating curve, the second flat part is much longer than the first.",
      transferQuestion: "What does this tell you about the substance?",
      feedback:
        "Its enthalpy of vaporization is larger than its enthalpy of fusion. Melting only loosens the attractions, while boiling breaks nearly all of them.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
