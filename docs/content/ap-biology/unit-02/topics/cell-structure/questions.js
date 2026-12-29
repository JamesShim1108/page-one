import { bank as build, question, stimulus, table } from "../../../kit.js";

const cells = stimulus(
  table(
    "Organelles in three kinds of human cells (relative amounts, made up for practice)",
    ["Cell", "Rough ER", "Smooth ER", "Mitochondria"],
    [
      ["X", "95", "10", "40"],
      ["Y", "15", "90", "35"],
      ["Z", "12", "14", "98"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "parts",
    1,
    "easy",
    "Which structure is found in all living cells?",
    [
      ["Mitochondrion", "Bacteria and archaea do not have mitochondria."],
      ["Golgi complex", "Prokaryotes do not have one."],
      ["Ribosome", null],
      ["Nucleus", "Prokaryotes have no nucleus."],
    ],
    "D",
    "Every cell has to build proteins.",
    "Which job must every cell do, even the simplest?",
  ),
  question(
    "shipping",
    1,
    "easy",
    "What does the Golgi complex do?",
    [
      ["It modifies and packs proteins.", null],
      ["It makes ATP from sugar.", "Mitochondria do this."],
      ["It stores the cell’s DNA.", "Most DNA is in the nucleus."],
      ["It builds proteins from mRNA.", "Ribosomes do this."],
    ],
    "D",
    "It is like a mail room between the ER and the membrane.",
    "It works on proteins after they have been made.",
  ),
  question(
    "parts",
    1,
    "easy",
    "Which organelle would you expect to find in large numbers in a cell that uses a great deal of energy?",
    [
      ["Lysosome", "These break down molecules."],
      ["Mitochondrion", null],
      ["Smooth ER", "This makes lipids."],
      ["Central vacuole", "This is for storage in plant cells."],
    ],
    "A",
    "Mitochondria make most of the cell’s ATP.",
    "Energy for cells means ATP.",
  ),
  question(
    "parts",
    5,
    "medium",
    "Which cell most likely releases large amounts of a protein such as insulin?",
    [
      [
        "Cell Y, because it has the most smooth ER",
        "Smooth ER makes lipids and not proteins to be shipped.",
      ],
      [
        "Cell Z, because it has the most mitochondria",
        "This suggests a need for energy, as in a muscle cell.",
      ],
      [
        "Cells Y and Z, because both have little rough ER",
        "Rough ER is what a cell needs to ship proteins.",
      ],
      ["Cell X, because it has the most rough ER", null],
    ],
    "B",
    "Proteins that leave a cell are made on the rough ER.",
    "Start with the job, and find the organelle that does it.",
    cells,
  ),
  question(
    "parts",
    5,
    "medium",
    "Cell Y makes hormones that are steroids. Which column supports this?",
    [
      ["Rough ER, because steroids are proteins", "Steroids are lipids."],
      ["Mitochondria, because hormones carry energy", "Hormones carry signals."],
      ["Smooth ER, because steroids are lipids", null],
      ["None, because hormones are made only in the blood", "Cells make them."],
    ],
    "A",
    "The smooth ER is where a cell makes lipids, and cell Y has a large amount of it.",
    "What kind of molecule is a steroid?",
    cells,
  ),
  question(
    "predict",
    6,
    "medium",
    "A poison stops vesicles from forming at the Golgi complex. What will most likely happen in a cell that releases enzymes?",
    [
      ["The enzymes will build up in the Golgi complex.", null],
      [
        "The enzymes will be released faster than before.",
        "Vesicles are what carry them out.",
      ],
      [
        "The ribosomes will be unable to make any enzymes.",
        "The poison acts after they are made.",
      ],
      [
        "The enzymes will pass out through the nucleus.",
        "The nucleus is not on the way out.",
      ],
    ],
    "C",
    "They can arrive but cannot leave, so the line backs up.",
    "Find the step that is blocked, and then look just before it.",
  ),
  question(
    "shipping",
    1,
    "hard",
    "Which list contains only parts of the endomembrane system?",
    [
      ["Golgi complex, mitochondrion, and vesicle", "Mitochondria are not part of it."],
      ["Rough ER, Golgi complex, and lysosome", null],
      ["Chloroplast, rough ER, and nuclear envelope", "Chloroplasts are not part of it."],
      [
        "Ribosome, cytoskeleton, and plasma membrane",
        "Ribosomes and the cytoskeleton are not made of membrane.",
      ],
    ],
    "A",
    "Each of these is made of membrane, and they trade material by vesicles.",
    "Look for the odd one out: a part with its own separate origin or with no membrane.",
  ),
  question(
    "predict",
    6,
    "hard",
    "In a plant cell, the central vacuole loses most of its water. Which prediction and reason fit best?",
    [
      [
        "The leaf will turn green, because the vacuole makes chlorophyll.",
        "Chlorophyll is in the chloroplasts.",
      ],
      [
        "The cell will burst, because the vacuole pushes on the wall.",
        "It pushes less with less water, and the wall protects the cell.",
      ],
      [
        "The cell will make more protein, because the vacuole holds ribosomes.",
        "Ribosomes are in the cytosol and on the ER.",
      ],
      ["The plant will wilt, because the vacuole no longer presses on the wall.", null],
    ],
    "B",
    "The full vacuole creates turgor pressure, which holds up soft stems and leaves.",
    "What does a full vacuole do besides storing?",
  ),
]);
