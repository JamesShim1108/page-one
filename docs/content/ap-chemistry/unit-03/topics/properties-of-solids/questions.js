import { bank as build, question, stimulus, table } from "../../../kit.js";

const solids = stimulus(
  table(
    "Properties of three solids",
    ["Solid", "Melting point (°C)", "Conducts as a solid", "Conducts when melted"],
    [
      ["X", "80", "No", "No"],
      ["Y", "772", "No", "Yes"],
      ["Z", "1,064", "Yes", "Yes"],
    ],
  ),
);

export const bank = build("3.2", [
  question(
    "forces-and-properties",
    4,
    "easy",
    "Two liquids are at the same temperature. Liquid A has stronger intermolecular forces than liquid B. Which of the following statements is true?",
    [
      [
        "A has a higher vapor pressure.",
        "Strong forces keep more particles in the liquid, so the vapor pressure is lower.",
      ],
      ["A has a lower vapor pressure.", null],
      ["A has a lower boiling point.", "Stronger forces take more energy to overcome."],
      [
        "A and B have equal vapor pressures.",
        "Vapor pressure depends on the forces as well as on temperature.",
      ],
    ],
    "A",
    "Fewer particles of A have enough energy to escape, so there is less vapor above it.",
    "Vapor pressure and boiling point go in opposite directions.",
  ),
  question(
    "four-kinds",
    4,
    "easy",
    "A solid is very hard, melts above 1,700°C, and does not conduct electricity even when melted. Which type of solid is it most likely to be?",
    [
      ["Ionic", "An ionic solid conducts when it is melted."],
      ["Metallic", "A metal conducts as a solid."],
      ["Molecular", "A molecular solid melts at a low temperature."],
      ["Covalent network", null],
    ],
    "A",
    "Covalent bonds through the entire solid make it hard and difficult to melt, and there are no ions or free electrons.",
    "Ionic and network solids both melt at high temperatures. What happens when they melt tells them apart.",
  ),
  question(
    "four-kinds",
    3,
    "easy",
    "Based on the table, which type of solid is Y?",
    [
      ["Ionic", null],
      ["Metallic", "A metal would conduct as a solid."],
      ["Molecular", "A molecular solid would not conduct when melted."],
      ["Covalent network", "A network solid would usually not conduct when melted."],
    ],
    "B",
    "Y conducts only when its charged particles are free to move, which is the sign of an ionic solid.",
    "Consider both columns about conducting. “No” and then “Yes” means ions.",
    solids,
  ),
  question(
    "four-kinds",
    6,
    "medium",
    "Based on the table, what is the best explanation for the low melting point of X?",
    [
      [
        "Its ions have small charges.",
        "X does not conduct when melted, so it has no ions.",
      ],
      [
        "Its covalent bonds are easy to break.",
        "Covalent bonds are not broken when a molecular solid melts.",
      ],
      ["Its molecules are held together by weak forces.", null],
      [
        "Its electrons are free to move through the solid.",
        "Then X would conduct as a solid.",
      ],
    ],
    "B",
    "X is a molecular solid. Only intermolecular forces must be overcome when it melts.",
    "Decide what is separated. In a molecular solid it is whole molecules.",
    solids,
  ),
  question(
    "four-kinds",
    4,
    "medium",
    "Why is graphite soft while diamond is hard, although both are pure carbon?",
    [
      [
        "Graphite is a molecular solid made of C₂ molecules.",
        "Graphite is a network solid with very large flat layers.",
      ],
      ["The layers in graphite are held together by weak forces.", null],
      [
        "The carbon–carbon bonds in graphite are weak.",
        "The bonds inside each layer are strong. The forces between layers are weak.",
      ],
      [
        "Diamond contains ions, and graphite does not.",
        "Both contain only carbon atoms joined by covalent bonds.",
      ],
    ],
    "C",
    "Layers of graphite slide over each other. In diamond, strong bonds run in all three dimensions.",
    "Separate the bonds inside a layer from the forces between layers.",
  ),
  question(
    "forces-and-properties",
    3,
    "medium",
    "At 25°C, the vapor pressures of three liquids are 24 torr (P), 95 torr (Q), and 230 torr (R). Which lists them from the lowest to the highest boiling point?",
    [
      [
        "P, Q, R",
        "This is the order of vapor pressure. Boiling points go the other way.",
      ],
      [
        "Q, P, R",
        "Q has the middle vapor pressure, so its boiling point is in the middle.",
      ],
      [
        "R, P, Q",
        "P has the lowest vapor pressure, so it has the highest boiling point.",
      ],
      ["R, Q, P", null],
    ],
    "A",
    "The highest vapor pressure means the weakest forces and so the lowest boiling point.",
    "Reverse the order when you go from vapor pressure to boiling point.",
  ),
  question(
    "four-kinds",
    6,
    "hard",
    "CO₂ is a gas at room temperature, and SiO₂ melts at about 1,700°C. Which of the following statements best explains the difference?",
    [
      [
        "The Si–O bond is much stronger than the C=O bond.",
        "Bond strength inside CO₂ does not matter, because the bonds are not broken when it changes state.",
      ],
      [
        "CO₂ is nonpolar, and SiO₂ molecules are polar.",
        "SiO₂ does not consist of separate molecules.",
      ],
      ["Only SiO₂ is a covalent network.", null],
      [
        "SiO₂ is made of ions, and CO₂ is not.",
        "Silicon and oxygen share electrons in SiO₂.",
      ],
    ],
    "A",
    "Only weak dispersion forces hold CO₂ molecules near each other. To melt SiO₂, covalent bonds must break.",
    "Determine what has to be overcome in each case, not which bond is stronger.",
  ),
  question(
    "four-kinds",
    1,
    "hard",
    "Which change to a drawing of an ionic solid would best explain why it shatters when it is struck?",
    [
      ["One layer shifts, and like charges are side by side.", null],
      [
        "The electrons leave the ions and move through the solid.",
        "This describes a metal, which bends.",
      ],
      [
        "The ions break apart into neutral atoms.",
        "A blow does not turn ions into atoms.",
      ],
      [
        "The molecules turn so that their dipoles line up.",
        "An ionic solid does not contain molecules.",
      ],
    ],
    "B",
    "After the shift, like charges face each other and repel, so the crystal splits.",
    "In a metal a shifted layer is still surrounded by electrons. In an ionic solid it meets the wrong charges.",
  ),
]);
