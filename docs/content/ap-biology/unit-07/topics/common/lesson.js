import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.7", {
  summary:
    "The structural and molecular evidence for the common ancestry of all eukaryotes.",
  minutes: 5,
  learningGoals: [
    "7.7.A Describe structural and functional evidence on cellular and molecular levels that provides evidence for the common ancestry of all eukaryotes.",
  ],
  bigIdea:
    "When many groups share a complicated feature, one ancestor that had it is a simpler explanation than many separate inventions.",
  context:
    "This is the shortest lesson in the unit. The exam wants three facts and the reasoning behind them.",
  sections: [
    section(
      "clues",
      "Three clues",
      [
        table(
          "What all eukaryotes share",
          ["Feature", "Prokaryotes"],
          [
            ["membrane-bound organelles", "do not have them, with rare exceptions"],
            ["linear chromosomes", "usually have a circular one"],
            ["genes that contain introns", "rarely have them"],
          ],
        ),
        "Why does this count as evidence? Each of these is complicated. Plants, animals, and fungi might each have come up with introns separately. It is far more likely that they inherited them from one ancestor.",
        [
          "A few seem to break the rule",
          "Some eukaryotes that live without oxygen have no working mitochondria. Genes from mitochondria are still in their nuclei. Their ancestors had them and lost them.",
        ],
      ],
      "Organelles, linear chromosomes, and introns.",
    ),
    section(
      "shared",
      "Bigger families",
      [
        "Go back far enough, and the family includes everyone. Bacteria, archaea, and eukaryotes all use DNA, RNA, ribosomes, ATP, and nearly the same genetic code.",
        sort(
          "Who has it?",
          "Decide how widely each feature is shared.",
          ["All living things", "Eukaryotes"],
          [
            ["Ribosomes", 0, "Every cell makes protein."],
            ["A nucleus", 1, "Prokaryotes have none."],
            [
              "The genetic code",
              0,
              "A few have small changes, but the code is nearly the same everywhere.",
            ],
            ["Introns in many genes", 1, "They are rare in prokaryotes."],
            ["DNA as genetic material in cells", 0, "All cells use it."],
          ],
        ),
        "The code is a good example. There is no chemical reason why GCU has to mean alanine. It could have been something else. That it means alanine in you and in a bacterium suggests that both of you got it from the same place.",
      ],
      "The wider a feature is shared, the older it probably is.",
    ),
  ],
  terms: {
    "Common ancestry": "The descent of different groups from one ancestor.",
    Eukaryote:
      "An organism whose cells have a nucleus and other membrane-bound organelles.",
    Intron: "A part of a gene’s transcript that is removed before translation.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say why, and not only what",
      body: "A question asks how linear chromosomes support common ancestry among eukaryotes.",
      transferQuestion: "What must the answer include?",
      feedback:
        "The fact and the reasoning: “All eukaryotes have linear chromosomes. It is more likely that they inherited this from a common ancestor than that it arose separately in every group.” The first sentence alone would not earn the point for explaining.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
