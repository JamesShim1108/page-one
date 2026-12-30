import { bank as build, image, question, stimulus, table } from "../../../kit.js";

const radii = stimulus(
  table(
    "Atomic radii",
    ["Element", "Radius (pm)"],
    [
      ["Copper", "128"],
      ["Zinc", "134"],
      ["Iron", "126"],
      ["Carbon", "77"],
      ["Hydrogen", "37"],
    ],
  ),
);
const panels = stimulus(
  image(
    "solids",
    "Four panels. A: large negative and small positive ions alternate in a grid. B: a grid of positive ions with small particles scattered between them. C: a grid of large atoms with much smaller atoms in some of the gaps. D: a grid in which some atoms are replaced by others of the same size.",
    "Particulate models of four solids, drawn by Page One.",
  ),
);

export const bank = build("2.4", [
  question(
    "electron-sea",
    1,
    "easy",
    "Which model best describes a pure metal?",
    [
      [
        "Molecules held together by weak attractions",
        "Metals are not made of molecules.",
      ],
      [
        "Positive and negative ions in a repeating pattern",
        "This describes an ionic solid.",
      ],
      ["Positive ions surrounded by delocalized electrons", null],
      [
        "Atoms joined by shared pairs in fixed directions",
        "This describes covalent bonding.",
      ],
    ],
    "B",
    "The valence electrons belong to the entire solid and attract all of the positive ions.",
    "Both types of solids contain ions. In a metal, the negative charge is in the mobile electrons.",
  ),
  question(
    "electron-sea",
    1,
    "easy",
    "Why do metals conduct electricity as solids?",
    [
      ["Their valence electrons can move through the solid", null],
      [
        "Their positive ions can move through the solid",
        "The ions remain in the lattice.",
      ],
      ["They contain dissolved salts", "Pure metals do not contain dissolved salts."],
      [
        "They have very high melting points",
        "Some metals melt easily and still conduct. Mercury is a liquid at room temperature.",
      ],
    ],
    "B",
    "When a voltage is applied, the delocalized electrons flow.",
    "Something must carry the charge. In a metal it is the electrons rather than the ions.",
  ),
  question(
    "alloys",
    3,
    "medium",
    "Which panel shows a substitutional alloy?",
    [
      ["A", "This shows alternating ions in an ionic solid."],
      ["B", "This shows a pure metal with its delocalized electrons."],
      ["C", "Small atoms fill the gaps, so this is an interstitial alloy."],
      ["D", null],
    ],
    "C",
    "In panel D, atoms of similar size take the places of some of the original atoms.",
    "Consider where the added atoms are: in the gaps, or in the lattice positions.",
    panels,
  ),
  question(
    "alloys",
    6,
    "medium",
    "Based on the table, which alloy would be interstitial, and why?",
    [
      [
        "Zinc in copper, because the radii are similar",
        "Similar radii lead to a substitutional alloy.",
      ],
      ["Carbon in iron, because carbon atoms are much smaller", null],
      [
        "Iron in copper, because iron is a metal",
        "Whether an alloy is interstitial depends on size.",
      ],
      [
        "Copper in zinc, because copper conducts electricity",
        "Conductivity does not decide where the atoms go.",
      ],
    ],
    "A",
    "Carbon (77 pm) is small enough to fit between iron atoms (126 pm).",
    "“Similar” means replace. “Much smaller” means fill the gaps.",
    radii,
  ),
  question(
    "alloys",
    1,
    "medium",
    "Why is an interstitial alloy such as steel usually harder than the pure metal?",
    [
      [
        "The added atoms remove the delocalized electrons",
        "Steel still has delocalized electrons and still conducts.",
      ],
      [
        "The added atoms turn the metal into an ionic solid",
        "Steel keeps its metallic bonding.",
      ],
      ["The added atoms make it harder for layers to slide", null],
      [
        "The added atoms increase the space between all of the layers equally",
        "The added atoms are in scattered gaps and do not separate whole layers.",
      ],
    ],
    "D",
    "Atoms in the gaps get in the way of moving layers, so more force is needed to change the shape.",
    "Hardness is about how easily the layers move past each other.",
  ),
  question(
    "electron-sea",
    4,
    "medium",
    "A student draws solid magnesium as a grid of Mg²⁺ ions with 12 ions and 12 free electrons. What is the error in the drawing?",
    [
      ["It should show 24 electrons, to be neutral.", null],
      [
        "It should show Mg²⁻ ions, because metals gain electrons.",
        "Metals lose electrons and form positive ions.",
      ],
      [
        "It should show the electrons attached to single ions.",
        "The electrons are delocalized.",
      ],
      [
        "It should show 6 electrons, one for every two ions.",
        "Each atom gives up two electrons.",
      ],
    ],
    "D",
    "Each magnesium atom gives up 2 valence electrons, so 12 ions need 24 electrons.",
    "Add up the charges: 12(2+) is 24+, which needs 24 electrons.",
  ),
  question(
    "electron-sea",
    6,
    "hard",
    "A hammer flattens a piece of copper but shatters a crystal of salt. Which explanation is most accurate?",
    [
      [
        "Copper atoms are softer than sodium and chloride ions.",
        "Single particles are not soft or hard.",
      ],
      [
        "Copper has no charged particles, so nothing repels.",
        "Copper contains positive ions and electrons.",
      ],
      [
        "Salt has weaker attractions than copper, so it breaks more easily.",
        "The attractions in salt are strong. The difference is what happens when the layers shift.",
      ],
      ["In copper, mobile electrons still hold the layers after they shift.", null],
    ],
    "C",
    "Both solids have layers that can be forced to shift. Only in the metal does the attraction remain afterward.",
    "Strength of attraction is not the entire story. Salt has a higher melting point than many metals.",
  ),
  question(
    "alloys",
    5,
    "hard",
    "A 50.0 g sample of an alloy contains 35.0 g of copper and the rest is zinc. What is the percent by mass of zinc?",
    [
      ["70.0%", "This is the percent of copper."],
      ["30.0%", null],
      ["15.0%", "This is the mass of zinc in grams rather than a percent."],
      ["42.9%", "This divides the mass of zinc by the mass of copper."],
    ],
    "D",
    "The mass of zinc is 50.0 − 35.0 = 15.0 g, and 15.0/50.0 = 30.0%.",
    "Divide by the mass of the entire sample.",
  ),
]);
