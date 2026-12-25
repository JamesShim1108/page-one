import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "A short decision path for any limit, and mixed practice in choosing the method.",
  minutes: 8,
  learningGoals: [
    "Choose an appropriate procedure for determining a limit, drawing on objectives LIM-1.C, LIM-1.D, and LIM-1.E.",
  ],
  bigIdea:
    "On an exam nobody tells you which method to use. Substitute first, and let the result tell you what to do next.",
  context:
    "This topic adds no new rules. It mixes the methods of Topics 1.3 to 1.6, because choosing is a separate skill from doing.",
  sections: [
    section(
      "decision-path",
      "Substitute, and then read the result.",
      [
        table(
          "What substitution tells you",
          ["Result", "Meaning", "Next step"],
          [
            [
              "A real number",
              "The function is continuous there",
              "Stop. That is the limit.",
            ],
            [
              "A nonzero number over 0",
              "The function is unbounded near c",
              "Check the sign on each side",
            ],
            [
              "0/0",
              "Indeterminate",
              "Factor, use a conjugate, combine fractions, or use an identity",
            ],
            [
              "Different formulas on each side",
              "A piecewise function or an absolute value",
              "Find both one-sided limits",
            ],
          ],
        ),
        order(
          "The decision path",
          "Put the questions in the order you should ask them.",
          [
            "Does the formula change at c? If so, take each side separately",
            "What happens when I substitute c?",
            "If the result is 0/0, which rewrite fits the expression?",
            "After rewriting, does substitution give a number?",
          ],
          "Check for a piecewise formula first, because substitution uses only one of the pieces.",
        ),
      ],
      "Substitution is a diagnosis as well as a method.",
    ),
    section(
      "matching",
      "Match the method to the expression.",
      [
        sort(
          "Choose a method",
          "Decide the best first move after checking what substitution gives.",
          [
            "Just substitute",
            "Factor and cancel",
            "Use a conjugate",
            "Compare the two sides",
          ],
          [
            ["lim x→1 (x² + 3)/(x + 1)", 0, "Substitution gives 4/2 = 2."],
            [
              "lim x→−2 (x² + 5x + 6)/(x + 2)",
              1,
              "Substitution gives 0/0, and both parts are polynomials.",
            ],
            [
              "lim x→1 (√(x + 3) − 2)/(x − 1)",
              2,
              "Substitution gives 0/0 with a square root.",
            ],
            [
              "lim x→0 |x|/x",
              3,
              "The absolute value has a different formula on each side of 0.",
            ],
            [
              "lim x→π (sin x + cos x)",
              0,
              "Both functions are continuous, so the limit is 0 + (−1) = −1.",
            ],
          ],
        ),
        "An absolute value is a piecewise function. In lim x→4 |x − 4|/(x − 4), the expression is −1 for x < 4 and 1 for x > 4, so the limit does not exist.",
        [
          "Do not over-work",
          "Students often factor when substitution already works. In lim x→5 (x² − 9)/(x − 3), substitution gives 16/2 = 8 right away.",
        ],
      ],
      "Look at the form of the expression at c, not only at how complicated it seems.",
    ),
  ],
  terms: {
    "Decision path": "A fixed order of questions that leads to a method.",
    "Piecewise-defined function":
      "A function with different formulas on different intervals.",
  },
  connections: [
    {
      type: "How to study",
      title: "Mix the types",
      body: "Practicing one type in a row feels easier, but it hides the hard part, which is deciding what to do. Mixed sets like the topic quiz train that choice.",
      transferQuestion:
        "Which method would you use for lim x→2 (x³ − 8)/(x − 2), and what is the limit?",
      feedback:
        "Substitution gives 0/0 with polynomials, so factor: x³ − 8 = (x − 2)(x² + 2x + 4). The limit is 4 + 4 + 4 = 12.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
