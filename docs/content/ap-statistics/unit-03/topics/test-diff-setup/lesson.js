import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.12", {
  summary:
    "Are two groups really different, or did the samples just come out that way? Set up the test.",
  minutes: 6,
  learningGoals: [
    "3.12.A Identify an appropriate testing method for the difference between two population proportions.",
    "3.12.B Identify the null and alternative hypotheses.",
    "3.12.C Verify the conditions.",
  ],
  bigIdea:
    "If the null says that the two groups are the same, treat them as one group. This is why you pool.",
  context:
    "The procedure is a two-sample z-test for a difference between two population proportions.",
  sections: [
    section(
      "hypotheses",
      "Write the hypotheses.",
      [
        "Does a reminder postcard raise the proportion of people who vote? Let p₁ be the proportion of all registered voters in the county who would vote if they got a postcard, and p₂ the proportion who would vote without one.",
        table(
          "Two ways to write the same thing",
          ["Hypothesis", "As a difference", "As a comparison"],
          [
            ["Null", "H₀: p₁ − p₂ = 0", "H₀: p₁ = p₂"],
            ["Alternative", "Hₐ: p₁ − p₂ > 0", "Hₐ: p₁ > p₂"],
          ],
        ),
        sort(
          "Which alternative?",
          "Group 1 is people under 30, and group 2 is people over 60.",
          ["p₁ > p₂", "p₁ < p₂", "p₁ ≠ p₂"],
          [
            [
              "Are younger people more likely to rent?",
              0,
              "The question gives a direction, with group 1 higher.",
            ],
            [
              "Do the two age groups differ in how many read a newspaper?",
              2,
              "“Differ” has no direction.",
            ],
            [
              "Are younger people less likely to have a landline?",
              1,
              "The question gives a direction, with group 1 lower.",
            ],
            [
              "Is there a difference in the proportion who own a car?",
              2,
              "It could go either way.",
            ],
          ],
        ),
      ],
      "Null: no difference. Say which group is which.",
    ),
    section(
      "pool",
      "Pool the samples.",
      [
        "A test starts by assuming that the null is true. If p₁ and p₂ are equal, then both samples come from groups with the same proportion, and the best estimate of it uses everyone. This is the pooled proportion, written p̂c.",
        "Of 200 voters who got a postcard, 90 voted. Of 200 who did not, 70 voted. So p̂c = (90 + 70)/(200 + 200) = 160/400 = 0.40.",
        table(
          "When do you pool?",
          ["Procedure", "Pool?", "Why"],
          [
            ["Test of H₀: p₁ = p₂", "Yes", "You assume that they are equal"],
            ["Interval for p₁ − p₂", "No", "You assume nothing about them"],
          ],
        ),
        [
          "Not the average of the two",
          "If the samples have different sizes, the pooled proportion is not halfway between p̂₁ and p̂₂. Add the successes, and divide by all of the people.",
        ],
      ],
      "All of the successes over all of the people.",
    ),
    section(
      "conditions",
      "Check, with the pooled proportion.",
      [
        order(
          "Set up the postcard test",
          "Voters were assigned at random to the two groups. Put the steps in order.",
          [
            "Define p₁ and p₂",
            "Write H₀: p₁ = p₂ and Hₐ: p₁ > p₂",
            "Name the two-sample z-test for a difference in proportions",
            "Check the random assignment",
            "Find p̂c = 0.40, and check the counts: 200 × 0.40 = 80 and 200 × 0.60 = 120 for each group",
          ],
          "For two random samples, you would also check that each is less than 10% of its population.",
        ),
      ],
      "Random, 10% if you sampled, and four large counts.",
    ),
  ],
  terms: {
    "Two-sample z-test": "The test for a difference between two population proportions.",
    "Pooled proportion":
      "All of the successes in both samples divided by all of the people in both.",
    "No difference": "What the null hypothesis says: p₁ − p₂ = 0.",
    "Treatment effect":
      "The difference that a treatment makes, compared with no treatment.",
  },
  connections: [
    {
      type: "Think",
      title: "Why not test each group alone?",
      body: "A student suggests testing whether p₁ is greater than 0.40 and then whether p₂ is less than 0.40.",
      transferQuestion: "Why does this not answer the question?",
      feedback:
        "The question is whether the two groups differ, and 0.40 is only an estimate that came from the data. Two separate tests could both fail to reject even if the groups are really different. One test of the difference uses all of the data for the question that you asked.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
