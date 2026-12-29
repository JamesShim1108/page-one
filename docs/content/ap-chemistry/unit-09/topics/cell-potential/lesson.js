import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.9", {
  summary:
    "A table of voltages tells you which metal gives electrons to which, and how hard it pushes them.",
  minutes: 8,
  learningGoals: [
    "9.9.A Explain whether an electrochemical cell is thermodynamically favored, based on its standard cell potential and the constituent half-reactions within the cell.",
  ],
  bigIdea: "E°cell = E°(cathode) − E°(anode), and ΔG° = −nFE°.",
  context: "You know the parts of a cell. Now find its voltage.",
  sections: [
    section(
      "table",
      "Read the table",
      [
        table(
          "Standard reduction potentials",
          ["Half-reaction", "E° (V)"],
          [
            ["Ag⁺ + e⁻ → Ag", "+0.80"],
            ["Cu²⁺ + 2 e⁻ → Cu", "+0.34"],
            ["2 H⁺ + 2 e⁻ → H₂", "0.00"],
            ["Fe²⁺ + 2 e⁻ → Fe", "−0.44"],
            ["Zn²⁺ + 2 e⁻ → Zn", "−0.76"],
            ["Al³⁺ + 3 e⁻ → Al", "−1.66"],
          ],
        ),
        "Every half-reaction in the table is a reduction. The larger E° is, the more easily the reduction happens. In a galvanic cell, the half-reaction with the larger E° is the reduction, and the other one runs backward.",
        order(
          "Find E° for a cell made of Zn/Zn²⁺ and Cu/Cu²⁺",
          "Put the steps in order.",
          [
            "Compare: +0.34 is larger than −0.76.",
            "So Cu²⁺ is reduced, at the cathode.",
            "Zn is oxidized, at the anode.",
            "Subtract: 0.34 − (−0.76) = 1.10 V.",
          ],
          "Cathode minus anode, with both values straight from the table.",
        ),
        [
          "Do not multiply E°",
          "To balance the electrons, you may have to multiply a half-reaction by 2 or 3. Do not multiply its voltage. Volts are energy per charge, so the amount does not matter.",
        ],
      ],
      "Larger E° is reduced.",
    ),
    section(
      "favored",
      "Volts and favorability",
      [
        "A positive E° means that the reaction is favored. A negative one means that you have to supply a voltage. This is the reverse of ΔG°, and the equation shows it: ΔG° = −nFE°. Here n is the number of moles of electrons, and F is 96,485 C/mol.",
        "For Zn and Cu, n = 2: ΔG° = −2 × 96,485 × 1.10 = −212,000 J/mol, or −212 kJ/mol. (A volt is a joule per coulomb, so the answer comes out in joules.)",
        sort(
          "Will it happen by itself?",
          "Find E° for each reaction.",
          ["Favored", "Not favored"],
          [
            ["Fe + Cu²⁺ → Fe²⁺ + Cu", 0, "0.34 − (−0.44) = +0.78 V."],
            [
              "Cu + 2 H⁺ → Cu²⁺ + H₂",
              1,
              "0.00 − 0.34 = −0.34 V. Copper does not dissolve in HCl.",
            ],
            ["Zn + 2 H⁺ → Zn²⁺ + H₂", 0, "0.00 − (−0.76) = +0.76 V."],
            ["2 Ag + Zn²⁺ → 2 Ag⁺ + Zn", 1, "−0.76 − 0.80 = −1.56 V."],
          ],
        ),
      ],
      "E° positive, ΔG° negative, K above 1.",
    ),
  ],
  terms: {
    "Standard reduction potential":
      "E°, the voltage of a reduction half-reaction compared with that of H⁺.",
    "Standard cell potential": "E°cell, the voltage of a cell under standard conditions.",
    "Faraday constant": "F, the charge of 1 mol of electrons, 96,485 C.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three signs that go together",
      body: "For a favored reaction under standard conditions, three quantities agree.",
      transferQuestion: "What are the signs or sizes of ΔG°, E°, and K?",
      feedback:
        "ΔG° < 0, E° > 0, and K > 1. If you find one of them, you know the direction of the other two. If your answers do not agree, look for a missing minus sign.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
