import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary: "Before you look for evidence, write down what you would believe without it.",
  minutes: 7,
  learningGoals: [
    "3.5.A Identify an appropriate testing method for a population proportion.",
    "3.5.B Identify the null and alternative hypotheses for a population proportion.",
    "3.5.C Verify the conditions for a one-sample z-test.",
  ],
  bigIdea:
    "The null says that nothing is going on. The alternative is what you hope to show.",
  context:
    "An interval estimates p. A test asks if one claimed value of p is believable.",
  sections: [
    section(
      "two-hypotheses",
      "Two hypotheses.",
      [
        "A company says that 20% of its game packs hold a rare card. You think that the true proportion is lower. Let p be the proportion of all packs that hold a rare card.",
        table(
          "Set it up",
          ["Hypothesis", "Symbols", "In words"],
          [
            ["Null", "H₀: p = 0.20", "The company’s claim is true"],
            ["Alternative", "Hₐ: p < 0.20", "Fewer packs than claimed hold a rare card"],
          ],
        ),
        table(
          "Three kinds of alternative",
          ["The question says", "Hₐ", "Kind"],
          [
            ["less than, fewer, decreased", "p < p₀", "One-sided"],
            ["more than, higher, increased", "p > p₀", "One-sided"],
            ["different from, changed", "p ≠ p₀", "Two-sided"],
          ],
        ),
        [
          "Three rules",
          "Hypotheses are about p and never about p̂. The null always has an equal sign. Write both before you look at the data.",
        ],
      ],
      "Null: equal. Alternative: less, more, or not equal.",
    ),
    section(
      "direction",
      "Read the question for its direction.",
      [
        sort(
          "Which alternative?",
          "Choose the form of Hₐ.",
          ["p < p₀", "p > p₀", "p ≠ p₀"],
          [
            [
              "A dentist says that 70% of patients floss. You suspect that this is too high.",
              0,
              "You think that the truth is lower.",
            ],
            [
              "Last year, 45% of voters turned out. Has this changed?",
              2,
              "“Changed” could be up or down.",
            ],
            [
              "A new ad is meant to raise sales above 12% of visitors.",
              1,
              "The company hopes for more.",
            ],
            [
              "A coin should land heads half of the time. Is it fair?",
              2,
              "It could be unfair in either direction.",
            ],
          ],
        ),
      ],
      "Look for the word that gives a direction. If there is none, use ≠.",
    ),
    section(
      "conditions",
      "Name the test and check it.",
      [
        "The procedure is a one-sample z-test for a population proportion.",
        order(
          "Set up the test for the card packs",
          "You open 100 packs that were chosen at random. Put the steps in order.",
          [
            "Define p as the proportion of all packs that hold a rare card",
            "Write H₀: p = 0.20 and Hₐ: p < 0.20",
            "Name the one-sample z-test for a population proportion",
            "Check that the packs are a random sample and are less than 10% of all packs",
            "Check that 100 × 0.20 = 20 and 100 × 0.80 = 80 are both at least 10",
          ],
          "Then you can calculate, as in Topic 3.7.",
        ),
        table(
          "Which proportion goes in the large counts check?",
          ["Procedure", "Use", "Because"],
          [
            ["Confidence interval", "p̂", "It is the only estimate that you have"],
            ["Test", "p₀", "You assume that the null hypothesis is true"],
          ],
        ),
      ],
      "For a test, use p₀ everywhere except in the center of your data.",
    ),
  ],
  terms: {
    "Null hypothesis":
      "The claim that nothing has changed or that a stated value is right, written H₀.",
    "Alternative hypothesis": "The claim that you look for evidence for, written Hₐ.",
    "One-sided test":
      "A test in which the alternative has a direction, less than or greater than.",
    "Two-sided test": "A test in which the alternative says only “not equal to.”",
    "Null value": "The value of the parameter in the null hypothesis, written p₀.",
  },
  connections: [
    {
      type: "Compare",
      title: "Like a trial",
      body: "In a court, a person is assumed to be innocent. The state has to give strong evidence of guilt.",
      transferQuestion:
        "Match this to a test: what is the null, and why is a verdict called “not guilty” and not “innocent”?",
      feedback:
        "The null is that the person is innocent. A verdict of “not guilty” means that the evidence was not strong enough. It does not prove innocence. In the same way, a test may fail to find evidence against the null, but it never proves that the null is true.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
