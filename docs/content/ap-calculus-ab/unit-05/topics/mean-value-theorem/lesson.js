import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "How the mean value theorem relates an average rate of change to an instantaneous one.",
  minutes: 10,
  learningGoals: [
    "FUN-1.B Justify conclusions about functions by applying the Mean Value Theorem over an interval.",
  ],
  bigIdea:
    "If you average 60 miles per hour on a trip, then at some moment your speed was exactly 60. The Mean Value Theorem says the same about any smooth function.",
  context:
    "This unit uses derivatives to prove things about functions. The Mean Value Theorem is what makes most of those proofs work.",
  sections: [
    section(
      "the-theorem",
      "Somewhere, the tangent is parallel to the secant.",
      [
        "Suppose that f is continuous on [a, b] and differentiable on (a, b). Then there is at least one number c in (a, b) with f′(c) = (f(b) − f(a))/(b − a).",
        graph(
          "Move the point until the tangent is parallel to the secant",
          "The curve y = x²/2 from x = 0 to x = 4, with a dashed secant line of slope 2 through its endpoints and a tangent line at the point where x = 1. The tangent is parallel to the secant when the point is at x = 2.",
          [-1, 5],
          [-2, 9],
          {
            ticks: { x: 1, y: 2 },
            sliders: [{ name: "c", label: "c", min: 0.5, max: 3.5, step: 0.5, value: 1 }],
            functions: [
              { expr: "x^2/2", domain: [0, 4], endpoints: ["closed", "closed"] },
              { expr: "c*x - c^2/2", color: 2 },
            ],
            segments: [
              {
                from: [0, 0],
                to: [4, 8],
                dashed: true,
                label: "slope 2",
                labelAt: 2.6,
                labelPosition: "nw",
              },
            ],
            points: [{ at: ["c", "c^2/2"], label: "slope {c}", position: "se" }],
          },
        ),
        "For f(x) = x²/2 on [0, 4], the secant slope is (8 − 0)/4 = 2. Since f′(x) = x, the theorem’s number is c = 2.",
        [
          "It promises that c exists",
          "The theorem does not tell you where c is, and there may be more than one. To find c, solve f′(c) = average rate of change, and keep only solutions inside the interval.",
        ],
      ],
      "Average rate of change = instantaneous rate of change, at least once inside the interval.",
    ),
    section(
      "check-conditions",
      "No conditions, no conclusion.",
      [
        "The function |x| on [−1, 1] shows why. The secant slope is 0, but f′(x) is only ever −1 or 1. The corner at 0 breaks the theorem, because |x| is not differentiable there.",
        sort(
          "Does the theorem apply?",
          "Check continuity on the closed interval and differentiability on the open one.",
          ["Applies", "Does not apply"],
          [
            ["x³ − x on [0, 2]", 0, "Polynomials are differentiable everywhere."],
            ["1/x on [−1, 1]", 1, "The function is not continuous at x = 0."],
            [
              "√x on [0, 9]",
              0,
              "It is continuous on [0, 9] and differentiable on (0, 9). The endpoint 0 does not need a derivative.",
            ],
            ["|x − 2| on [0, 5]", 1, "There is a corner at x = 2, inside the interval."],
          ],
        ),
        [
          "Differentiable is enough",
          "If a problem says that f is differentiable on an interval, then f is also continuous there. Say both when you use the theorem.",
        ],
      ],
      "Continuous on [a, b] and differentiable on (a, b). Write both before you use the theorem.",
    ),
  ],
  terms: {
    "Mean Value Theorem":
      "If f is continuous on [a, b] and differentiable on (a, b), then f′(c) = (f(b) − f(a))/(b − a) for some c in (a, b).",
    "Secant line":
      "A line through two points of a graph. Its slope is an average rate of change.",
    "Rolle’s Theorem":
      "The special case of the Mean Value Theorem with f(a) = f(b), so that f′(c) = 0 for some c.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which theorem is it?",
      body: "A question about a value of f calls for the Intermediate Value Theorem. A question about a value of f′ usually calls for the Mean Value Theorem. State the conditions, compute the average rate of change, and then name the theorem.",
      transferQuestion:
        "W is differentiable, W(0) = 50, and W(10) = 80. Must there be a time t in (0, 10) with W′(t) = 3?",
      feedback:
        "Yes. W is differentiable, so it is also continuous, and (80 − 50)/10 = 3. By the Mean Value Theorem, W′(t) = 3 for some t in (0, 10).",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
