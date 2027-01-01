import { bank as build, question, stimulus, table } from "../../../kit.js";

const samples = stimulus(
  table(
    "Invented data for practice: three samples labeled as compounds of copper and oxygen",
    ["Sample", "Mass of Cu (g)", "Mass of O (g)"],
    [
      ["1", "6.35", "1.60"],
      ["2", "12.70", "3.20"],
      ["3", "12.70", "1.60"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "definite-proportions",
    1,
    "easy",
    "A 10 g sample of pure water is 88.8% oxygen by mass. What percent of a 50 g sample of pure water is oxygen?",
    [
      [
        "17.8%",
        "This divides by 5, but the percentage does not depend on the size of the sample.",
      ],
      [
        "44.4%",
        "This gives half of the percentage. The amount of oxygen changes, but the share does not.",
      ],
      ["88.8%", null],
      [
        "It cannot be found without another experiment.",
        "The law of definite proportions gives the answer.",
      ],
    ],
    "D",
    "A pure compound has the same percent composition in any sample.",
    "The mass of oxygen is 5 times as great, but so is the mass of water.",
  ),
  question(
    "molecular-formula",
    1,
    "easy",
    "Which compound has the empirical formula CH₂O?",
    [
      ["C₃H₆O₃", null],
      ["C₂H₆O", "This is already in lowest terms and is a different ratio."],
      ["CH₄O", "There are 4 hydrogen atoms for each carbon atom."],
      ["C₂H₂O₂", "This reduces to CHO."],
    ],
    "D",
    "Dividing each subscript in C₃H₆O₃ by 3 gives CH₂O.",
    "Divide every subscript by the same number, and check all three elements.",
  ),
  question(
    "empirical-formula",
    5,
    "medium",
    "A compound contains 2.4 g of carbon and 0.80 g of hydrogen. What is its empirical formula? (C 12.0, H 1.0 g/mol)",
    [
      ["C₃H", "This uses the ratio of the masses, 3 to 1."],
      ["CH₃", "This does not divide the hydrogen by 0.20 correctly."],
      ["C₂H₈", "This has the right ratio but is not in lowest terms."],
      ["CH₄", null],
    ],
    "A",
    "Carbon: 2.4/12.0 = 0.20 mol. Hydrogen: 0.80/1.0 = 0.80 mol. The ratio is 1 to 4.",
    "Compare moles rather than grams.",
  ),
  question(
    "empirical-formula",
    5,
    "medium",
    "After dividing by the smallest number of moles, a student obtains P 1.00 and O 2.50. What is the empirical formula?",
    [
      ["PO₂", "This rounds 2.50 down."],
      ["P₂O₅", null],
      ["PO₃", "This rounds 2.50 up."],
      ["P₅O₂", "This switches the subscripts."],
    ],
    "C",
    "Multiply both numbers by 2 to obtain 2 and 5, which are whole numbers.",
    "A ratio that ends in .5 calls for doubling rather than for rounding.",
  ),
  question(
    "definite-proportions",
    6,
    "medium",
    "Which of the following conclusions do the data in the table best support?",
    [
      [
        "All three samples are the same compound.",
        "Sample 3 has half as much oxygen for the same mass of copper as sample 2.",
      ],
      [
        "Samples 2 and 3 are the same compound, because they have equal masses of copper.",
        "The ratio of copper to oxygen matters, and it differs.",
      ],
      [
        "Samples 1 and 2 could be the same compound, and sample 3 must be a different one.",
        null,
      ],
      [
        "None of the samples can be a pure compound.",
        "Each could be pure, since each has a definite ratio.",
      ],
    ],
    "B",
    "Samples 1 and 2 both have 3.97 g of Cu for each gram of O. Sample 3 has 7.94 g.",
    "Compare ratios within each sample, and not one element across samples.",
    samples,
  ),
  question(
    "definite-proportions",
    5,
    "medium",
    "What is the percent by mass of nitrogen in NH₄NO₃ (80.04 g/mol)? (N 14.01 g/mol)",
    [
      ["17.5%", "This counts only one of the two nitrogen atoms."],
      [
        "22.2%",
        "This is 2 of 9 atoms, which is a percentage by number rather than by mass.",
      ],
      ["28.0%", "This is the mass of nitrogen in grams, not its share."],
      ["35.0%", null],
    ],
    "A",
    "2(14.01)/80.04 = 28.02/80.04 = 0.350, or 35.0%.",
    "Nitrogen appears twice in the formula, so count both.",
  ),
  question(
    "molecular-formula",
    5,
    "hard",
    "A compound is 40.0% C, 6.7% H, and 53.3% O by mass, and its molar mass is 120 g/mol. What is its molecular formula?",
    [
      ["C₄H₈O₄", null],
      ["CH₂O", "This is the empirical formula, with a mass of 30 g/mol."],
      ["C₂H₄O₂", "This has a molar mass of 60 g/mol."],
      ["C₆H₁₂O₆", "This has a molar mass of 180 g/mol."],
    ],
    "B",
    "In 100 g there are 3.33 mol of C, 6.7 mol of H, and 3.33 mol of O, so the empirical formula is CH₂O (30 g/mol). 120/30 = 4, which gives C₄H₈O₄.",
    "The percentages give only the ratio. The molar mass gives the actual size.",
  ),
  question(
    "empirical-formula",
    5,
    "hard",
    "A 3.00 g strip of magnesium reacts completely with oxygen to form 4.97 g of an oxide. Which calculation gives the moles of oxygen atoms in the oxide?",
    [
      [
        "4.97 ÷ 16.00",
        "This uses the mass of the entire oxide, which includes magnesium.",
      ],
      ["(4.97 − 3.00) ÷ 16.00", null],
      [
        "(4.97 − 3.00) ÷ 32.00",
        "This gives moles of O₂ molecules rather than of O atoms.",
      ],
      ["3.00 ÷ 24.31", "This gives the moles of magnesium."],
    ],
    "C",
    "The added mass, 1.97 g, is oxygen. Dividing by 16.00 g/mol gives moles of O atoms, 0.123, which matches the 0.123 mol of Mg in MgO.",
    "Formulas count atoms, so use the molar mass of O rather than of O₂.",
  ),
]);
