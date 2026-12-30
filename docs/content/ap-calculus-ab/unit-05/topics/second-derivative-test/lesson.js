import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.7", {
  summary: "How the second derivative test classifies critical points.",
  minutes: 9,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "If the graph is flat at c and bends up there, c is the bottom of a cup. If it bends down, c is the top of a hill.",
  context:
    "The First Derivative Test needs the sign of f′ on two sides. When f″ is easy to find, this test needs only one number.",
  sections: [
    section(
      "the-test",
      "Flat, and bending which way?",
      [
        "Suppose that f′(c) = 0. If f″(c) > 0, then f has a relative minimum at c. If f″(c) < 0, then f has a relative maximum at c. If f″(c) = 0, the test does not tell you anything.",
        graph(
          "f(x) = x³ − 3x, with f″(x) = 6x",
          "A cubic curve with a hill at (−1, 2), where the graph bends down, and a valley at (1, −2), where it bends up.",
          [-3, 3],
          [-5, 5],
          {
            ticks: { x: 1, y: 1 },
            functions: [{ expr: "x^3 - 3x" }],
            points: [
              { at: [-1, 2], label: "f″(−1) = −6", position: "n" },
              { at: [1, -2], label: "f″(1) = 6", position: "s" },
            ],
          },
        ),
        "It can feel backward that a negative number gives a maximum. Think of the shape: a negative second derivative bends the graph down, and the top of a hill bends down.",
        sort(
          "What does the Second Derivative Test say?",
          "Each row gives values at x = c.",
          ["Relative maximum", "Relative minimum", "No conclusion"],
          [
            ["f′(c) = 0 and f″(c) = −3", 0, "Flat and bending down."],
            ["f′(c) = 0 and f″(c) = 8", 1, "Flat and bending up."],
            ["f′(c) = 0 and f″(c) = 0", 2, "x⁴, −x⁴, and x³ all do this at 0."],
            [
              "f′(c) = 2 and f″(c) = −3",
              2,
              "c is not a critical point, so the test does not apply.",
            ],
          ],
        ),
        [
          "“No conclusion” is not “no extremum”",
          "When f″(c) = 0, go back to the First Derivative Test. For x⁴ it finds a relative minimum at 0, and for x³ it finds neither.",
        ],
      ],
      "f′(c) = 0 with f″(c) > 0: minimum. With f″(c) < 0: maximum. With f″(c) = 0: try another test.",
    ),
    section(
      "only-one",
      "When there is only one critical point.",
      [
        "Suppose that a continuous function has just one critical point on an interval, and it is a relative minimum. Then it is also the absolute minimum on that interval. The same is true for a maximum.",
        "The reason is simple. To go lower somewhere else, the graph would have to turn around, and each turn would be another critical point.",
        "For f(x) = x² + 16/x with x > 0, f′(x) = 2x − 16/x² is 0 only at x = 2, and f″(x) = 2 + 32/x³ is positive there. So f(2) = 12 is the absolute minimum for x > 0. There are no endpoints to compare, and none are needed.",
      ],
      "One critical point + relative extremum = absolute extremum on that interval.",
    ),
  ],
  terms: {
    "Second Derivative Test":
      "If f′(c) = 0, then f″(c) > 0 gives a relative minimum and f″(c) < 0 gives a relative maximum.",
    Inconclusive:
      "Not giving an answer. The Second Derivative Test is inconclusive when f″(c) = 0.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "State both facts",
      body: "The test has two conditions. Write “f′(2) = 0 and f″(2) = 6 > 0, so f has a relative minimum at x = 2.” If you leave out f′(2) = 0, the argument is not complete.",
      transferQuestion:
        "g is twice differentiable, g′(5) = 0, and g″(5) = −1. What can you conclude about g at x = 5?",
      feedback: "g has a relative maximum at x = 5, because g′(5) = 0 and g″(5) < 0.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
