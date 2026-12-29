import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.9", {
  summary: "Two groups, two means, one question: could they be the same?",
  minutes: 5,
  learningGoals: [
    "4.9.A Identify an appropriate testing method and the parameters.",
    "4.9.B Identify the null and alternative hypotheses.",
    "4.9.C Verify the conditions.",
  ],
  bigIdea:
    "The null says that the two population means are equal. Your job is to see whether the data can put up with that.",
  context: "This is Topic 4.4 again with a second group.",
  sections: [
    section(
      "procedure",
      "Name the test",
      [
        "Use a two-sample t-test for a difference between two population means. The clues are two independent groups and a number for each person or thing.",
        sort(
          "Which test?",
          "Choose the right test for each question.",
          [
            "Two-sample t-test",
            "One-sample t-test",
            "Two-sample z-test",
            "Chi-square test",
          ],
          [
            [
              "Do nurses sleep fewer hours, on average, than teachers?",
              0,
              "There are two groups and a number.",
            ],
            [
              "Did the same 30 runners get faster after a month?",
              1,
              "Pairs become one list of differences.",
            ],
            [
              "Is the proportion who vote higher in one city than in another?",
              2,
              "There are two proportions.",
            ],
            [
              "Is favorite sport associated with grade level?",
              3,
              "There are two categorical variables.",
            ],
          ],
        ),
      ],
      "Two groups, one number for each.",
    ),
    section(
      "parameter",
      "Define both means",
      [
        "“Let μ₁ be the mean daily screen time, in hours, of all 9th graders in the state, and let μ₂ be the mean for all 12th graders in the state.” Then the subscripts have a meaning, and so does the sign.",
      ],
      "Mean, variable, population, twice.",
    ),
    section(
      "hypotheses",
      "Write the hypotheses",
      [
        table(
          "The null never changes",
          ["Question", "H₀", "Hₐ"],
          [
            ["Are they different?", "μ₁ = μ₂", "μ₁ ≠ μ₂"],
            ["Is the first larger?", "μ₁ = μ₂", "μ₁ > μ₂"],
            ["Is the first smaller?", "μ₁ = μ₂", "μ₁ < μ₂"],
          ],
        ),
        "You may also write each one as a difference. “μ₁ > μ₂” and “μ₁ − μ₂ > 0” say the same thing.",
      ],
      "Equal in H₀, always.",
    ),
    section(
      "conditions",
      "Check the conditions",
      [
        table(
          "Two samples or an experiment",
          ["Condition", "Two random samples", "Experiment"],
          [
            [
              "Randomization",
              "both random, and independent",
              "treatments assigned at random",
            ],
            ["10%", "each n is at most 10% of its population", "not needed"],
            [
              "Sample data",
              "both n ≥ 30, or both populations normal, or no strong skewness or outliers",
              "the same",
            ],
          ],
        ),
        "The way that the data were collected also decides how far the result reaches. Volunteers who were assigned at random can support a claim about cause, but only for people like them.",
      ],
      "Two of everything, except in an experiment.",
    ),
  ],
  terms: {
    "Two-sample t-test":
      "A test of whether the means of two populations differ, from independent samples or groups.",
    "Null hypothesis for two means":
      "The claim that μ₁ = μ₂, or that the difference is 0.",
    "Scope of inference":
      "The people or things to which a conclusion may be applied, and whether it may be about cause.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One word changes the test",
      body: "“Forty students used app A and app B, and we compared the mean number of words they learned.”",
      transferQuestion: "What do you need to know before you can choose a test?",
      feedback:
        "Whether each student used both apps or only one. If all 40 used both, the data are paired, and you need a one-sample t-test on the differences. If 20 used each one, you need a two-sample t-test. If a question seems unclear, look for words such as “each” and “the same.”",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
