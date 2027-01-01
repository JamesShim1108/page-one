import { bank as build, graph, question, stimulus, table, well } from "../../../kit.js";

const curves = stimulus(
  graph(
    "Potential energy for two bonds, P and Q",
    "Two curves. Curve P has a minimum of about −600 kilojoules per mole at 130 picometers. Curve Q, dashed, has a minimum of about −300 kilojoules per mole at 180 picometers. Both approach 0 at large distances.",
    [60, 400],
    [-700, 300],
    {
      axisLabels: { x: "pm", y: "kJ/mol" },
      ticks: { x: 50, y: 100 },
      functions: [
        { expr: well(600, 130, 0.022), label: "P", labelAt: 160, labelPosition: "se" },
        {
          expr: well(300, 180, 0.02),
          color: 2,
          dashed: true,
          label: "Q",
          labelAt: 152,
          labelPosition: "ne",
        },
      ],
      points: [{ at: [130, -600] }, { at: [180, -300] }],
      interactive: false,
    },
  ),
);

export const bank = build("2.2", [
  question(
    "the-curve",
    3,
    "easy",
    "What is the bond length of P?",
    [
      ["180 pm", "This is the bond length of Q."],
      [
        "About 100 pm",
        "This is where the curve crosses zero energy rather than where it is lowest.",
      ],
      ["130 pm", null],
      ["600 pm", "The number 600 is the bond energy in kJ/mol."],
    ],
    "B",
    "The bond length is the distance at the lowest point of the curve, 130 pm.",
    "The curve crosses zero on its steep side. The bond forms at the bottom of the well.",
    curves,
  ),
  question(
    "the-curve",
    3,
    "easy",
    "Which of the following statements about the bond energies of P and Q is correct?",
    [
      [
        "The bond energy of P is about 600 kJ/mol, and that of Q is about 300 kJ/mol.",
        null,
      ],
      [
        "The bond energy of P is about 130 kJ/mol, and that of Q is about 180 kJ/mol.",
        "These are the bond lengths in picometers.",
      ],
      [
        "The two bond energies are equal, because both curves approach 0.",
        "The depth of the well differs.",
      ],
      [
        "Q has the greater bond energy, because its minimum is higher on the graph.",
        "A higher minimum means a shallower well and a weaker bond.",
      ],
    ],
    "D",
    "Bond energy is the depth of the well, measured from 0 down to the minimum.",
    "Higher on the graph is closer to 0, so less energy is needed to separate the atoms.",
    curves,
  ),
  question(
    "covalent-bonds",
    1,
    "medium",
    "Which list gives the bonds in order from longest to shortest?",
    [
      ["C≡C, C=C, C–C", "This is from shortest to longest."],
      ["C=C, C–C, C≡C", "The bond order should increase steadily along the list."],
      ["C–C, C≡C, C=C", "The triple bond is the shortest of the three."],
      ["C–C, C=C, C≡C", null],
    ],
    "A",
    "A higher bond order puts more electrons between the nuclei, which pulls them closer.",
    "Check the direction. The question asks for the longest first.",
  ),
  question(
    "covalent-bonds",
    6,
    "medium",
    "The H–Br bond is longer than the H–Cl bond. What is the best explanation?",
    [
      [
        "Bromine is more electronegative than chlorine.",
        "Chlorine is more electronegative.",
      ],
      ["Bromine atoms are larger than chlorine atoms.", null],
      ["H–Br has a higher bond order than H–Cl.", "Both are single bonds."],
      ["Bromine has more valence electrons than chlorine.", "Both have 7."],
    ],
    "A",
    "Bromine has one more shell, so its nucleus cannot get as close to the hydrogen nucleus.",
    "Between bonds of the same order, compare the sizes of the atoms.",
  ),
  question(
    "the-curve",
    1,
    "medium",
    "Why does the potential energy rise steeply when two atoms are very close together?",
    [
      [
        "The attraction between the atoms becomes stronger",
        "Attraction lowers the potential energy.",
      ],
      [
        "The atoms lose their valence electrons",
        "Atoms that are close together do not lose their electrons.",
      ],
      ["The two nuclei and the two electron clouds repel each other", null],
      [
        "The bond order of the molecule increases",
        "The bond order does not depend on squeezing the atoms together.",
      ],
    ],
    "A",
    "At short distances, the repulsion between like charges is greater than the attraction.",
    "Rising energy means that something is pushing the atoms apart.",
  ),
  question(
    "ionic-attraction",
    1,
    "medium",
    "Which pair of ions has the strongest attraction?",
    [
      ["Mg²⁺ and O²⁻", null],
      ["Na⁺ and F⁻", "The charges are only 1+ and 1−."],
      ["Li⁺ and F⁻", "These ions are small, but the charges are only 1+ and 1−."],
      ["K⁺ and I⁻", "The charges are small, and the ions are large."],
    ],
    "C",
    "The product of the charges is 4 for MgO and 1 for the others, and Mg²⁺ and O²⁻ are fairly small.",
    "Compare charge before size. Small ions cannot compensate for a charge that is four times as great.",
  ),
  question(
    "covalent-bonds",
    5,
    "hard",
    "Based on the table, which of the following statements is supported?",
    [
      [
        "Doubling the bond order doubles the bond energy.",
        "From C–C to C=C, the energy goes from 347 to 614, which is less than double.",
      ],
      [
        "The longest bond is the strongest.",
        "The longest bond, C–C, has the lowest energy.",
      ],
      [
        "Each added pair shortens the bond by the same amount.",
        "The bond shortens by 20 pm and then by 14 pm.",
      ],
      ["The second pair adds less energy than the first pair does.", null],
    ],
    "A",
    "The first pair gives 347 kJ/mol. The second adds 614 − 347 = 267 kJ/mol.",
    "Compare 614 with 2 × 347 = 694.",
    stimulus(
      table(
        "Bonds between carbon atoms",
        ["Bond", "Length (pm)", "Energy (kJ/mol)"],
        [
          ["C–C", "154", "347"],
          ["C=C", "134", "614"],
          ["C≡C", "120", "839"],
        ],
      ),
    ),
  ),
  question(
    "the-curve",
    3,
    "hard",
    "The curve for Cl₂ has its minimum at (199, −243). How would the curve for F₂ differ, if F₂ has a bond length of 142 pm and a bond energy of 155 kJ/mol?",
    [
      [
        "Its minimum would be farther left and deeper.",
        "155 is less than 243, so the well is not as deep.",
      ],
      ["Its minimum would be farther left and not as deep.", null],
      [
        "Its minimum would be farther right and not as deep.",
        "142 is less than 199, so the minimum moves to the left.",
      ],
      ["Its minimum would be farther right and deeper.", "Both parts are reversed."],
    ],
    "A",
    "A shorter bond moves the minimum left, and a smaller bond energy makes the well shallower.",
    "Shorter bonds are usually stronger, but F₂ is an exception. Use the numbers that you are given.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "ionic-attraction",
    6,
    "medium",
    "Both NaF and KBr contain ions with charges of 1+ and 1−. Why is the attraction between the ions stronger in NaF?",
    [
      [
        "The ions in NaF have more electrons.",
        "Na⁺ and F⁻ have fewer electrons than K⁺ and Br⁻.",
      ],
      ["The ions in NaF are smaller, so their centers are closer.", null],
      [
        "The ions in NaF are larger, so they touch more.",
        "Na⁺ and F⁻ are the smaller ions.",
      ],
      [
        "The ions in NaF have greater charges, so they attract more.",
        "The charges are the same in both compounds.",
      ],
    ],
    "D",
    "The charges are equal, so the distance decides. A shorter distance gives a stronger attraction.",
    "Compare the charges first. If they are equal, compare the sizes.",
    { bookOnly: true },
  ),
]);
