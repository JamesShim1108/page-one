import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.11", {
  summary:
    "How to apply Faraday’s law to relate current, time, and mass in electrolysis.",
  minutes: 7,
  learningGoals: [
    "9.11.A Calculate the amount of charge flow based on changes in the amounts of reactants and products in an electrochemical cell.",
  ],
  bigIdea:
    "Charge = current × time. Divide by F to get moles of electrons, and then use the half-reaction.",
  context: "This is stoichiometry with electrons. It is the last topic of the course.",
  sections: [
    section(
      "chain",
      "From amperes to grams",
      [
        "An ampere is a coulomb per second, so q = I × t. One mole of electrons carries 96,485 C.",
        order(
          "A current of 2.00 A runs for 965 s through CuSO₄(aq). How much copper forms?",
          "Put the steps in order.",
          [
            "Charge: 2.00 C/s × 965 s = 1,930 C.",
            "Moles of electrons: 1,930/96,485 = 0.0200 mol.",
            "Half-reaction: Cu²⁺ + 2 e⁻ → Cu, so 0.0100 mol of Cu forms.",
            "Mass: 0.0100 × 63.5 = 0.635 g.",
          ],
          "Amperes → coulombs → moles of electrons → moles of metal → grams.",
        ),
        sort(
          "How many moles of metal does 0.60 mol of electrons make?",
          "Look at the charge of the ion.",
          ["0.60 mol", "0.30 mol", "0.20 mol"],
          [
            ["Ag⁺ + e⁻ → Ag", 0, "One electron for each atom."],
            ["Ni²⁺ + 2 e⁻ → Ni", 1, "Two electrons for each atom."],
            ["Al³⁺ + 3 e⁻ → Al", 2, "Three electrons for each atom."],
            ["Au³⁺ + 3 e⁻ → Au", 2, "Three electrons for each atom."],
          ],
        ),
      ],
      "A × s = C, and C ÷ F = mol e⁻.",
    ),
    section(
      "backward",
      "Or the other way around",
      [
        "How long does it take to plate 1.08 g of silver with 1.50 A? 1.08/107.9 = 0.0100 mol of Ag, which needs 0.0100 mol of electrons, or 965 C. The time is 965/1.50 = 643 s, about 11 minutes.",
        [
          "The ion’s charge matters",
          "The same current for the same time gives three times as many moles of silver as of aluminum. Each Al³⁺ needs three electrons, and each Ag⁺ needs one.",
        ],
        "Electrolysis is how aluminum is made, how water is split into hydrogen and oxygen, and how a thin layer of silver or chromium is put on another metal.",
      ],
      "Start from the grams, and go back to seconds.",
    ),
  ],
  terms: {
    Electrolysis: "Using an electric current to drive a reaction that is not favored.",
    Coulomb: "A unit of charge. One ampere is one coulomb per second.",
    "Faraday’s law":
      "The amount of a substance made at an electrode is proportional to the charge that passes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Let the units lead",
      body: "Every step in these problems is a conversion.",
      transferQuestion:
        "Write the units that turn amperes and seconds into grams of copper.",
      feedback:
        "C/s × s = C. C × (mol e⁻/96,485 C) = mol e⁻. mol e⁻ × (1 mol Cu/2 mol e⁻) = mol Cu. mol Cu × (63.5 g/mol) = g. If the units cancel, the setup is right.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
