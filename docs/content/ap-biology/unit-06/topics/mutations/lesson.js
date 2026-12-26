import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.7", {
  summary:
    "One wrong letter can do nothing, ruin a protein, or save a life. Which one it is depends on the letter, and on where you live.",
  minutes: 10,
  learningGoals: [
    "6.7.A Describe the various types of mutation.",
    "6.7.B Explain how changes in genotype may result in changes in phenotype.",
    "6.7.C Explain how alterations in DNA sequences contribute to variation that can be subject to natural selection.",
  ],
  bigIdea:
    "Mutations are random. Their effects are not good or bad until you know the protein and the environment.",
  context:
    "All of the variety in Unit 5 came from shuffling alleles. Now you can ask where the alleles came from.",
  sections: [
    section(
      "types",
      "Small changes",
      [
        table(
          "What one change can do to GAA (glutamic acid)",
          ["Kind", "What happens", "Result"],
          [
            ["Silent", "GAA becomes GAG", "still glutamic acid"],
            ["Missense", "GAA becomes GUA", "valine, which is hydrophobic"],
            ["Nonsense", "GAA becomes UAA", "stop: the protein is cut short"],
            [
              "Frameshift",
              "one base is added or lost",
              "nearly every codon after it changes",
            ],
          ],
        ),
        "To see a frameshift, take a sentence made of three-letter words: THE CAT ATE THE RAT. Lose the first E, and read again in threes: THC ATA TET HER AT. One lost letter ruins everything after it. If you lose three letters in a row, you lose one word, and the rest can still be read.",
        [
          "Write out both",
          "On the exam, write the amino acids before and after the change, and compare them. Do not guess from the name of the mutation.",
        ],
      ],
      "Replaced: maybe one amino acid. Added or lost: everything after it.",
    ),
    section(
      "effects",
      "Good, bad, or neither",
      [
        "Mutations come from mistakes in copying, or from radiation and some chemicals. They are random. A cell does not get a mutation because it needs one.",
        "The effect depends on the environment. Dark fur is an advantage for a mouse on black rock and a danger on pale sand. The allele is the same.",
        sort(
          "What is the likely effect on the protein?",
          "Sort each change.",
          ["Probably none", "Probably large"],
          [
            [
              "A codon for alanine becomes another codon for alanine.",
              0,
              "The protein is the same.",
            ],
            [
              "One base is lost near the start of the gene.",
              1,
              "The reading frame shifts.",
            ],
            ["The third codon becomes a stop codon.", 1, "Almost no protein is made."],
            [
              "A base changes in the middle of an intron.",
              0,
              "It will usually be cut out.",
            ],
          ],
        ),
        "Only a mutation in a cell that leads to eggs or sperm can be passed to children. One in a skin cell ends with that person.",
      ],
      "Random in origin, and judged by the environment.",
    ),
    section(
      "number",
      "Large changes",
      [
        "Nondisjunction can change the number of chromosomes. An extra or missing chromosome changes the amount of many gene products at once, so it usually affects development. Whole extra sets are different. Many plants do well with three or more. Bananas and seedless watermelons have three sets, which is also why they have no seeds: three sets cannot be divided evenly in meiosis.",
        "The structure of a chromosome can change too. A piece can be lost, copied, turned around, or moved to another chromosome.",
      ],
      "More or fewer chromosomes change the dose of many genes.",
    ),
    section(
      "share",
      "How bacteria trade genes",
      [
        "Bacteria do not have sex, but they do trade DNA. A gene for resistance can pass from one kind of bacteria to another in an afternoon.",
        table(
          "Four ways to get new DNA",
          ["Process", "How the DNA arrives"],
          [
            ["Transformation", "picked up from the surroundings"],
            ["Transduction", "carried in by a virus"],
            ["Conjugation", "passed from one cell to another that it touches"],
            ["Transposition", "a piece moves to a new place in the DNA"],
          ],
        ),
        "Viruses can mix as well. If two related strains infect the same cell, their genes can be combined into a new strain. This is one reason why flu vaccines have to be changed.",
      ],
      "Loose DNA, a virus, a bridge, or a jump.",
    ),
  ],
  terms: {
    Mutation: "A change in the sequence of DNA.",
    "Silent mutation": "A change that does not alter the amino acid sequence.",
    "Nonsense mutation": "A change that creates an early stop codon.",
    "Frameshift mutation": "The addition or loss of bases that shifts the reading frame.",
    Transformation: "The uptake of DNA from the surroundings.",
    Transduction: "The transfer of DNA by a virus.",
    Conjugation: "The transfer of DNA between two cells in contact.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Be careful with “in order to”",
      body: "A student writes, “The bacteria mutated in order to survive the antibiotic.”",
      transferQuestion: "What is wrong with this sentence? Rewrite it.",
      feedback:
        "It says that the need caused the mutation. A better version: “Some of the bacteria already had a mutation that made them resistant. When the antibiotic was added, these survived and reproduced.” This is the main idea of Unit 7.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
