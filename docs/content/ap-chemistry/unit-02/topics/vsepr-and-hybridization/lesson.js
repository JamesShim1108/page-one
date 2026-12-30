import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "How to determine molecular shape, bond angles, hybridization, and polarity from a Lewis diagram.",
  minutes: 14,
  learningGoals: [
    "2.7.A Based on the relationship between Lewis diagrams, VSEPR theory, bond orders, and bond polarities, explain structural and electron properties of molecules.",
  ],
  bigIdea:
    "Electron pairs repel, so they spread out as far as they can. The positions of the atoms that remain give the shape.",
  context:
    "Lewis diagrams are flat. Molecules are not. Shape decides whether a molecule is polar, and polarity will decide much of Unit 3.",
  sections: [
    section(
      "shapes",
      "Count the regions around the center.",
      [
        "VSEPR stands for valence shell electron pair repulsion. Count the electron domains around the central atom. A single, double, or triple bond counts as one domain, and so does each lone pair.",
        table(
          "Up to four domains",
          ["Domains", "Lone pairs", "Molecular shape", "Ideal angle", "Example"],
          [
            ["2", "0", "Linear", "180°", "CO₂"],
            ["3", "0", "Trigonal planar", "120°", "BF₃"],
            ["3", "1", "Bent", "Less than 120°", "SO₂"],
            ["4", "0", "Tetrahedral", "109.5°", "CH₄"],
            ["4", "1", "Trigonal pyramidal", "Less than 109.5°", "NH₃"],
            ["4", "2", "Bent", "Less than 109.5°", "H₂O"],
          ],
        ),
        image(
          "shapes",
          "Six molecules. 1: carbon dioxide, straight, 180 degrees. 2: boron trifluoride, a flat triangle, 120 degrees. 3: sulfur dioxide, bent, with one lone pair, less than 120 degrees. 4: methane, 109.5 degrees. 5: ammonia, with one lone pair on top, 107 degrees. 6: water, bent, with two lone pairs, 104.5 degrees.",
          "Six shapes with their measured or ideal angles, drawn flat by Page One.",
          [
            "Compare 4, 5, and 6. What happens to the angle as lone pairs are added?",
            "It gets smaller: 109.5°, 107°, and 104.5°. A lone pair takes up more room than a bond, so it pushes the bonds together.",
          ],
        ),
        "The name of the shape describes the atoms only. Ammonia has four domains, but its shape is trigonal pyramidal and not tetrahedral.",
        "With five or six domains, you need to know the molecular shapes.",
        table(
          "Five and six domains",
          ["Domains", "0 lone pairs", "1 lone pair", "2 lone pairs", "3 lone pairs"],
          [
            [
              "5",
              "Trigonal bipyramidal (PCl₅)",
              "Seesaw (SF₄)",
              "T-shaped (ClF₃)",
              "Linear (XeF₂)",
            ],
            [
              "6",
              "Octahedral (SF₆)",
              "Square pyramidal (BrF₅)",
              "Square planar (XeF₄)",
              "—",
            ],
          ],
        ),
      ],
      "Domains set the arrangement. Lone pairs are counted but not named in the shape.",
    ),
    section(
      "polarity",
      "Do the bond dipoles cancel?",
      [
        "A molecule is polar if its bond dipoles do not cancel. You need two things: at least one polar bond, and a shape that is not symmetrical.",
        order(
          "Is a molecule polar?",
          "Put the steps in order.",
          [
            "Draw the Lewis diagram",
            "Find the molecular shape",
            "Decide which bonds are polar",
            "Check whether the dipoles cancel by symmetry",
            "Polar if they do not cancel, and nonpolar if they do",
          ],
          "Shape comes before polarity. CO₂ has two polar bonds, but they point in opposite directions and cancel.",
        ),
        sort(
          "Polar or nonpolar?",
          "Think about the shape.",
          ["Polar", "Nonpolar"],
          [
            ["H₂O", 0, "Bent, so the two dipoles do not cancel."],
            ["CO₂", 1, "Linear, with equal dipoles in opposite directions."],
            ["CCl₄", 1, "Tetrahedral, with four equal dipoles that cancel."],
            ["NH₃", 0, "Pyramidal, with a lone pair on one side."],
            ["CHCl₃", 0, "Tetrahedral, but the four bonds are not all the same."],
          ],
        ),
      ],
      "Polar bonds in an uneven arrangement make a polar molecule.",
    ),
    section(
      "hybridization",
      "Hybridization, sigma, and pi.",
      [
        table(
          "Match the domains to the hybridization",
          ["Domains", "Hybridization", "Ideal angle"],
          [
            ["2", "sp", "180°"],
            ["3", "sp²", "120°"],
            ["4", "sp³", "109.5°"],
          ],
        ),
        "A sigma (σ) bond forms when orbitals overlap end to end, along the line between the nuclei. A pi (π) bond forms when p orbitals overlap side by side. Sigma overlap is better, so a sigma bond is stronger than a pi bond.",
        "A single bond is one σ. A double bond is one σ and one π. A triple bond is one σ and two π.",
        "A pi bond keeps the atoms from rotating, because rotation would break the overlap. So molecules such as C₂H₂Cl₂ can have geometric isomers: the chlorine atoms are on the same side (cis) or on opposite sides (trans).",
        [
          "Exam scope",
          "Hybridization with d orbitals, drawings of hybrid orbitals, and molecular orbital diagrams are not assessed.",
        ],
      ],
      "Every bond has one sigma. Double and triple bonds add pi bonds.",
    ),
  ],
  terms: {
    VSEPR:
      "A model in which electron domains around an atom repel and spread as far apart as possible.",
    "Electron domain":
      "A lone pair, or a single, double, or triple bond, around a central atom.",
    "Molecular geometry": "The shape formed by the atoms, not counting lone pairs.",
    "Dipole moment": "A measure of the separation of charge in a molecule.",
    Hybridization: "The mixing of s and p orbitals to form equal orbitals, such as sp³.",
    "Sigma bond": "A bond formed by end-to-end overlap of orbitals.",
    "Pi bond":
      "A bond formed by side-to-side overlap of p orbitals, which prevents rotation.",
    "Geometric isomers":
      "Molecules with the same bonds but different arrangements around a bond that cannot rotate.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain an angle",
      body: "To explain why the angle in NH₃ is smaller than the angle in CH₄, write: “Both have four electron domains, but one domain in NH₃ is a lone pair. A lone pair repels more strongly than a bonding pair, so it pushes the N–H bonds closer together.”",
      transferQuestion:
        "What are the shape and hybridization of the central atom in H₂CO, with a double bond from C to O?",
      feedback:
        "Carbon has three domains and no lone pairs. The shape is trigonal planar, and the hybridization is sp².",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
