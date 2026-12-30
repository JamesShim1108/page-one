// Free-response practice in the AP Chemistry format: one long question and one short one.
// Keys are checked in tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "An oxide of iron",
    headline: "Find a formula, an average atomic mass, and the purity of a sample.",
    kind: "Long question",
    prompt:
      "A student analyzes a pure compound that contains only iron and oxygen. A 10.00 g sample of the compound contains 6.99 g of iron. (Molar masses: Fe 55.85 g/mol, O 16.00 g/mol.)",
    blocks: [
      table(
        "Mass spectrum of iron",
        ["Mass of isotope (amu)", "53.94", "55.93", "56.94", "57.93"],
        [["Abundance (%)", "5.8", "91.8", "2.1", "0.3"]],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate the mass of oxygen in the 10.00 g sample.",
        points: [["Mass of oxygen", "Earn the point for 10.00 g − 6.99 g = 3.01 g."]],
        answer:
          "The compound contains only iron and oxygen, so the mass of oxygen is 10.00 g − 6.99 g = 3.01 g.",
        review: ["1.3", "definite-proportions", "Definite proportions"],
      },
      {
        id: "a2",
        ask: "Determine the empirical formula of the compound. Show your work.",
        points: [
          [
            "Moles of each element",
            "Earn the point for 0.125 mol of Fe and 0.188 mol of O.",
          ],
          ["Formula", "Earn the point for Fe₂O₃, from a ratio of 1 to 1.5, or 2 to 3."],
        ],
        answer:
          "6.99 g ÷ 55.85 g/mol = 0.125 mol Fe, and 3.01 g ÷ 16.00 g/mol = 0.188 mol O. The ratio is 0.188/0.125 = 1.50 mol of O for each mole of Fe, or 3 to 2. The empirical formula is Fe₂O₃.",
        review: ["1.3", "empirical-formula", "Empirical formulas"],
      },
      {
        id: "b",
        ask: "Write the complete ground-state electron configuration of an oxygen atom.",
        points: [["Configuration", "Earn the point for 1s²2s²2p⁴."]],
        answer: "An oxygen atom has 8 electrons: 1s²2s²2p⁴.",
        review: ["1.5", "shells-and-subshells", "Shells and subshells"],
      },
      {
        id: "c",
        ask: "Use the mass spectrum data to calculate the average atomic mass of iron.",
        points: [
          [
            "Setup",
            "Earn the point for multiplying each mass by its abundance as a decimal and adding the products.",
          ],
          ["Answer", "Earn the point for 55.84 amu."],
        ],
        answer:
          "(53.94)(0.058) + (55.93)(0.918) + (56.94)(0.021) + (57.93)(0.003) = 3.13 + 51.34 + 1.20 + 0.17 = 55.84 amu.",
        review: ["1.2", "weighted-average", "Weighted averages"],
      },
      {
        id: "d1",
        ask: "Oxygen and sulfur are in the same group. Explain, in terms of atomic structure, why an oxygen atom is smaller than a sulfur atom.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that oxygen has fewer occupied electron shells (2 and not 3), so its outer electrons are closer to the nucleus.",
          ],
        ],
        answer:
          "The valence electrons of oxygen are in the second shell, and those of sulfur are in the third shell. The third shell is farther from the nucleus, so a sulfur atom is larger.",
        review: ["1.7", "atomic-size", "Atomic size"],
      },
      {
        id: "d2",
        ask: "Is the first ionization energy of oxygen greater than, less than, or equal to that of sulfur? Justify your answer with Coulomb’s law.",
        points: [
          [
            "Answer with justification",
            "Earn the point for “greater,” because oxygen’s outer electrons are closer to the nucleus and so are attracted more strongly.",
          ],
        ],
        answer:
          "It is greater. By Coulomb’s law, attraction is stronger at a shorter distance. The outer electrons of oxygen are closer to the nucleus, so more energy is needed to remove one.",
        review: ["1.7", "ionization-energy", "Ionization energy"],
      },
      {
        id: "e",
        ask: "A 5.00 g sample of the same compound, mixed with sand, contains 3.15 g of iron. Calculate the mass percent of the compound in the mixture. Sand contains no iron.",
        points: [
          ["Mass of the compound", "Earn the point for 3.15 g ÷ 0.699 = 4.51 g."],
          [
            "Mass percent",
            "Earn the point for (4.51/5.00)(100%) = 90.2%, or for 90.1% if you did not round first.",
          ],
        ],
        answer:
          "The pure compound is 69.9% iron by mass. Therefore, 3.15 g of iron comes from 3.15 g ÷ 0.699 = 4.51 g of the compound. The mass percent is (4.51 g ÷ 5.00 g)(100%) = 90.2%.",
        review: ["1.4", "purity", "Finding purity"],
      },
    ],
    alternate:
      "In (e), you can compare the percent of iron directly. The mixture is 3.15/5.00 = 63.0% iron, and the pure compound is 69.9% iron, so the purity is 63.0/69.9 = 90.1%. The last digit differs only because of rounding.",
    errors: [
      "Rounding a mole ratio of 1.5 to 2 in part (a). Multiply both numbers by 2.",
      "Using 5.8 in place of 0.058 as an abundance in part (c).",
      "Writing “because it is higher in the group” in part (d). A position in the table is not an explanation.",
      "Dividing 3.15 g by 5.00 g and stopping in part (e). That gives the percent of iron.",
    ],
  }),
  frq(1, 2, {
    title: "Reading a photoelectron spectrum",
    headline: "Identify an element from its peaks, and predict its ion.",
    kind: "Short question",
    prompt:
      "The table describes the complete photoelectron spectrum of an unknown element X.",
    blocks: [
      table(
        "Photoelectron spectrum of element X",
        ["Peak", "Binding energy (MJ/mol)", "Relative number of electrons"],
        [
          ["1", "126", "2"],
          ["2", "9.07", "2"],
          ["3", "5.31", "6"],
          ["4", "0.74", "2"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify element X, and write its electron configuration.",
        points: [
          [
            "Element and configuration",
            "Earn the point for magnesium, with 1s²2s²2p⁶3s².",
          ],
        ],
        answer:
          "The peaks show 2 + 2 + 6 + 2 = 12 electrons, in 1s²2s²2p⁶3s². Element X is magnesium.",
        review: ["1.6", "reading-pes", "Reading a PES graph"],
      },
      {
        id: "b",
        ask: "Explain why peak 1 has the highest binding energy.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that these are the 1s electrons, which are closest to the nucleus and attracted most strongly.",
          ],
        ],
        answer:
          "Peak 1 comes from the 1s electrons. They are closest to the nucleus, so the attraction is strongest and the most energy is needed to remove them.",
        review: ["1.6", "how-it-works", "How PES works"],
      },
      {
        id: "c",
        ask: "Would the 1s peak of aluminum be at a higher or a lower binding energy than peak 1? Justify your answer.",
        points: [
          [
            "Prediction with reason",
            "Earn the point for “higher,” because aluminum has one more proton, so its nucleus attracts the 1s electrons more strongly.",
          ],
        ],
        answer:
          "It would be higher. An aluminum nucleus has 13 protons, and a magnesium nucleus has 12, so aluminum attracts its 1s electrons more strongly.",
        review: ["1.6", "comparing-elements", "Comparing elements"],
      },
      {
        id: "d",
        ask: "Write the formula of the compound that X forms with chlorine. Use the spectrum to explain the charge on the ion of X.",
        points: [
          [
            "Formula with reason",
            "Earn the point for MgCl₂, because X loses the two 3s electrons in peak 4, which have a low binding energy, to form X²⁺.",
          ],
        ],
        answer:
          "The two electrons in peak 4 have a much lower binding energy than the others, so X loses them and forms Mg²⁺. Chlorine forms Cl⁻, so the formula is MgCl₂.",
        review: ["1.8", "ionic-formulas", "Ionic formulas"],
      },
    ],
    alternate:
      "In (a), you can count the subshells. Four peaks mean four occupied subshells, 1s, 2s, 2p, and 3s, and the last one holds two electrons.",
    errors: [
      "Reading peak 3 as the 3s subshell. The 2p subshell, with 6 electrons, comes first.",
      "Stating that the 1s electrons have the most energy. They are the hardest to remove.",
      "Writing MgCl in part (d). The charges must add to zero.",
    ],
  }),
];
