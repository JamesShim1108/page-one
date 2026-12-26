import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "Your eye and your liver have the same genes. The difference is in which ones are read.",
  minutes: 7,
  learningGoals: [
    "6.6.A Explain how the binding of transcription factors to promoter regions affects gene expression and the phenotype of the organism.",
    "6.6.B Explain the connection between the regulation of gene expression and phenotypic differences in cells and organisms.",
  ],
  bigIdea:
    "Cells become different by using different genes. They do not lose the genes that they do not use.",
  context:
    "The last lesson showed the switches. This one shows what a body can do with them.",
  sections: [
    section(
      "same",
      "One library, many readers",
      [
        "Think of your genome as a library that every cell owns in full. A red blood cell in the making reads the books on hemoglobin. A pancreas cell reads the ones on insulin. Both read the ones on glycolysis.",
        table(
          "mRNA from three genes (made up for practice)",
          ["Gene", "Future red blood cells", "Pancreas cells", "Nerve cells"],
          [
            ["1", "high", "none", "none"],
            ["2", "none", "high", "none"],
            ["3", "high", "high", "high"],
          ],
        ),
        "Gene 3 is needed everywhere, so it might code for an enzyme of glycolysis. Genes 1 and 2 code for proteins that only one kind of cell uses. This difference in expression is what makes cells specialized.",
        [
          "The frog that proved it",
          "When the nucleus of an intestinal cell was put into an egg without a nucleus, a tadpole could grow. The intestinal cell still had everything.",
        ],
      ],
      "Same genome, different genes expressed.",
    ),
    section(
      "factors",
      "Who holds the switches",
      [
        "Transcription factors are proteins that bind to DNA and affect transcription. Some bind to the promoter, just before the gene. Others bind to enhancers, which may be far away, on either side. The DNA bends, and the proteins on the enhancer touch the ones at the promoter.",
        "A cell expresses a gene only if it has the right transcription factors. So the question “Why is this gene on here and not there?” nearly always has the same answer: these cells have factors that the others lack.",
        order(
          "How a cell becomes a muscle cell",
          "Put the events in order.",
          [
            "A signal reaches a cell in the embryo.",
            "The gene for a master transcription factor is turned on.",
            "The factor binds near many muscle genes.",
            "Muscle proteins are made.",
            "The cell changes shape and begins to contract.",
          ],
          "One factor can start a chain. This is how development goes step by step.",
        ),
      ],
      "The gene is everywhere. The factors are not.",
    ),
    section(
      "small",
      "Small RNAs that say no",
      [
        "Transcription is not the last chance to stop a gene. Some very small RNA molecules pair with an mRNA. The ribosome then cannot read it, or the mRNA is cut up. The gene was transcribed, but no protein is made.",
        sort(
          "At which stage is it stopped?",
          "Decide where each one acts.",
          ["Before or during transcription", "After transcription"],
          [
            ["A repressor sits on DNA.", 0, "No mRNA is made."],
            [
              "A small RNA pairs with an mRNA.",
              1,
              "The mRNA is there but cannot be read.",
            ],
            ["Methyl groups are added to a gene.", 0, "The gene is not transcribed."],
            [
              "An mRNA without a tail is quickly broken down.",
              1,
              "It was made, but it does not last.",
            ],
          ],
        ),
        "In an experiment, measure both the mRNA and the protein. If the mRNA is the same but there is less protein, the block is at translation.",
      ],
      "Measure mRNA and protein to see where the block is.",
    ),
  ],
  terms: {
    "Transcription factor": "A protein that binds to DNA and affects transcription.",
    Promoter: "The sequence of DNA where RNA polymerase binds to start transcription.",
    Enhancer:
      "A sequence of DNA, sometimes far from a gene, that increases its transcription when proteins bind to it.",
    "Cell specialization":
      "The process in which cells take on different structures and jobs by expressing different genes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Support a claim about two cells",
      body: "A question gives you a table of mRNA from two kinds of cells and asks you to support the claim that they differ because of gene regulation.",
      transferQuestion: "What do you need to say besides the numbers?",
      feedback:
        "Say that the cells have the same DNA, because they come from one fertilized egg by mitosis. Then the differences in mRNA cannot come from different genes. They must come from differences in which genes are transcribed.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
