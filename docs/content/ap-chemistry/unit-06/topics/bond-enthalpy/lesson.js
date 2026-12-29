import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.7", {
  summary:
    "Breaking bonds costs energy, and forming them pays it back. Add up both sides of the bill.",
  minutes: 7,
  learningGoals: [
    "6.7.A Calculate the enthalpy change of a reaction based on the average bond energies of bonds broken and formed in the reaction.",
  ],
  bigIdea: "ΔH ≈ energy of the bonds broken − energy of the bonds formed.",
  context: "Now you can estimate ΔH without doing an experiment.",
  sections: [
    section(
      "idea",
      "Break first, then build",
      [
        "Imagine that a reaction breaks all of its old bonds and then forms all of its new ones. Breaking always takes energy in. Forming always lets energy out.",
        "If the new bonds are stronger, more energy comes out than went in, and the reaction is exothermic.",
        [
          "Breaking bonds never releases energy",
          "You may have heard that food or ATP “stores energy in its bonds.” The energy comes from forming new, stronger bonds, and not from breaking the old ones.",
        ],
      ],
      "Break: +. Form: −.",
    ),
    section(
      "calculate",
      "Count every bond",
      [
        table(
          "Average bond energies, in kJ/mol",
          ["Bond", "Energy"],
          [
            ["H–H", "436"],
            ["Cl–Cl", "243"],
            ["H–Cl", "431"],
            ["C–H", "413"],
            ["O=O", "498"],
            ["C=O (in CO₂)", "799"],
            ["O–H", "463"],
          ],
        ),
        order(
          "Estimate ΔH for H₂ + Cl₂ → 2 HCl",
          "Put the steps in order.",
          [
            "Draw the molecules, and list the bonds.",
            "Add the bonds broken: 436 + 243 = 679 kJ.",
            "Add the bonds formed: 2 × 431 = 862 kJ.",
            "Subtract: 679 − 862.",
            "Write the answer: −183 kJ/mol, exothermic.",
          ],
          "Broken minus formed. This is the opposite order from products minus reactants.",
        ),
        "For CH₄ + 2 O₂ → CO₂ + 2 H₂O, you break 4 C–H and 2 O=O bonds: 1,652 + 996 = 2,648. You form 2 C=O and 4 O–H bonds: 1,598 + 1,852 = 3,450. So ΔH ≈ −802 kJ/mol.",
      ],
      "Broken minus formed.",
    ),
    section(
      "limits",
      "Why it is only an estimate",
      [
        "The values are averages over many molecules, and they are for gases. So the result is close, but it is not exact.",
        sort(
          "How many of these bonds?",
          "Count them in the balanced equation N₂ + 3 H₂ → 2 NH₃.",
          ["1", "3", "6"],
          [
            ["N≡N bonds broken", 0, "One molecule of N₂."],
            ["H–H bonds broken", 1, "Three molecules of H₂."],
            ["N–H bonds formed", 2, "Two molecules of NH₃, with three bonds each."],
            ["N–H bonds in one NH₃ molecule", 1, "Nitrogen makes three bonds here."],
          ],
        ),
      ],
      "Averages give an estimate.",
    ),
  ],
  terms: {
    "Bond energy":
      "The energy that breaks 1 mol of a bond in the gas phase. It is also called bond enthalpy.",
    "Average bond energy": "A typical value for a bond, averaged over many molecules.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Draw before you count",
      body: "Most mistakes in these problems come from counting.",
      transferQuestion: "Which bonds are in one molecule of O₂, N₂, and H₂O?",
      feedback:
        "O₂ has one double bond, O=O. N₂ has one triple bond, N≡N. H₂O has two O–H bonds. A quick Lewis diagram keeps you from using the value for O–O or N–N by mistake.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
