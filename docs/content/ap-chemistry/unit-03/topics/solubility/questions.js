import { bank as build, question, stimulus, table } from "../../../kit.js";

const solvents = stimulus(
  table(
    "Solubility of two solids (g per 100 mL)",
    ["Solid", "In water", "In hexane"],
    [
      ["R", "36", "0"],
      ["S", "0.003", "31"],
    ],
  ),
);

export const bank = build("3.10", [
  question(
    "like-dissolves-like",
    4,
    "easy",
    "Which substance is most soluble in hexane, C₆H₁₄?",
    [
      ["NaCl", "Hexane has no dipole to attract the ions."],
      ["CH₃OH", "It forms hydrogen bonds with itself, and hexane cannot replace them."],
      ["CCl₄", null],
      ["NH₃", "It is polar and forms hydrogen bonds."],
    ],
    "B",
    "CCl₄ and hexane are both nonpolar, so their molecules attract each other through dispersion forces.",
    "Hexane is nonpolar, so look for a nonpolar molecule.",
  ),
  question(
    "like-dissolves-like",
    4,
    "easy",
    "Which attractions form when KBr dissolves in water?",
    [
      ["Ion-dipole attractions", null],
      ["Covalent bonds", "No electrons are shared between the ions and water."],
      ["Hydrogen bonds between K⁺ and Br⁻", "Neither ion contains hydrogen."],
      [
        "Only dispersion forces",
        "Dispersion forces are present, but the main attractions are between ions and dipoles.",
      ],
    ],
    "D",
    "K⁺ and Br⁻ are ions, and water is a dipole.",
    "Name the two particles that meet when the solid dissolves.",
  ),
  question(
    "like-dissolves-like",
    6,
    "easy",
    "Why do hexane and water not mix?",
    [
      [
        "Hexane is heavier than water.",
        "Hexane is less dense than water, and density does not decide mixing.",
      ],
      [
        "Hexane molecules repel water molecules.",
        "They attract each other weakly. The attraction between water molecules is much stronger.",
      ],
      ["Water reacts with hexane.", "They do not react."],
      ["Water molecules attract each other too strongly.", null],
    ],
    "B",
    "Water molecules attract each other strongly. Hexane offers only weak attractions, so the water remains together.",
    "The reason is stronger attraction between water molecules, not repulsion.",
  ),
  question(
    "like-dissolves-like",
    3,
    "medium",
    "Based on the table, which pair of substances best fits R and S?",
    [
      ["R is C₁₀H₈, and S is NaCl.", "This is the reverse. NaCl dissolves in water."],
      ["R is NaCl, and S is C₁₀H₈.", null],
      [
        "R is NaCl, and S is KBr.",
        "Both are ionic, so both would dissolve in water rather than in hexane.",
      ],
      [
        "R is C₁₀H₈, and S is I₂.",
        "Both are nonpolar, so neither would dissolve well in water.",
      ],
    ],
    "A",
    "R dissolves in polar water, so it is ionic. S dissolves in nonpolar hexane, so it is nonpolar.",
    "Match each solid with the solvent that dissolves it.",
    solvents,
  ),
  question(
    "two-ended",
    6,
    "medium",
    "Ethanol, C₂H₅OH, mixes with water in any amount, but 1-hexanol, C₆H₁₃OH, is only slightly soluble. Why?",
    [
      ["1-Hexanol cannot form hydrogen bonds.", "It has an O–H group, so it can."],
      ["1-Hexanol is an ionic compound.", "It is a molecular compound, as ethanol is."],
      ["1-Hexanol has a longer nonpolar chain.", null],
      [
        "1-Hexanol has weaker dispersion forces.",
        "It has more electrons, so its dispersion forces are stronger.",
      ],
    ],
    "A",
    "Each has one O–H group. The longer chain of 1-hexanol interacts only weakly with water.",
    "The O–H groups are the same, so the difference must be in the rest of the molecule.",
  ),
  question(
    "two-ended",
    4,
    "medium",
    "Which of the following molecules is likely to be the most soluble in water?",
    [
      ["C₃H₈", "It is nonpolar."],
      [
        "C₃H₇Cl",
        "It is polar, but it cannot form hydrogen bonds with water through O–H groups.",
      ],
      ["C₃H₇OH", "It has one O–H group. Another choice has three."],
      ["C₃H₅(OH)₃", null],
    ],
    "C",
    "With three O–H groups on three carbon atoms, it can form the most hydrogen bonds with water.",
    "Count the O–H groups when the carbon chains are the same length.",
  ),
  question(
    "two-ended",
    6,
    "hard",
    "One end of a soap particle is a long carbon chain, and the other end has a negative charge. How does soap help water remove grease?",
    [
      ["The chain mixes with grease, and the charged end is attracted to water.", null],
      [
        "The charged end mixes with grease, and the chain is attracted to water.",
        "Grease is nonpolar, so the nonpolar chain is the part that mixes with it.",
      ],
      [
        "The soap breaks the covalent bonds in the grease.",
        "Washing does not break the grease molecules apart.",
      ],
      ["The soap turns water into a nonpolar liquid.", "Water molecules do not change."],
    ],
    "B",
    "Each end is attracted to a different substance, so soap connects the two, and water carries the grease away.",
    "Match each end with something similar: nonpolar with nonpolar, and charged with polar.",
  ),
  question(
    "like-dissolves-like",
    2,
    "hard",
    "A student wants to separate a mixture of solid I₂ and solid KCl by using a solvent. Which plan works best?",
    [
      [
        "Add water, filter, and collect I₂ from the liquid that passes through.",
        "KCl dissolves in the water. I₂ stays on the filter.",
      ],
      [
        "Add hexane, filter, and collect KCl from the liquid that passes through.",
        "KCl does not dissolve in hexane, so it stays on the filter.",
      ],
      ["Add hexane, filter, and collect KCl from the filter.", null],
      [
        "Heat the mixture until the KCl boils away.",
        "KCl boils above 1,400°C, long after I₂ is gone.",
      ],
    ],
    "B",
    "Hexane dissolves nonpolar I₂ and leaves ionic KCl as a solid, so a filter can separate them.",
    "Decide which solid dissolves. The other one stays on the filter.",
  ),
]);
