import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "Why a compound always has the same composition, and how to turn mass data into a formula.",
  minutes: 9,
  learningGoals: [
    "1.3.A Explain the quantitative relationship between the elemental composition by mass and the empirical formula of a pure substance.",
  ],
  bigIdea:
    "A pure compound has the same ratio of atoms in every sample. So it also has the same ratio of masses, and you can work back from one to the other.",
  context:
    "You can convert grams to moles. Now you will do it for each element in a compound and compare the results.",
  sections: [
    section(
      "definite-proportions",
      "Pure means a fixed ratio.",
      [
        "Pure substances are made of identical units. Some are molecules, such as H₂O. Others are formula units in a repeating pattern, such as NaCl.",
        "Every sample of water has 2 hydrogen atoms for each oxygen atom, so every sample is about 11.2% hydrogen and 88.8% oxygen by mass. This is the law of definite proportions. It holds for a drop and for a lake.",
        "To find the percent by mass of an element, divide its mass in one mole by the molar mass. For oxygen in CO₂: 32.00/44.01 = 72.7%.",
      ],
      "A compound’s percent composition is the same in every pure sample of any size.",
    ),
    section(
      "empirical-formula",
      "From masses to a formula.",
      [
        "The empirical formula gives the lowest whole-number ratio of atoms. Masses do not show the ratio directly, because atoms have different masses. Moles do.",
        order(
          "Find an empirical formula",
          "Put the steps in order.",
          [
            "Write the mass of each element (for percents, assume 100 g)",
            "Convert each mass to moles",
            "Divide every number of moles by the smallest one",
            "If needed, multiply all of them to get whole numbers",
            "Write the numbers as subscripts",
          ],
          "Convert to moles before you compare. A ratio of grams is not a ratio of atoms.",
        ),
        table(
          "A compound that is 69.9% Fe and 30.1% O",
          ["Element", "Moles in 100 g", "Divide by the smallest", "Multiply by 2"],
          [
            ["Fe", "69.9/55.85 = 1.25", "1.00", "2"],
            ["O", "30.1/16.00 = 1.88", "1.50", "3"],
          ],
        ),
        "The formula is Fe₂O₃.",
        [
          "Do not round 1.5",
          "A ratio near a whole number, such as 1.98, can be rounded. A ratio such as 1.5 or 1.33 is telling you to multiply everything by 2 or by 3.",
        ],
      ],
      "Grams to moles, divide by the smallest, and multiply if a ratio is not whole.",
    ),
    section(
      "molecular-formula",
      "Empirical and molecular formulas can differ.",
      [
        "A molecular formula gives the actual number of atoms in a molecule. It is a whole-number multiple of the empirical formula. Glucose is C₆H₁₂O₆, and its empirical formula is CH₂O.",
        "To find the multiple, divide the molar mass by the mass of the empirical formula. If a compound with the empirical formula CH₂ (14.03 g/mol) has a molar mass of 56.1 g/mol, then 56.1/14.03 = 4, and the molecule is C₄H₈.",
        sort(
          "Empirical or not?",
          "Decide whether each formula is already in lowest terms.",
          ["Already empirical", "Can be reduced"],
          [
            ["H₂O₂", 1, "It reduces to HO."],
            ["C₃H₈", 0, "3 and 8 have no common factor."],
            ["N₂O₄", 1, "It reduces to NO₂."],
            ["Al₂O₃", 0, "2 and 3 have no common factor."],
            ["C₂H₄O₂", 1, "It reduces to CH₂O."],
          ],
        ),
      ],
      "Molar mass divided by empirical formula mass tells you how many times to repeat the empirical formula.",
    ),
  ],
  terms: {
    "Pure substance": "Matter made of one kind of molecule or formula unit.",
    "Law of definite proportions":
      "The rule that the ratio of element masses in a pure compound is always the same.",
    "Empirical formula": "The lowest whole-number ratio of atoms in a compound.",
    "Molecular formula": "The actual number of each kind of atom in a molecule.",
    "Percent composition": "The percentage by mass of each element in a compound.",
  },
  connections: [
    {
      type: "Link",
      title: "Same percents, different compounds",
      body: "Acetic acid, C₂H₄O₂, and glucose, C₆H₁₂O₆, have the same percent composition because they share an empirical formula. Percents alone cannot tell them apart.",
      transferQuestion: "What extra measurement would tell acetic acid from glucose?",
      feedback:
        "The molar mass. It is about 60 g/mol for acetic acid and 180 g/mol for glucose.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
