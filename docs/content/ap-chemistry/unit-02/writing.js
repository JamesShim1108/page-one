// Free-response practice in the AP Chemistry format: one long question and one short one.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Nitrogen in molecules, ions, and solids",
    headline: "Draw structures, predict shapes, and compare ionic solids.",
    kind: "Long question",
    prompt:
      "Answer the following questions about NF₃, the nitrite ion NO₂⁻, and two ionic solids. Draw on paper, and type a description of what you drew.",
    blocks: [
      table(
        "Two ionic solids",
        ["Solid", "Ions", "Melting point (°C)"],
        [
          ["NaF", "Na⁺ and F⁻", "993"],
          ["MgO", "Mg²⁺ and O²⁻", "2,852"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Draw the complete Lewis diagram of NF₃. State the number of bonding pairs and lone pairs around the nitrogen atom.",
        points: [
          [
            "Lewis diagram",
            "Earn the point for three single N–F bonds, one lone pair on N, and three lone pairs on each F, with 26 valence electrons in all.",
          ],
        ],
        answer:
          "NF₃ has 5 + 3(7) = 26 valence electrons. Nitrogen has three bonding pairs and one lone pair. Each fluorine has three lone pairs.",
        review: ["2.5", "the-method", "Drawing Lewis diagrams"],
      },
      {
        id: "b",
        ask: "Predict the molecular shape of NF₃ and its approximate bond angle. Explain why the angle is not exactly 109.5°.",
        points: [
          ["Shape", "Earn the point for trigonal pyramidal."],
          [
            "Angle with explanation",
            "Earn the point for an angle slightly less than 109.5°, because the lone pair repels the bonding pairs more strongly than they repel each other.",
          ],
        ],
        answer:
          "Nitrogen has four electron domains, and one is a lone pair, so the shape is trigonal pyramidal. The bond angle is slightly less than 109.5°, because the lone pair pushes the bonding pairs closer together.",
        review: ["2.7", "shapes", "Shapes from VSEPR"],
      },
      {
        id: "c",
        ask: "Is NF₃ polar? Justify your answer.",
        points: [
          [
            "Polarity",
            "Earn the point for “polar,” because the N–F bonds are polar and the shape is not symmetrical, so the dipoles do not cancel.",
          ],
        ],
        answer:
          "Yes. Fluorine is more electronegative than nitrogen, so each bond is polar. The molecule is a pyramid, so the bond dipoles do not cancel.",
        review: ["2.7", "polarity", "Polar molecules"],
      },
      {
        id: "d1",
        ask: "The two N–O bonds in NO₂⁻ have the same length. Explain this observation in terms of resonance.",
        points: [
          [
            "Resonance",
            "Earn the point for stating that two equivalent structures can be drawn and that the real ion is a blend of the two, so both bonds are the same.",
          ],
        ],
        answer:
          "Two equivalent Lewis structures can be drawn, with the double bond on either oxygen. The real ion is a single blend of the two, so the electrons are shared equally and the two bonds are identical.",
        review: ["2.6", "resonance", "Resonance"],
      },
      {
        id: "d2",
        ask: "Is each N–O bond in NO₂⁻ longer than, shorter than, or the same length as an N–O single bond? Justify your answer.",
        points: [
          [
            "Comparison",
            "Earn the point for “shorter,” because the bond is between a single and a double bond, with an average bond order of 1.5.",
          ],
        ],
        answer:
          "It is shorter. Each bond has an average order of 1.5, which is stronger and shorter than a single bond.",
        review: ["2.2", "covalent-bonds", "Bond order and length"],
      },
      {
        id: "e",
        ask: "Determine the formal charge on each atom in one resonance structure of NO₂⁻.",
        points: [
          [
            "Formal charges",
            "Earn the point for N 0, the double-bonded O 0, and the single-bonded O −1.",
          ],
        ],
        answer:
          "N: 5 − 2 − 3 = 0. Double-bonded O: 6 − 4 − 2 = 0. Single-bonded O: 6 − 6 − 1 = −1. The total is −1, the charge of the ion.",
        review: ["2.6", "formal-charge", "Formal charge"],
      },
      {
        id: "f",
        ask: "Use Coulomb’s law to explain why MgO melts at a much higher temperature than NaF.",
        points: [
          [
            "Charges",
            "Earn the point for stating that the ions in MgO have charges of 2+ and 2−, and those in NaF have charges of 1+ and 1−.",
          ],
          [
            "Link to melting point",
            "Earn the point for stating that the stronger attraction in MgO takes more energy to overcome.",
          ],
        ],
        answer:
          "The ions in MgO have charges of 2+ and 2−, and the ions in NaF have charges of only 1+ and 1−. The attraction between ions is proportional to the product of the charges, so it is much stronger in MgO. More energy, and so a higher temperature, is needed to separate the ions.",
        review: ["2.2", "ionic-attraction", "Coulomb’s law and ions"],
      },
      {
        id: "g",
        ask: "Solid NaF does not conduct electricity, but melted NaF does. Explain why.",
        points: [
          [
            "Mobile ions",
            "Earn the point for stating that the ions are held in place in the solid and are free to move in the liquid.",
          ],
        ],
        answer:
          "In the solid, the ions are locked in a lattice and cannot carry charge from place to place. In the liquid, the ions are free to move, so it conducts.",
        review: ["2.3", "properties", "Properties of ionic solids"],
      },
    ],
    alternate:
      "In (c), you can argue from the shape alone. If NF₃ were flat, like BF₃, the dipoles would cancel. The lone pair makes it a pyramid, so they do not.",
    errors: [
      "Omitting the lone pair on nitrogen in part (a), which changes every later answer.",
      "Giving the electron-domain geometry, tetrahedral, as the shape in part (b).",
      "Stating that the ion “switches back and forth” between two structures in part (d).",
      "Stating that electrons move in melted NaF. The ions carry the charge.",
    ],
  }),
  frq(2, 2, {
    title: "Three carbon–carbon bonds",
    headline: "Relate bond order, length, and energy.",
    kind: "Short question",
    prompt: "The table gives average values for three types of carbon–carbon bonds.",
    blocks: [
      table(
        "Carbon–carbon bonds",
        ["Bond", "Length (pm)", "Bond energy (kJ/mol)"],
        [
          ["C–C", "154", "347"],
          ["C=C", "134", "614"],
          ["C≡C", "120", "839"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe the relationship between bond length and bond energy in the table, and explain it in terms of shared electrons.",
        points: [
          [
            "Relationship with explanation",
            "Earn the point for “shorter bonds have greater energy,” because more shared electrons attract the two nuclei more strongly and pull them closer.",
          ],
        ],
        answer:
          "As the bond becomes shorter, the bond energy gets greater. More shared pairs attract both nuclei more strongly, so the nuclei are pulled closer and are harder to separate.",
        review: ["2.2", "covalent-bonds", "Bond order, length, and energy"],
      },
      {
        id: "b",
        ask: "On a graph of potential energy against distance for two carbon atoms joined by a double bond, what does the distance 134 pm represent? Describe the forces between the atoms at a shorter distance.",
        points: [
          [
            "Minimum and repulsion",
            "Earn the point for stating that the potential energy is lowest at 134 pm and that repulsion is stronger than attraction at a shorter distance.",
          ],
        ],
        answer:
          "134 pm is the distance at which the potential energy is lowest. At a shorter distance, the repulsion between the nuclei and between the electrons is stronger than the attraction, so the energy rises.",
        review: ["2.2", "the-curve", "The potential energy curve"],
      },
      {
        id: "c",
        ask: "What is the hybridization of each carbon atom in ethene, C₂H₄? Justify your answer.",
        points: [
          [
            "Hybridization",
            "Earn the point for sp², because each carbon atom has three electron domains.",
          ],
        ],
        answer:
          "Each carbon atom is bonded to three atoms and has no lone pairs. Three electron domains mean sp² hybridization.",
        review: ["2.7", "hybridization", "Hybridization"],
      },
      {
        id: "d",
        ask: "State the number of sigma bonds and pi bonds in one molecule of C₂H₄.",
        points: [
          ["Sigma and pi bonds", "Earn the point for 5 sigma bonds and 1 pi bond."],
        ],
        answer:
          "The four C–H bonds and one bond between the carbon atoms are sigma bonds, 5 in all. The second bond between the carbon atoms is a pi bond, so there is 1.",
        review: ["2.7", "hybridization", "Sigma and pi bonds"],
      },
    ],
    alternate:
      "In (c), you can also start from the shape. The bonds around each carbon atom are flat, with angles of about 120°, which matches sp².",
    errors: [
      "Describing the trend in part (a) without explaining it.",
      "Stating that the atoms stop moving at the lowest energy. They still vibrate around that distance.",
      "Counting the double bond as two sigma bonds in part (d).",
    ],
  }),
];
