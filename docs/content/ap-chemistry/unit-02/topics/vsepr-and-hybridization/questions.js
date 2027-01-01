import { bank as build, question } from "../../../kit.js";

export const bank = build("2.7", [
  question(
    "shapes",
    1,
    "easy",
    "What is the molecular shape of NH₃?",
    [
      ["Trigonal planar", "This shape has no lone pair on the central atom."],
      [
        "Tetrahedral",
        "The four domains are arranged this way, but the shape counts only atoms.",
      ],
      ["Trigonal pyramidal", null],
      ["Bent", "This shape has only two atoms attached to the central atom."],
    ],
    "B",
    "Nitrogen has three bonds and one lone pair. The atoms form a pyramid with a triangular base.",
    "Name the shape from the atoms. The lone pair affects it but is not part of the name.",
  ),
  question(
    "shapes",
    1,
    "easy",
    "What is the ideal bond angle around a central atom with three electron domains?",
    [
      ["120°", null],
      ["90°", "This is found with five or six domains."],
      ["109.5°", "This is for four domains."],
      ["180°", "This is for two domains."],
    ],
    "C",
    "Three domains spread out in a flat triangle, 360° ÷ 3 = 120°.",
    "Fewer domains can spread farther apart.",
  ),
  question(
    "polarity",
    1,
    "medium",
    "CO₂ has polar bonds, but the molecule is nonpolar. Why?",
    [
      [
        "Carbon and oxygen have the same electronegativity.",
        "Oxygen is more electronegative, so the bonds are polar.",
      ],
      [
        "The double bonds share electrons equally.",
        "A double bond between different atoms can be polar.",
      ],
      ["The molecule has no lone pairs on any atom.", "Each oxygen has two lone pairs."],
      ["The molecule is linear, so the two bond dipoles cancel.", null],
    ],
    "C",
    "The two C=O dipoles are equal and point in opposite directions.",
    "The lone pairs on carbon matter for the shape, and carbon has none. Those on oxygen do not bend the molecule.",
  ),
  question(
    "shapes",
    6,
    "medium",
    "Why is the H–O–H angle in water smaller than the H–C–H angle in methane?",
    [
      [
        "Oxygen has three electron domains, and carbon has four.",
        "Both atoms have four domains.",
      ],
      ["Lone pairs on oxygen repel more strongly than bonding pairs do.", null],
      [
        "Hydrogen atoms in water attract each other.",
        "The angle is explained by repulsion between electron pairs.",
      ],
      [
        "O–H bonds are longer than C–H bonds.",
        "O–H bonds are shorter, and length does not explain the angle.",
      ],
    ],
    "A",
    "Two lone pairs push the O–H bonds closer together, to about 104.5°. Methane has no lone pairs, and its angle is 109.5°.",
    "The number of domains is the same. What differs is how many of them are lone pairs.",
  ),
  question(
    "hybridization",
    1,
    "medium",
    "What is the hybridization of each carbon atom in C₂H₄, which has a double bond between the carbon atoms?",
    [
      ["sp", "This is for two domains, as in C₂H₂."],
      ["sp³", "This is for four domains. A double bond counts as one."],
      ["sp²", null],
      ["s²p²", "This is an electron configuration rather than a hybridization."],
    ],
    "B",
    "Each carbon has three domains: two C–H bonds and one C=C bond.",
    "Count domains rather than electron pairs. The double bond is one domain.",
  ),
  question(
    "hybridization",
    1,
    "medium",
    "How many sigma and pi bonds are in a molecule of HCN, which has a triple bond between C and N?",
    [
      ["2 sigma and 2 pi", null],
      ["1 sigma and 3 pi", "A triple bond has one sigma and two pi bonds."],
      ["4 sigma and 0 pi", "Only one of the bonds in a triple bond is a sigma bond."],
      ["3 sigma and 1 pi", "The triple bond contributes only one sigma bond."],
    ],
    "D",
    "H–C is one sigma. C≡N is one sigma and two pi.",
    "Every connection between two atoms has exactly one sigma bond, and there are two connections.",
  ),
  question(
    "shapes",
    1,
    "hard",
    "SF₄ has four bonds and one lone pair on sulfur. What is its molecular shape?",
    [
      ["Tetrahedral", "This has four domains and no lone pair."],
      ["Square planar", "This has six domains, two of them lone pairs."],
      [
        "Trigonal bipyramidal",
        "This is the arrangement of the five domains, but one of them is a lone pair.",
      ],
      ["Seesaw", null],
    ],
    "A",
    "Five domains with one lone pair give a seesaw shape.",
    "Four atoms around the center can make three different shapes. Count the lone pairs.",
  ),
  question(
    "polarity",
    6,
    "hard",
    "Two isomers of C₂H₂Cl₂ have a C=C bond and one chlorine atom on each carbon. One isomer is polar and the other is nonpolar. Which explanation is correct?",
    [
      [
        "The polar isomer has polar bonds, and the nonpolar one does not.",
        "Both isomers have the same bonds.",
      ],
      [
        "In the cis isomer, the C–Cl dipoles are on the same side and do not cancel.",
        null,
      ],
      [
        "In the trans isomer, the C–Cl dipoles are on the same side and add together.",
        "In the trans isomer, the chlorine atoms are on opposite sides, so the dipoles cancel.",
      ],
      [
        "The isomers change into each other as the C=C bond rotates.",
        "The pi bond prevents rotation, which is why there are two isomers.",
      ],
    ],
    "C",
    "The pi bond holds the atoms in place. In cis, both dipoles point toward the same side. In trans, they cancel.",
    "Draw both isomers. “Trans” means across.",
  ),
]);
