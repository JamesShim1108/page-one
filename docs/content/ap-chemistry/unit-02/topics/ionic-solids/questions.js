import { bank as build, question, stimulus, table } from "../../../kit.js";

const melting = stimulus(
  table(
    "Melting points of three ionic compounds",
    ["Compound", "Melting point (°C)"],
    [
      ["NaF", "993"],
      ["NaCl", "801"],
      ["MgO", "about 2,850"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "the-lattice",
    1,
    "easy",
    "Which describes the arrangement of ions in solid NaCl?",
    [
      [
        "Pairs of Na⁺ and Cl⁻ that are separate from other pairs",
        "There are no separate molecules of NaCl in the solid.",
      ],
      [
        "Layers of only Na⁺ between layers of only Cl⁻ with large gaps",
        "Each layer contains both ions.",
      ],
      ["Na⁺ ions surrounded by electrons that move freely", "This describes a metal."],
      ["A repeating pattern of alternating positive and negative ions", null],
    ],
    "A",
    "The lattice brings opposite charges close together and keeps like charges apart.",
    "The formula NaCl gives the ratio of ions rather than a molecule.",
  ),
  question(
    "properties",
    1,
    "easy",
    "Why does solid potassium bromide not conduct electricity?",
    [
      ["It contains no charged particles", "It is made of K⁺ and Br⁻ ions."],
      ["Its ions are held in fixed positions", null],
      ["Its electrons are delocalized", "This would make it conduct."],
      [
        "Its bonds are nonpolar covalent",
        "It is a compound of a metal and a nonmetal, and its bonds are ionic.",
      ],
    ],
    "A",
    "A current needs charged particles that can move. In the solid, the ions cannot.",
    "The charges are there, but they are locked in place.",
  ),
  question(
    "properties",
    6,
    "medium",
    "Based on the table, why does MgO have a much higher melting point than NaF?",
    [
      ["The ions in MgO have greater charges.", null],
      ["The ions in MgO are much larger.", "Larger ions would weaken the attraction."],
      ["MgO has covalent bonds, and NaF has ionic bonds.", "Both compounds are ionic."],
      ["MgO has more ions in each formula unit.", "Each formula unit has two ions."],
    ],
    "D",
    "The charges are 2+ and 2− in MgO, so the attraction is about four times as strong.",
    "Consider the charges first. The ions in the two compounds are of similar size.",
    melting,
  ),
  question(
    "properties",
    6,
    "medium",
    "Based on the table, why does NaF have a higher melting point than NaCl?",
    [
      ["Na⁺ has a greater charge in NaF.", "The charge of Na⁺ is 1+ in both."],
      ["F⁻ has a greater charge than Cl⁻.", "Both have a charge of 1−."],
      ["F⁻ is smaller, so the ions are closer.", null],
      ["NaCl is a molecule, so it melts more easily.", "NaCl is an ionic solid."],
    ],
    "B",
    "The charges are the same, so the difference comes from distance. F⁻ is smaller, so the attraction is stronger.",
    "When charges are equal, compare the sizes of the ions.",
    melting,
  ),
  question(
    "the-lattice",
    1,
    "medium",
    "A student draws a particulate model of solid CaCl₂ with 6 calcium ions. How many chloride ions should it show?",
    [
      ["3", "This reverses the ratio."],
      ["12", null],
      ["6", "The formula shows two chloride ions for each calcium ion."],
      [
        "2",
        "This is the subscript in the formula rather than the number for six formula units.",
      ],
    ],
    "C",
    "The ratio is 1 Ca²⁺ to 2 Cl⁻, so 6 calcium ions need 12 chloride ions.",
    "Check that the charges add to 0: 6(2+) + 12(1−) = 0.",
  ),
  question(
    "properties",
    1,
    "medium",
    "What happens when a force shifts one layer of an ionic crystal by the width of one ion?",
    [
      ["The electrons flow to hold the two layers together", "This describes a metal."],
      [
        "The ions change their charges to match",
        "A force does not change the charge of an ion.",
      ],
      [
        "The layers slide easily, and the crystal bends",
        "This describes a malleable metal.",
      ],
      ["Like charges line up, and the crystal cracks", null],
    ],
    "C",
    "The shift puts cations next to cations and anions next to anions. The repulsion splits the crystal.",
    "Metals can bend because mobile electrons still attract the ions after they move.",
  ),
  question(
    "the-lattice",
    4,
    "hard",
    "Which is the best criticism of a drawing of solid LiBr that shows equal-sized ions alternating in a grid?",
    [
      ["Bromide ions should be drawn larger than lithium ions.", null],
      [
        "The ions should be grouped in pairs with gaps between them.",
        "The ions form a continuous lattice.",
      ],
      [
        "There should be two lithium ions for each bromide ion.",
        "The charges are 1+ and 1−, so the ratio is 1 to 1.",
      ],
      [
        "Delocalized electrons should be shown among the ions.",
        "These belong in a drawing of a metal.",
      ],
    ],
    "B",
    "Br⁻ has four shells and Li⁺ has one, so Br⁻ is much larger. The alternating pattern and the ratio are correct.",
    "Check pattern, ratio, and size. Two of the three are correct in this drawing.",
  ),
  question(
    "properties",
    6,
    "hard",
    "Which list ranks the compounds from lowest to highest lattice energy?",
    [
      ["CaO, KCl, KI", "This is from highest to lowest."],
      ["KCl, KI, CaO", "I⁻ is larger than Cl⁻, so KI is lower than KCl."],
      ["KI, KCl, CaO", null],
      ["KI, CaO, KCl", "CaO has charges of 2+ and 2−, so it is the highest."],
    ],
    "B",
    "CaO has the greatest charges. KI and KCl have the same charges, and I⁻ is the larger ion, so KI is the lowest.",
    "Use charge to find the highest, and then use size to order the other two.",
  ),
]);
