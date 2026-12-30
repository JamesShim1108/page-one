import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How to calculate the amount of product formed, and how to identify the limiting reactant.",
  minutes: 13,
  learningGoals: [
    "4.5.A Explain changes in the amounts of reactants and products based on the balanced reaction equation for a chemical process.",
  ],
  bigIdea:
    "Coefficients count moles. Turn everything into moles, use the ratio, and then turn the answer into the unit you need.",
  context:
    "Stoichiometry joins the mole from Unit 1 with the gas law and molarity from Unit 3. You will use it in every unit that follows.",
  sections: [
    section(
      "through-moles",
      "All roads go through moles.",
      [
        table(
          "How to get to moles",
          ["You are given", "Do this"],
          [
            ["Mass", "Divide by the molar mass"],
            ["Volume and molarity of a solution", "Multiply: moles = M × L"],
            ["Pressure, volume, and temperature of a gas", "Use n = PV/RT"],
            ["Number of particles", "Divide by 6.022 × 10²³"],
          ],
        ),
        order(
          "What mass of NH₃ forms from 14.0 g of N₂ and plenty of H₂?",
          "The equation is N₂ + 3H₂ → 2NH₃. Put the steps in order.",
          [
            "Mass to moles: 14.0 g ÷ 28.02 g/mol = 0.500 mol N₂",
            "Use the ratio: 0.500 mol N₂ × (2 NH₃ / 1 N₂) = 1.00 mol NH₃",
            "Moles to mass: 1.00 mol × 17.03 g/mol = 17.0 g NH₃",
          ],
          "The ratio 2 to 1 is a ratio of moles. It is not a ratio of grams.",
        ),
        [
          "Coefficients and not subscripts",
          "The mole ratio comes from the numbers in front of the formulas. The 2 in N₂ is a subscript. It tells how many atoms are in a molecule, and its work is done when you find the molar mass.",
        ],
      ],
      "Given → moles → ratio → moles → answer.",
    ),
    section(
      "limiting",
      "Which one runs out?",
      [
        "To make a bicycle you need 1 frame and 2 wheels. With 5 frames and 8 wheels you can make 4 bicycles. The wheels run out first, though you had more of them. In a reaction, the reactant that runs out is the limiting reactant. It decides how much product can form.",
        "The safest method is to find how much product each reactant could make. The smaller answer is the one that happens.",
        "Take 2Al + 3Cl₂ → 2AlCl₃ with 4.0 mol of Al and 3.0 mol of Cl₂. The Al could make 4.0 mol of AlCl₃. The Cl₂ could make 3.0 × (2/3) = 2.0 mol. So Cl₂ is limiting, 2.0 mol of AlCl₃ forms, and 2.0 mol of Al is left.",
        sort(
          "Which reactant is limiting?",
          "The reaction is N₂ + 3H₂ → 2NH₃.",
          ["N₂ is limiting", "H₂ is limiting", "Neither is left over"],
          [
            [
              "1 mol N₂ and 2 mol H₂",
              1,
              "1 mol of N₂ needs 3 mol of H₂, and there are only 2.",
            ],
            ["1 mol N₂ and 5 mol H₂", 0, "Only 3 mol of H₂ is needed, so 2 mol is left."],
            ["2 mol N₂ and 6 mol H₂", 2, "The ratio is exactly 1 to 3."],
            ["3 mol N₂ and 6 mol H₂", 1, "3 mol of N₂ needs 9 mol of H₂."],
          ],
        ),
      ],
      "Find the product from each reactant. The smaller amount wins.",
    ),
    section(
      "yield",
      "What you expected, and what you got.",
      [
        "The theoretical yield is the most product that the limiting reactant can make. The actual yield is what you collect in the lab. Percent yield = (actual ÷ theoretical) × 100%.",
        "Suppose that the theoretical yield is 20.0 g and you collect 15.0 g. The percent yield is 75.0%. Some product may have been lost on the filter paper, or the reaction may not have finished.",
        [
          "More than 100%?",
          "A percent yield above 100% is a warning. The product is probably still wet or contains something else, so it weighs too much.",
        ],
      ],
      "Percent yield = actual ÷ theoretical × 100%.",
    ),
  ],
  terms: {
    Stoichiometry:
      "Using a balanced equation to calculate amounts of reactants and products.",
    "Mole ratio": "The ratio of coefficients of two substances in a balanced equation.",
    "Limiting reactant":
      "The reactant that runs out first and decides how much product forms.",
    "Excess reactant": "A reactant that is left over when the reaction ends.",
    "Theoretical yield": "The greatest amount of product that can form.",
    "Percent yield": "The actual yield divided by the theoretical yield, times 100%.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "The smaller mass is not always limiting",
      body: "You cannot find the limiting reactant by comparing grams, or even by comparing moles alone. You have to include the ratio in the equation.",
      transferQuestion:
        "For 2H₂ + O₂ → 2H₂O, which is limiting: 4.0 g of H₂ or 40. g of O₂?",
      feedback:
        "4.0 g of H₂ is 2.0 mol, which needs 1.0 mol of O₂. 40. g of O₂ is 1.25 mol, more than enough. So H₂ is limiting, though its mass is much smaller.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
