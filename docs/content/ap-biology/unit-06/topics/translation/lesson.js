import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "Three letters at a time, a ribosome turns a message into a protein. Nearly every living thing on Earth reads the message in the same way.",
  minutes: 9,
  learningGoals: [
    "6.4.A Explain how the phenotype of an organism is determined by its genotype.",
  ],
  bigIdea:
    "The order of the codons sets the order of the amino acids, which sets the shape of the protein, which sets what the cell can do.",
  context:
    "The message has reached a ribosome. This is the step where a sequence becomes something that can do work.",
  sections: [
    section(
      "code",
      "Reading the code",
      [
        "The ribosome reads mRNA from the 5′ end, three bases at a time. Each triplet is a codon. There are 64 codons and only 20 amino acids, so many amino acids have more than one. No codon stands for two amino acids.",
        table(
          "A few codons (the exam gives you the full chart)",
          ["Codon", "Amino acid"],
          [
            ["AUG", "Met, and also “start”"],
            ["GCU, GCC, GCA, GCG", "Ala"],
            ["UUU, UUC", "Phe"],
            ["AAA, AAG", "Lys"],
            ["UAA, UAG, UGA", "stop"],
          ],
        ),
        [
          "Use the mRNA",
          "The chart lists codons of mRNA. If a question gives you DNA, write the mRNA first.",
        ],
        "The code is nearly the same in bacteria, plants, and people. This is why a bacterium can make human insulin from a human gene. It is also some of the best evidence that all life shares an ancestor.",
      ],
      "Triplets of mRNA, read from the 5′ end.",
    ),
    section(
      "steps",
      "On the ribosome",
      [
        order(
          "One round of translation",
          "Put the events in order.",
          [
            "The ribosome binds to the mRNA at the start codon.",
            "A tRNA with the matching anticodon brings an amino acid.",
            "The amino acid is added to the growing chain.",
            "The ribosome moves on to the next codon.",
            "It reaches a stop codon, and the chain is released.",
          ],
          "Start, grow, and stop. The middle three steps repeat for every codon.",
        ),
        "Ribosomes are found free in the cytoplasm and on the rough ER. In bacteria, there is no nucleus in the way, so a ribosome can start on one end of an mRNA while the other end is still being made. A eukaryotic cell cannot do this.",
        "To find the length of a protein, count from the start codon to the stop codon, divide by three, and take away one, because the stop codon adds no amino acid.",
      ],
      "A stop codon ends the chain and adds nothing.",
    ),
    section(
      "retro",
      "The virus that goes backward",
      [
        "Information usually flows from DNA to RNA to protein. A retrovirus, such as HIV, keeps its genes in RNA. It carries an enzyme, reverse transcriptase, that makes DNA from this RNA. The DNA then joins the genome of the host cell, and the cell transcribes it as if it were its own.",
        sort(
          "Which step is it?",
          "Name the process.",
          ["Transcription", "Translation", "Reverse transcription"],
          [
            ["DNA is used to make RNA.", 0, "This is the usual direction."],
            ["RNA is used to make DNA.", 2, "This takes reverse transcriptase."],
            [
              "mRNA is used to make a chain of amino acids.",
              1,
              "This is the work of a ribosome.",
            ],
            [
              "It takes place in the nucleus of a healthy eukaryotic cell.",
              0,
              "The gene is copied into RNA there.",
            ],
          ],
        ),
      ],
      "RNA to DNA is the exception, and it needs its own enzyme.",
    ),
  ],
  terms: {
    Translation: "The making of a polypeptide from the information in mRNA.",
    "Start codon": "AUG, which begins translation and codes for methionine.",
    "Stop codon": "A codon that ends translation and codes for no amino acid.",
    Retrovirus: "A virus that copies its RNA into DNA inside a host cell.",
    "Reverse transcriptase": "An enzyme that makes DNA from an RNA template.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From genotype to phenotype",
      body: "A question asks how a change in one base could make a person’s sweat too salty.",
      transferQuestion: "What links belong in the chain?",
      feedback:
        "The change in DNA changes a codon in the mRNA. This changes an amino acid. The protein folds in a different way. If it is a channel for ions, the ions no longer cross the membrane as they should. Do not jump from “mutation” to “disease.” Each link is where the points are.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
