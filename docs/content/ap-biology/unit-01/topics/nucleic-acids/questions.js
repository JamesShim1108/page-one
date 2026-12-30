import { bank as build, question, stimulus, table } from "../../../kit.js";

const bases = stimulus(
  table(
    "Bases in three samples of nucleic acid, in percent (data made up for practice)",
    ["Sample", "A", "T", "U", "G", "C"],
    [
      ["1", "28", "28", "0", "22", "22"],
      ["2", "31", "0", "19", "27", "23"],
      ["3", "35", "24", "0", "18", "23"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "nucleotides",
    1,
    "easy",
    "Which three parts make up a nucleotide?",
    [
      ["A sugar, a fatty acid, and a base", "Fatty acids are part of lipids."],
      [
        "An amine group, a carboxyl group, and an R group",
        "These are parts of an amino acid.",
      ],
      ["A sugar, a phosphate, and a base", null],
      ["Glycerol, a phosphate, and two tails", "These are the parts of a phospholipid."],
    ],
    "A",
    "Every nucleotide has a five-carbon sugar, a phosphate group, and a nitrogenous base.",
    "Identify the phosphate and the base.",
  ),
  question(
    "direction",
    2,
    "easy",
    "In a diagram of DNA, what holds the two strands to each other?",
    [
      ["Hydrogen bonds between the bases", null],
      [
        "Covalent bonds between the sugars",
        "Covalent bonds hold each single strand together.",
      ],
      ["Peptide bonds between the bases", "Peptide bonds are found in proteins."],
      [
        "Ionic bonds between the phosphates",
        "The phosphates are all negative, so they repel each other.",
      ],
    ],
    "B",
    "The bases of one strand form hydrogen bonds with the bases of the other.",
    "Along a strand, the bonds are covalent. Across the strands, they are hydrogen bonds.",
  ),
  question(
    "nucleotides",
    1,
    "easy",
    "A nucleic acid contains ribose and uracil. What is it?",
    [
      ["DNA with two strands", "DNA has deoxyribose and thymine."],
      ["DNA with one strand", "The sugar and the base indicate that it is not DNA."],
      ["A polypeptide", "Polypeptides have no sugar and no bases."],
      ["RNA", null],
    ],
    "B",
    "Ribose and uracil are both features of RNA.",
    "The number of strands is a clue. The sugar and the base are proof.",
  ),
  question(
    "pairing",
    2,
    "medium",
    "One strand of DNA reads 5′-GATTC-3′. What is the complementary strand, written from 5′ to 3′?",
    [
      ["5′-CTAAG-3′", "These bases pair, but the direction was not turned around."],
      ["5′-GAATC-3′", null],
      ["5′-GATTC-3′", "This is the same strand rather than its partner."],
      [
        "5′-CUAAG-3′",
        "DNA has T rather than U, and the direction was not turned around.",
      ],
    ],
    "A",
    "Pairing gives 3′-CTAAG-5′. Read from the 5′ end, it is 5′-GAATC-3′.",
    "Mark the ends before you write the bases.",
  ),
  question(
    "pairing",
    5,
    "medium",
    "A sample of double-stranded DNA is 18% cytosine. What percent of its bases are adenine?",
    [
      ["18%", "This is the percent of guanine, which pairs with cytosine."],
      ["36%", "This is guanine and cytosine together."],
      ["32%", null],
      ["64%", "This is adenine and thymine together."],
    ],
    "D",
    "G is also 18%, so G and C make 36%. The other 64% is split between A and T, so A is 32%.",
    "Pair first, subtract from 100, and then divide by 2.",
  ),
  question(
    "nucleotides",
    4,
    "medium",
    "Based on the table, which sample is most likely double-stranded DNA?",
    [
      [
        "Sample 2, because it has four bases",
        "All three samples have four bases, and sample 2 has U.",
      ],
      [
        "Sample 3, because it has T and no U",
        "This shows that it is DNA, but A and T are not equal.",
      ],
      [
        "Samples 2 and 3, because their bases add up to 100%",
        "Every sample adds up to 100%.",
      ],
      ["Sample 1, because A equals T and G equals C", null],
    ],
    "B",
    "T instead of U means DNA, and equal pairs mean two strands.",
    "Check two things: which bases there are, and whether the partners are equal.",
    bases,
  ),
  question(
    "direction",
    6,
    "hard",
    "A cell is copying DNA. A drug removes the hydroxyl group from the 3′ end of the growing strand. What is the most likely result?",
    [
      ["No more nucleotides can be added to that growing strand.", null],
      [
        "Nucleotides will be added to the 5′ end instead.",
        "Nucleotides are added only at the 3′ end.",
      ],
      ["The strand will pair with RNA bases only.", "The bases have not changed."],
      [
        "The two strands of DNA will become parallel.",
        "The direction of the strands does not depend on this group.",
      ],
    ],
    "B",
    "The next nucleotide bonds to the 3′ hydroxyl group, so without it the strand stops growing.",
    "The cell cannot simply switch to the other end.",
  ),
  question(
    "pairing",
    6,
    "hard",
    "DNA from species X separates into single strands at a higher temperature than DNA of the same length from species Y. G–C pairs have three hydrogen bonds, and A–T pairs have two. Which of the following claims is best supported?",
    [
      [
        "The DNA of species X has a higher share of A–T pairs.",
        "A–T pairs have fewer hydrogen bonds, so the strands would separate at a lower temperature.",
      ],
      [
        "The DNA of species X has stronger covalent bonds.",
        "Separating the strands does not break covalent bonds.",
      ],
      ["The DNA of species X has a higher share of G–C pairs.", null],
      ["The DNA of species X has uracil in place of thymine.", "DNA contains thymine."],
    ],
    "A",
    "More G–C pairs mean more hydrogen bonds between the strands, so more heat is needed to separate them.",
    "More bonds to break means more heat.",
  ),
]);
