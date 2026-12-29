// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Two genes in tomatoes",
    headline:
      "Use chi-square to test a hypothesis, and then find the distance between two genes.",
    kind: "Long question",
    prompt:
      "In tomato plants, tall (T) is dominant to short (t), and red fruit (R) is dominant to yellow fruit (r). A researcher crosses a plant with the genotype TtRr with a plant with the genotype ttrr and grows 400 offspring. Her null hypothesis is that the two genes assort independently. The critical value of chi-square at p = 0.05 is 7.81 for 3 degrees of freedom. (The data are made up for practice.)",
    blocks: [
      table(
        "Offspring of TtRr × ttrr",
        ["Phenotype", "Observed"],
        [
          ["Tall, red", "150"],
          ["Short, yellow", "142"],
          ["Tall, yellow", "56"],
          ["Short, red", "52"],
          ["Total", "400"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe what the law of independent assortment says about the alleles of two genes.",
        points: [
          [
            "Law",
            "Earn the point for saying that alleles of genes on different chromosomes are sorted into gametes independently of each other.",
          ],
        ],
        answer:
          "The alleles of one gene are sorted into gametes without regard to the alleles of the other, when the genes are on different chromosomes.",
        review: ["5.3", "odds", "Two genes, two rules"],
      },
      {
        id: "b1",
        ask: "Calculate the expected number of offspring in each group if the null hypothesis is true.",
        points: [
          ["Expected numbers", "Earn the point for 100 in each of the four groups."],
        ],
        answer:
          "The TtRr plant makes four kinds of gametes in equal numbers, and the other plant makes only tr. So we expect a ratio of 1:1:1:1, which is 100 in each group.",
        review: ["5.3", "chi", "Do the numbers fit?"],
      },
      {
        id: "b2",
        ask: "Calculate chi-square for the data. Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for showing (O − E)² ÷ E for the four groups, or for a correct sum with your own expected numbers.",
          ],
          ["Value", "Earn the point for 85.04, or a value between 85 and 85.1."],
        ],
        answer:
          "(150 − 100)² ÷ 100 = 25.00. (142 − 100)² ÷ 100 = 17.64. (56 − 100)² ÷ 100 = 19.36. (52 − 100)² ÷ 100 = 23.04. The sum is 85.04.",
        review: ["5.3", "chi", "Do the numbers fit?"],
      },
      {
        id: "b3",
        ask: "State whether the null hypothesis should be rejected, and support your answer with the critical value.",
        points: [
          [
            "Decision",
            "Earn the point for rejecting the null hypothesis because 85.04 is greater than 7.81.",
          ],
        ],
        answer:
          "Reject the null hypothesis. 85.04 is far greater than 7.81, so the difference is very unlikely to be due to chance.",
        review: ["5.3", "chi", "Do the numbers fit?"],
      },
      {
        id: "c1",
        ask: "Calculate the map distance between the two genes.",
        points: [
          ["Distance", "Earn the point for 27 map units, from (56 + 52) ÷ 400 × 100."],
        ],
        answer:
          "The recombinants are the two small groups. (56 + 52) ÷ 400 = 0.27, so the genes are 27 map units apart.",
        review: ["5.4", "linked", "Genes that travel together"],
      },
      {
        id: "c2",
        ask: "Explain how some offspring came to be tall with yellow fruit.",
        points: [
          [
            "Mechanism",
            "Earn the point for saying that crossing over took place between the two genes in the TtRr parent, in prophase I.",
          ],
          [
            "Result",
            "Earn the point for saying that this put T and r on the same chromosome, so that a gamete could carry both.",
          ],
        ],
        answer:
          "In the TtRr parent, T and R were on one chromosome, and t and r were on the other. In prophase I of meiosis, some non-sister chromatids crossed over between the two genes. This made chromosomes that carry T and r together, and some gametes received them.",
        review: ["5.2", "cross", "Trading pieces"],
      },
      {
        id: "d",
        ask: "A second pair of genes in tomatoes is only 3 map units apart. Predict how the numbers in the same kind of cross would differ from those in the table.",
        points: [
          [
            "Prediction",
            "Earn the point for saying that there would be fewer recombinants, about 12 of 400, and more of the parental types.",
          ],
        ],
        answer:
          "There would be far fewer recombinants, about 3% of 400, or 12 plants. The two parental groups would make up nearly all of the rest.",
        review: ["5.4", "linked", "Genes that travel together"],
      },
    ],
    alternate:
      "In (c1), you may give the answer as 27% recombination or as 27 centimorgans. In (b1), you can show a Punnett square in place of a sentence.",
    errors: [
      "Expecting 9:3:3:1. That ratio comes from TtRr × TtRr. This is a test cross.",
      "Using percentages in chi-square. Use the counts.",
      "Writing that the test proves that the genes are linked. It lets you reject independent assortment.",
      "Adding the two large groups to find the map distance.",
    ],
  }),
  frq(5, 2, {
    title: "An extra chromosome",
    headline: "Work backward from four gametes to the mistake that made them.",
    kind: "Short question",
    prompt:
      "A diploid cell of a lily relative has 2n = 8. The cell goes through meiosis, and a student counts the chromosomes in the four cells that it makes. Two of the cells have 4 chromosomes, one has 5, and one has 3. (The case is made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Describe what happens to homologous chromosomes in anaphase I of normal meiosis.",
        points: [
          [
            "Anaphase I",
            "Earn the point for saying that homologous chromosomes separate and move to opposite poles, while sister chromatids stay together.",
          ],
        ],
        answer:
          "The two members of each homologous pair move to opposite ends of the cell. The sister chromatids of each one stay joined.",
        review: ["5.1", "first", "Meiosis I: the pairs separate"],
      },
      {
        id: "b",
        ask: "Identify the division in which the error took place.",
        points: [["Division", "Earn the point for meiosis II."]],
        answer: "Meiosis II.",
        review: ["5.2", "error", "When they do not separate"],
      },
      {
        id: "c",
        ask: "Justify your answer to part (b).",
        points: [
          [
            "Justification",
            "Earn the point for saying that two of the cells are normal, so meiosis I went correctly; an error in meiosis I would have affected all four.",
          ],
        ],
        answer:
          "Two of the four cells have the normal number, 4. If a pair had failed to separate in meiosis I, all four would have had the wrong number. So the error came later, when the sister chromatids of one chromosome failed to separate in one of the two cells.",
        review: ["5.2", "error", "When they do not separate"],
      },
      {
        id: "d",
        ask: "Predict the number of chromosomes in a zygote formed when the cell with 5 chromosomes joins a normal gamete, and explain how you know.",
        points: [
          [
            "Prediction",
            "Earn the point for 9, because a normal gamete has 4 and 5 + 4 = 9.",
          ],
        ],
        answer:
          "The zygote would have 9 chromosomes. A normal gamete is haploid and has 4, and 5 + 4 = 9, one more than the usual 8.",
        review: ["5.2", "error", "When they do not separate"],
      },
    ],
    alternate:
      "In (c), you may draw the cells in place of the first sentence, but you still have to say why the drawing rules out meiosis I.",
    errors: [
      "Saying that homologous chromosomes failed to separate in meiosis II. By then, they are in different cells.",
      "Answering part (c) with “because it says so in the numbers.” Say which numbers, and what they rule out.",
      "Calling the error crossing over. Crossing over does not change the count.",
    ],
  }),
];
