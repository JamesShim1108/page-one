import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "How to measure change over an interval, and how a limit turns that into change at one instant.",
  minutes: 10,
  learningGoals: [
    "CHA-2.A Determine average rates of change using difference quotients.",
    "CHA-2.B Represent the derivative of a function as the limit of a difference quotient.",
  ],
  bigIdea:
    "An average rate of change is the slope of a secant line. Its limit, as the interval shrinks to a point, is the instantaneous rate of change.",
  context:
    "Unit 1 opened by asking whether change can happen at an instant. You now have limits, so you can answer with a definition.",
  sections: [
    section(
      "average-rate",
      "A difference quotient gives an average rate.",
      [
        "The average rate of change of f over an interval is the change in output divided by the change in input. That fraction is called a difference quotient.",
        table(
          "Two ways to write the same idea",
          ["Interval", "Difference quotient"],
          [
            ["From a to a + h", "(f(a + h) − f(a))/h"],
            ["From a to x", "(f(x) − f(a))/(x − a)"],
          ],
        ),
        "In the first form, h is the width of the interval. In the second, the width is x − a. Setting x = a + h changes one into the other.",
        "Let f(x) = x² + 1. From x = 1 to x = 4, the outputs go from 2 to 17, so the average rate is (17 − 2)/(4 − 1) = 5. On a graph, 5 is the slope of the secant line through (1, 2) and (4, 17).",
        [
          "Units come along",
          "A rate has output units per input unit. If f is in meters and x is in seconds, the average rate is in meters per second.",
        ],
      ],
      "Average rate of change = change in output ÷ change in input = slope of the secant line.",
    ),
    section(
      "instantaneous-rate",
      "Let the interval shrink.",
      [
        "The instantaneous rate of change of f at x = a is the limit of those difference quotients, if the limit exists. It is written f′(a), read “f prime of a.”",
        graph(
          "Shrink h and watch the secant line settle",
          "The parabola y = x² with a line through the fixed point (1, 1) and a second point at x = 1 + h. As h shrinks to 0, the slope of the line approaches 2.",
          [-2, 4],
          [-3, 10],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              { name: "h", label: "h, the width", min: 0, max: 2, step: 0.1, value: 2 },
            ],
            functions: [
              { expr: "x^2", label: "f(x) = x²", labelAt: -1.7, labelPosition: "ne" },
              { expr: "(2 + h)*(x - 1) + 1", color: 2, dashed: true },
            ],
            points: [
              { at: [1, 1], label: "(1, 1)", position: "se" },
              {
                at: ["1 + h", "(1 + h)^2"],
                label: "slope {2 + h}",
                position: "w",
              },
            ],
          },
        ),
        "You cannot set h = 0 in the difference quotient itself, because it becomes 0/0. Simplify first and then take the limit, as in Topic 1.6.",
        order(
          "Find f′(2) for f(x) = x² − 3x",
          "Put the steps in order.",
          [
            "Write the limit: lim h→0 (f(2 + h) − f(2))/h",
            "Substitute: ((2 + h)² − 3(2 + h) − (−2))/h",
            "Expand: (4 + 4h + h² − 6 − 3h + 2)/h",
            "Combine: (h + h²)/h",
            "Cancel h: 1 + h",
            "Take the limit: f′(2) = 1",
          ],
          "Every term without an h cancels in the numerator. If yours do not, check f(2 + h) and f(2).",
        ),
      ],
      "f′(a) = lim h→0 (f(a + h) − f(a))/h = lim x→a (f(x) − f(a))/(x − a).",
    ),
  ],
  terms: {
    "Difference quotient":
      "The change in a function’s output divided by the change in its input.",
    "Average rate of change":
      "The difference quotient over an interval, equal to the slope of a secant line.",
    "Instantaneous rate of change":
      "The limit of average rates of change as the interval shrinks to a single point.",
    "Secant line": "A line through two points on a graph.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Substitute for every x",
      body: "f(2 + h) means that 2 + h replaces each x in the formula. It does not mean f(2) + h. For f(x) = x², f(2 + h) = (2 + h)² = 4 + 4h + h².",
      transferQuestion:
        "The temperature of a cup of tea falls from 90°C to 66°C in 8 minutes. What is the average rate of change, with units?",
      feedback: "(66 − 90)/8 = −3 degrees Celsius per minute.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
