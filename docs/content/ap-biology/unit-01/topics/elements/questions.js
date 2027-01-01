import { bank as build, question, stimulus, table } from "../../../kit.js";

const samples = stimulus(
  table(
    "Elements found in three purified samples (data made up for practice)",
    ["Sample", "C", "H", "O", "N", "P", "S"],
    [
      ["1", "Yes", "Yes", "Yes", "Yes", "No", "Yes"],
      ["2", "Yes", "Yes", "Yes", "Yes", "Yes", "No"],
      ["3", "Yes", "Yes", "Yes", "No", "No", "No"],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "where-atoms-go",
    1,
    "easy",
    "Which three elements are found in all four groups of biological macromolecules?",
    [
      ["Carbon, hydrogen, and oxygen", null],
      ["Carbon, nitrogen, and sulfur", "Carbohydrates have no nitrogen or sulfur."],
      [
        "Hydrogen, oxygen, and phosphorus",
        "Proteins and carbohydrates are not built with phosphorus.",
      ],
      [
        "Nitrogen, oxygen, and phosphorus",
        "Most lipids and carbohydrates have no nitrogen.",
      ],
    ],
    "C",
    "Every group is a carbon frame with hydrogen and oxygen.",
    "Phosphorus is only in nucleic acids and phospholipids.",
  ),
  question(
    "where-atoms-go",
    1,
    "easy",
    "Nitrogen is needed to build which two types of molecules?",
    [
      [
        "Starch and structural proteins",
        "Starch is a carbohydrate, with only C, H, and O.",
      ],
      ["Fats and nucleic acids", "Fats have only C, H, and O."],
      ["Proteins and nucleic acids", null],
      ["Starch and fats", "Neither one contains nitrogen."],
    ],
    "A",
    "Amino acids have an amine group, and nucleotides have a nitrogenous base.",
    "Both of the right answers carry information or do a job in the cell. Starch only stores energy.",
  ),
  question(
    "exchange",
    1,
    "easy",
    "From what source does an animal obtain most of the nitrogen in its proteins?",
    [
      [
        "From the air it breathes",
        "Animals breathe in nitrogen gas, but they cannot use it to build molecules.",
      ],
      ["From the water it drinks", "Water is only hydrogen and oxygen."],
      ["From sunlight on its skin", "Light is energy and has no atoms."],
      ["From the food it eats", null],
    ],
    "A",
    "Proteins in food are broken into amino acids, which are used to build new proteins.",
    "Air is mostly nitrogen, but animals cannot take that form into their molecules.",
  ),
  question(
    "where-atoms-go",
    4,
    "medium",
    "Which of the following claims about the samples is best supported by the table?",
    [
      [
        "Sample 1 must be DNA, and sample 2 must be a protein.",
        "DNA contains phosphorus, and sample 1 has none.",
      ],
      ["Sample 1 could be a protein, and sample 2 could be DNA.", null],
      [
        "Sample 2 is a fat, and sample 3 is a protein.",
        "Fats have no nitrogen, and proteins do.",
      ],
      [
        "Sample 3 could be DNA that was not purified well.",
        "DNA has nitrogen and phosphorus, and sample 3 has neither.",
      ],
    ],
    "A",
    "Sulfur points to protein. Nitrogen with phosphorus points to a nucleic acid.",
    "Identify S and P first. They separate protein from DNA.",
    samples,
  ),
  question(
    "tracing",
    3,
    "medium",
    "A researcher wants to follow only the DNA of a virus made of DNA and protein. Which labeled element should she use?",
    [
      ["Carbon", "Carbon is in both DNA and protein."],
      ["Sulfur", "Sulfur is in protein rather than in DNA."],
      ["Phosphorus", null],
      ["Nitrogen", "Nitrogen is in both DNA and protein."],
    ],
    "D",
    "Phosphorus is in every nucleotide and is not part of the amino acids in proteins.",
    "The label must be in one molecule and absent from the other.",
  ),
  question(
    "exchange",
    6,
    "medium",
    "Algae in a pond have plenty of light, water, carbon dioxide, and nitrogen, but almost no phosphorus. Which process will be limited most directly?",
    [
      ["Copying DNA before cells divide", null],
      ["Making starch from glucose", "Starch contains only C, H, and O."],
      [
        "Taking in water from the pond",
        "Water has no phosphorus, and there is plenty of it.",
      ],
      ["Adding sulfur to amino acids", "This needs sulfur rather than phosphorus."],
    ],
    "B",
    "Every nucleotide has a phosphate group, so DNA cannot be copied without phosphorus.",
    "Match the missing element to the molecule that contains it.",
  ),
  question(
    "where-atoms-go",
    1,
    "medium",
    "Which feature of carbon makes it well suited to forming the framework of large molecules?",
    [
      [
        "It forms weak hydrogen bonds with other carbon atoms.",
        "Carbon atoms join each other with covalent bonds.",
      ],
      [
        "It is the most common element in the air around us today.",
        "Air is mostly nitrogen.",
      ],
      [
        "It gives up electrons easily to form ions.",
        "In biological molecules, carbon shares electrons.",
      ],
      ["It can form four covalent bonds, so chains can branch.", null],
    ],
    "C",
    "Four bonds let a carbon atom join other carbons and still hold other atoms.",
    "Consider how many neighbors one atom can hold at once.",
  ),
  question(
    "tracing",
    6,
    "hard",
    "Cells are grown with radioactive sulfur. Later, radioactivity is found in the cell’s enzymes but not in its DNA, starch, or fats. Which of the following conclusions is best supported?",
    [
      [
        "Enzymes are the only new molecules that the cells were able to make.",
        "The cells made others as well. Those just do not contain sulfur.",
      ],
      ["Enzymes contain sulfur, and the other three molecules do not.", null],
      [
        "Radioactive sulfur destroyed the DNA, starch, and fats.",
        "The other molecules were found. They were not radioactive.",
      ],
      [
        "Enzymes are made of sulfur, with little or no carbon.",
        "Enzymes are proteins, so carbon is their frame.",
      ],
    ],
    "A",
    "A label shows up only in molecules that are built with that element, and most enzymes are proteins.",
    "“Not radioactive” does not mean “not made.”",
  ),
]);
