import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.10", {
  summary: "How to construct a confidence interval for a difference in proportions.",
  minutes: 6,
  learningGoals: [
    "3.10.A Identify an appropriate confidence interval procedure for a comparison of population proportions.",
    "3.10.B Verify the conditions.",
    "3.10.C Calculate the interval.",
    "3.10.D Calculate the margin of error.",
  ],
  bigIdea:
    "It is the same recipe: estimate ± critical value × standard error. The estimate is now a difference.",
  context:
    "The procedure is a two-sample z-interval for a difference in population proportions.",
  sections: [
    section(
      "recipe",
      "The recipe.",
      [
        table(
          "One group and two groups",
          ["Part", "One proportion", "Difference in proportions"],
          [
            ["Parameter", "p", "p₁ − p₂"],
            ["Estimate", "p̂", "p̂₁ − p̂₂"],
            ["Standard error", "√(p̂(1 − p̂)/n)", "√(p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂)"],
            ["Critical value", "z*", "z*, the same"],
          ],
        ),
        sort(
          "One or two?",
          "Which interval fits the question?",
          ["One-sample z-interval", "Two-sample z-interval"],
          [
            [
              "What proportion of cats in a city have a microchip?",
              0,
              "There is one group and one proportion.",
            ],
            [
              "How much higher is the voting rate of homeowners than that of renters?",
              1,
              "It compares two groups.",
            ],
            [
              "By how much did a reminder raise the share of patients who came?",
              1,
              "It compares two groups in an experiment.",
            ],
            [
              "About what share of the city’s streetlights are out?",
              0,
              "There is one group.",
            ],
          ],
        ),
      ],
      "Estimate ± z* × SE, with a difference in the middle.",
    ),
    section(
      "work-one",
      "Work one.",
      [
        "A dentist’s office assigns 200 patients at random. Half get a text message before their appointment, and half do not. With a text, 20 of 100 miss the appointment. Without one, 40 of 100 miss it. Find a 95% confidence interval for the difference in the proportions who miss (without a text − with a text).",
        order(
          "Build the interval",
          "Put the steps in order.",
          [
            "Define p₁ and p₂ as the proportions of patients like these who would miss without a text and with a text",
            "Name the two-sample z-interval for p₁ − p₂",
            "Check: random assignment, and counts of 40, 60, 20, and 80",
            "Find the estimate: 0.40 − 0.20 = 0.20",
            "Find SE = √(0.40 × 0.60/100 + 0.20 × 0.80/100) = √0.004 = 0.063",
            "Find 0.20 ± 1.96(0.063), or (0.076, 0.324)",
          ],
          "The 10% condition is not needed, because this is an experiment. The sentence that interprets it comes in Topic 3.11.",
        ),
      ],
      "Say which group comes first, and keep the order.",
    ),
    section(
      "watch-out",
      "Two traps.",
      [
        [
          "Do not subtract two intervals",
          "You cannot make an interval for each group and subtract the ends. The standard errors have to be combined under one square root.",
        ],
        [
          "Do not pool",
          "In Topic 3.13, a test will combine the two samples into one proportion. An interval never does, because it does not assume that the two proportions are equal.",
        ],
        table(
          "Which counts to check",
          ["Group", "Successes", "Failures"],
          [
            ["No text", "40", "60"],
            ["Text", "20", "80"],
          ],
        ),
        "All four are at least 10, so the interval is appropriate.",
      ],
      "Separate p̂’s for an interval.",
    ),
  ],
  terms: {
    "Two-sample z-interval":
      "The procedure that estimates the difference between two population proportions.",
    "Difference in proportions": "The parameter p₁ − p₂.",
    "Standard error of a difference":
      "The square root of the sum of the two estimated variances.",
    "Treatment group": "People in an experiment who get the thing that is being tested.",
  },
  connections: [
    {
      type: "Design",
      title: "Whose difference?",
      body: "The office’s patients were not a random sample of all dental patients in the country. They were assigned at random to the two groups.",
      transferQuestion:
        "What kind of conclusion does this design allow, and what kind does it not allow?",
      feedback:
        "Because the text was assigned at random, the office can say that texts caused fewer missed appointments. But it can say so only for patients like its own. To speak about all dental patients, it would need a random sample of them.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
