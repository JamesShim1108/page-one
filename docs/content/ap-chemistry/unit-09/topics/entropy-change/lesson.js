import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.2", {
  summary:
    "Products minus reactants, once more. But this time, elements do not count as zero.",
  minutes: 5,
  learningGoals: [
    "9.2.A Calculate the standard entropy change for a chemical or physical process based on the absolute entropies (standard molar entropies) of the species involved in the process.",
  ],
  bigIdea: "ΔS° = ΣS°(products) − ΣS°(reactants).",
  context: "You can predict the sign of ΔS. Now find its size.",
  sections: [
    section(
      "absolute",
      "Every substance has some",
      [
        "A perfect crystal at 0 K has an entropy of 0. So chemists can measure the real entropy of a substance, S°, and not only a change. At 25°C, every substance has a positive S°, even an element such as O₂.",
        [
          "Do not use 0 for elements",
          "ΔH°f and ΔG°f of an element are 0. S° is not. This is the most common mistake here.",
        ],
        sort(
          "Which value is 0 for O₂(g) at 25°C?",
          "Remember what each quantity means.",
          ["0", "Not 0"],
          [
            ["ΔH°f", 0, "O₂ is an element in its standard state."],
            ["S°", 1, "It is 205.2 J/(mol·K)."],
            ["ΔG°f", 0, "It is an element in its standard state."],
            ["Its average kinetic energy", 1, "It is 0 only at 0 K."],
          ],
        ),
      ],
      "S° of an element is not 0.",
    ),
    section(
      "calculate",
      "Products minus reactants",
      [
        table(
          "Standard molar entropies, in J/(mol·K)",
          ["Substance", "S°"],
          [
            ["N₂(g)", "191.6"],
            ["H₂(g)", "130.7"],
            ["NH₃(g)", "192.5"],
          ],
        ),
        order(
          "Find ΔS° for N₂(g) + 3 H₂(g) → 2 NH₃(g)",
          "Put the steps in order.",
          [
            "Predict the sign: 4 mol of gas become 2 mol, so it is negative.",
            "Add the products: 2(192.5) = 385.0.",
            "Add the reactants: 191.6 + 3(130.7) = 583.7.",
            "Subtract: 385.0 − 583.7 = −198.7 J/(mol·K).",
          ],
          "The sign matches the prediction.",
        ),
        "Notice the unit. Entropy is given in joules, and enthalpy in kilojoules. You will have to change one of them soon.",
      ],
      "Joules, not kilojoules.",
    ),
  ],
  terms: {
    "Standard molar entropy":
      "S°, the entropy of 1 mol of a substance in its standard state, in J/(mol·K).",
    "Standard entropy change":
      "ΔS°, the entropy of the products minus that of the reactants.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Predict, and then calculate",
      body: "Always write down the sign that you expect.",
      transferQuestion:
        "For 2 H₂O₂(l) → 2 H₂O(l) + O₂(g), a student calculates ΔS° = −126 J/(mol·K). What do you think?",
      feedback:
        "It must be wrong. A gas forms from a liquid, so ΔS° has to be positive. The student probably subtracted in the wrong order. The value is +126.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
