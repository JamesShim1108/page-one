import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.9", {
  summary: "How to balance a redox equation by splitting it into two halves.",
  minutes: 12,
  learningGoals: [
    "4.9.A Represent a balanced redox reaction equation using half-reactions.",
  ],
  bigIdea:
    "One substance loses electrons, and another gains the same number. Write each half by itself, and then make the electrons match.",
  context:
    "Some redox equations are too hard to balance by counting atoms. Half-reactions make them a set of small steps. Unit 9 uses them to build batteries.",
  sections: [
    section(
      "half-reactions",
      "Split it in two.",
      [
        "A half-reaction shows only the oxidation or only the reduction, with the electrons written in. In oxidation, electrons are on the right. In reduction, they are on the left.",
        "Take Al + Ag⁺ → Al³⁺ + Ag. The two halves are Al → Al³⁺ + 3e⁻ (oxidation) and Ag⁺ + e⁻ → Ag (reduction).",
        "Aluminum gives 3 electrons, but each silver ion takes only 1. So multiply the silver half by 3, and add: Al + 3Ag⁺ → Al³⁺ + 3Ag. The electrons cancel.",
        sort(
          "Oxidation or reduction?",
          "Find the electrons, or compare the charges.",
          ["Oxidation", "Reduction"],
          [
            ["Fe²⁺ → Fe³⁺ + e⁻", 0, "The electron is on the right, so it was lost."],
            [
              "Cl₂ + 2e⁻ → 2Cl⁻",
              1,
              "The electrons are on the left, so they were gained.",
            ],
            ["Zn → Zn²⁺ + 2e⁻", 0, "Zinc loses two electrons."],
            ["Cu²⁺ + 2e⁻ → Cu", 1, "Copper goes from +2 to 0."],
          ],
        ),
      ],
      "Electrons lost must equal electrons gained.",
    ),
    section(
      "acid-method",
      "When there is oxygen: use H₂O and H⁺.",
      [
        "In an acidic solution, water and H⁺ take part. Balance each half in a fixed order: other atoms, then O, then H, then charge.",
        order(
          "Balance the half-reaction MnO₄⁻ → Mn²⁺ in acid",
          "Put the steps in order.",
          [
            "Check Mn: there is 1 on each side",
            "Balance O with water: MnO₄⁻ → Mn²⁺ + 4H₂O",
            "Balance H with H⁺: 8H⁺ + MnO₄⁻ → Mn²⁺ + 4H₂O",
            "Find the charges: 7+ on the left and 2+ on the right",
            "Balance charge with electrons: 5e⁻ + 8H⁺ + MnO₄⁻ → Mn²⁺ + 4H₂O",
          ],
          "Electrons go on the side with the more positive charge.",
        ),
        "Now combine this with Fe²⁺ → Fe³⁺ + e⁻. Five electrons are needed, so multiply the iron half by 5. The result is MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.",
        table(
          "Check the result",
          ["What to check", "Left", "Right"],
          [
            ["Mn", "1", "1"],
            ["Fe", "5", "5"],
            ["O", "4", "4"],
            ["H", "8", "8"],
            ["Charge", "−1 + 10 + 8 = 17", "2 + 15 = 17"],
          ],
        ),
        [
          "The last check is the charge",
          "If the charge does not match, the number of electrons is wrong in one of the halves. Go back to them, and do not change coefficients at random.",
        ],
      ],
      "Atoms, O with H₂O, H with H⁺, charge with e⁻.",
    ),
  ],
  terms: {
    "Half-reaction":
      "An equation that shows only the oxidation or only the reduction, with electrons.",
    "Electron transfer":
      "The movement of electrons from the substance oxidized to the one reduced.",
  },
  connections: [
    {
      type: "Lab",
      title: "A titration that needs no indicator",
      body: "MnO₄⁻ is deep purple, and Mn²⁺ is almost colorless. When MnO₄⁻ is added to Fe²⁺, the purple vanishes until all the Fe²⁺ is gone. The first pink color that stays is the endpoint.",
      transferQuestion:
        "In that titration, 0.0020 mol of MnO₄⁻ is used. How many moles of Fe²⁺ were in the flask?",
      feedback: "The ratio is 5 Fe²⁺ to 1 MnO₄⁻, so 5 × 0.0020 = 0.010 mol.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
