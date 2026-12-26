import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "Two short equations describe a population in which nothing is happening. That is what makes them useful.",
  minutes: 11,
  learningGoals: [
    "7.5.A Describe the conditions under which allele and genotype frequencies will change in populations.",
  ],
  bigIdea:
    "Hardy–Weinberg tells you what to expect if there is no evolution. When the real numbers differ, something is going on.",
  context:
    "You used a null hypothesis for peas in Unit 5. This is the null hypothesis for whole populations.",
  sections: [
    section(
      "equation",
      "The two equations",
      [
        table(
          "What the letters mean",
          ["Symbol", "Stands for"],
          [
            ["p", "the frequency of one allele (A)"],
            ["q", "the frequency of the other (a)"],
            ["p²", "the frequency of AA"],
            ["2pq", "the frequency of Aa"],
            ["q²", "the frequency of aa"],
          ],
        ),
        "p + q = 1, because there are only two alleles. p² + 2pq + q² = 1, because everyone has one of the three genotypes.",
        "Start with the recessive phenotype. It is the only one whose genotype you can see. Suppose that 16% of the plants have white flowers. Then q² = 0.16, so q = 0.4 and p = 0.6. The share that is heterozygous is 2 × 0.6 × 0.4 = 0.48.",
        order(
          "Solve a Hardy–Weinberg problem",
          "Put the steps in order.",
          [
            "Find the share of individuals with the recessive phenotype. This is q².",
            "Take the square root to get q.",
            "Subtract q from 1 to get p.",
            "Use p and q to find p² or 2pq.",
          ],
          "Never take the square root of the dominant share. It holds both AA and Aa.",
        ),
      ],
      "Begin with q². Then q, p, and the rest.",
    ),
    section(
      "conditions",
      "Five things that must not happen",
      [
        table(
          "The conditions for equilibrium",
          ["Condition", "If it is broken"],
          [
            ["the population is large", "genetic drift"],
            ["there is no migration", "gene flow"],
            ["there are no new mutations", "new alleles"],
            ["mating is random", "genotype frequencies change"],
            ["there is no natural selection", "helpful alleles become more common"],
          ],
        ),
        "No real population meets all five. This does not make the equation useless. You need to know what “nothing” looks like before you can see “something.”",
      ],
      "Large, closed, unchanging, random, and unselected.",
    ),
    section(
      "test",
      "Is it evolving?",
      [
        "Count the genotypes. Work out the allele frequencies. Then use them to find what you would expect, and compare.",
        table(
          "1,000 moths (made up for practice)",
          ["Genotype", "Observed", "Expected"],
          [
            ["AA", "360", "0.6² × 1,000 = 360"],
            ["Aa", "480", "2 × 0.6 × 0.4 × 1,000 = 480"],
            ["aa", "160", "0.4² × 1,000 = 160"],
          ],
        ),
        "To find p from counts, count alleles and not moths. Each AA moth has two copies of A, and each Aa moth has one: (2 × 360 + 480) ÷ 2,000 = 0.60. Here, the observed numbers match the expected ones, so there is no sign of evolution at this gene.",
        sort(
          "What do you have?",
          "Decide which symbol matches each piece of information.",
          ["q", "q²", "2pq"],
          [
            [
              "Nine percent of the cats have the recessive trait.",
              1,
              "These are the aa individuals.",
            ],
            [
              "The recessive allele makes up 30% of all of the copies.",
              0,
              "This is the frequency of an allele.",
            ],
            [
              "Forty-two percent of the cats are carriers.",
              2,
              "Carriers are heterozygous.",
            ],
            [
              "One in 2,500 babies is born with a recessive disease.",
              1,
              "This is the frequency of a genotype.",
            ],
          ],
        ),
      ],
      "Observed against expected. A gap means that a condition has been broken.",
    ),
  ],
  terms: {
    "Hardy–Weinberg equilibrium":
      "A state in which allele and genotype frequencies do not change from one generation to the next.",
    p: "The frequency of one allele of a gene.",
    q: "The frequency of the other allele.",
    Carrier: "A heterozygous individual with a recessive allele that does not show.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The classic trap",
      body: "A question says, “84% of the mice are black, which is dominant.”",
      transferQuestion: "What is the frequency of the recessive allele?",
      feedback:
        "If 84% are black, 16% are not, so q² = 0.16 and q = 0.4. If you took the square root of 0.84, you would get 0.92, which means nothing, because the 84% includes both BB and Bb.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
