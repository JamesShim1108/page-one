import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "Two parents could have trillions of different children. Here is where all of that variety comes from, and what happens when the machinery slips.",
  minutes: 9,
  learningGoals: [
    "5.2.A Explain how the process of meiosis generates genetic diversity.",
  ],
  bigIdea:
    "Crossing over mixes alleles within a chromosome. Independent assortment mixes whole chromosomes. Fertilization mixes two people.",
  context:
    "In the last lesson, no two of the four cells were alike. This lesson explains why.",
  sections: [
    section(
      "cross",
      "Trading pieces",
      [
        "In prophase I, the two homologous chromosomes lie side by side. A chromatid from one can break and join with a chromatid from the other. The places where they cross are called chiasmata. The result is a chromosome that has never existed before: part of it is from your grandmother, and part is from your grandfather.",
        [
          "Not between sisters",
          "Sister chromatids are copies of each other. If they traded, nothing would change. Say “non-sister chromatids” on the exam.",
        ],
        "The farther apart two genes are on a chromosome, the more likely it is that a cross will fall between them. In 5.4, this will let us draw a map.",
      ],
      "Crossing over makes new combinations on one chromosome.",
    ),
    section(
      "shuffle",
      "Shuffling whole chromosomes",
      [
        "When the pairs line up in metaphase I, each one can face either way. How one pair stands has no effect on the next. With 2 pairs, there are 4 kinds of gametes. With 3 pairs, there are 8. The rule is 2ⁿ, where n is the number of pairs.",
        table(
          "How many combinations?",
          ["Pairs", "Combinations from shuffling alone"],
          [
            ["2", "4"],
            ["3", "8"],
            ["10", "1,024"],
            ["23 (humans)", "about 8 million"],
          ],
        ),
        "Then one of 8 million kinds of eggs meets one of 8 million kinds of sperm. This makes about 70 trillion possible combinations, before you count any crossing over at all.",
        sort(
          "Where does the variety come from?",
          "Sort each event.",
          ["Crossing over", "Independent assortment", "Random fertilization"],
          [
            [
              "A chromatid carries alleles from both grandparents.",
              0,
              "Pieces were traded in prophase I.",
            ],
            [
              "Your mother’s chromosome 3 and your father’s chromosome 7 end up in one sperm.",
              1,
              "Each pair faced its own way.",
            ],
            ["One sperm out of millions reaches the egg.", 2, "Any of them might have."],
            [
              "Two genes that started on different copies of chromosome 5 end up on the same one.",
              0,
              "Only a trade between the two copies could do this.",
            ],
          ],
        ),
      ],
      "Two to the power of the number of pairs.",
    ),
    section(
      "error",
      "When they do not separate",
      [
        "Sometimes a pair of chromosomes goes to the same end. This is nondisjunction. One gamete then has an extra chromosome, and another is missing one.",
        table(
          "When did it go wrong? (2n = 4, so a normal gamete has 2)",
          ["The error was in", "The four gametes have"],
          [
            ["neither division", "2, 2, 2, 2"],
            ["meiosis I", "3, 3, 1, 1"],
            ["meiosis II, in one cell", "2, 2, 3, 1"],
          ],
        ),
        order(
          "How an extra chromosome is passed on",
          "Put the events in order.",
          [
            "A pair fails to separate in meiosis I.",
            "An egg forms with two copies of that chromosome.",
            "A sperm with one copy joins it.",
            "The zygote has three copies.",
          ],
          "Down syndrome usually starts this way, with chromosome 21.",
        ),
        "This is not a useful source of variety in the way that the other three are. It is a mistake in counting, and most embryos with the wrong number do not survive.",
      ],
      "An error in meiosis I spoils all four. An error in meiosis II leaves two normal.",
    ),
  ],
  terms: {
    "Crossing over":
      "The exchange of DNA between non-sister chromatids of homologous chromosomes in prophase I.",
    Chiasmata: "The places where chromatids cross and trade pieces.",
    "Independent assortment":
      "The random way in which each pair of homologous chromosomes lines up in metaphase I.",
    Nondisjunction: "The failure of chromosomes or chromatids to separate correctly.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Variety is raw material",
      body: "A plant that reproduces by runners makes copies of itself. A plant that makes seeds by sexual reproduction makes seedlings that all differ.",
      transferQuestion:
        "If a new disease arrives, which group is more likely to have some survivors? Why?",
      feedback:
        "The seedlings. Since they vary, some may have alleles that help them to resist. If one copy is killed by the disease, the rest probably will be too. This is the starting point of Unit 7, on natural selection.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
