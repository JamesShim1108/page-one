import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "Every body cell has two sets of chromosomes. An egg or a sperm can have only one. Meiosis gets from two to one.",
  minutes: 10,
  learningGoals: [
    "5.1.A Explain how meiosis results in the transmission of chromosomes from one generation to the next.",
    "5.1.B Describe similarities and differences between the phases and outcomes of mitosis and meiosis.",
  ],
  bigIdea:
    "Copy once, divide twice. The first division separates the pairs, and the second separates the copies.",
  context:
    "Unit 4 ended with mitosis, which makes two cells just like the first. That will not do for making a baby.",
  sections: [
    section(
      "half",
      "Why the number has to be cut",
      [
        "You have 46 chromosomes: 23 from your mother and 23 from your father. They come in matching pairs. The two members of a pair are called homologous chromosomes. They carry the same genes in the same places, but they may carry different versions.",
        "Suppose that eggs and sperm were made by mitosis. Your parents would have given you 92. Your children would have 184. So before fertilization doubles the number, meiosis cuts it in half.",
        table(
          "Two words to keep straight",
          ["Word", "Means", "In humans"],
          [
            ["Diploid (2n)", "two sets of chromosomes", "46, in a body cell"],
            ["Haploid (n)", "one set", "23, in an egg or a sperm"],
          ],
        ),
      ],
      "Fertilization doubles, and meiosis halves.",
    ),
    section(
      "first",
      "Meiosis I: the pairs separate",
      [
        image(
          "meiosis",
          "A cell with two pairs of chromosomes goes through meiosis. After the DNA is copied, it has four X-shaped chromosomes. In metaphase I, the pairs stand side by side at the middle, and the large pair has traded pieces. The pairs separate into two cells, each with two X-shaped chromosomes and labeled n = 2, already haploid. Then the chromatids separate, and there are four cells, each with two single chromosomes. All four are different.",
          "Meiosis in a cell with four chromosomes. Teal ones came from one parent and gold ones from the other. Original drawing by Page One.",
          [
            "When does the cell become haploid?",
            "At the end of meiosis I. Each cell then has one chromosome from each pair, even though each chromosome still has two chromatids.",
          ],
        ),
        "The DNA is copied before meiosis begins. In prophase I, something happens that never happens in mitosis: homologous chromosomes find each other and pair up along their whole length. This is called synapsis. While they are joined, they can trade pieces, which is the subject of the next lesson.",
        "In metaphase I, the pairs stand side by side at the middle of the cell. In anaphase I, one member of each pair goes to each end. The sister chromatids stay together.",
      ],
      "Pairs come apart in the first division.",
    ),
    section(
      "second",
      "Meiosis II: the copies separate",
      [
        "There is no more copying. In each of the two cells, the chromosomes line up again, this time in single file. In anaphase II, the proteins that hold the sister chromatids together break down, and the chromatids go to opposite ends.",
        order(
          "Put meiosis in order",
          "Order the events.",
          [
            "The DNA is copied.",
            "Homologous chromosomes pair up.",
            "Homologous chromosomes go to opposite ends.",
            "Chromosomes line up in single file.",
            "Sister chromatids go to opposite ends.",
            "Four haploid cells form.",
          ],
          "Pairs first, and copies second. If you remember only one thing about meiosis, remember this.",
        ),
      ],
      "The second division looks like mitosis, but in a haploid cell.",
    ),
    section(
      "compare",
      "Side by side",
      [
        table(
          "Mitosis and meiosis",
          ["Feature", "Mitosis", "Meiosis"],
          [
            ["Copies DNA", "once", "once"],
            ["Divides", "once", "twice"],
            ["Makes", "2 cells", "4 cells"],
            ["Chromosome sets", "same as before", "half as many"],
            ["Daughter cells", "identical", "all different"],
            ["Pairs up homologous chromosomes", "no", "yes, in prophase I"],
          ],
        ),
        sort(
          "Which one is it?",
          "Decide whether each statement is true of mitosis, of meiosis, or of both.",
          ["Mitosis only", "Meiosis only", "Both"],
          [
            ["It uses a spindle to move chromosomes.", 2, "Both need spindle fibers."],
            ["It heals a cut.", 0, "New skin cells have to match the old ones."],
            [
              "Homologous chromosomes line up as pairs.",
              1,
              "This takes place in metaphase I.",
            ],
            ["The DNA is copied once beforehand.", 2, "Both begin after S phase."],
            [
              "It makes haploid cells from a diploid cell.",
              1,
              "It halves the number of sets.",
            ],
          ],
        ),
      ],
      "Same tools, different job.",
    ),
  ],
  terms: {
    "Homologous chromosomes":
      "A matching pair, one from each parent, that carry the same genes in the same places.",
    Diploid: "Having two sets of chromosomes (2n).",
    Haploid: "Having one set of chromosomes (n).",
    Gamete: "A haploid sex cell, such as an egg or a sperm.",
    Synapsis: "The pairing of homologous chromosomes in prophase I.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a drawing of a dividing cell",
      body: "A drawing shows a cell with four X-shaped chromosomes in two side-by-side pairs across the middle.",
      transferQuestion: "How can you tell that this is metaphase I and not mitosis?",
      feedback:
        "The chromosomes are in pairs. In mitosis, all four would stand in single file. If you saw single file with only two chromosomes, it would be metaphase II of this same organism.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
