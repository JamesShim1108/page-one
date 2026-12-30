import { bank as build, question, stimulus, table } from "../../../kit.js";

const solids = stimulus(
  table(
    "Properties of three solids (invented data for practice)",
    ["Solid", "Melting point (°C)", "Conducts as a solid?", "Conducts when melted?"],
    [
      ["X", "80", "No", "No"],
      ["Y", "860", "No", "Yes"],
      ["Z", "1,080", "Yes", "Yes"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "sharing",
    1,
    "easy",
    "Which bond is polar covalent?",
    [
      ["Cl–Cl", "The atoms are identical, so they share equally."],
      ["O–H", null],
      ["Na–Cl in NaCl", "This is a bond between a metal and a nonmetal, so it is ionic."],
      ["C–H", "The difference is so small that this bond is treated as nonpolar."],
    ],
    "D",
    "Oxygen (3.4) attracts the shared electrons more strongly than hydrogen (2.2) does.",
    "Any two different atoms differ slightly. For C–H, the difference is too small to count.",
  ),
  question(
    "electronegativity",
    1,
    "easy",
    "Which element is the most electronegative?",
    [
      ["Cesium", "It is at the lower left, where electronegativity is lowest."],
      ["Iodine", "It is a halogen, but it has more shells than fluorine."],
      ["Lithium", "It is in the same period as fluorine but on the far left."],
      ["Fluorine", null],
    ],
    "B",
    "Electronegativity increases up a group and to the right across a period.",
    "Both are halogens. The one with fewer shells attracts shared electrons more strongly.",
  ),
  question(
    "electronegativity",
    6,
    "medium",
    "Why is oxygen more electronegative than sulfur?",
    [
      ["Oxygen’s valence electrons are closer to its nucleus.", null],
      [
        "Oxygen has more protons than sulfur does.",
        "Oxygen has 8 protons, and sulfur has 16.",
      ],
      ["Oxygen has more valence electrons than sulfur does.", "Both have 6."],
      [
        "Oxygen has more shells of electrons than sulfur does.",
        "Oxygen has 2 shells, and sulfur has 3.",
      ],
    ],
    "B",
    "By Coulomb’s law, a shorter distance means a stronger attraction between the nucleus and shared electrons.",
    "Down a group, the number of protons grows, but the extra distance and shielding matter more.",
  ),
  question(
    "sharing",
    5,
    "medium",
    "The electronegativities are H 2.2, C 2.6, N 3.0, O 3.4, and F 4.0. Which bond has the largest dipole?",
    [
      ["C–N", "The difference is 0.4."],
      ["C–F", "The difference is 1.4."],
      ["H–F", null],
      ["O–F", "The difference is 0.6."],
    ],
    "B",
    "The difference for H–F is 4.0 − 2.2 = 1.8, the largest of the four.",
    "Fluorine is in three of these bonds. What matters is how far the other atom is from it.",
  ),
  question(
    "metallic",
    3,
    "medium",
    "Based on the table, which type of bonding does each solid most likely have?",
    [
      [
        "X is metallic, Y is covalent, and Z is ionic",
        "A metal conducts as a solid, but X does not.",
      ],
      [
        "X is covalent, Y is metallic, and Z is ionic",
        "Y does not conduct as a solid, so it is not a metal.",
      ],
      [
        "X is ionic, Y is covalent, and Z is metallic",
        "An ionic solid has a high melting point and conducts when it is melted.",
      ],
      ["X is covalent, Y is ionic, and Z is metallic", null],
    ],
    "B",
    "Z conducts as a solid, so its electrons are mobile. Y conducts only when melted, so it has ions. X never conducts and melts easily.",
    "To tell Y from Z, look at the solid. Only a metal has mobile charges before it melts.",
    solids,
  ),
  question(
    "sharing",
    1,
    "medium",
    "In the molecule BrCl, which of the following statements about the partial charges is correct?",
    [
      ["Chlorine is δ−, because it attracts the shared electrons more strongly.", null],
      [
        "Bromine is δ−, because it has more electrons.",
        "The total number of electrons does not decide which atom attracts the shared pair more.",
      ],
      [
        "Both atoms are neutral, because both are halogens.",
        "Elements in the same group have different electronegativities.",
      ],
      [
        "Chlorine is δ+, because it is the smaller atom.",
        "The smaller atom attracts the shared electrons more strongly, so it is δ−.",
      ],
    ],
    "B",
    "Chlorine is above bromine in group 17, so it is more electronegative.",
    "More electrons in the atom does not mean a stronger pull on the shared pair.",
  ),
  question(
    "sharing",
    6,
    "hard",
    "AlF₃ melts at about 1,290°C, and AlCl₃ melts at about 190°C. Which of the following claims do these data support best?",
    [
      [
        "The bonds in AlCl₃ are entirely ionic, and those in AlF₃ are covalent.",
        "The compound with the higher melting point is the more ionic one.",
      ],
      [
        "Both compounds are purely ionic, because each contains a metal.",
        "The difference in melting points shows that the bonding is not the same.",
      ],
      ["The bonding in AlF₃ has more ionic character than the bonding in AlCl₃.", null],
      [
        "Aluminum is more electronegative than fluorine.",
        "Fluorine is the most electronegative element.",
      ],
    ],
    "B",
    "Fluorine is more electronegative than chlorine, so the Al–F bond is more ionic. The high melting point agrees.",
    "“Metal and nonmetal” is a guide. Properties are better evidence of the type of bonding.",
  ),
  question(
    "metallic",
    1,
    "hard",
    "Which of the following statements correctly describes where the valence electrons are?",
    [
      [
        "In solid NaCl, they move freely among all of the ions.",
        "The electrons are held on the chloride ions.",
      ],
      ["In solid copper, they are shared among all of the copper ions.", null],
      [
        "In Cl₂, they have been transferred from one atom to the other.",
        "Identical atoms share equally.",
      ],
      [
        "In solid potassium, each one stays with its own nucleus.",
        "Potassium is a metal, so its valence electrons are delocalized.",
      ],
    ],
    "D",
    "Metallic bonding is the attraction between positive ions and delocalized electrons that belong to the entire solid.",
    "Potassium and copper are both metals, so the same description must fit both.",
  ),
]);
