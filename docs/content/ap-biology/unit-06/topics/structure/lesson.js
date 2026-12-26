import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "Four bases, two pairing rules, and enough thread in one cell to stretch taller than you are.",
  minutes: 7,
  learningGoals: [
    "6.1.A Describe the structures involved in passing hereditary information from one generation to the next.",
    "6.1.B Describe the characteristics of DNA that allow it to be used as hereditary material.",
  ],
  bigIdea:
    "Because each base has only one partner, either strand of DNA is enough to rebuild the other.",
  context:
    "Unit 1 showed you how a strand is built. Unit 5 showed you how chromosomes are passed on. This unit is about what the DNA does in between.",
  sections: [
    section(
      "store",
      "Where cells keep it",
      [
        "Nearly all living things store their genetic information in DNA. Some viruses use RNA. How it is packed depends on the kind of cell.",
        table(
          "Two ways to keep DNA",
          ["Feature", "Prokaryotes", "Eukaryotes"],
          [
            ["Chromosome", "usually one circle", "several, in lines"],
            ["Packing", "folded, with few histones or none", "wound around histones"],
            ["Place", "in the cytoplasm", "in the nucleus"],
            ["Plasmids", "common", "in some, such as yeast"],
          ],
        ),
        "One of your cells holds about two meters of DNA in a nucleus far too small to see. It fits because it is wound around proteins called histones, like thread around spools. A plasmid is a small circle of DNA apart from the chromosome. It will be very useful in the last lesson of this unit.",
      ],
      "Circles in prokaryotes, and lines on histones in eukaryotes.",
    ),
    section(
      "pairing",
      "Who pairs with whom",
      [
        "Adenine and guanine have two rings. They are purines. Cytosine, thymine, and uracil have one ring. They are pyrimidines. A large base always pairs with a small one: A with T (or U in RNA), and G with C.",
        sort(
          "One ring or two?",
          "Sort the bases.",
          ["Two rings (purine)", "One ring (pyrimidine)"],
          [
            ["Adenine", 0, "A and G are the purines."],
            ["Uracil", 1, "It takes the place of thymine in RNA."],
            ["Guanine", 0, "It pairs with cytosine, which is small."],
            ["Thymine", 1, "It pairs with adenine, which is large."],
            ["Cytosine", 1, "It pairs with guanine."],
          ],
        ),
        "This gives you an easy calculation. If 20% of the bases are A, then 20% are T. The other 60% must be half G and half C, so 30% each.",
      ],
      "Large with small: A–T and G–C.",
    ),
    section(
      "why",
      "Why it makes a good record",
      [
        "DNA has to do two things: keep the message safe, and be easy to copy. Its strong backbone does the first. Its weak hydrogen bonds do the second, because the strands can be pulled apart without breaking either one.",
        table(
          "Bases in the genetic material of two viruses (made up for practice)",
          ["Virus", "A", "T", "U", "G", "C"],
          [
            ["1", "31%", "31%", "0", "19%", "19%"],
            ["2", "24%", "0", "33%", "22%", "21%"],
          ],
        ),
        "Read the table like a detective. Virus 1 has T, so it has DNA. A equals T, and G equals C, so the DNA has two strands. Virus 2 has U, so it has RNA. A does not equal U, so the RNA has only one strand.",
      ],
      "T or U tells you which. Equal amounts tell you how many strands.",
    ),
  ],
  terms: {
    Histone: "A protein that DNA winds around in eukaryotic cells.",
    Plasmid: "A small circular DNA molecule apart from the chromosome.",
    Purine: "A base with two rings: adenine or guanine.",
    Pyrimidine: "A base with one ring: cytosine, thymine, or uracil.",
  },
  connections: [
    {
      type: "Look back",
      title: "One rule for all of life",
      body: "A pairs with T and G pairs with C in bacteria, in mushrooms, and in you.",
      transferQuestion: "What does this suggest about the history of life?",
      feedback:
        "It suggests that all living things inherited the same system from a common ancestor. If life had begun many times, you might expect some living things to use different rules.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
