import { bank as build, question, stimulus, table } from "../../../kit.js";

const length = stimulus(
  table(
    "RNA made from one gene in two kinds of cells of the same animal (data made up for practice)",
    ["Cell", "First transcript (bases)", "Mature mRNA (bases)"],
    [
      ["Muscle", "9,000", "2,100"],
      ["Nerve", "9,000", "2,700"],
    ],
  ),
);

export const bank = build("6.3", [
  question(
    "kinds",
    1,
    "easy",
    "Which RNA carries the instructions for a protein from the nucleus to a ribosome?",
    [
      ["tRNA", "This carries amino acids."],
      ["mRNA", null],
      ["rRNA", "This is part of the ribosome itself."],
      ["A primer", "This starts the copying of DNA."],
    ],
    "A",
    "The m stands for messenger. It carries a copy of the message in the gene.",
    "Which one is the messenger?",
  ),
  question(
    "reading",
    1,
    "easy",
    "Part of a template strand of DNA reads 3′–TACGGA–5′. What is the mRNA?",
    [
      ["5′–TACGGA–3′", "This is a copy of the template. Use the partner of each base."],
      ["5′–UACGGA–3′", "Pair each base. Do not just change T to U."],
      ["5′–ATGCCT–3′", "RNA has U in place of T."],
      ["5′–AUGCCU–3′", null],
    ],
    "A",
    "T pairs with A, A with U, C with G, and G with C.",
    "Go base by base, and use U across from A.",
  ),
  question(
    "processing",
    1,
    "easy",
    "What is removed from an mRNA transcript before it leaves the nucleus of a eukaryotic cell?",
    [
      ["Introns", null],
      ["The start codon", "The ribosome will need this."],
      ["The poly-A tail", "This is added rather than removed."],
      ["Exons", "Exons are kept and expressed."],
    ],
    "C",
    "Introns are cut out, and exons are joined together.",
    "Exons are expressed. What about the others?",
  ),
  question(
    "processing",
    1,
    "medium",
    "What do the GTP cap and the poly-A tail do?",
    [
      [
        "They code for the first and last amino acids.",
        "They are not part of the code for the protein.",
      ],
      [
        "They mark where introns begin and end.",
        "The introns are within the transcript rather than at its ends.",
      ],
      ["They help the ribosome find the mRNA and help the mRNA last.", null],
      ["They change the mRNA back into DNA.", "This takes reverse transcriptase."],
    ],
    "A",
    "The cap helps the ribosome to recognize the mRNA, and the tail makes it more stable.",
    "One is for being recognized, and one is for lasting longer.",
  ),
  question(
    "processing",
    6,
    "medium",
    "Humans have about 20,000 genes for proteins but make many more types of proteins than that. What helps to explain this?",
    [
      ["Each gene is copied several times in S phase.", "DNA is copied once."],
      ["Each codon stands for several amino acids.", "A codon stands for only one."],
      ["Ribosomes change the order of the codons.", "The codons are read in order."],
      ["Exons can be joined in different ways.", null],
    ],
    "C",
    "In alternative splicing, one transcript can give several mature mRNAs, each with a different set of exons.",
    "How could one transcript be cut and joined into more than one message?",
  ),
  question(
    "reading",
    1,
    "medium",
    "Which of the following statements about RNA polymerase is correct?",
    [
      [
        "It reads the template 5′ to 3′.",
        "The two strands run in opposite directions, so it reads the template the other way.",
      ],
      ["It builds RNA in the 5′ to 3′ direction.", null],
      [
        "It copies both strands of a gene at once.",
        "For any one gene, a single strand is the template.",
      ],
      [
        "It needs an RNA primer to begin.",
        "DNA polymerase does. RNA polymerase can start by itself.",
      ],
    ],
    "C",
    "It reads the template 3′ to 5′ and builds the RNA 5′ to 3′.",
    "All nucleic acids are built in the same direction.",
  ),
  question(
    "kinds",
    2,
    "medium",
    "A tRNA has the anticodon 3′–UAC–5′. Which codon does it bind to?",
    [
      ["5′–UAC–3′", "This is the same sequence and would not pair."],
      ["5′–ATG–3′", "mRNA has U in place of T."],
      ["5′–AUG–3′", null],
      ["5′–TAC–3′", "This is DNA."],
    ],
    "A",
    "U pairs with A, A with U, and C with G. AUG is the start codon.",
    "Pair each base of the anticodon, one at a time.",
  ),
  question(
    "processing",
    5,
    "hard",
    "Which of the following conclusions is best supported by the table?",
    [
      ["The two cells keep different sets of exons.", null],
      [
        "Muscle cells have a shorter gene than nerve cells do.",
        "The gene has the same length in both.",
      ],
      [
        "The gene has no introns.",
        "The mature mRNA is much shorter than the first transcript.",
      ],
      [
        "Nerve cells do not remove introns.",
        "Their mRNA is also shorter than the first transcript.",
      ],
    ],
    "B",
    "Both cells start with the same transcript of 9,000 bases, and they end with mRNAs of different lengths. This is alternative splicing.",
    "What is the same in the two rows? What is different?",
    length,
  ),
  question(
    "kinds",
    6,
    "hard",
    "A mutation changes the shape of an rRNA, so that it no longer fits with ribosomal proteins. Which process fails first?",
    [
      ["Transcription", "This uses RNA polymerase rather than ribosomes."],
      ["Translation", null],
      [
        "The splicing of introns",
        "This occurs in the nucleus, before any ribosome is needed.",
      ],
      ["DNA replication", "This does not use ribosomes directly."],
    ],
    "C",
    "rRNA is a working part of the ribosome. Without ribosomes that work, mRNA cannot be translated.",
    "What is rRNA a part of?",
  ),
  question(
    "processing",
    6,
    "hard",
    "A mutation makes a cell unable to recognize the end of one intron. What is the most likely result?",
    [
      ["The gene is no longer transcribed.", "Splicing comes after transcription."],
      ["The mRNA is made of DNA.", "Splicing does not change the type of nucleic acid."],
      [
        "Nothing, because introns have no effect on proteins.",
        "Introns do not matter only when they are removed.",
      ],
      ["The mRNA has extra bases, and the protein is changed.", null],
    ],
    "A",
    "The intron may remain in the mRNA. The ribosome would read it as if it were part of the message.",
    "What will the ribosome do with a piece that should not be there?",
  ),
]);
