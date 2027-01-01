import { bank as build, question, stimulus, table } from "../../../kit.js";

const boxes = stimulus(
  table(
    "Solute particles in three drawings",
    ["Drawing", "Solute particles shown", "Volume that the box stands for"],
    [
      ["1", "4", "100 mL"],
      ["2", "8", "100 mL"],
      ["3", "8", "400 mL"],
    ],
  ),
);

export const bank = build("3.8", [
  question(
    "show-the-ions",
    1,
    "easy",
    "Which drawing best represents K₂S dissolved in water?",
    [
      [
        "K₂S units spread through the water",
        "A soluble ionic compound separates into ions.",
      ],
      ["Two K⁺ ions for each S²⁻ ion, all apart", null],
      [
        "One K⁺ ion for each S²⁻ ion, all apart",
        "The formula shows two potassium ions for each sulfide ion.",
      ],
      [
        "K₂ molecules and S atoms, all apart",
        "The compound separates into ions rather than into elements.",
      ],
    ],
    "C",
    "The ions separate, and the subscripts give the ratio.",
    "Check that the charges add to zero: 2(+1) + (−2) = 0.",
  ),
  question(
    "face-the-right-way",
    1,
    "easy",
    "In a drawing of Li⁺ dissolved in water, which part of each water molecule should face the ion?",
    [
      [
        "Either end, because water is neutral",
        "The molecule is neutral as a whole, but its ends have partial charges.",
      ],
      ["A hydrogen atom", "Hydrogen is partly positive, so Li⁺ repels it."],
      [
        "The bond between O and H",
        "The attraction is between the ion and the partly negative end.",
      ],
      ["The oxygen atom", null],
    ],
    "B",
    "Oxygen is partly negative, so it is attracted to the positive ion.",
    "Opposite charges attract. Match a cation with the negative end.",
  ),
  question(
    "show-the-ions",
    1,
    "easy",
    "How should a drawing show ethanol, C₂H₅OH, dissolved in water?",
    [
      ["As whole C₂H₅OH molecules among water molecules", null],
      [
        "As C₂H₅⁺ ions and OH⁻ ions among water molecules",
        "Ethanol is a molecular compound and does not form ions in water.",
      ],
      [
        "As separate C, H, and O atoms among water molecules",
        "Covalent bonds do not break when a substance dissolves.",
      ],
      [
        "As a layer of ethanol on top of the water",
        "Ethanol mixes completely with water.",
      ],
    ],
    "B",
    "Ethanol molecules stay whole and spread out among the water molecules.",
    "An OH group in a molecule is not a hydroxide ion.",
  ),
  question(
    "show-the-ions",
    3,
    "medium",
    "Based on the table, which lists the drawings from the lowest to the highest concentration?",
    [
      ["1, 2, 3", "Drawing 3 has the largest volume, so its 8 particles are spread out."],
      [
        "1, then 2 and 3 together",
        "Drawings 2 and 3 have the same number of particles in different volumes.",
      ],
      ["3, 1, 2", null],
      ["2, 1, 3", "This is the order from the highest to the lowest."],
    ],
    "B",
    "Particles per 100 mL are 4, 8, and 2, so drawing 3 is the most dilute.",
    "Divide by the volume. Counting particles alone is not enough.",
    boxes,
  ),
  question(
    "show-the-ions",
    3,
    "medium",
    "Based on the table, drawing 1 and drawing 2 show the same solute. What could be done to the solution in drawing 2 to produce the concentration in drawing 1?",
    [
      ["Take out half of the solution.", "This leaves the concentration the same."],
      ["Add more solute.", "This would raise the concentration."],
      ["Boil off half of the water.", "This would raise the concentration."],
      ["Add water until the volume doubles.", null],
    ],
    "A",
    "Drawing 2 is twice as concentrated. Doubling the volume cuts the concentration in half.",
    "A smaller sample of the same solution has the same concentration.",
    boxes,
  ),
  question(
    "face-the-right-way",
    6,
    "medium",
    "Why does Mg²⁺ attract water molecules more strongly than K⁺ does?",
    [
      ["Mg²⁺ has a greater charge and a smaller radius.", null],
      [
        "Mg²⁺ forms hydrogen bonds with water.",
        "Mg²⁺ has no hydrogen, and it is not N, O, or F.",
      ],
      [
        "Mg²⁺ has more electrons to share with water.",
        "Mg²⁺ has 10 electrons, and K⁺ has 18.",
      ],
      ["Mg²⁺ has a greater charge and a larger radius.", "Mg²⁺ is much smaller than K⁺."],
    ],
    "D",
    "By Coulomb’s law, a greater charge and a shorter distance both make the ion-dipole attraction stronger.",
    "Check both parts of the statement: the charge and the size.",
  ),
  question(
    "face-the-right-way",
    6,
    "hard",
    "Energy is needed to separate the ions in solid NaCl. Which interaction compensates for most of this energy when NaCl dissolves in water?",
    [
      [
        "The hydrogen bonds between water molecules",
        "Some of these must be broken to make room for the ions, which takes energy.",
      ],
      [
        "The attraction between Na⁺ and Cl⁻ ions",
        "This is the attraction that must be overcome.",
      ],
      ["The attraction of ions to water molecules", null],
      [
        "The covalent bonds inside water molecules",
        "These do not change when a salt dissolves.",
      ],
    ],
    "B",
    "Many ion-dipole attractions form around each ion, and they release energy.",
    "Sort the interactions into those that are broken and those that are formed.",
  ),
  question(
    "show-the-ions",
    1,
    "hard",
    "A drawing shows a solution with 3 Ca²⁺ ions and some NO₃⁻ ions. How many NO₃⁻ ions should it show, and why?",
    [
      [
        "3, because the numbers of ions must be equal",
        "Equal numbers would leave the solution with a positive charge.",
      ],
      ["6, because the total charge must be zero", null],
      [
        "9, because each nitrate ion has three oxygen atoms",
        "The subscript 3 is inside the ion and does not count ions.",
      ],
      [
        "2, because the formula is Ca(NO₃)₂",
        "The formula gives a ratio of 2 to 1, so 3 Ca²⁺ need more than 2.",
      ],
    ],
    "A",
    "3 × (+2) = +6, so 6 NO₃⁻ ions are needed to balance the charge.",
    "Use the ratio 2 to 1, or check that the charges add to zero.",
  ),
]);
