import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "A cell that made every protein all of the time would starve. Here is how genes are turned on, turned off, and wrapped away.",
  minutes: 10,
  learningGoals: [
    "6.5.A Describe the types of interactions that regulate gene expression.",
    "6.5.B Explain how the location of regulatory sequences relates to their function.",
  ],
  bigIdea:
    "Genes are controlled by proteins that bind to DNA near them. Ask what is bound, and whether it helps or blocks RNA polymerase.",
  context:
    "Making a protein costs a great deal of ATP. This lesson is about not making the ones that you do not need.",
  sections: [
    section(
      "switches",
      "Always on, or on when needed",
      [
        "Some genes are on all of the time. The enzymes of glycolysis are an example, since a cell always needs them. These genes are constitutively expressed. Others are inducible: they are off until something turns them on.",
        "Control depends on regulatory sequences. These are stretches of DNA that code for no protein themselves. Regulatory proteins bind to them and make transcription easier or harder.",
      ],
      "A sequence of DNA, plus a protein that binds to it.",
    ),
    section(
      "operon",
      "Operons: one switch for several genes",
      [
        "Bacteria often keep genes for one job side by side, with one promoter. This is an operon. RNA polymerase binds to the promoter. Next to it is the operator. When a repressor sits on the operator, the polymerase cannot go forward.",
        image(
          "lac-operon",
          "The lac operon in two states. With no lactose, a repressor sits on the operator, RNA polymerase is blocked at the promoter, and no mRNA is made. With lactose present, the repressor holds lactose and has let go of the DNA, and RNA polymerase moves along three genes and makes one mRNA for all three.",
          "The lac operon in E. coli, off and on. Original drawing by Page One.",
          [
            "Why does it make sense for lactose to be the signal?",
            "These genes code for the proteins that take in and break down lactose. There is no use in making them when there is no lactose.",
          ],
        ),
        table(
          "Two operons with opposite habits",
          ["Operon", "Usually", "What changes it", "Why"],
          [
            [
              "lac (inducible)",
              "off",
              "lactose turns it on",
              "break lactose down only if it is there",
            ],
            [
              "trp (repressible)",
              "on",
              "tryptophan turns it off",
              "stop making it once there is enough",
            ],
          ],
        ),
        [
          "One question settles it",
          "Is a repressor on the operator? If it is, the operon is off. If not, it can be on.",
        ],
      ],
      "The lac operon is off until needed. The trp operon is on until there is enough.",
    ),
    section(
      "epi",
      "Marks on top of the DNA",
      [
        "Eukaryotes have another way. DNA that is wound tightly cannot be read. When methyl groups are added to DNA, nearby genes are usually silenced. When acetyl groups are added to histones, the DNA loosens, and genes are easier to read. These are epigenetic changes. They do not touch the order of the bases, and they can be undone.",
        sort(
          "On or off?",
          "What is the most likely effect on the gene?",
          ["More transcription", "Less transcription"],
          [
            ["Acetyl groups are added to its histones.", 0, "The DNA is looser."],
            ["Methyl groups are added to its DNA.", 1, "The gene is silenced."],
            ["A repressor lets go of its operator.", 0, "The road is clear."],
            ["Its DNA is wound more tightly.", 1, "RNA polymerase cannot reach it."],
          ],
        ),
        "Eukaryotes do not usually keep related genes side by side. To turn on several at once, they give each of them the same regulatory sequence, so that one transcription factor can bind near all of them.",
      ],
      "Methyl on DNA: usually off. Acetyl on histones: usually on.",
    ),
  ],
  terms: {
    Operon:
      "A group of prokaryotic genes that share one promoter and are controlled together.",
    Operator: "The stretch of DNA in an operon where a repressor binds.",
    Repressor: "A protein that binds to DNA and blocks transcription.",
    Inducible: "Turned on by a signal.",
    Constitutive: "Expressed all of the time.",
    Epigenetic: "Affecting gene expression without changing the sequence of DNA.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Predict what a mutant does",
      body: "A bacterium has a repressor for the lac operon that can no longer bind to lactose. It still binds to the operator.",
      transferQuestion: "What will happen when lactose is added?",
      feedback:
        "Nothing. The repressor stays on the operator, because lactose cannot make it let go. The operon stays off, and the cell cannot use lactose. Compare this with a repressor that cannot bind to the operator: that operon would always be on.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
