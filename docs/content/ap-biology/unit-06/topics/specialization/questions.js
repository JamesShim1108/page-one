import { bank as build, question, stimulus, table } from "../../../kit.js";

const cells = stimulus(
  table(
    "Amount of mRNA from three genes in three kinds of cells of one person (data made up for practice)",
    ["Gene", "Cells that become red blood cells", "Pancreas cells", "Nerve cells"],
    [
      ["1", "high", "none", "none"],
      ["2", "none", "high", "none"],
      ["3", "high", "high", "high"],
    ],
  ),
);

export const bank = build("6.6", [
  question(
    "same",
    1,
    "easy",
    "Why do a nerve cell and a skin cell from the same person differ so greatly in structure?",
    [
      [
        "They have different genes.",
        "Both came from one fertilized egg and have the same DNA.",
      ],
      ["They express different genes.", null],
      ["They use different genetic codes.", "All of the cells use the same code."],
      ["They have different numbers of chromosomes.", "Both have 46."],
    ],
    "D",
    "Each type of cell turns on its own set of genes, and so makes its own set of proteins.",
    "The DNA is the same. What is done with it is not.",
  ),
  question(
    "factors",
    1,
    "easy",
    "What is a transcription factor?",
    [
      ["A short piece of RNA that starts DNA replication", "This is a primer."],
      ["A sequence of DNA where transcription begins", "This is a promoter."],
      ["An enzyme that joins exons", "Splicing comes after transcription."],
      ["A protein that binds DNA and affects transcription", null],
    ],
    "A",
    "Transcription factors bind to promoters or enhancers and help or hinder RNA polymerase.",
    "It is a protein, and its name says which process it affects.",
  ),
  question(
    "factors",
    1,
    "easy",
    "Where can an enhancer be found?",
    [
      ["Before or after the gene, and even far away", null],
      [
        "Only directly adjacent to the start codon of a gene",
        "It can be a long way from the gene.",
      ],
      ["On the tRNA", "It is not RNA."],
      ["Only inside the ribosome", "An enhancer is a stretch of DNA."],
    ],
    "C",
    "DNA can bend, so that proteins bound to a distant enhancer touch the proteins at the promoter.",
    "DNA is flexible. What does this allow?",
  ),
  question(
    "small",
    1,
    "medium",
    "A small RNA pairs with an mRNA in the cytoplasm. What is the most likely effect?",
    [
      ["More of the protein is made.", "The mRNA is blocked rather than helped."],
      ["The gene is copied.", "The DNA is not involved."],
      ["The mRNA is not translated.", null],
      ["The mRNA becomes DNA.", "This would take reverse transcriptase."],
    ],
    "B",
    "Some small RNAs block an mRNA or cause it to be broken down. The gene was transcribed, but no protein is made.",
    "Can a ribosome read an mRNA that is already paired with something?",
  ),
  question(
    "same",
    4,
    "medium",
    "Which gene in the table is most likely to code for an enzyme of glycolysis?",
    [
      ["Gene 1", "This is on only in one type of cell."],
      ["Gene 2", "This is on only in one type of cell."],
      ["None of them", "One gene is expressed in all three."],
      ["Gene 3", null],
    ],
    "A",
    "All cells carry out glycolysis, so its enzymes are needed everywhere. Gene 3 is high in all three.",
    "Which cells need to break down glucose?",
    cells,
  ),
  question(
    "factors",
    6,
    "medium",
    "What best explains why gene 1 is expressed only in the red blood cell precursors?",
    [
      ["Only these cells have gene 1.", "All of the cells have the same genes."],
      ["Only these cells have the right transcription factors.", null],
      [
        "The other cells have no RNA polymerase to transcribe it.",
        "They express gene 3, so they do.",
      ],
      ["Gene 1 has no promoter.", "It could not then be transcribed anywhere."],
    ],
    "C",
    "The gene is in all of the cells. It is turned on where the proteins that bind to its promoter and enhancers are present.",
    "If the gene is there in every cell, what is not?",
    cells,
  ),
  question(
    "same",
    1,
    "medium",
    "In a developing embryo, one transcription factor turns on the gene for a second one, which turns on a third. What does this make possible?",
    [
      [
        "Each cell loses the genes that it will not need.",
        "Genes are kept, even when they are not used.",
      ],
      ["All genes are turned on at the same time.", "The chain sets up a sequence."],
      ["Genes are turned on one after another, in order.", null],
      [
        "The cells stop dividing at once.",
        "The cascade described turns genes on; nothing indicates that division stops.",
      ],
    ],
    "A",
    "A chain of transcription factors lets development go step by step.",
    "Consider falling dominoes.",
  ),
  question(
    "factors",
    6,
    "hard",
    "A gene is normally expressed in the limbs and in the jaw of a fish. A mutation removes one enhancer, and the gene is no longer expressed in the limbs, though it is still expressed in the jaw. What does this demonstrate?",
    [
      ["Different enhancers control the gene in different places.", null],
      [
        "The cells of the jaw have a second copy of the gene.",
        "One gene can have several enhancers.",
      ],
      ["The gene’s codons have changed.", "The protein is still made in the jaw."],
      [
        "The promoter has been lost.",
        "Without a promoter, the gene would be off in both.",
      ],
    ],
    "B",
    "The lost enhancer was the one used in the limbs. The jaw uses another.",
    "What was lost in one place and kept in the other?",
  ),
  question(
    "small",
    6,
    "hard",
    "Researchers add a small RNA that matches the mRNA of gene G. They then measure both the mRNA and the protein. Which result would show that the small RNA blocks translation without destroying the mRNA?",
    [
      ["Less mRNA and less protein", "This would suggest that the mRNA is destroyed."],
      ["The same amount of mRNA and less protein", null],
      ["More mRNA and more protein", "This would be an increase in expression."],
      [
        "Less of the mRNA and the same amount of protein",
        "This does not fit with a block on translation.",
      ],
    ],
    "C",
    "If the message is still there but the protein is not made, the block comes at translation.",
    "Which of the two should change, and which should stay?",
  ),
  question(
    "same",
    6,
    "hard",
    "The nucleus of a frog’s intestinal cell is transferred into an egg whose own nucleus has been removed. The egg grows into a tadpole. What does this demonstrate?",
    [
      ["The intestinal cell had lost most of its genes.", "A tadpole needs all of them."],
      [
        "Eggs have no effect on which genes are expressed.",
        "The egg’s cytoplasm changed what the nucleus did.",
      ],
      [
        "The genes of the frog were changed by the move to an egg.",
        "A normal tadpole suggests that they were not.",
      ],
      ["A specialized cell still has a full set of genes.", null],
    ],
    "A",
    "The nucleus had everything needed for a whole animal. Genes had been switched off rather than discarded.",
    "What would a tadpole need that an intestinal cell does not use?",
  ),
]);
