import { bank as build, question, stimulus, table } from "../../../kit.js";

const melting = stimulus(
  table(
    "Melting points of three fatty acids, each with 18 carbons (rounded)",
    ["Fatty acid", "C=C double bonds", "Melting point (°C)"],
    [
      ["Stearic acid", "0", "69"],
      ["Oleic acid", "1", "13"],
      ["Linoleic acid", "2", "−5"],
    ],
  ),
);

export const bank = build("1.5", [
  question(
    "nonpolar",
    1,
    "easy",
    "Why does oil not mix with water?",
    [
      [
        "Oil molecules are nonpolar, so they cannot form hydrogen bonds with water.",
        null,
      ],
      [
        "Oil molecules are strongly polar, so they push away the water molecules around them.",
        "Polar molecules are attracted to water.",
      ],
      [
        "Oil molecules are too small to be surrounded by water.",
        "Fat molecules are much larger than water molecules.",
      ],
      ["Oil molecules have a full positive charge.", "Oils have no charge."],
    ],
    "B",
    "Water molecules pull on one another and leave the nonpolar molecules out.",
    "Water mixes with what it can bond to. Nonpolar molecules offer nothing to bond to.",
  ),
  question(
    "saturation",
    2,
    "easy",
    "A drawing shows a fatty acid tail with a bend in it. What causes the bend?",
    [
      [
        "A hydrogen bond with water",
        "Fatty acid tails do not form hydrogen bonds with water.",
      ],
      ["A phosphate group", "The phosphate is in the head of a phospholipid."],
      ["A double bond between two carbons", null],
      [
        "An extra hydrogen atom at that point",
        "A double bond means fewer hydrogens rather than more.",
      ],
    ],
    "D",
    "A double bond between carbons puts a kink in the chain, so the fatty acid is unsaturated.",
    "Saturated means full of hydrogen. A tail with a kink is not full.",
  ),
  question(
    "phospholipids",
    1,
    "easy",
    "In a phospholipid bilayer in water, where are the fatty acid tails?",
    [
      ["On the outside, facing toward the water", "The polar heads face the water."],
      ["In the middle, away from the water", null],
      [
        "Spread evenly through the water",
        "The tails are hydrophobic, so they group together.",
      ],
      [
        "Attached to proteins on each side",
        "The tails point toward each other rather than at proteins on the surface.",
      ],
    ],
    "A",
    "The tails are hydrophobic, so they face each other and are shielded from the water.",
    "Heads are hydrophilic. Tails are hydrophobic.",
  ),
  question(
    "saturation",
    4,
    "medium",
    "Which of the following statements best describes the pattern in the table?",
    [
      [
        "As the number of carbons increases, the melting point decreases.",
        "All three have 18 carbons.",
      ],
      [
        "As the number of double bonds increases, the melting point increases.",
        "The melting point goes from 69 down to −5.",
      ],
      [
        "The melting point does not depend on the number of double bonds.",
        "It changes with each added double bond.",
      ],
      ["As the number of double bonds increases, the melting point decreases.", null],
    ],
    "B",
    "With 0, 1, and 2 double bonds, the melting points are 69, 13, and −5°C.",
    "Read down both columns at the same time.",
    melting,
  ),
  question(
    "saturation",
    6,
    "medium",
    "Which explanation best accounts for the data in the table?",
    [
      [
        "Double bonds put kinks in the tails, so the molecules pack less closely and melt more easily.",
        null,
      ],
      [
        "Double bonds make the tails longer, so the molecules tangle more and take more heat to melt.",
        "All three are 18 carbons long, and the melting point falls.",
      ],
      [
        "Double bonds make the tails polar, so the molecules attract water.",
        "The tails are still nonpolar.",
      ],
      [
        "Double bonds are stronger than single bonds, so more heat is needed.",
        "Melting does not break the bonds inside a molecule.",
      ],
    ],
    "D",
    "Loose packing means weaker attraction between molecules, so less heat is needed to separate them.",
    "Melting separates molecules from one another. It does not break them apart.",
    melting,
  ),
  question(
    "nonpolar",
    1,
    "medium",
    "Which pair correctly matches a lipid with its function?",
    [
      ["Fat, stores genetic information", "Nucleic acids do this."],
      ["Cholesterol, speeds up digestion", "Enzymes do this."],
      ["Steroid hormone, carries signals between cells", null],
      [
        "Phospholipid, gives quick energy during exercise",
        "Glucose and glycogen do this.",
      ],
    ],
    "D",
    "Steroid hormones help to control growth, metabolism, and homeostasis.",
    "Phospholipids are building material for membranes rather than a fuel.",
  ),
  question(
    "phospholipids",
    6,
    "hard",
    "A student changes the phospholipids in an artificial membrane so that more of the tails are saturated. The temperature remains the same. What is the most likely effect?",
    [
      [
        "The membrane becomes more fluid, because the tails have more kinks.",
        "Saturated tails have no kinks.",
      ],
      ["The membrane becomes less fluid, because the tails pack more closely.", null],
      [
        "The membrane dissolves, because the tails become polar.",
        "Saturated tails are still nonpolar.",
      ],
      [
        "The membrane flips, so that the tails face the water.",
        "The tails are still hydrophobic.",
      ],
    ],
    "A",
    "Straight tails lie close together, so they hold each other in place.",
    "Saturated is straight, and straight packs tightly.",
  ),
  question(
    "saturation",
    1,
    "hard",
    "Manufacturers can add hydrogen to vegetable oil so that it becomes solid at room temperature. What change in the fatty acids explains this?",
    [
      [
        "Single bonds become double bonds, so the tails bend more.",
        "Adding hydrogen removes double bonds.",
      ],
      [
        "The tails break into many short pieces that can dissolve in water.",
        "Adding hydrogen does not cut the chain.",
      ],
      [
        "Phosphate groups are added, so the tails repel each other.",
        "Only hydrogen is added.",
      ],
      ["Double bonds become single bonds, so the tails straighten and pack.", null],
    ],
    "A",
    "Each added pair of hydrogens turns a double bond into a single bond, and straighter tails pack into a solid.",
    "More hydrogen means more saturated.",
  ),
]);
