import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary: "How the second derivative determines the concavity of a graph.",
  minutes: 11,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "f′ tells you whether a graph goes up or down. f″ tells you whether it bends up or down.",
  context:
    "Two graphs can both rise from 0 to 10 and look very different, because one speeds up and the other slows down. Concavity is the word for that difference.",
  sections: [
    section(
      "bending",
      "Concave up means that the slopes are increasing.",
      [
        graph(
          "Follow the slope from left to right",
          "The curve y = x³ − 3x² + 2 with a movable tangent line. The slopes fall from the left until x = 1, where the curve changes its bend, and then rise.",
          [-1.6, 3.8],
          [-5, 6],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "a",
                label: "x-value of the point",
                min: -1,
                max: 3,
                step: 0.25,
                value: -0.5,
              },
            ],
            functions: [{ expr: "x^3 - 3x^2 + 2" }],
            segments: [
              {
                from: ["a - 0.6", "a^3 - 3a^2 + 2 - 0.6(3a^2 - 6a)"],
                to: ["a + 0.6", "a^3 - 3a^2 + 2 + 0.6(3a^2 - 6a)"],
              },
            ],
            points: [
              { at: ["a", "a^3 - 3a^2 + 2"], label: "slope {3a^2 - 6a}", position: "ne" },
            ],
          },
        ),
        "Move the point from left to right. Until x = 1 the slopes decrease, and the graph bends down, like a frown. After x = 1 the slopes increase, and the graph bends up, like a cup.",
        table(
          "Three ways to say the same thing",
          ["The graph of f is", "f′ is", "f″ is"],
          [
            ["concave up", "increasing", "positive"],
            ["concave down", "decreasing", "negative"],
          ],
        ),
        [
          "Concave up does not mean increasing",
          "The graph of x² for x < 0 falls, but it is concave up. Its slopes go from very negative toward 0, so they are increasing.",
        ],
      ],
      "f″ > 0: concave up. f″ < 0: concave down.",
    ),
    section(
      "inflection",
      "Points of inflection are where the bend changes.",
      [
        "A point of inflection is a point on the graph where the concavity changes. To find one, look where f″ is 0 or does not exist, and check that f″ changes sign.",
        "For f(x) = x³ − 3x² + 2, f″(x) = 6x − 6. It is negative for x < 1 and positive for x > 1. So the graph has a point of inflection at (1, 0).",
        sort(
          "Is there a point of inflection at x = 0?",
          "Check whether f″ changes sign at 0.",
          ["Yes", "No"],
          [
            ["f(x) = x³, with f″(x) = 6x", 0, "f″ changes from negative to positive."],
            [
              "f(x) = x⁴, with f″(x) = 12x²",
              1,
              "f″(0) = 0, but f″ is positive on both sides.",
            ],
            [
              "f(x) = sin x, with f″(x) = −sin x",
              0,
              "f″ changes from positive to negative at 0.",
            ],
            ["f(x) = x² + x, with f″(x) = 2", 1, "f″ is always positive."],
          ],
        ),
        [
          "f″(c) = 0 is not enough",
          "It gives you a place to check. The point counts only if the concavity changes there.",
        ],
      ],
      "Point of inflection: f″ changes sign, or equivalently f′ changes between increasing and decreasing.",
    ),
  ],
  terms: {
    "Concave up": "Bending upward. The slopes f′ are increasing.",
    "Concave down": "Bending downward. The slopes f′ are decreasing.",
    "Point of inflection": "A point on a graph where the concavity changes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two correct reasons",
      body: "You can justify a point of inflection with f″ or with f′. “f″ changes from negative to positive at x = 1” and “f′ changes from decreasing to increasing at x = 1” both earn credit. “f″(1) = 0” does not.",
      transferQuestion:
        "For f(x) = x⁴ − 4x³, f″(x) = 12x(x − 2). Where are the points of inflection?",
      feedback:
        "At x = 0 and x = 2. f″ changes from positive to negative at 0 and from negative to positive at 2.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
