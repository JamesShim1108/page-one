import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.8", {
  summary:
    "How to calculate the enthalpy change of a reaction from standard enthalpies of formation.",
  minutes: 6,
  learningGoals: [
    "6.8.A Calculate the enthalpy change for a chemical or physical process based on the standard enthalpies of formation.",
  ],
  bigIdea: "ΔH° = ΣΔH°f(products) − ΣΔH°f(reactants).",
  context: "Bond energies give an estimate. Enthalpies of formation give the real value.",
  sections: [
    section(
      "meaning",
      "Made from its elements",
      [
        "The standard enthalpy of formation, ΔH°f, is the enthalpy change when 1 mol of a compound is made from its elements in their standard states. For CO₂, this is C(s) + O₂(g) → CO₂(g), and ΔH°f = −393.5 kJ/mol.",
        "An element in its standard state is already made, so its ΔH°f is 0. This is true of O₂(g), H₂(g), Fe(s), and graphite. It is not true of O₃ or of H atoms.",
        sort(
          "Is ΔH°f equal to 0?",
          "Look for elements in their usual form at 25°C.",
          ["Zero", "Not zero"],
          [
            ["N₂(g)", 0, "It is the usual form of nitrogen."],
            ["H₂O(l)", 1, "It is a compound."],
            ["O₃(g)", 1, "The usual form of oxygen is O₂."],
            ["Al(s)", 0, "It is an element in its standard state."],
          ],
        ),
      ],
      "Elements in standard states count as 0.",
    ),
    section(
      "calculate",
      "Products minus reactants",
      [
        table(
          "Standard enthalpies of formation, in kJ/mol",
          ["Substance", "ΔH°f"],
          [
            ["CH₄(g)", "−74.8"],
            ["CO₂(g)", "−393.5"],
            ["H₂O(l)", "−285.8"],
            ["H₂O(g)", "−241.8"],
            ["O₂(g)", "0"],
          ],
        ),
        order(
          "Find ΔH° for CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)",
          "Put the steps in order.",
          [
            "Add the products: −393.5 + 2(−285.8) = −965.1.",
            "Add the reactants: −74.8 + 2(0) = −74.8.",
            "Subtract: −965.1 − (−74.8).",
            "Write the answer: −890.3 kJ/mol.",
          ],
          "Multiply each value by its coefficient, and be careful with the double minus.",
        ),
        [
          "Liquid or gas?",
          "H₂O(l) and H₂O(g) have different values. Check the state in the equation before you use the table.",
        ],
      ],
      "Products minus reactants.",
    ),
    section(
      "backward",
      "Find a missing value",
      [
        "If you know ΔH° and all but one of the values, solve for the last one. The enthalpies of formation of fuels are found in this way: burn the fuel, measure the heat, and work backward.",
      ],
      "One unknown, one equation.",
    ),
  ],
  terms: {
    "Standard enthalpy of formation":
      "ΔH°f, the enthalpy change when 1 mol of a compound forms from its elements in their standard states.",
    "Standard state": "The form of a pure substance at 1 bar, usually given at 25°C.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two formulas, two orders",
      body: "Bond energies: broken minus formed. Enthalpies of formation: products minus reactants.",
      transferQuestion: "Why are the orders different?",
      feedback:
        "Bond energies are the cost of breaking, so the bonds of the reactants are a plus. Enthalpies of formation are the change on making a substance, so the products are a plus. Look at what the table gives you before you subtract.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
