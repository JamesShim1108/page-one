import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.10", {
  summary:
    "Why some substances are miscible or soluble in one another and others are not.",
  minutes: 7,
  learningGoals: [
    "3.10.A Explain the relationship between the solubility of ionic and molecular compounds in aqueous and nonaqueous solvents, and the intermolecular interactions between particles.",
  ],
  bigIdea:
    "Substances mix well when their particles attract each other about as strongly as they attract their own kind.",
  context:
    "You now know the forces from Topic 3.1 and how to draw a solution from Topic 3.8. Together they explain what dissolves in what.",
  sections: [
    section(
      "like-dissolves-like",
      "Like dissolves like, and why.",
      [
        "For a solute to dissolve, solute particles must separate from each other, and solvent particles must make room. New attractions between solute and solvent make up for this. If the new attractions are similar in strength to the old ones, the substances mix.",
        table(
          "What mixes?",
          ["Pair", "Do they mix?", "Reason"],
          [
            ["Ethanol and water", "Yes, in any amounts", "Both form hydrogen bonds"],
            [
              "Hexane and octane",
              "Yes, in any amounts",
              "Both have only dispersion forces",
            ],
            [
              "Hexane and water",
              "No",
              "Water’s hydrogen bonds are not replaced by anything similar",
            ],
            ["NaCl and water", "Yes", "Strong ion-dipole attractions form"],
            ["NaCl and hexane", "No", "Hexane has no dipole to attract the ions"],
          ],
        ),
        [
          "“Like dissolves like” is a memory aid",
          "It is not an explanation. On the exam, name the forces in the solute, in the solvent, and between the two.",
        ],
        "Two liquids that mix in any amounts are miscible.",
      ],
      "Compare the forces that are broken with the forces that form.",
    ),
    section(
      "two-ended",
      "Molecules with two kinds of parts.",
      [
        "Many molecules have a polar part and a nonpolar part. The larger the nonpolar part, the less soluble the substance is in water.",
        table(
          "Alcohols in water at 25°C",
          ["Alcohol", "Formula", "Solubility (g per 100 g of water)"],
          [
            ["Ethanol", "C₂H₅OH", "Mixes in any amount"],
            ["1-Butanol", "C₄H₉OH", "About 7"],
            ["1-Hexanol", "C₆H₁₃OH", "About 0.6"],
          ],
        ),
        "All three can form hydrogen bonds with water. But a longer carbon chain has to push apart more water molecules, and it offers them only weak attractions in return.",
        "Soap uses both kinds of part. Its long nonpolar tail mixes with grease, and its charged end is attracted to water, so water can carry the grease away.",
        sort(
          "Better in water, or better in hexane?",
          "Choose the solvent in which each substance is more soluble.",
          ["Water", "Hexane"],
          [
            ["KNO₃", 0, "Water forms strong ion-dipole attractions with the ions."],
            ["Candle wax, C₂₅H₅₂", 1, "Both have only dispersion forces."],
            [
              "Glucose, which has five O–H groups",
              0,
              "It can form many hydrogen bonds with water.",
            ],
            ["I₂", 1, "It is nonpolar, as hexane is."],
          ],
        ),
      ],
      "More O–H groups: more soluble in water. Longer carbon chain: less soluble.",
    ),
  ],
  terms: {
    Solubility: "How much of a substance dissolves in a given amount of solvent.",
    Miscible: "Able to mix in any amounts.",
    Aqueous: "Dissolved in water.",
  },
  connections: [
    {
      type: "Everyday chemistry",
      title: "Vitamins A and C",
      body: "Vitamin C has several O–H groups, so it dissolves in water, and the body gets rid of extra amounts easily. Vitamin A has a long nonpolar carbon chain, so it dissolves in fat and is stored in the body.",
      transferQuestion:
        "Which of these two vitamins would you expect to find in the oil of a food and not in its water?",
      feedback: "Vitamin A, because its long nonpolar chain mixes with oil.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
