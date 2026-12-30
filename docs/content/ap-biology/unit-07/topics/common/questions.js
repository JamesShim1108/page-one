import { bank as build, question, stimulus, table } from "../../../kit.js";

const features = stimulus(
  table(
    "Features of three organisms",
    ["Organism", "Nucleus", "Main chromosome", "Introns in genes for proteins"],
    [
      ["1", "yes", "linear", "yes"],
      ["2", "no", "circular", "no"],
      ["3", "yes", "linear", "yes"],
    ],
  ),
);

export const bank = build("7.7", [
  question(
    "clues",
    1,
    "easy",
    "Which feature do all eukaryotes share?",
    [
      ["Cell walls", "Animal cells have none."],
      ["Membrane-bound organelles", null],
      ["Chloroplasts", "Animals and fungi have none."],
      ["A circular main chromosome", "This is typical of prokaryotes."],
    ],
    "A",
    "A nucleus and mitochondria, or traces of them, are found across the eukaryotes. This points to a common ancestor.",
    "What does your cell have in common with a mushroom’s and an oak’s?",
  ),
  question(
    "clues",
    1,
    "easy",
    "What type of chromosomes do eukaryotes have?",
    [
      [
        "Circular ones made of RNA",
        "Their chromosomes are made of DNA and are not circular.",
      ],
      ["None at all", "All cells have at least one."],
      ["One circular chromosome", "This is typical of bacteria."],
      ["Linear ones", null],
    ],
    "C",
    "Linear chromosomes are one of three features that point to a common ancestor of all eukaryotes.",
    "Are they rings or lines?",
  ),
  question(
    "shared",
    1,
    "easy",
    "Which feature is shared by all living things and not just by eukaryotes?",
    [
      ["Ribosomes", null],
      ["A nucleus", "Bacteria and archaea have none."],
      ["Mitochondria", "Bacteria and archaea have none."],
      ["Introns in many genes", "This is typical of eukaryotes."],
    ],
    "B",
    "Every cell makes proteins on ribosomes. This is evidence that all life shares an ancestor.",
    "What does even the smallest bacterium need in order to make proteins?",
  ),
  question(
    "clues",
    1,
    "medium",
    "Why does having introns count as evidence that eukaryotes share a common ancestor?",
    [
      ["Introns are needed for life.", "Bacteria live without them, for the most part."],
      [
        "Introns code for the same protein in every species.",
        "Introns are removed and do not code for the finished protein.",
      ],
      ["It is unlikely that so many groups gained them separately.", null],
      [
        "Introns are found in eukaryotes and in no other place in nature.",
        "This is not quite true, and it is not the reason.",
      ],
    ],
    "A",
    "A complicated feature found in plants, animals, and fungi is most simply explained by one ancestor that had it.",
    "Which is simpler: one ancestor, or the same thing happening many times?",
  ),
  question(
    "shared",
    2,
    "medium",
    "Which organism in the table is a prokaryote?",
    [
      ["Organism 1", "It has a nucleus and introns."],
      ["Organism 3", "It has a nucleus and linear chromosomes."],
      ["None of them", "One has no nucleus."],
      ["Organism 2", null],
    ],
    "C",
    "It has no nucleus, a circular chromosome, and no introns in its genes for proteins.",
    "Look down the column for the nucleus.",
    features,
  ),
  question(
    "shared",
    6,
    "medium",
    "All three organisms in the table use the same genetic code. What does this support?",
    [
      ["All three are eukaryotes.", "One of them has no nucleus."],
      ["All three share a distant ancestor.", null],
      [
        "All three have the same genes.",
        "They have a code in common and not all of their genes.",
      ],
      [
        "All three live in the same type of place.",
        "The code does not address where they live.",
      ],
    ],
    "A",
    "The code is shared by nearly all life, so it was probably present in an ancestor of all three.",
    "How would three different organisms come to have the same code?",
    features,
  ),
  question(
    "clues",
    6,
    "medium",
    "Scientists find a new organism with one cell. It has a nucleus and linear chromosomes. What should they expect to find?",
    [
      ["A cell wall made of cellulose", "Only some eukaryotes have one."],
      ["No ribosomes", "All cells have ribosomes."],
      ["Introns in some of its genes", null],
      [
        "A single circular main chromosome",
        "The question says that its chromosomes are linear.",
      ],
    ],
    "B",
    "The first two features place it among the eukaryotes, so it probably shares the third.",
    "What else do eukaryotes have in common?",
  ),
  question(
    "shared",
    6,
    "hard",
    "Mitochondria have their own circular DNA and ribosomes like those of bacteria. How does this evidence relate to the claim that eukaryotes share a common ancestor?",
    [
      ["The ancestor took in a bacterium, and its descendants kept it.", null],
      [
        "It shows that eukaryotes are bacteria.",
        "Eukaryotic cells have many features that bacteria do not.",
      ],
      ["It does not fit, because bacteria are not eukaryotes.", "Two lineages can join."],
      [
        "It shows that each eukaryote made its own mitochondria.",
        "They would not all be so similar.",
      ],
    ],
    "D",
    "This is endosymbiosis, from Unit 2. It happened early, before the main groups of eukaryotes separated.",
    "When did it happen: before or after plants and animals went their own ways?",
  ),
  question(
    "clues",
    6,
    "hard",
    "A eukaryote with no mitochondria is found in the gut of an animal. Its nucleus contains several genes that usually come from mitochondria. What is the best explanation?",
    [
      ["The organism is a bacterium.", "It has a nucleus."],
      ["Its ancestors had mitochondria, and it lost them.", null],
      [
        "It is about to evolve mitochondria.",
        "Evolution does not prepare for the future.",
      ],
      [
        "It never had an ancestor with mitochondria.",
        "The genes would then be hard to explain.",
      ],
    ],
    "C",
    "Genes had already moved from the mitochondria to the nucleus. When the organelle was lost, they stayed behind.",
    "What do the leftover genes tell you about the past?",
  ),
  question(
    "shared",
    3,
    "hard",
    "Which finding would be hardest to explain if all life has a common ancestor?",
    [
      ["A bacterium with a few introns", "This would be unusual but could be explained."],
      ["A plant with no chloroplasts", "Such plants exist. They lost them."],
      ["A eukaryote with only two chromosomes", "The number varies a great deal."],
      ["A cell with a completely different genetic code", null],
    ],
    "B",
    "Small changes in the code are known. A code with nothing in common with ours would suggest a separate origin.",
    "Which feature is shared by everything that we have ever studied?",
  ),
]);
