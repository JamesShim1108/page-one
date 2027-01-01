import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "How transcription produces RNA from DNA, and how eukaryotic cells process mRNA.",
  minutes: 10,
  learningGoals: [
    "6.3.A Describe the mechanisms by which genetic information flows from DNA to RNA to protein.",
  ],
  bigIdea:
    "A cell makes an RNA copy of one gene when it needs it. Eukaryotic cells then edit the copy, and different edits give different proteins.",
  context:
    "Replication copies everything, once. Transcription copies a small part, as often as the cell likes.",
  sections: [
    section(
      "kinds",
      "Three kinds of RNA",
      [
        table(
          "Three RNAs, three jobs",
          ["RNA", "What it does", "Think of"],
          [
            ["mRNA", "carries the message from the DNA to the ribosome", "the recipe"],
            ["tRNA", "brings the right amino acid, using its anticodon", "the shopper"],
            ["rRNA", "forms the working parts of the ribosome", "the kitchen"],
          ],
        ),
        "tRNA links two languages. One end has three bases, the anticodon, which pair with a codon on the mRNA. The other end carries one kind of amino acid.",
      ],
      "Messenger, transfer, and ribosomal.",
    ),
    section(
      "reading",
      "Making the copy",
      [
        "RNA polymerase opens the DNA and uses one strand as a template. It reads the template 3′ to 5′ and builds the RNA 5′ to 3′. It needs no primer. Wherever the template has an A, the RNA gets a U.",
        table(
          "From template to message",
          ["Strand", "Sequence"],
          [
            ["Template DNA", "3′–TAC GGA AAG–5′"],
            ["mRNA", "5′–AUG CCU UUC–3′"],
            ["The other DNA strand", "5′–ATG CCT TTC–3′"],
          ],
        ),
        [
          "A quick check",
          "The mRNA should match the other DNA strand, the one that was not used, with U in place of T.",
        ],
      ],
      "Read 3′ to 5′, build 5′ to 3′, and use U.",
    ),
    section(
      "processing",
      "Editing the copy",
      [
        "In bacteria, the RNA is ready to use at once. In eukaryotes, it has to be processed before it leaves the nucleus. A GTP cap is added to the 5′ end, which helps the ribosome to recognize it. A poly-A tail is added to the 3′ end, which makes it more stable. Introns are cut out, and exons are joined.",
        image(
          "splicing",
          "One first transcript has three exons with two introns between them. In one cell, exons 1, 2, and 3 are joined, with a cap at the front and a tail of A’s at the end, and give one protein. In another cell, only exons 1 and 3 are joined, and give a different, shorter protein.",
          "Alternative splicing. Original drawing by Page One.",
          [
            "How can one gene give two proteins?",
            "Different exons are kept. The second cell leaves out exon 2, so its protein lacks the part that exon 2 codes for.",
          ],
        ),
        order(
          "From gene to finished message",
          "Put the events in order for a eukaryotic cell.",
          [
            "RNA polymerase binds near the start of the gene.",
            "A first transcript is made, with introns and exons.",
            "The introns are removed, and the exons are joined.",
            "The mature mRNA leaves the nucleus.",
          ],
          "In a real cell, the cap is added while the transcript is still being made. The main point is that all of the editing comes before the mRNA leaves.",
        ),
      ],
      "Cap, tail, and splice. Exons are expressed.",
    ),
  ],
  terms: {
    Transcription: "The making of RNA from a DNA template.",
    "RNA polymerase": "The enzyme that builds RNA from a DNA template.",
    Codon: "Three bases of mRNA that stand for an amino acid or a stop.",
    Anticodon: "Three bases of tRNA that pair with a codon.",
    Intron: "A part of a transcript that is removed before translation.",
    Exon: "A part of a transcript that is kept in the mature mRNA.",
    "Alternative splicing":
      "Joining different sets of exons from one kind of transcript.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Does a change in an intron matter?",
      body: "A student writes, “A mutation in an intron never matters, because introns are cut out.”",
      transferQuestion: "When might the student be wrong?",
      feedback:
        "When the mutation is at the place where the intron is cut. The cell may then fail to recognize the end of the intron, and extra bases stay in the mRNA. The ribosome will read them, and the protein will be changed.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
