import { bank as build, question, stimulus, table, image } from "../../../kit.js";

const gel = stimulus(
  image(
    "gel-lanes",
    "A drawing of a gel with four lanes. The wells are at the top, near the negative end, and the positive end is at the bottom. Lane 1 has three bands: one near the top, one in the middle, and one near the bottom. Lane 2, the mother, has two bands, at levels B and E. Lane 3, the child, has two bands, at levels B and D. Lane 4, the man, has two bands, at levels A and D.",
    "A gel with four lanes. Original drawing by Page One.",
  ),
);
const plates = stimulus(
  table(
    "Bacteria spread on four plates. The plasmid carries a gene for resistance to an antibiotic (data made up for practice)",
    ["Plate", "Plasmid given to the cells", "Antibiotic on the plate", "Growth"],
    [
      ["1", "no", "no", "covered with bacteria"],
      ["2", "no", "yes", "none"],
      ["3", "yes", "no", "covered with bacteria"],
      ["4", "yes", "yes", "28 colonies"],
    ],
  ),
);
const align = stimulus(
  table(
    "Number of differences in the same 100 bases of one gene (data made up for practice)",
    ["Species compared", "Differences"],
    [
      ["A and B", "2"],
      ["A and C", "9"],
      ["B and C", "8"],
    ],
  ),
);

