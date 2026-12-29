import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Why a differentiable function must be continuous, and the ways a continuous function can fail to be differentiable.",
  minutes: 11,
  learningGoals: [
    "FUN-2.A Explain the relationship between differentiability and continuity.",
  ],
  bigIdea:
    "A graph has a derivative where it is connected and has a single slope that is a real number.",
  context:
    "The derivative is a limit, and limits can fail to exist. This topic shows what that failure looks like on a graph.",
  sections: [
    section(
      "differentiable-implies-continuous",
      "Differentiable means continuous, but not the reverse.",
      [
        "If f is differentiable at x = c, then f is continuous at x = c. In (f(x) − f(c))/(x − c), the denominator goes to 0. The quotient can approach a real number only if the numerator goes to 0 too, and that means f(x) → f(c).",
        "Turn the statement around with care. If f is not continuous at c, then f is not differentiable at c. But if f is continuous at c, you do not yet know whether it is differentiable.",
        "The standard example is f(x) = |x|. It is continuous at 0, with slope −1 on the left and slope 1 on the right. The two one-sided limits of the difference quotient differ, so f′(0) does not exist.",
        graph(
          "The graph of f(x) = |x|",
          "A V-shaped graph with its corner at the origin.",
          [-4, 4],
          [-1, 5],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              {
                expr: "-x",
                domain: [-4, 0],
                label: "slope −1",
                labelAt: -2,
                labelPosition: "ne",
              },
              {
                expr: "x",
                domain: [0, 4],
                label: "slope 1",
                labelAt: 2,
                labelPosition: "nw",
              },
            ],
          },
        ),
        sort(
          "Does it follow?",
          "f is defined for all real numbers. Decide whether the conclusion must be true.",
          ["Must be true", "Might be false"],
          [
            [
              "f′(2) = 6, so f is continuous at 2.",
              0,
              "Differentiable implies continuous.",
            ],
            [
              "f is continuous at 2, so f′(2) exists.",
              1,
              "There could be a corner at 2.",
            ],
            [
              "f is not continuous at 2, so f′(2) does not exist.",
              0,
              "A derivative at 2 would force continuity at 2.",
            ],
            [
              "f′(2) does not exist, so f is not continuous at 2.",
              1,
              "|x − 2| has no derivative at 2 but is continuous there.",
            ],
          ],
        ),
      ],
      "Differentiable ⇒ continuous. Continuous does not imply differentiable.",
    ),
    section(
      "where-derivatives-fail",
      "Four things to look for.",
      [
        "Discontinuity: a hole, jump, or asymptote. The derivative cannot exist there.",
        "Corner: the slopes from the left and right are different real numbers, as in |x| at 0.",
        "Cusp: the graph comes to a sharp point, and the slopes grow without bound with opposite signs, as in x^(2/3) at 0.",
        "Vertical tangent: the slopes on both sides grow without bound with the same sign, as in the cube root of x at 0. A vertical line has no slope.",
        graph(
          "A cusp and a vertical tangent, both at x = 0",
          "The curve y = x^(2/3) comes to a sharp point at (0, 0). The dashed curve y = cube root of x passes through (0, 0) vertically.",
          [-4, 4],
          [-3, 4],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "cbrt(x)^2", label: "x^(2/3)", labelAt: -3, labelPosition: "ne" },
              {
                expr: "cbrt(x)",
                color: 2,
                dashed: true,
                label: "∛x",
                labelAt: -3,
                labelPosition: "s",
              },
            ],
          },
        ),
      ],
      "No derivative at a discontinuity, corner, cusp, or vertical tangent.",
    ),
    section(
      "smooth-pieces",
      "Make two pieces join smoothly.",
      [
        "A piecewise function is differentiable at a boundary when two things match there: the heights, for continuity, and the slopes.",
        "Let f(x) = x² + 1 for x ≤ 2 and f(x) = ax + b for x > 2. Which a and b make f differentiable at 2? The slope of x² + 1 is 2x.",
        order(
          "Solve for a and b",
          "Put the steps in order.",
          [
            "Match the slopes at 2: 2(2) = a",
            "So a = 4",
            "Match the heights at 2: 2² + 1 = 2a + b",
            "Substitute a = 4: 5 = 8 + b",
            "So b = −3",
          ],
          "Here the slope equation has only one unknown, so it comes first. Then use the height equation.",
        ),
        graph(
          "Try to join the pieces",
          "The parabola y = x² + 1 for x up to 2, and the line y = ax + b for x greater than 2. Two sliders change a and b. The join is smooth when a is 4 and b is −3.",
          [-2, 5],
          [-2, 15],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              { name: "a", label: "a", min: 0, max: 5, step: 1, value: 1 },
              { name: "b", label: "b", min: -5, max: 5, step: 1, value: 3 },
            ],
            functions: [
              { expr: "a*x + b", domain: [2, 5], endpoints: ["open", null], color: 2 },
              { expr: "x^2 + 1", domain: [-2, 2], endpoints: [null, "closed"] },
            ],
          },
        ),
        "With a = 1 and b = 3 the pieces meet, but there is a corner. Matching slopes without matching heights is not enough either: the graph would jump.",
      ],
      "Match the heights and match the slopes. You need both.",
    ),
  ],
  terms: {
    "Differentiable at c": "Having a derivative at c: f′(c) exists as a real number.",
    Corner: "A point where the slopes from the left and right are different.",
    Cusp: "A sharp point where the slopes on the two sides are unbounded with opposite signs.",
    "Vertical tangent": "A tangent line that is vertical, so its slope is undefined.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Give the reason, not a picture",
      body: "“It has a corner” is a start. A complete reason compares limits: “The left-hand limit of the difference quotient at 0 is −1 and the right-hand limit is 1, so f′(0) does not exist.”",
      transferQuestion:
        "Is f(x) = |x − 3| + 2 differentiable at x = 3? Is it differentiable at x = 0?",
      feedback:
        "Not at 3, where the slope changes from −1 to 1. Yes at 0, where the graph is a line with slope −1.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
