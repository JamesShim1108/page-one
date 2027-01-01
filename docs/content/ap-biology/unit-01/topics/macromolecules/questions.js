import { bank as build, question, stimulus, table } from "../../../kit.js";

const tubes = stimulus(
  table(
    "Four test tubes at 37°C, checked after one hour (data made up for practice)",
    ["Tube", "Starch", "Enzyme", "Water", "Sugar found?"],
    [
      ["1", "Yes", "Yes", "Yes", "Yes"],
      ["2", "Yes", "No", "Yes", "No"],
      ["3", "Yes", "Yes, but boiled", "Yes", "No"],
      ["4", "No", "Yes", "Yes", "No"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "building",
    2,
    "easy",
    "A diagram shows two amino acids joining as a molecule of water is released. Which reaction is shown?",
    [
      ["Hydrolysis", "Hydrolysis uses water and breaks a bond."],
      ["Evaporation", "Evaporation is a change of state."],
      ["Dehydration synthesis", null],
      ["Denaturation", "Denaturation unfolds a protein that has already been made."],
    ],
    "A",
    "Water comes out, and a bond is made.",
    "Check which side of the arrow the water is on.",
  ),
  question(
    "monomers",
    1,
    "easy",
    "Which pair correctly matches a polymer with its monomer?",
    [
      ["Protein and nucleotide", "Nucleotides build nucleic acids."],
      ["Starch and glucose", null],
      ["DNA and amino acid", "Amino acids build proteins."],
      ["Cellulose and fatty acid", "Cellulose is a chain of glucose."],
    ],
    "A",
    "Starch is a long chain of glucose units.",
    "Say the group first, and then its unit.",
  ),
  question(
    "breaking",
    1,
    "easy",
    "What happens to the water molecule in hydrolysis?",
    [
      ["It is released as a product.", "That occurs in dehydration synthesis."],
      [
        "It remains whole, and it dissolves each of the two monomers.",
        "The water takes part in the reaction and is split.",
      ],
      ["It joins the two monomers together.", "The bond between them breaks."],
      ["Its H goes to one monomer, and its OH goes to the other.", null],
    ],
    "A",
    "The water splits, and each part fills the place where the bond was.",
    "The word means “split with water.”",
  ),
  question(
    "building",
    5,
    "medium",
    "A cell builds an unbranched polypeptide from 120 amino acids. How many water molecules are released?",
    [
      ["119", null],
      ["120", "There is one fewer bond than there are amino acids."],
      ["121", "This adds 1 where you need to subtract 1."],
      ["240", "Each bond releases one water molecule rather than two."],
    ],
    "B",
    "120 amino acids in a row have 119 bonds between them, and each bond releases one water molecule.",
    "Count the bonds rather than the beads.",
  ),
  question(
    "breaking",
    3,
    "medium",
    "What is the purpose of tube 2 in this experiment?",
    [
      ["To show that the enzyme works on starch", "Tube 1 shows this."],
      ["To show that heat destroys the enzyme", "Tube 3 tests this."],
      ["To show that starch does not break down on its own in an hour", null],
      ["To show that the enzyme does not contain any sugar", "Tube 4 tests this."],
    ],
    "A",
    "Tube 2 has everything except the enzyme, so it is a control for the effect of the enzyme.",
    "Compare it with tube 1. The one difference is what it tests.",
    tubes,
  ),
  question(
    "breaking",
    6,
    "medium",
    "Based on the results, which of the following claims about tube 3 is best supported?",
    [
      [
        "Boiling removed all of the water that hydrolysis needs.",
        "Tube 3 still had water.",
      ],
      ["Boiling changed the enzyme so that it no longer worked.", null],
      [
        "Boiling turned the starch into a different polymer.",
        "Only the enzyme was boiled.",
      ],
      [
        "Boiling used up the sugar as soon as it was made.",
        "The table gives no sign that any sugar was made.",
      ],
    ],
    "A",
    "Tubes 1 and 3 differ only in whether the enzyme was boiled, and only tube 1 made sugar.",
    "Find the single thing that differs between tubes 1 and 3.",
    tubes,
  ),
  question(
    "monomers",
    6,
    "hard",
    "A student says, “Fats must be polymers, because they are large and are made by dehydration synthesis.” What is the best response?",
    [
      [
        "The student is correct, because every very large molecule in a cell is a polymer.",
        "Size alone does not make a polymer.",
      ],
      [
        "The student is incorrect, because fats are made by hydrolysis.",
        "Fatty acids are joined to glycerol by dehydration synthesis.",
      ],
      [
        "The student is correct, because glycerol repeats along the chain.",
        "A fat has one glycerol.",
      ],
      [
        "The student is incorrect, because a fat has no repeating chain of monomers.",
        null,
      ],
    ],
    "B",
    "The reaction is the right one, but a polymer needs a repeating unit, and a fat has one glycerol and up to three fatty acids.",
    "Agree with the part that is true, and find the part that is not.",
  ),
  question(
    "building",
    1,
    "hard",
    "Two short chains, one of 6 monomers and one of 9, are joined end to end by dehydration synthesis. How many water molecules are released in this one step?",
    [
      ["1", null],
      ["13", "This counts the bonds that were already in the two chains."],
      ["14", "This is the number of bonds in the finished chain."],
      ["15", "This is the number of monomers."],
    ],
    "C",
    "Only one new bond forms, so only one water molecule is released.",
    "The question asks about this step rather than about building the entire chain.",
  ),
]);