export const bank = build("6.8", [
  question(
    "gel",
    1,
    "easy",
    "In gel electrophoresis, why does DNA move toward the positive end?",
    [
      ["It is made of heavy atoms.", "Mass does not decide the direction."],
      ["It has a negative charge.", null],
      ["It dissolves in the gel.", "The gel is a mesh that the DNA moves through."],
      ["It has a positive charge.", "Like charges would push it away."],
    ],
    "A",
    "The phosphate groups give DNA a negative charge, and opposite charges attract.",
    "Opposites attract.",
  ),
  question(
    "gel",
    2,
    "easy",
    "Which fragment in lane 1 is the smallest?",
    [
      [
        "The one closest to the wells",
        "Large fragments get caught in the mesh and move slowly.",
      ],
      [
        "They are all the same size.",
        "Fragments of the same size would be in the same place.",
      ],
      ["The one in the middle", "Its size is between those of the other two."],
      ["The one farthest from the wells", null],
    ],
    "A",
    "Small fragments slip through the gel more easily, so they travel farther in the same time.",
    "Who gets through a crowd fastest?",
    gel,
  ),
  question(
    "pcr",
    1,
    "easy",
    "What is PCR used for?",
    [
      ["Making many copies of a piece of DNA", null],
      ["Putting a plasmid into a bacterium", "This is transformation."],
      ["Separating DNA by size", "This is gel electrophoresis."],
      ["Cutting a protein into pieces", "PCR works on DNA."],
    ],
    "C",
    "Even a very small sample, such as one hair root, can give enough DNA to study.",
    "Consider a copy machine.",
  ),
  question(
    "pcr",
    1,
    "medium",
    "What are the three steps of one cycle of PCR, in order?",
    [
      [
        "Add primers, heat the DNA, and let polymerase work.",
        "The primers cannot bind until the strands are apart.",
      ],
      [
        "Let polymerase work, let primers bind, and heat the DNA.",
        "This is the order in reverse.",
      ],
      ["Heat the DNA, let primers bind, and let polymerase work.", null],
      ["Heat the DNA, cut it, and join the pieces.", "Nothing is cut or joined in PCR."],
    ],
    "A",
    "Heat separates the strands. Cooling lets primers bind. Then polymerase extends them.",
    "The strands must be apart before anything can bind to them.",
  ),
  question(
    "pcr",
    5,
    "medium",
    "A sample has 10 copies of a DNA fragment. About how many are there after 5 cycles of PCR?",
    [
      ["50", "The number doubles in each cycle. It does not grow by 10."],
      ["160", "This is after 4 cycles."],
      ["100,000", "This would be a tenfold increase in each cycle."],
      ["320", null],
    ],
    "B",
    "10 × 2⁵ = 10 × 32 = 320.",
    "Double 10 five times.",
  ),
  question(
    "gel",
    2,
    "medium",
    "Lanes 2, 3, and 4 hold DNA from a mother, a child, and a man. Could the man be the child’s father?",
    [
      [
        "No, because his bands are not the same as the child’s",
        "A child receives only half of its bands from the father.",
      ],
      ["Yes, because he has the child’s other band", null],
      [
        "No, because the child has a band that the mother does not have",
        "This is the band to look for in the man, and he has it.",
      ],
      ["Yes, because every person shares all bands", "The lanes differ."],
    ],
    "C",
    "The child has one band from the mother. The other must come from the father, and the man has it.",
    "Cross out the band that came from the mother. Does the man have the one that is left?",
    gel,
  ),
  question(
    "bacteria",
    3,
    "medium",
    "What is the purpose of plate 2?",
    [
      ["To show that bacteria can grow without food", "All of the plates contain food."],
      [
        "To show how many bacteria took up the plasmid",
        "No plasmid was given to these cells.",
      ],
      ["To show that the antibiotic kills cells without the plasmid", null],
      ["To show that the plasmid is made of DNA", "This is not being tested."],
    ],
    "A",
    "If nothing grows on plate 2, then the colonies on plate 4 must come from cells that have the resistance gene.",
    "What would you worry about if plate 2 were full of colonies?",
    plates,
  ),
  question(
    "bacteria",
    5,
    "hard",
    "Why are there far fewer colonies on plate 4 than on plate 3?",
    [
      ["Only a few cells took up the plasmid.", null],
      ["Plate 4 had no food.", "Some cells grew there."],
      [
        "The antibiotic helps only a few cells to grow.",
        "An antibiotic does not help cells to grow.",
      ],
      [
        "The plasmid killed most of the cells.",
        "Plate 3 had the plasmid too, and it is covered.",
      ],
    ],
    "C",
    "Plate 3 has no antibiotic, so all of the cells can grow. On plate 4, only the cells that were transformed can.",
    "Which cells can live on each plate?",
    plates,
  ),
  question(
    "read",
    6,
    "hard",
    "Which two species are most closely related, according to the table?",
    [
      ["Species A and species C", "They differ at 9 places."],
      ["Species A and species B", null],
      ["Species B and species C", "They differ at 8 places."],
      ["All three are equally related.", "The numbers of differences are not the same."],
    ],
    "C",
    "A and B differ at only 2 of 100 bases. Fewer differences mean a more recent common ancestor.",
    "Find the smallest number of differences.",
    align,
  ),
  question(
    "bacteria",
    6,
    "hard",
    "A human gene is inserted into bacteria so that they will make a human protein. Scientists use a DNA copy made from the mature mRNA and not the gene as it is in the chromosome. Why?",
    [
      ["The gene in the chromosome has no exons.", "It has exons and introns."],
      ["Bacteria can read only RNA.", "They transcribe DNA, as other cells do."],
      [
        "The mature mRNA has more codons than the gene.",
        "It has less sequence, since the introns are gone.",
      ],
      ["Bacteria cannot remove introns.", null],
    ],
    "A",
    "The introns have already been cut out of the mature mRNA. A DNA copy of it can be read by a bacterium from start to stop.",
    "What would a eukaryotic cell do to the transcript that a bacterium cannot?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "read",
    4,
    "medium",
    "The same gene is sequenced in four species. Compared with species W, species X has 3 different bases, species Y has 11, and species Z has 27. Which conclusion is best supported?",
    [
      ["W is most closely related to X.", null],
      [
        "X and Z are the same species.",
        "X differs from W at 3 bases and Z at 27, so X and Z cannot have the same sequence.",
      ],
      [
        "Y is the ancestor of W.",
        "Counting differences shows how close species are. It does not show which one is an ancestor.",
      ],
      [
        "W is most closely related to Z.",
        "Z has the most differences, so it is the most distant of the three.",
      ],
    ],
    "D",
    "Fewer differences in a shared gene mean a more recent common ancestor.",
    "Look for the smallest number of differences.",
    { bookOnly: true },
  ),
]);
