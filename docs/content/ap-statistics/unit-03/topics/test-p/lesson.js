import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary:
    "Turn the data into a z-score, the z-score into a p-value, and the p-value into a sentence.",
  minutes: 8,
  learningGoals: [
    "3.7.A Calculate a test statistic and a p-value for a population proportion.",
    "3.7.B Justify a claim about the population based on the results of a test.",
  ],
  bigIdea:
    "The number is not the end. The conclusion, in context, is what earns the last point.",
  context: "In Topic 3.5 you named the test and checked it. Now you carry it out.",
  sections: [
    section(
      "the-statistic",
      "The test statistic.",
      [
        "z = (p̂ − p₀)/√(p₀(1 − p₀)/n). It tells you how many standard deviations your p̂ is from the null value.",
        "Back to the card packs. The company claims that p = 0.20, and Hₐ is p < 0.20. In a random sample of 100 packs, 12 hold a rare card.",
        order(
          "Calculate",
          "Put the steps in order.",
          [
            "Find p̂ = 12/100 = 0.12",
            "Find the standard deviation with p₀: √(0.20 × 0.80/100) = 0.04",
            "Find z = (0.12 − 0.20)/0.04 = −2",
            "Find the p-value, the area to the left of −2: about 0.023",
          ],
          "Notice that p₀ is used under the square root, and not p̂. You are asking what would happen if the null were true.",
        ),
      ],
      "Under the square root, use p₀.",
    ),
    section(
      "decide",
      "Decide.",
      [
        "Before you collect data, you choose a significance level, α (alpha). It is often 0.05. Then you compare.",
        table(
          "The rule",
          ["If", "Decision", "Say"],
          [
            [
              "p-value ≤ α",
              "Reject H₀",
              "There is convincing evidence that… (Hₐ in context)",
            ],
            [
              "p-value > α",
              "Fail to reject H₀",
              "There is not convincing evidence that… (Hₐ in context)",
            ],
          ],
        ),
        sort(
          "Reject, or fail to reject?",
          "Use the α that is given.",
          ["Reject H₀", "Fail to reject H₀"],
          [
            ["p-value 0.031, α = 0.05", 0, "0.031 is less than 0.05."],
            ["p-value 0.031, α = 0.01", 1, "0.031 is greater than 0.01."],
            ["p-value 0.27, α = 0.10", 1, "0.27 is greater than 0.10."],
            ["p-value 0.0004, α = 0.01", 0, "0.0004 is much less than 0.01."],
          ],
        ),
        ["A rhyme that many teachers use", "“If the p is low, the null must go.”"],
      ],
      "Small p-value: reject. Large: fail to reject. Never “accept.”",
    ),
    section(
      "conclude",
      "Write the conclusion.",
      [
        "“Because the p-value of 0.023 is less than α = 0.05, we reject H₀. There is convincing evidence that the proportion of all packs that hold a rare card is less than 0.20.”",
        table(
          "Three parts, every time",
          ["Part", "In the example"],
          [
            ["Compare the p-value with α", "0.023 is less than 0.05"],
            ["Give the decision", "We reject H₀"],
            [
              "State Hₐ in context",
              "Convincing evidence that fewer than 20% of all packs hold a rare card",
            ],
          ],
        ),
        [
          "Words to avoid",
          "Do not write “prove,” “accept H₀,” or “the company is lying.” A test gives evidence about a proportion.",
        ],
      ],
      "Compare, decide, and say it in context.",
    ),
  ],
  terms: {
    "Test statistic":
      "A number that tells how far the sample result is from the null value, in standard deviations.",
    "Significance level":
      "The cutoff for the p-value, written α and chosen before the data are collected.",
    "Reject the null": "The decision when the p-value is less than or equal to α.",
    "Fail to reject the null": "The decision when the p-value is greater than α.",
    "Statistically significant":
      "Said of a result with a p-value that is less than or equal to α.",
  },
  connections: [
    {
      type: "Think",
      title: "Significant is not the same as important",
      body: "An app tests a new button with 2 million visitors. The share who click rises from 5.0% to 5.1%, with a p-value of 0.00001.",
      transferQuestion: "Is the result statistically significant? Is it important?",
      feedback:
        "It is statistically significant: a change this large would almost never happen by chance with so many visitors. Whether it matters is another question. One more click for every thousand visitors may be worth a great deal to a huge company and nothing to a small one.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
