import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "Why a rate at a single instant seems impossible to compute, and how shrinking intervals make it possible.",
  minutes: 9,
  learningGoals: [
    "CHA-1.A Interpret the rate of change at an instant in terms of average rates of change over intervals containing that instant.",
  ],
  bigIdea:
    "An average rate of change needs two different times. Calculus gets the rate at one time by asking what the average rates approach as the interval shrinks.",
  context:
    "This topic asks the question that starts the whole course. The rest of Unit 1 builds the tool that answers it, the limit. Unit 2 turns the answer into the derivative.",
  sections: [
    section(
      "average-rate",
      "An average rate compares two points.",
      [
        "The average rate of change of f over [a, b] is (f(b) − f(a))/(b − a). On a graph, it is the slope of the secant line, the line through the two points.",
        "Suppose a ball has rolled s(t) = t² feet after t seconds. From t = 1 to t = 3 its average speed is (9 − 1)/(3 − 1) = 4 feet per second.",
        "Now ask how fast it is going at exactly t = 1. The formula needs a second time. If you use t = 1 twice, you get (1 − 1)/(1 − 1) = 0/0, which is undefined. No time passes at an instant, so there is nothing to divide by.",
      ],
      "An average rate is the slope of a secant line. It is undefined over an interval of length zero.",
    ),
    section(
      "shrinking-intervals",
      "Shrinking intervals close in on an instant.",
      [
        "Instead of using a single instant, use very short intervals that start there.",
        table(
          "Average speed of the ball from t = 1 to t = 1 + h",
          ["h (seconds)", "Average speed (feet per second)"],
          [
            ["1", "3"],
            ["0.5", "2.5"],
            ["0.1", "2.1"],
            ["0.01", "2.01"],
            ["0.001", "2.001"],
          ],
        ),
        "The average speeds approach 2 feet per second. That number is the instantaneous rate of change at t = 1. No row in the table equals 2, but the rows get as close to 2 as you like.",
        graph(
          "The secant line from (1, 1) as the second point slides toward it",
          "The curve y = x squared with a line through (1, 1) and a second point that moves with a slider. As h shrinks, the line becomes nearly the tangent line at (1, 1).",
          [-1, 4],
          [-1, 9],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "h",
                label: "h, the interval length",
                min: 0.1,
                max: 1.8,
                step: 0.1,
                value: 1.5,
              },
            ],
            functions: [
              { expr: "x^2", label: "s" },
              { expr: "(2 + h)(x - 1) + 1", color: 2, dashed: true },
            ],
            points: [{ at: [1, 1] }, { at: ["1 + h", "(1 + h)^2"] }],
            axisLabels: { x: "t", y: "s" },
          },
        ),
        [
          "Try it",
          "Drag h toward 0. The secant line settles into one position. That line is the tangent line at t = 1, and its slope is 2.",
        ],
        order(
          "From average to instant",
          "Put the reasoning in order.",
          [
            "Choose the instant you care about",
            "Pick a short interval that contains it",
            "Compute the average rate of change over that interval",
            "Repeat with shorter and shorter intervals",
            "Name the value that the average rates approach",
          ],
          "The last step is a limit. It does not come from one calculation, but from the pattern of many.",
        ),
      ],
      "The instantaneous rate is the value that average rates approach as the interval shrinks to zero.",
    ),
  ],
  terms: {
    "Average rate of change":
      "The change in output divided by the change in input over an interval.",
    "Secant line": "A line through two points on a graph.",
    "Tangent line":
      "The line that secant lines approach as the second point moves toward the first.",
    "Instantaneous rate of change":
      "The value that average rates of change approach as the interval shrinks to one input.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "This becomes the derivative",
      body: "In Unit 2 you will write this process as a single limit and call the result the derivative.",
      transferQuestion:
        "Water in a tank is h(t) inches deep. How would you estimate how fast the depth is changing at t = 5?",
      feedback:
        "Compute (h(5.01) − h(5))/0.01, or use another very short interval around t = 5. The shorter the interval, the better the estimate usually is.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
