import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How nucleotide sequence stores information, and how the directionality of nucleic acids is read.",
  minutes: 9,
  learningGoals: ["1.6.A Describe the structure and function of DNA and RNA."],
  bigIdea:
    "The order of the bases is the message. Everything else about DNA protects the message or helps to copy it.",
  context:
    "Units 5 and 6 are about how this message is passed on and used. They will go more easily if you know the two ends of a strand now.",
  sections: [
    section(
      "nucleotides",
      "One nucleotide has three parts.",
      [
        "Each nucleotide has a sugar with five carbons, a phosphate group, and a nitrogenous base. The sugar and phosphate are the same in every nucleotide of a strand. Only the base changes, so the order of the bases carries the information.",
        table(
          "DNA and RNA",
          ["Feature", "DNA", "RNA"],
          [
            ["Sugar", "Deoxyribose", "Ribose"],
            ["Bases", "A, T, G, C", "A, U, G, C"],
            ["Strands", "Usually two", "Usually one"],
            ["Main job", "Stores information", "Carries and uses it"],
          ],
        ),
        [
          "Not on the exam",
          "You do not need to memorize the molecular structure of the bases or of any one nucleotide.",
        ],
      ],
      "Sugar, phosphate, base. The order of the bases is the message.",
    ),
    section(
      "direction",
      "A strand has a front and a back.",
      [
        "The two ends of a strand are different. One ends in a phosphate and is called the 5′ end (say “five prime”). The other ends in a hydroxyl group (OH) and is called the 3′ end. New nucleotides are added only at the 3′ end.",
        image(
          "dna-strands",
          "Two strands of DNA side by side. The left strand runs from 5 prime at the top to 3 prime at the bottom, and the right strand runs the other way. A pairs with T with two dashed lines, and G pairs with C with three.",
          "The two strands are antiparallel. Dashed lines are hydrogen bonds.",
          [
            "Read the right strand from its 5′ end. What does it say?",
            "5′-TGCT-3′. Its 5′ end is at the bottom right, so start there and read up. The left strand is 5′-AGCA-3′, read down.",
          ],
        ),
        "In DNA, two strands lie side by side and run in opposite directions. They are antiparallel. Covalent bonds hold each strand together, and hydrogen bonds between the bases hold the two strands to each other.",
      ],
      "Grow at the 3′ end. The two strands run in opposite directions.",
    ),
    section(
      "pairing",
      "Write the partner strand.",
      [
        "A pairs with T, and G pairs with C. In RNA, A pairs with U. So if you know one strand, you know the other.",
        order(
          "Write the partner of 5′-ATGC-3′",
          "Put the steps in order.",
          [
            "Mark the ends of the partner in the opposite direction: 3′ and 5′",
            "Pair each base: T, A, C, G",
            "Read the result as 3′-TACG-5′",
            "Turn it around to write it from 5′: 5′-GCAT-3′",
          ],
          "Mark the ends first. The most common mistake is to write both strands from 5′ to 3′ without turning one around.",
        ),
        sort(
          "Covalent bond or hydrogen bond?",
          "Which kind of bond does each fact describe?",
          ["Covalent", "Hydrogen"],
          [
            [
              "Joins one nucleotide to the next along a strand",
              0,
              "The backbone is strong and does not come apart easily.",
            ],
            [
              "Holds A to T across the two strands",
              1,
              "The bases are held by weak bonds.",
            ],
            [
              "Breaks when DNA is gently heated and the strands separate",
              1,
              "The strands stay whole, so the backbone did not break.",
            ],
            [
              "Forms when a nucleotide is added to the 3′ end",
              0,
              "This is dehydration synthesis.",
            ],
          ],
        ),
        "Weak bonds between the strands are useful. The cell can open the DNA to copy it without breaking the message.",
      ],
      "A with T (or U), G with C, and turn the partner around.",
    ),
  ],
  terms: {
    Nucleotide:
      "The monomer of nucleic acids: a five-carbon sugar, a phosphate, and a nitrogenous base.",
    "Nitrogenous base": "The part of a nucleotide that differs: A, T, G, C, or U.",
    "5′ end": "The end of a strand with a free phosphate group.",
    "3′ end":
      "The end of a strand with a free hydroxyl group. New nucleotides are added here.",
    Antiparallel:
      "Side by side and running in opposite directions, as the two strands of DNA do.",
    "Base pairing": "A with T, or with U in RNA, and G with C, held by hydrogen bonds.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Counting bases",
      body: "In double-stranded DNA, every A has a T and every G has a C. So the amounts of A and T are equal, and so are the amounts of G and C. This does not have to hold for RNA, because it usually has one strand.",
      transferQuestion: "A double-stranded DNA sample is 30% A. What percent is G?",
      feedback:
        "T is also 30%, so A and T make 60%. The other 40% is split evenly between G and C, so G is 20%.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
