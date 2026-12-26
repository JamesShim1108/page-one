import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "A monk counted peas for eight years. You will need his ratios, two rules of probability, and one test to see whether your own numbers fit.",
  minutes: 14,
  learningGoals: [
    "5.3.A Explain the inheritance of genes and traits as described by Mendel’s laws.",
  ],
  bigIdea:
    "Mendel’s laws describe what meiosis does to alleles. Chance does the rest, so you can predict the odds but not the child.",
  context:
    "Mendel knew nothing about chromosomes. You do, so his laws should look familiar.",
  sections: [
    section(
      "pea",
      "One gene",
      [
        "A gene can come in different versions, called alleles. You have two, one from each parent. If they are the same (PP or pp), you are homozygous. If they differ (Pp), you are heterozygous. The alleles that you have are your genotype. What can be seen is your phenotype.",
        "Mendel’s law of segregation says that the two alleles separate, and each gamete gets one. You have already watched this happen. It is anaphase I.",
        table(
          "Pp × Pp",
          ["Egg or sperm", "P", "p"],
          [
            ["P", "PP purple", "Pp purple"],
            ["p", "Pp purple", "pp white"],
          ],
        ),
        "The square gives genotypes of 1:2:1 and phenotypes of 3:1. White has not been lost or thinned out. It was hidden, and it comes back whole.",
        [
          "Dominant does not mean common",
          "It says only which allele shows in a heterozygote. An allele can be dominant and very rare.",
        ],
      ],
      "One square, two ratios: 1:2:1 and 3:1.",
    ),
    section(
      "odds",
      "Two genes, two rules",
      [
        "If two genes are on different chromosomes, how one pair separates does not affect the other. This is the law of independent assortment. A cross of AaBb × AaBb gives 9:3:3:1. You could draw a square with 16 boxes. It is faster to multiply.",
        table(
          "The rules of probability",
          ["If you see", "Do this", "Example, for AaBb × AaBb"],
          [
            ["and (both must happen)", "multiply", "aabb: 1/4 × 1/4 = 1/16"],
            [
              "or (either will do, but not both at once)",
              "add",
              "AA or aa: 1/4 + 1/4 = 1/2",
            ],
          ],
        ),
        sort(
          "Multiply or add?",
          "Decide which rule to use.",
          ["Multiply", "Add"],
          [
            [
              "The chance that two children in a row are both aa",
              0,
              "Both have to happen.",
            ],
            [
              "The chance that a child is Aa or aa",
              1,
              "Either one will do, and a child cannot be both.",
            ],
            ["The chance that a child is aa and also a girl", 0, "Both have to be true."],
            [
              "The chance of getting a 1 or a 6 on one roll of a die",
              1,
              "It is one roll, and either result will do.",
            ],
          ],
        ),
        "To find out whether a plant that shows the dominant trait is PP or Pp, cross it with pp. This is a test cross. If even one of the offspring is white, the plant is Pp.",
      ],
      "“And” means multiply. “Or” means add.",
    ),
    section(
      "chi",
      "Do the numbers fit?",
      [
        "You expect 3 to 1. You count 200 seeds, and you get 140 and 60, not 150 and 50. Is that close enough? Chi-square answers the question. For each group, take the observed number minus the expected number, square it, and divide by the expected number. Then add the results.",
        table(
          "Chi-square for 200 seeds",
          ["Seeds", "Observed", "Expected", "(O − E)² ÷ E"],
          [
            ["Round", "140", "150", "100 ÷ 150 = 0.67"],
            ["Wrinkled", "60", "50", "100 ÷ 50 = 2.00"],
            ["Total", "200", "200", "2.67"],
          ],
        ),
        "Degrees of freedom are the number of groups minus 1. Here, that is 1. The table on the exam gives a critical value of 3.84 for p = 0.05. Since 2.67 is less than 3.84, a difference this large could easily come from chance. You do not reject the 3 to 1 ratio.",
        order(
          "A chi-square test",
          "Put the steps in order.",
          [
            "State the null hypothesis, such as “the ratio is 3 to 1.”",
            "Work out the expected numbers from the total.",
            "Calculate chi-square.",
            "Find the critical value for your degrees of freedom.",
            "Compare the two, and say whether you reject the hypothesis.",
          ],
          "Use counts and not percentages, and never write that the test “proves” anything.",
        ),
      ],
      "Below the critical value, do not reject. Above it, reject.",
    ),
    section(
      "tree",
      "Reading a family tree",
      [
        image(
          "pedigree-recessive",
          "A pedigree with three generations. In the first generation, a man and a woman are both unshaded. They have three children: an unshaded son, an unshaded daughter, and a shaded daughter. The shaded daughter and an unshaded man have two children, a son and a daughter, both unshaded.",
          "Squares are males, and circles are females. A shaded shape is a person who has the trait. Original drawing by Page One.",
          [
            "What are the genotypes of the first couple?",
            "Both are Aa. Neither of them has the trait, but they had a daughter who does, so each must have given her an a.",
          ],
        ),
        "Two questions will take you a long way. First: do two parents without the trait have a child who has it? If so, it is recessive. Second: does a daughter have it when her father does not? If so, it is not X-linked, since her father’s only X would have shown it.",
        "Here is a trap. The healthy son has parents who are both Aa. The chance that he is a carrier is not 1/2. You know that he is not aa. That leaves AA, Aa, and Aa, so the chance is 2/3.",
      ],
      "Unaffected parents with an affected child: recessive.",
    ),
  ],
  terms: {
    Allele: "One version of a gene.",
    Genotype: "The alleles that an organism has.",
    Phenotype: "The traits that can be observed.",
    Homozygous: "Having two copies of the same allele.",
    Heterozygous: "Having two different alleles of a gene.",
    "Test cross":
      "A cross with a homozygous recessive individual to find an unknown genotype.",
    "Null hypothesis":
      "The statement that any difference from the expected result is due to chance.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write the sentence that earns the point",
      body: "Your chi-square is 9.2, with 3 degrees of freedom. The critical value is 7.81.",
      transferQuestion: "What do you write?",
      feedback:
        "“The chi-square value of 9.2 is greater than the critical value of 7.81, so we reject the null hypothesis. The difference between the observed and expected numbers is probably not due to chance.” Give both numbers, the decision, and what it means.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
