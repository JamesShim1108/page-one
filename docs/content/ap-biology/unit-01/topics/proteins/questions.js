import { bank as build, question, stimulus, table } from "../../../kit.js";

const activity = stimulus(
  table(
    "Activity of an enzyme after 10 minutes at each temperature, then cooled to 37°C (data made up for practice)",
    ["Temperature (°C)", "Activity (% of the starting value)"],
    [
      ["37", "100"],
      ["50", "82"],
      ["60", "24"],
      ["70", "0"],
    ],
  ),
);

export const bank = build("1.7", [
  question(
    "amino-acids",
    1,
    "easy",
    "What makes one amino acid different from another?",
    [
      ["Its amine group", "Every amino acid has the same amine group."],
      ["Its R group", null],
      ["Its carboxyl group", "Every amino acid has the same carboxyl group."],
      ["Its number of peptide bonds", "A single amino acid has no peptide bonds."],
    ],
    "A",
    "The R group, or side chain, is the part that varies.",
    "The amine and carboxyl groups are part of the shared backbone.",
  ),
  question(
    "four-levels",
    2,
    "easy",
    "A diagram shows a protein made of four folded polypeptides that fit together. Which level of structure does the fit between them show?",
    [
      ["Primary", "This is the order of amino acids in one chain."],
      ["Secondary", "These are helices and sheets inside a chain."],
      ["Tertiary", "This is the shape of a single chain."],
      ["Quaternary", null],
    ],
    "C",
    "Quaternary structure exists only when two or more chains work together.",
    "Count the chains. One folded chain is tertiary.",
  ),
  question(
    "amino-acids",
    1,
    "easy",
    "Which bond joins one amino acid to the next in a chain?",
    [
      ["A peptide bond", null],
      ["A hydrogen bond", "Hydrogen bonds help to fold the chain."],
      ["A disulfide bridge", "This links two R groups, often far apart in the chain."],
      ["An ionic bond", "This forms between R groups with opposite charges."],
    ],
    "C",
    "The carboxyl group of one amino acid joins the amine group of the next.",
    "A disulfide bridge is covalent too, but it is between R groups.",
  ),
  question(
    "four-levels",
    1,
    "medium",
    "What holds an alpha-helix in its shape?",
    [
      ["Ionic bonds between R groups", "These help to hold tertiary structure."],
      [
        "Peptide bonds between two chains",
        "Peptide bonds are within a chain, and they hold the primary structure.",
      ],
      ["Hydrogen bonds between atoms of the backbone", null],
      [
        "Hydrophobic R groups in the center of the protein",
        "This is part of tertiary structure.",
      ],
    ],
    "A",
    "Helices and sheets are secondary structure, which comes from hydrogen bonds in the backbone.",
    "Secondary uses the backbone. Tertiary uses the R groups.",
  ),
  question(
    "changing-shape",
    6,
    "medium",
    "A protein works in the watery fluid of a cell. A mutation replaces a charged amino acid on its surface with a nonpolar one. What is the most likely effect?",
    [
      [
        "The peptide bonds of the protein break.",
        "One new R group does not break the backbone.",
      ],
      ["The new R group turns away from the water, so the shape changes.", null],
      [
        "The protein becomes a lipid, because it is now nonpolar.",
        "It is still a chain of amino acids.",
      ],
      [
        "Nothing changes, because just one amino acid out of many is different.",
        "One change can be enough to change the fold.",
      ],
    ],
    "D",
    "A nonpolar R group is hydrophobic, so it tends to move away from water, and that can change how the chain folds.",
    "Determine how the new R group behaves in water.",
  ),
  question(
    "changing-shape",
    4,
    "medium",
    "Which of the following statements is best supported by the data?",
    [
      ["The enzyme works best at 70°C.", "There was no activity left after 70°C."],
      [
        "The enzyme lost the same amount of activity for each 10°C.",
        "It lost 58 points from 50 to 60°C, and 24 points from 60 to 70°C.",
      ],
      [
        "Cooling the enzyme to 37°C restored all of its activity.",
        "Every sample was cooled, and most did not recover.",
      ],
      ["Most of the loss happened between 50°C and 60°C.", null],
    ],
    "B",
    "Activity fell from 82% to 24% in that range, the largest drop in the table.",
    "Subtract each pair of neighbors before you compare them.",
    activity,
  ),
  question(
    "changing-shape",
    6,
    "medium",
    "Which explanation best accounts for the result at 70°C?",
    [
      [
        "Heat broke the peptide bonds, so only amino acids were left.",
        "This much heat unfolds a protein but does not cut the chain.",
      ],
      [
        "Heat changed the order of the amino acids.",
        "The order is fixed by peptide bonds, which do not break here.",
      ],
      [
        "Heat broke the weak bonds that held the shape, and the enzyme did not refold.",
        null,
      ],
      [
        "Heat gave the enzyme more energy, so it finished its work sooner.",
        "Activity was measured after cooling, and there was none.",
      ],
    ],
    "A",
    "The enzyme was denatured. Its shape was lost, and it did not come back on cooling.",
    "Denaturation affects the folds and leaves the primary structure whole.",
    activity,
  ),
  question(
    "four-levels",
    6,
    "hard",
    "A chemical breaks disulfide bridges but no other bonds. Which protein would it affect the most?",
    [
      ["A small protein with many sulfur-containing R groups bonded in pairs", null],
      [
        "A large protein with no sulfur in any of its R groups",
        "With no sulfur, there are no disulfide bridges to break.",
      ],
      [
        "A protein held in shape only by hydrogen bonds",
        "The chemical does not break hydrogen bonds.",
      ],
      [
        "A single amino acid dissolved in water",
        "One amino acid has no folded shape to lose.",
      ],
    ],
    "C",
    "Disulfide bridges form between two sulfur-containing R groups, so a protein with many of them depends on them for its shape.",
    "Find the protein that relies on the bond that is broken.",
  ),
]);
