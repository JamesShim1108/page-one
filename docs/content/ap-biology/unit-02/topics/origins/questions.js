import { bank as build, question, stimulus, table } from "../../../kit.js";

const genes = stimulus(
  table(
    "How alike the genes of a plant’s organelles are to those of other cells (percent, made up for practice)",
    ["Compared with", "Mitochondrial genes", "Chloroplast genes"],
    [
      ["The plant’s own nucleus", "21", "19"],
      ["Oxygen-using bacteria", "68", "30"],
      ["Photosynthetic bacteria", "33", "74"],
    ],
  ),
);

export const bank = build("2.10", [
  question(
    "endosymbiosis",
    1,
    "easy",
    "Which two organelles does the theory of endosymbiosis explain?",
    [
      [
        "The nucleus and the Golgi complex",
        "These are not thought to have been swallowed bacteria.",
      ],
      ["Lysosomes and vacuoles", "These form from the cell’s own membranes."],
      ["Mitochondria and chloroplasts", null],
      [
        "Ribosomes and vesicles",
        "Ribosomes have no membrane, and vesicles form in the cell.",
      ],
    ],
    "B",
    "Both were once free-living prokaryotes.",
    "Which two have their own DNA?",
  ),
  question(
    "prokaryotes",
    1,
    "easy",
    "Which is found in both prokaryotic and eukaryotic cells?",
    [
      ["A nucleus", "Prokaryotes have none."],
      ["Mitochondria", "Prokaryotes have none."],
      ["Chloroplasts", "Prokaryotes have none, even if they carry out photosynthesis."],
      ["Ribosomes", null],
    ],
    "B",
    "Every cell must make proteins.",
    "Identify the one with no membrane.",
  ),
  question(
    "evidence",
    1,
    "easy",
    "Which fact supports the idea that mitochondria were once bacteria?",
    [
      ["They have their own circular DNA.", null],
      ["They are found in animal cells.", "This does not show where they came from."],
      [
        "They make ATP for the cell.",
        "This is what they do rather than where they came from.",
      ],
      ["They are surrounded by cytosol.", "So is every organelle."],
    ],
    "C",
    "Bacteria also have circular DNA.",
    "Identify a trait that bacteria share.",
  ),
  question(
    "evidence",
    5,
    "medium",
    "What do the data suggest about the plant’s chloroplasts?",
    [
      [
        "They came from the plant’s own nucleus.",
        "Their genes are the least like those of the nucleus.",
      ],
      ["They came from photosynthetic bacteria.", null],
      [
        "They came from the plant’s mitochondria.",
        "The table does not compare them with each other.",
      ],
      ["They came from oxygen-using bacteria.", "Only 30 percent matches."],
    ],
    "D",
    "Their genes match those bacteria the most, at 74 percent.",
    "Find the largest number in the column.",
    genes,
  ),
  question(
    "evidence",
    6,
    "medium",
    "Which of the following claims about mitochondria and chloroplasts do the data support?",
    [
      [
        "They came from the same bacterium at the same time.",
        "Their closest matches are different.",
      ],
      ["They share no genes with any bacteria.", "Each is a close match to one kind."],
      ["They came from two different types of bacteria.", null],
      [
        "They were made by the plant when it needed energy.",
        "The genes point outside of the plant.",
      ],
    ],
    "A",
    "Mitochondrial genes match oxygen-using bacteria, and chloroplast genes match photosynthetic ones.",
    "Compare the best match in each column.",
    genes,
  ),
  question(
    "endosymbiosis",
    2,
    "medium",
    "Why does a mitochondrion have two membranes, according to the theory?",
    [
      [
        "It needs one to keep out light and one to keep out water.",
        "Neither is the reason.",
      ],
      [
        "It formed when two bacteria joined together side by side.",
        "One cell was taken in by another.",
      ],
      [
        "It was built from two layers of the cell’s nucleus.",
        "It did not come from the nucleus.",
      ],
      ["It had its own membrane and gained one from the host.", null],
    ],
    "B",
    "When a cell folds its membrane around something, that membrane becomes a second layer.",
    "Picture endocytosis.",
  ),
  question(
    "endosymbiosis",
    6,
    "hard",
    "Nearly all eukaryotes have mitochondria, but only some have chloroplasts. What does this suggest?",
    [
      ["Mitochondria were gained before chloroplasts.", null],
      [
        "Chloroplasts were gained before mitochondria.",
        "Then most eukaryotes would have had them at first.",
      ],
      [
        "Animals once had chloroplasts and turned them into mitochondria.",
        "Their genes show separate origins.",
      ],
      ["Plants do not need mitochondria.", "Plants have both."],
    ],
    "B",
    "A trait that is shared by a whole group was probably gained by its common ancestor. Chloroplasts came later, in one branch.",
    "Which event has to come first so that both facts fit?",
  ),
  question(
    "evidence",
    6,
    "hard",
    "Some antibiotics inhibit bacterial ribosomes but do not affect the ribosomes in human cytosol. In high doses, these antibiotics can harm human mitochondria. Why does this support endosymbiosis?",
    [
      ["Mitochondria have no ribosomes, as bacteria do not.", "Both have ribosomes."],
      ["The ribosomes of mitochondria are like those of bacteria.", null],
      ["The antibiotics dissolve all membranes in the cell.", "They act on ribosomes."],
      [
        "Human cytosol has the same ribosomes as bacteria.",
        "Then the drug would affect them.",
      ],
    ],
    "D",
    "The drug fits both, which suggests that they share an origin.",
    "What must be alike if the same drug acts on both?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "prokaryotes",
    1,
    "medium",
    "Where is the DNA of a bacterium found?",
    [
      ["In the nucleoid, a region with no membrane", null],
      [
        "Inside the ribosomes, where proteins are made",
        "Ribosomes read RNA. They do not hold the DNA.",
      ],
      ["In the nucleus, inside a double membrane", "Bacteria have no nucleus."],
      [
        "In the mitochondria, along with its enzymes",
        "Bacteria do not have mitochondria.",
      ],
    ],
    "C",
    "Prokaryotic DNA is gathered in an area called the nucleoid, which is not enclosed by a membrane.",
    "Prokaryotes have regions, but usually no organelles with membranes.",
    { bookOnly: true },
  ),
]);
