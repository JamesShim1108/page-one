import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "Before any calculation, a test needs four sentences. They are worth points by themselves.",
  minutes: 6,
  learningGoals: [
    "4.4.A Identify an appropriate testing method and parameter for a population mean or mean difference.",
    "4.4.B Identify the null and alternative hypotheses.",
    "4.4.C Verify the conditions.",
  ],
  bigIdea:
    "Name the test, define the parameter, write the hypotheses, and check the conditions.",
  context:
    "In Unit 3, the test statistic was z. For means it is t, because σ is unknown.",
  sections: [
    section(
      "procedure",
      "Which test?",
      [
        image(
          "which-procedure",
          "A flow chart. Is the variable a number or a category? If it is a category, use a z procedure for proportions or chi-square, from Unit 3. If it is a number, ask whether each value has a partner in the other list. If yes, or if there is only one list, use one-sample t. If no, use two-sample t for two independent groups.",
          "How to choose. Original drawing by Page One.",
          [
            "Forty people rate two brands of coffee, and each person tastes both. Which box do they end in?",
            "One-sample t. A rating is a number, and each rating for brand A has a partner: the same person’s rating for brand B.",
          ],
        ),
        "If the question gives you one sample of numbers and a claimed mean, use a one-sample t-test for a population mean. If it gives matched pairs, use a one-sample t-test for a population mean difference.",
      ],
      "A number, one list: one-sample t.",
    ),
    section(
      "hypotheses",
      "Hypotheses",
      [
        table(
          "Two forms",
          ["Case", "H₀", "Hₐ (choose one)"],
          [
            ["One mean", "μ = μ₀", "μ < μ₀, μ > μ₀, or μ ≠ μ₀"],
            ["Mean difference", "μd = 0", "μd < 0, μd > 0, or μd ≠ 0"],
          ],
        ),
        "The words of the question choose the sign. “Less than,” “longer,” and “improved” point one way. “Different” and “changed” point both ways.",
        [
          "Greek, not Roman",
          "Hypotheses are about the population, so write μ and never x̄. You already know what x̄ is.",
        ],
      ],
      "Equal sign in H₀. Direction in Hₐ.",
    ),
    section(
      "paired",
      "Pairs again",
      [
        "Thirty-two pairs of twins take part in a study. In each pair, one twin, chosen at random, takes a vitamin. Let μd be the mean difference in energy score (vitamin − no vitamin). If the researchers think that the vitamin helps, Hₐ is μd > 0.",
        "Had they subtracted the other way, the same belief would be μd < 0. Define the order first, and then choose the sign.",
      ],
      "Define the difference before you write the sign.",
    ),
    section(
      "conditions",
      "Conditions, with numbers",
      [
        sort(
          "Is the condition met?",
          "Each case describes data for a one-sample t-test. Can the test go ahead?",
          ["Yes", "No"],
          [
            [
              "A random sample of 12 from a population of 5,000, roughly symmetric, with no outliers.",
              0,
              "A small sample is fine if its graph is.",
            ],
            [
              "A random sample of 15 with two large outliers.",
              1,
              "With n below 30, outliers are a problem.",
            ],
            [
              "The first 50 people to enter a store.",
              1,
              "They were not chosen at random.",
            ],
            [
              "A random sample of 45 from a population of 9,000, with a skewed graph.",
              0,
              "n is at least 30.",
            ],
            [
              "A random sample of 60 of the 300 students at a school.",
              1,
              "This is 20% of the population.",
            ],
          ],
        ),
        "Write the check with the numbers in it: “12 is less than 10% of 5,000.” Naming a condition is not the same as checking it.",
      ],
      "Show the check and not only the name.",
    ),
  ],
  terms: {
    "One-sample t-test":
      "A test of a claim about one population mean, or about the mean of paired differences.",
    "μ₀": "The value of the mean that the null hypothesis states.",
    μd: "The mean of all the differences in a population of pairs.",
    "Two-sided test":
      "A test whose alternative says only that the mean is different, in either direction.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Define the parameter",
      body: "“Let μ = the mean.”",
      transferQuestion:
        "A box of cereal should hold 500 grams. Rewrite the definition so that it earns the point.",
      feedback:
        "“Let μ be the mean weight, in grams, of all boxes of this cereal that the company fills.” It needs the measure, the variable, and the population. The word “all” does much of the work.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
