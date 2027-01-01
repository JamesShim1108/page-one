import { bank as build, graph, question, stimulus, table } from "../../../kit.js";

export const bank = build("2.1", [
  question(
    "average-rate",
    1,
    "easy",
    "What is the average rate of change of f(x) = x² + 1 on the interval from x = 1 to x = 4?",
    [
      [
        "15",
        "This is the change in output, 17 − 2. It still has to be divided by the change in input.",
      ],
      ["5", null],
      ["3", "This is the change in input."],
      ["1/5", "This is the change in input divided by the change in output."],
    ],
    "A",
    "(f(4) − f(1))/(4 − 1) = (17 − 2)/3 = 5.",
    "A rate compares two changes, so there must be a division.",
  ),
  question(
    "average-rate",
    2,
    "easy",
    "Which expression gives the average rate of change of g on the interval from 2 to 2 + h, where h > 0?",
    [
      ["(g(2 + h) − g(2))/(2 + h)", "The width of the interval is (2 + h) − 2 = h."],
      [
        "g(2 + h)/h",
        "The numerator needs the change in output, so g(2) must be subtracted.",
      ],
      ["(g(2) + h − g(2))/h", "g(2) + h adds h to the output rather than to the input."],
      ["(g(2 + h) − g(2))/h", null],
    ],
    "A",
    "The change in output is g(2 + h) − g(2), and the change in input is h.",
    "Divide by the width of the interval rather than by its right endpoint.",
  ),
  question(
    "average-rate",
    2,
    "medium",
    "The table gives selected values of W. What is the average rate of change of W from t = 2 to t = 9?",
    [
      ["10/9", "The interval begins at t = 2, so its width is 7 rather than 9."],
      ["18/9", "This uses t = 0 as the start of the interval."],
      ["10/7", null],
      ["7/10", "This divides the change in t by the change in W."],
    ],
    "A",
    "(W(9) − W(2))/(9 − 2) = (30 − 20)/7 = 10/7.",
    "Check both endpoints. The table starts at 0, but the interval starts at 2.",
    stimulus(
      table(
        "Selected values of W (practice data)",
        ["t", "0", "2", "5", "9"],
        [["W(t)", "12", "20", "26", "30"]],
      ),
    ),
  ),
  question(
    "instantaneous-rate",
    1,
    "medium",
    "Let f(x) = x² − 3x. What is lim h→0 (f(2 + h) − f(2))/h?",
    [
      ["1", null],
      ["−2", "This is f(2), a height rather than a rate."],
      ["4", "This is the rate for x² alone. The −3x term also changes."],
      [
        "0",
        "The numerator approaches 0, but so does the denominator, so simplify first.",
      ],
    ],
    "C",
    "The numerator simplifies to h + h². Dividing by h gives 1 + h, which approaches 1.",
    "Every term of the formula contributes to the rate, including −3x.",
  ),
  question(
    "instantaneous-rate",
    2,
    "medium",
    "The graph of f is shown. Which of the following statements compares the average rate of change of f from x = 0 to x = 4 with the instantaneous rate at x = 4?",
    [
      [
        "They are equal, because both use the point (4, 8).",
        "Sharing a point does not give two lines the same slope.",
      ],
      [
        "The average rate is greater, because it covers a longer interval.",
        "The length of an interval does not decide the size of a rate.",
      ],
      [
        "They cannot be compared without a formula for f.",
        "The slopes of the secant and tangent lines can be compared on the graph.",
      ],
      [
        "The instantaneous rate is greater, because the tangent line at x = 4 is steeper than the secant line.",
        null,
      ],
    ],
    "B",
    "The secant line through (0, 0) and (4, 8) has slope 2. The graph bends upward, so it is steeper than that by the time it reaches x = 4.",
    "Compare the slopes of the two lines, and ignore how far apart the points are.",
    stimulus(
      graph(
        "Graph of f",
        "A curve that starts flat at (0, 0) and rises more and more steeply to (4, 8). A dashed secant line joins those two points.",
        [-1, 5],
        [-1, 11],
        {
          ticks: { x: 1, y: 2 },
          functions: [
            {
              expr: "x^2/2",
              domain: [0, 4.6],
              label: "f",
              labelAt: 4.4,
              labelPosition: "nw",
            },
          ],
          segments: [{ from: [0, 0], to: [4, 8], dashed: true }],
          points: [{ at: [0, 0] }, { at: [4, 8], label: "(4, 8)", position: "se" }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "average-rate",
    2,
    "medium",
    "A ball’s height after t seconds is h(t) feet, and (h(3) − h(1))/(3 − 1) = −20. What does this mean?",
    [
      [
        "At t = 2 seconds, the ball is falling at 20 feet per second.",
        "This describes one instant. The quotient describes an interval.",
      ],
      [
        "From t = 1 to t = 3, the height changes at an average rate of −20 feet per second.",
        null,
      ],
      [
        "From t = 1 to t = 3, the ball’s height decreases by a total of 20 feet.",
        "The total change is −20 × 2 = −40 feet.",
      ],
      [
        "At t = 3 seconds, the ball is 20 feet below its height at t = 1 second.",
        "This also reads the rate as a total change, which would be 40 feet.",
      ],
    ],
    "A",
    "The quotient divides a change in feet by a change in seconds over the interval from 1 to 3.",
    "The middle of the interval is not singled out. The ball may have a different rate at t = 2.",
  ),
  question(
    "instantaneous-rate",
    1,
    "hard",
    "Let f(x) = 1/x. Use the definition to find the instantaneous rate of change of f at x = 2.",
    [
      ["1/2", "This is the value f(2)."],
      [
        "−1/2",
        "The simplified quotient is −1/(2(2 + h)), so both factors of 2 remain in the denominator.",
      ],
      ["−1/4", null],
      ["1/4", "1/(2 + h) − 1/2 = −h/(2(2 + h)), which has a minus sign."],
    ],
    "D",
    "(1/(2 + h) − 1/2)/h = −1/(2(2 + h)), which approaches −1/4.",
    "1/x falls as x increases through 2, so its rate must be negative.",
  ),
  question(
    "instantaneous-rate",
    4,
    "hard",
    "For a function f, lim h→0 (f(3 + h) − f(3))/h = 4. Which of the following statements must be true?",
    [
      [
        "The slopes of secant lines through (3, f(3)) and (3 + h, f(3 + h)) approach 4 as h approaches 0.",
        null,
      ],
      [
        "The average rate of change of f from x = 0 to x = 3 is equal to 4, the same as the limit.",
        "The limit describes intervals that shrink to 3 and does not address x = 0.",
      ],
      [
        "The outputs f(3 + h) approach 4 as h approaches 0.",
        "The outputs approach f(3). The quotients approach 4.",
      ],
      [
        "f(4) = f(3) + 4, because the input increases by 1.",
        "The rate can change between x = 3 and x = 4.",
      ],
    ],
    "C",
    "Each quotient is the slope of a secant line through (3, f(3)). The limit says what those slopes approach.",
    "The limit is taken of a slope rather than of an output.",
  ),
]);
