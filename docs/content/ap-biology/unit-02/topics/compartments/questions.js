import { bank as build, question, stimulus, table } from "../../../kit.js";

const enzyme = stimulus(
  table(
    "Activity of an enzyme from lysosomes (relative, data made up for practice)",
    ["pH", "Activity"],
    [
      ["4", "72"],
      ["5", "100"],
      ["6", "41"],
      ["7", "6"],
    ],
  ),
);

export const bank = build("2.9", [
  question(
    "two-reasons",
    1,
    "easy",
    "What is an advantage of having organelles with membranes?",
    [
      ["The cell no longer needs any energy.", "All cells need energy."],
      ["Reactions that conflict can be kept apart.", null],
      ["The cell can live without a plasma membrane.", "Every cell needs one."],
      ["The cell does not need DNA.", "Every cell needs genetic information."],
    ],
    "C",
    "Each compartment can have its own enzymes and conditions.",
    "What does a wall let you do?",
  ),
  question(
    "two-reasons",
    1,
    "easy",
    "How do the folds of a mitochondrion’s inner membrane help the cell?",
    [
      ["They give more surface for making ATP.", null],
      ["They store extra DNA for the nucleus.", "They do not store DNA for the nucleus."],
      [
        "They keep sunlight out of the cell.",
        "Light does not matter to a mitochondrion.",
      ],
      ["They help the mitochondrion to float.", "They do not."],
    ],
    "B",
    "More membrane holds more of the proteins that make ATP.",
    "Folds almost always mean the same thing.",
  ),
  question(
    "two-reasons",
    1,
    "easy",
    "Where is most of the DNA in a eukaryotic cell?",
    [
      ["In the lysosomes", "These hold enzymes."],
      ["In the cytosol", "Prokaryotes keep DNA in the cytosol."],
      ["In the Golgi complex", "This packs proteins."],
      ["In the nucleus", null],
    ],
    "B",
    "The nuclear envelope keeps it apart from the rest of the cell.",
    "It is the compartment that gives eukaryotes their name.",
  ),
  question(
    "conditions",
    5,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      ["The enzyme works only at a pH of exactly 5.", "It has some activity at each pH."],
      ["The enzyme works better as the pH rises.", "Its activity falls above pH 5."],
      ["The enzyme works poorly at the pH of the cytosol.", null],
      ["The enzyme is destroyed at a pH of 4.", "Its activity there is 72."],
    ],
    "A",
    "The cytosol is close to pH 7, where the activity is only 6.",
    "Match the cytosol’s pH to a row.",
    enzyme,
  ),
  question(
    "conditions",
    6,
    "medium",
    "How does the enzyme’s response to pH protect the cell if a lysosome leaks?",
    [
      [
        "The enzyme would leave the cell through its membrane.",
        "It is too large to cross.",
      ],
      ["The enzyme would work slowly in the cytosol.", null],
      [
        "The enzyme would turn into a harmless lipid.",
        "Proteins do not turn into lipids.",
      ],
      [
        "The enzyme would make the cytosol more acidic.",
        "The enzyme does not set the pH.",
      ],
    ],
    "D",
    "At about pH 7, it has little activity, so it does little damage.",
    "Use the last row of the table.",
    enzyme,
  ),
  question(
    "two-reasons",
    6,
    "medium",
    "A cell builds fatty acids in the cytosol and breaks them down in mitochondria. What would most likely happen if both occurred in the same space?",
    [
      ["The cell would store far more energy than before.", "It would waste energy."],
      ["The fatty acids would become proteins.", "Neither reaction makes proteins."],
      ["The cell would no longer need any enzymes.", "Both processes need enzymes."],
      ["New fatty acids would be broken down as soon as they were made.", null],
    ],
    "A",
    "The two processes would undo each other, and the cell would lose energy in the cycle.",
    "Consider filling a bathtub with the drain open.",
  ),
  question(
    "conditions",
    6,
    "hard",
    "A drug stops the pumps that move protons into lysosomes. Which chain of effects is the most likely?",
    [
      ["The pH inside rises, the enzymes slow down, and waste builds up.", null],
      [
        "The pH inside falls, the enzymes speed up, and the cell divides.",
        "Without protons coming in, the pH rises.",
      ],
      [
        "The pH inside rises, the enzymes speed up, and waste disappears.",
        "Their activity falls above pH 5.",
      ],
      [
        "The pH inside remains at 5, and nothing else changes in the cell.",
        "The pumps are what keep it at 5.",
      ],
    ],
    "C",
    "Fewer protons means a higher pH, and these enzymes need an acidic space.",
    "Protons make a solution acidic. What happens without them?",
  ),
  question(
    "two-reasons",
    1,
    "hard",
    "Which of the following statements best explains why large, complex cells are nearly always eukaryotic?",
    [
      ["Only eukaryotic cells contain ribosomes.", "Bacteria have ribosomes as well."],
      ["Only eukaryotic cells have a plasma membrane.", "Prokaryotes have one as well."],
      ["Inner membranes add surface and separate the work.", null],
      ["Eukaryotic cells do not need to exchange materials.", "All cells do."],
    ],
    "D",
    "A large cell has a low surface area-to-volume ratio. Inner membranes help to compensate for it.",
    "Connect this to cell size.",
  ),
]);
