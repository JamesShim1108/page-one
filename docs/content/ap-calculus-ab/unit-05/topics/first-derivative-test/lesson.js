import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.4", {
  summary: "How the first derivative test identifies relative maximums and minimums.",
  minutes: 9,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "Up and then down makes a peak. Down and then up makes a valley. The First Derivative Test says exactly that, in terms of f′.",
  context:
    "A critical point is only a suspect. The signs of f′ on its two sides settle whether it is a relative extremum.",
  sections: [
    section(
      "the-test",
      "Look for a change of sign.",
      [
        "Let c be a critical point of a continuous function f. If f′ changes from positive to negative at c, then f has a relative maximum there. If f′ changes from negative to positive, f has a relative minimum. If f′ does not change sign, f has neither.",
        graph(
          "One critical point is an extremum, and one is not",
          "A curve that falls through the origin, where it is flat for an instant, keeps falling to a lowest point near (3, −6.75), and then rises steeply.",
          [-2.5, 5],
          [-9, 10],
          {
            ticks: { x: 1, y: 3 },
            functions: [
              { expr: "x^4/4 - x^3", label: "f", labelAt: -1.4, labelPosition: "w" },
            ],
            points: [
              { at: [0, 0], label: "flat, but still falling", position: "ne" },
              { at: [3, -6.75], label: "relative minimum", position: "s" },
            ],
          },
        ),
        "For f(x) = x⁴/4 − x³, f′(x) = x³ − 3x² = x²(x − 3). The critical points are 0 and 3. The factor x² is never negative, so f′ changes sign only at 3.",
        sort(
          "What happens at x = c?",
          "f is continuous, and c is a critical point. Use the signs of f′ on the two sides.",
          ["Relative maximum", "Relative minimum", "Neither"],
          [
            [
              "f′ is positive on the left and negative on the right.",
              0,
              "Up and then down.",
            ],
            [
              "f′ is negative on the left and positive on the right.",
              1,
              "Down and then up.",
            ],
            ["f′ is negative on both sides.", 2, "f falls through the point."],
            [
              "f′ is positive on both sides.",
              2,
              "f rises through the point, as x³ does at 0.",
            ],
          ],
        ),
      ],
      "Positive to negative: relative maximum. Negative to positive: relative minimum.",
    ),
    section(
      "no-derivative",
      "It works where f′ does not exist, too.",
      [
        "The test compares the two sides of c, so f′(c) itself does not matter. It works at corners and cusps, as long as f is continuous there.",
        "Take f(x) = x^(2/3). f′(x) = 2/(3∛x) is negative for x < 0 and positive for x > 0. f′(0) does not exist, but f has a relative minimum at 0.",
        [
          "Relative extrema need f to be defined",
          "For f(x) = 1/x², f′ changes from positive to negative at 0. But f(0) is undefined, so there is no maximum there. The graph goes up to infinity.",
        ],
      ],
      "Check that f is continuous at c, and then compare the signs of f′ on both sides.",
    ),
  ],
  terms: {
    "First Derivative Test":
      "A way to classify a critical point by how the sign of f′ changes there.",
    "Relative maximum":
      "A value of f that is greater than or equal to all nearby values.",
    "Relative minimum": "A value of f that is less than or equal to all nearby values.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“f′(3) = 0” is not a reason",
      body: "It shows only that 3 is a critical point. To earn the point, name the change: “f has a relative minimum at x = 3 because f′ changes from negative to positive there.”",
      transferQuestion:
        "f′(x) = (x − 1)(x + 2). Where does f have a relative maximum? Give a reason.",
      feedback:
        "At x = −2, because f′ changes from positive to negative there. For example, f′(−3) = 4 and f′(0) = −2.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
