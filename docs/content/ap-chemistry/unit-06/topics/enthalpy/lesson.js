import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "ΔH is a price tag. It tells you how much energy goes with each mole of a reaction, exactly as it is written.",
  minutes: 6,
  learningGoals: [
    "6.6.A Calculate the heat q absorbed or released by a system undergoing a chemical reaction in relationship to the amount of the reacting substance in moles and the molar enthalpy of reaction.",
  ],
  bigIdea: "Heat = moles × ΔH, with the mole ratio from the balanced equation.",
  context: "You can measure heat in a cup. Now attach it to a chemical equation.",
  sections: [
    section(
      "meaning",
      "What ΔH says",
      [
        "At constant pressure, the heat of a reaction is called its enthalpy change, ΔH. For CH₄ + 2 O₂ → CO₂ + 2 H₂O, ΔH = −890 kJ/mol. The minus sign means that energy is released.",
        "“Per mole” means per mole of the reaction as written. So 890 kJ goes with 1 mol of CH₄, but with 2 mol of O₂ and 2 mol of H₂O.",
        sort(
          "How much heat is released?",
          "Use the equation above.",
          ["445 kJ", "890 kJ", "1,780 kJ"],
          [
            ["1 mol of CH₄ burns.", 1, "This is the reaction as written."],
            ["2 mol of CH₄ burn.", 2, "Twice the reaction."],
            ["1 mol of O₂ is used up.", 0, "This is half of the reaction."],
            ["2 mol of H₂O form.", 1, "The equation makes 2 mol of H₂O."],
          ],
        ),
      ],
      "ΔH goes with the whole equation.",
    ),
    section(
      "calculate",
      "From grams to kilojoules",
      [
        order(
          "How much heat is released when 8.0 g of CH₄ burns?",
          "Put the steps in order.",
          [
            "Find the moles: 8.0 ÷ 16.0 = 0.50 mol of CH₄.",
            "Use the ratio: 890 kJ for 1 mol of CH₄.",
            "Multiply: 0.50 × 890 = 445 kJ.",
            "State the direction: 445 kJ is released.",
          ],
          "Heat is one more thing that you can put into a mole ratio.",
        ),
        "If one reactant runs out, use the limiting reactant. The heat depends on how much of the reaction really happens.",
      ],
      "Moles first, then kilojoules.",
    ),
    section(
      "source",
      "Where the heat comes from",
      [
        "In a reaction, bonds break and new ones form. The potential energy of the system changes. If it falls, the difference warms the products, and then the heat flows to the surroundings until the temperatures are equal.",
        [
          "Two ways to write it",
          "You may see energy inside the equation: CH₄ + 2 O₂ → CO₂ + 2 H₂O + 890 kJ. Energy on the right means exothermic.",
        ],
      ],
      "Lost potential energy becomes heat.",
    ),
  ],
  terms: {
    "Enthalpy change": "ΔH, the heat absorbed or released at constant pressure.",
    "Enthalpy of reaction": "ΔH for a reaction as written, in kJ/mol of reaction.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Connect it with calorimetry",
      body: "In a cup, 0.0500 mol of an acid reacts, and the solution gains 2.80 kJ.",
      transferQuestion: "What is ΔH for the reaction, per mole of acid?",
      feedback:
        "The reaction loses what the solution gains, so q = −2.80 kJ. ΔH = −2.80 ÷ 0.0500 = −56.0 kJ/mol.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
