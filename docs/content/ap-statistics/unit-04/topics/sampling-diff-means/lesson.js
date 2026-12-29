import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "Subtract two means, and the uncertainty in both comes along. It adds up. It never cancels.",
  minutes: 6,
  learningGoals: [
    "4.6.A Calculate the mean and standard deviation of a sampling distribution for the difference between two sample means.",
    "4.6.B Verify the conditions.",
    "4.6.C Interpret the mean, standard deviation, and probabilities.",
  ],
  bigIdea: "x̄₁ − x̄₂ centers on μ₁ − μ₂, and its variances add.",
  context: "From one mean to two. The rest of the unit compares two groups.",
  sections: [
    section(
      "center",
      "Center",
      [
        "If one population has a mean of 70 and the other has a mean of 64, the differences between sample means will center on 6. Keep the order the same from start to finish.",
      ],
      "μ₁ − μ₂, in the order you chose.",
    ),
    section(
      "spread",
      "Spread",
      [
        "For independent samples, the standard deviation of x̄₁ − x̄₂ is √(σ₁²/n₁ + σ₂²/n₂). Notice the plus sign.",
        "Why add when you are subtracting? Each sample mean could be too high or too low. The first could be high while the second is low, and then the two errors both push the difference the same way. Two sources of uncertainty give more, never less.",
        order(
          "Find the standard deviation",
          "σ₁ = 6 with n₁ = 36, and σ₂ = 8 with n₂ = 64. Put the steps in order.",
          [
            "Square each σ: 36 and 64.",
            "Divide by the sample sizes: 36/36 = 1 and 64/64 = 1.",
            "Add: 1 + 1 = 2.",
            "Take the square root: √2 ≈ 1.41.",
          ],
          "Square, divide, add, root. Adding the two standard deviations would give 2, which is wrong.",
        ),
      ],
      "Square, divide, add, root.",
    ),
    section(
      "shape",
      "Shape",
      [
        "The difference is approximately normal if both populations are, or if n₁ ≥ 30 and n₂ ≥ 30. One large sample does not make up for one small one.",
      ],
      "Check each sample by itself.",
    ),
    section(
      "conditions",
      "Conditions",
      [
        table(
          "Two kinds of study",
          ["Study", "Randomization", "10%"],
          [
            [
              "Two random samples",
              "the samples are random and independent",
              "check each one",
            ],
            ["Experiment", "treatments are assigned at random", "not needed"],
          ],
        ),
        "Independent means that nothing links a value in one sample to a value in the other. Brothers and sisters are linked. So are the same people measured twice. For these, use the differences.",
      ],
      "Independent groups, or it does not apply.",
    ),
    section(
      "use",
      "How unusual is it?",
      [
        "Suppose that two brands of tires last equally long, on average, and that the standard deviation of x̄₁ − x̄₂ is 500 miles. A difference of 300 miles would surprise no one. A difference of 1,600 miles is more than 3 standard deviations from 0, and it would make you doubt that the brands are equal. This is all that a two-sample test does.",
      ],
      "Measure the difference in standard deviations.",
    ),
  ],
  terms: {
    "Independent samples":
      "Samples in which the values in one have no link to the values in the other.",
    "Sampling distribution of x̄₁ − x̄₂":
      "The distribution of the difference between two sample means over all possible pairs of samples.",
    Variance:
      "The square of the standard deviation. Variances add when independent variables are added or subtracted.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The wrong shortcut",
      body: "A student finds that x̄₁ has a standard deviation of 3 and x̄₂ has a standard deviation of 4. He says that x̄₁ − x̄₂ has a standard deviation of 1.",
      transferQuestion:
        "What is the right value, and how can you tell at once that 1 is impossible?",
      feedback:
        "√(3² + 4²) = 5. The difference has to be more variable than either mean alone, so any answer below 4 must be wrong.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
