import { bank as build, question, stimulus, table } from "../../../kit.js";

const virus = stimulus(
  table(
    "Percent of each base in the genetic material of two viruses (data made up for practice)",
    ["Virus", "A", "T", "U", "G", "C"],
    [
      ["1", "31", "31", "0", "19", "19"],
      ["2", "24", "0", "33", "22", "21"],
    ],
  ),
);

export const bank = build("6.1", [
  question(
    "pairing",
    1,
    "easy",
    "In DNA, which base pairs with guanine?",
    [
      ["Adenine", "Adenine pairs with thymine."],
      ["Cytosine", null],
      ["Uracil", "Uracil is found in RNA, where it pairs with adenine."],
      ["Thymine", "Thymine pairs with adenine."],
    ],
    "A",
    "G pairs with C, and A pairs with T.",
    "G and C have three hydrogen bonds between them.",
  ),
  question(
    "pairing",
    1,
    "easy",
    "Which bases have a double ring?",
    [
      ["Cytosine and thymine", "These are pyrimidines, with a single ring."],
      [
        "Cytosine and guanine",
        "These pair with each other. One has a single ring, and one has a double ring.",
      ],
      [
        "Adenine and thymine",
        "These pair with each other, so they cannot both be large.",
      ],
      ["Adenine and guanine", null],
    ],
    "C",
    "A and G are purines. Each has two rings.",
    "Purines are the larger ones. A and G are the only two.",
  ),
  question(
    "store",
    1,
    "easy",
    "Which description fits a typical bacterial chromosome?",
    [
      ["A single circle of DNA", null],
      ["Several linear pieces in a nucleus", "Bacteria have no nucleus."],
      [
        "Linear, and wrapped around histones",
        "This describes the chromosomes of eukaryotes.",
      ],
      ["A strand of protein that carries genes", "Genes are made of nucleic acid."],
    ],
    "B",
    "Prokaryotes usually have one circular chromosome, and they may have small circles called plasmids as well.",
    "Round or in a line? One or many?",
  ),
  question(
    "pairing",
    5,
    "medium",
    "In a sample of double-stranded DNA, 20% of the bases are adenine. What percent are guanine?",
    [
      ["20%", "This is the share of thymine."],
      ["60%", "This is guanine and cytosine together."],
      ["30%", null],
      ["40%", "This is adenine and thymine together."],
    ],
    "A",
    "A is 20%, so T is 20%. That leaves 60% to split evenly between G and C.",
    "Find T first. Then split what is left.",
  ),
  question(
    "store",
    1,
    "medium",
    "What is a plasmid?",
    [
      ["A protein that folds DNA into a chromosome", "This describes a histone."],
      [
        "The part of a chromosome that holds two chromatids together",
        "This is the centromere.",
      ],
      [
        "An organelle that makes DNA",
        "A plasmid is a molecule rather than an organelle.",
      ],
      ["A small circle of DNA apart from the chromosome", null],
    ],
    "A",
    "Plasmids are common in bacteria and are also found in some eukaryotes, such as yeast.",
    "The word is used in genetic engineering for a small ring that carries a gene.",
  ),
  question(
    "why",
    6,
    "medium",
    "What type of nucleic acid does virus 2 most likely have?",
    [
      ["Double-stranded DNA", "It has uracil, so it is not DNA."],
      ["Single-stranded RNA", null],
      ["Single-stranded DNA", "DNA has thymine rather than uracil."],
      [
        "Double-stranded RNA, all paired",
        "A and U would then be equal, and so would G and C.",
      ],
    ],
    "C",
    "Uracil shows that it is RNA. The amounts of A and U are not equal, so the bases are not paired.",
    "First look for T or U. Then ask whether the partners are equal.",
    virus,
  ),
  question(
    "why",
    2,
    "medium",
    "Which feature of virus 1 suggests that its DNA is double-stranded?",
    [
      [
        "It has no uracil.",
        "This shows that it is DNA, but single-stranded DNA has no uracil either.",
      ],
      ["It has four types of bases.", "So do all of the others."],
      ["It has equal amounts of A and T, and of G and C.", null],
      [
        "It has more A than G, and more T than C, by a wide margin.",
        "The ratio of A to G can vary in any type of DNA.",
      ],
    ],
    "A",
    "If every A is across from a T, and every G is across from a C, their amounts must match.",
    "What does pairing do to the numbers?",
    virus,
  ),
  question(
    "why",
    1,
    "hard",
    "Why does the pairing of a large base with a small one matter for DNA?",
    [
      ["It keeps the two strands the same distance apart.", null],
      [
        "It makes the molecule able to leave the nucleus.",
        "DNA in a eukaryote remains in the nucleus.",
      ],
      [
        "It gives the molecule its negative charge.",
        "The charge comes from the phosphate groups.",
      ],
      [
        "It lets each strand hold a different set of genes.",
        "The strands are complementary, so each fixes what is on the other.",
      ],
    ],
    "B",
    "A purine with a pyrimidine is always three rings across. Two purines would bulge, and two pyrimidines would not reach.",
    "Count the rings across each rung of the ladder.",
  ),
  question(
    "store",
    6,
    "hard",
    "A human cell has about two meters of DNA in a nucleus a few millionths of a meter across. Which change would most directly cause a problem with this?",
    [
      [
        "A drug that blocks ribosomes",
        "This would stop the making of protein but would not loosen DNA at once.",
      ],
      ["A drug that keeps DNA from binding to histones", null],
      [
        "A lack of glucose outside the cell",
        "This would affect the supply of energy first.",
      ],
      [
        "The loss of the plasma membrane’s cholesterol",
        "This affects how fluid the membrane is.",
      ],
    ],
    "A",
    "DNA is wound around histones, which lets it be packed tightly. Without them, the DNA could not be folded into such a small space.",
    "What do eukaryotes use to pack their DNA?",
  ),
  question(
    "pairing",
    6,
    "hard",
    "DNA from two species is heated until the strands separate. The DNA of species 1 separates at 85 °C, and that of species 2 separates at 92 °C. Which of the following claims is best supported?",
    [
      [
        "Species 2 has more genes.",
        "The number of genes does not decide how tightly the strands are held.",
      ],
      ["Species 1 has RNA in place of some of its DNA.", "Both samples are DNA."],
      [
        "Species 2 has a higher share of A and T.",
        "A and T have only two hydrogen bonds, so they separate more easily.",
      ],
      ["Species 2 has a higher share of G and C.", null],
    ],
    "C",
    "G and C are joined by three hydrogen bonds, and A and T by two. More G–C pairs take more heat to pull apart.",
    "Which pair is harder to separate?",
  ),
]);
