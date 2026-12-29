import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.8", {
  summary:
    "Copy it, sort it by size, read it, or slip it into a bacterium. Four tools, and how to read their results.",
  minutes: 9,
  learningGoals: [
    "6.8.A Explain the use of genetic engineering techniques in analyzing or manipulating DNA.",
  ],
  bigIdea:
    "Each tool uses something that you already know about DNA: its charge, its pairing, or its shared code.",
  context:
    "The exam will not ask you for lab recipes. It will show you a gel or a set of plates and ask what they mean.",
  sections: [
    section(
      "pcr",
      "Copy it: PCR",
      [
        "PCR makes millions of copies of one piece of DNA in a few hours. It is replication in a tube, with heat in place of helicase.",
        order(
          "One cycle of PCR",
          "Put the steps in order.",
          [
            "Heat separates the two strands.",
            "The mixture cools, and primers bind to the ends of the target.",
            "DNA polymerase builds the new strands.",
          ],
          "Then it starts again. Each cycle doubles the DNA, so n cycles multiply it by 2ⁿ.",
        ),
        "Ten copies become 20, then 40, and after 5 cycles, 320. After 30 cycles, one copy has become about a billion.",
      ],
      "Separate, bind, build, and double.",
    ),
    section(
      "gel",
      "Sort it: gel electrophoresis",
      [
        image(
          "gel-lanes",
          "A drawing of a gel with four lanes. The wells are at the top, near the negative end, and the positive end is at the bottom. Lane 1 has three bands: one near the top, one in the middle, and one near the bottom. Lane 2, the mother, has two bands, at levels B and E. Lane 3, the child, has two bands, at levels B and D. Lane 4, the man, has two bands, at levels A and D.",
          "A gel with four lanes. Original drawing by Page One.",
          [
            "Could the man be the father?",
            "Yes. The child’s band at B matches the mother. The one at D must have come from the father, and the man has a band at D.",
          ],
        ),
        "DNA has a negative charge, so it moves toward the positive end. The gel is a mesh. Small pieces slip through quickly, and large ones lag behind. The band farthest from the wells is the smallest piece.",
        [
          "Do not say “heaviest at the bottom”",
          "It is the other way around. The large pieces stay near the wells.",
        ],
      ],
      "Toward the positive end, and small pieces go farthest.",
    ),
    section(
      "bacteria",
      "Move it: transformation",
      [
        "To make bacteria produce a human protein, put the gene into a plasmid, and get the bacteria to take it up. Few of them will. So the plasmid also carries a gene for resistance to an antibiotic. Spread the cells on a plate with that antibiotic, and only the ones with the plasmid will grow.",
        table(
          "Four plates (made up for practice)",
          ["Plasmid", "Antibiotic", "Growth", "What it shows"],
          [
            ["no", "no", "covered", "the cells are alive"],
            ["no", "yes", "none", "the antibiotic works"],
            ["yes", "no", "covered", "the treatment did not kill the cells"],
            ["yes", "yes", "28 colonies", "a few cells took up the plasmid"],
          ],
        ),
        "One more detail. Bacteria cannot cut out introns. So scientists start with the mature mRNA from human cells and use reverse transcriptase to make DNA from it. That DNA has no introns.",
      ],
      "Every plate answers a question. Know which one.",
    ),
    section(
      "read",
      "Read it: sequencing",
      [
        "Sequencing gives the order of the bases. Compare the same gene in several species, and count the differences. The fewer there are, the more closely the species are related. Compare DNA from a crime scene with that of a suspect, and you can rule someone out with great confidence.",
        sort(
          "Which tool would you use?",
          "Choose the best tool for each job.",
          ["PCR", "Gel electrophoresis", "Transformation", "Sequencing"],
          [
            [
              "You have a trace of DNA and need much more of it.",
              0,
              "It copies the target many times.",
            ],
            [
              "You want to see how large your fragments are.",
              1,
              "It separates DNA by size.",
            ],
            ["You want bacteria to make a protein.", 2, "They need to take up the gene."],
            [
              "You want to know which base has changed.",
              3,
              "Only the order of the bases will tell you.",
            ],
          ],
        ),
      ],
      "Fewer differences mean a closer relationship.",
    ),
  ],
  terms: {
    PCR: "A method that makes many copies of a piece of DNA (polymerase chain reaction).",
    "Gel electrophoresis":
      "A method that separates DNA fragments by size, using an electric field.",
    "Bacterial transformation": "The introduction of foreign DNA into bacterial cells.",
    "DNA sequencing": "A method that finds the order of the bases in DNA.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain a plate that went wrong",
      body: "On the plate with the antibiotic and no plasmid, the bacteria have covered everything.",
      transferQuestion: "What does this tell you about the experiment?",
      feedback:
        "The antibiotic did not kill cells that had no plasmid. It may have been old, or the bacteria may already have been resistant. So the colonies on the fourth plate prove nothing: you cannot tell which cells took up the plasmid.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
