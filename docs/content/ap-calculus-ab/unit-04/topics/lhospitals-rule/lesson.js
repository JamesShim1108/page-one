import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("4.7", {
  summary: "How to use derivatives to find limits of the forms 0/0 and ∞/∞.",
  minutes: 10,
  learningGoals: [
    "LIM-4.A Determine limits of functions that result in indeterminate forms.",
  ],
  bigIdea:
    "When the top and the bottom both go to 0, or both go to infinity, compare how fast they get there. That is a job for derivatives.",
  context:
    "In Unit 1 you got past 0/0 by factoring or rewriting. Some limits, such as (eˣ − 1)/x at 0, cannot be factored. Now you have another tool.",
  sections: [
    section(
      "the-rule",
      "Check the form, and then compare the derivatives.",
      [
        "Suppose that f(x) and g(x) both approach 0, or both approach ±∞, as x approaches a. Then the limit of f(x)/g(x) equals the limit of f′(x)/g′(x), if that second limit exists. The same is true as x approaches ±∞.",
        graph(
          "Near 0, eˣ − 1 and x are almost the same line",
          "The curve y = eˣ − 1 and the line y = x. They touch at the origin, where both have slope 1, and separate slowly on either side.",
          [-3, 3],
          [-2, 4],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "e^x - 1", label: "eˣ − 1", labelAt: 1.3, labelPosition: "nw" },
              {
                expr: "x",
                label: "x",
                labelAt: 2,
                labelPosition: "se",
                color: 2,
                dashed: true,
              },
            ],
            points: [{ at: [0, 0] }],
          },
        ),
        "Here is why it works for 0/0. Near a, each function is close to its tangent line. So f(x)/g(x) is close to f′(a)(x − a) divided by g′(a)(x − a), and the factor x − a cancels.",
        "For (eˣ − 1)/x at 0, both parts approach 0. The derivatives are eˣ and 1, so the limit is e⁰/1 = 1.",
        [
          "This is not the quotient rule",
          "Differentiate the top and the bottom separately. The quotient rule gives the derivative of a quotient, which is a different question.",
        ],
      ],
      "Confirm 0/0 or ∞/∞ first. Then take the limit of f′(x)/g′(x).",
    ),
    section(
      "when-to-use-it",
      "When the rule applies, and when it does not.",
      [
        sort(
          "Does L’Hospital’s Rule apply?",
          "Substitute first and look at the form.",
          ["Yes", "No"],
          [
            ["(sin 3x)/x as x → 0", 0, "The form is 0/0. The limit is 3."],
            [
              "(x² + 1)/(x + 3) as x → 2",
              1,
              "Substitution gives 5/5 = 1. The limit is already known.",
            ],
            ["(ln x)/x as x → ∞", 0, "The form is ∞/∞. The limit is 0."],
            [
              "(cos x)/x as x → 0⁺",
              1,
              "The form is 1/0, which is not indeterminate. The limit is ∞.",
            ],
            [
              "(1 − cos x)/x² as x → 0",
              0,
              "The form is 0/0. You need to use the rule twice.",
            ],
          ],
        ),
        "If the new limit is again 0/0 or ∞/∞, you can use the rule again. For (1 − cos x)/x², one step gives (sin x)/(2x), still 0/0. A second step gives (cos x)/2, so the limit is 1/2.",
        [
          "What the exam covers",
          "The AP Exam uses the forms 0/0 and ∞/∞. Other indeterminate forms, such as 0 · ∞, are not assessed.",
        ],
      ],
      "Check the form before every use, including the second one.",
    ),
  ],
  terms: {
    "Indeterminate form":
      "A form such as 0/0 or ∞/∞ that does not tell you the limit by itself.",
    "L’Hospital’s Rule":
      "For the forms 0/0 and ∞/∞, the limit of f(x)/g(x) equals the limit of f′(x)/g′(x), if that limit exists.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the two limits separately",
      body: "On a free-response question, first write that the limit of the top is 0 and that the limit of the bottom is 0, as two statements. Then use the rule. Do not write that the limit “equals 0/0,” because 0/0 is not a number.",
      transferQuestion: "Find the limit of (x³ − 1)/(ln x) as x approaches 1.",
      feedback:
        "The top and the bottom both approach 0. The derivatives are 3x² and 1/x, so the limit is 3/1 = 3.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "albert-lhospital"],
});
