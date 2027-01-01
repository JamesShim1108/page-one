import { bank as build, graph, question, stimulus, table } from "../../../kit.js";

const mixed = stimulus(
  graph(
    "Graph of f",
    "A line rises to an open circle at (3, 4) and continues beyond it. A filled circle sits at (3, 1).",
    [-1, 7],
    [-1, 8],
    {
      ticks: { x: 1, y: 1 },
      functions: [{ expr: "x + 1", label: "f" }],
      points: [{ at: [3, 4], open: true }, { at: [3, 1] }],
      interactive: false,
    },
  ),
  table(
    "Selected values of g",
    ["x", "2.9", "2.99", "3", "3.01", "3.1"],
    [["g(x)", "−2.3", "−2.03", "7", "−1.97", "−1.7"]],
  ),
);

export const bank = build("1.9", [
  question(
    "one-limit-four-ways",
    2,
    "easy",
    "Which graph feature matches lim x→5 f(x) = 2 when f(5) is undefined?",
    [
      [
        "An open circle at (2, 5)",
        "This point has x-coordinate 2 and height 5, which is backward.",
      ],
      ["A filled circle at (5, 2)", "A filled circle would mean that f(5) = 2."],
      ["An open circle at (5, 2)", null],
      [
        "A vertical asymptote at x = 5",
        "Near an asymptote the values are unbounded and do not approach 2.",
      ],
    ],
    "B",
    "The curve heads to height 2 from both sides, and the open circle shows that there is no value at x = 5.",
    "Open means that the point is missing. Filled means that it is there.",
  ),
  question(
    "mixing-forms",
    2,
    "easy",
    "Based on the graph of f and the table for g, what is the best estimate of lim x→3 (f(x) + g(x))?",
    [
      ["2", null],
      ["8", "This uses the values f(3) = 1 and g(3) = 7."],
      ["6", "This drops the negative sign on the limit of g."],
      ["11", "This adds the limit of f to the value g(3)."],
    ],
    "B",
    "The limit of f is 4, and the values of g approach −2, so the sum approaches 2.",
    "Neither f(3) nor g(3) belongs in the calculation.",
    mixed,
  ),
  question(
    "one-limit-four-ways",
    2,
    "medium",
    "Which table could describe f(x) = (x² − 4x)/(x − 4) near x = 4?",
    [
      [
        "f(3.99) = −400, f(4.01) = 400",
        "This would suggest a vertical asymptote, but x − 4 cancels.",
      ],
      ["f(3.99) = 0.01, f(4.01) = −0.01", "This would suggest a limit of 0."],
      ["f(3.99) = 7.99, f(4.01) = 8.01", "This fits x + 4 rather than x."],
      ["f(3.99) = 3.99, f(4.01) = 4.01", null],
    ],
    "C",
    "x(x − 4)/(x − 4) = x for x ≠ 4, so f(3.99) = 3.99 and f(4.01) = 4.01.",
    "Factor x² − 4x as x(x − 4). It is not a difference of squares.",
  ),
  question(
    "mixing-forms",
    1,
    "medium",
    "Based on the graph of f and the table for g, what is the best estimate of lim x→3 f(x)/(g(x) + x)?",
    [
      ["1/10", "This uses f(3) = 1 and g(3) = 7."],
      ["4", null],
      ["−2", "This omits the x in the denominator."],
      ["4/5", "This uses 2 for the limit of g instead of −2."],
    ],
    "C",
    "The numerator approaches 4, and the denominator approaches −2 + 3 = 1, so the limit is about 4.",
    "Take the limit of every part, including the plain x.",
    mixed,
  ),
  question(
    "one-limit-four-ways",
    3,
    "medium",
    "A student finds from the formula that lim x→1 f(x) = 3, but a table gives f(0.99) = 2.98 and f(1.01) = 5.02. What is the best conclusion?",
    [
      [
        "The limit is about 4, the average of the two sides.",
        "Averages of one-sided behavior are not limits.",
      ],
      [
        "The limit is 3, because formulas always outrank tables.",
        "The formula may have been misread or simplified wrongly.",
      ],
      ["The two results conflict, so something was misread or miscalculated.", null],
      [
        "The limit is 5, because the table is more recent.",
        "The order of the work does not matter.",
      ],
    ],
    "B",
    "The table suggests about 3 from the left and 5 from the right. That conflicts with a two-sided limit of 3, so the work needs checking.",
    "Correct forms always agree. A conflict means that there is an error to find.",
  ),
  question(
    "one-limit-four-ways",
    2,
    "medium",
    "Which formula fits a function whose graph is the line y = 2x + 1 with an open circle at (1, 3)?",
    [
      ["f(x) = (2x² − x − 1)/(x − 1)", null],
      ["f(x) = (2x + 1)/(x − 1)", "This has a vertical asymptote at x = 1."],
      ["f(x) = 2x + 1", "This line has no open circle."],
      ["f(x) = (2x² + 3x + 1)/(x + 1)", "This has its open circle at x = −1."],
    ],
    "D",
    "2x² − x − 1 = (2x + 1)(x − 1). Canceling x − 1 leaves 2x + 1, with a hole at x = 1.",
    "The canceled factor shows where the hole is. x − 1 gives x = 1.",
  ),
  question(
    "mixing-forms",
    4,
    "hard",
    "The table is the only information given about g. Which of the following statements about lim x→3 g(x) uses the most appropriate language?",
    [
      ["lim x→3 g(x) = 7, because g(3) = 7", "The value at 3 does not decide the limit."],
      ["The table proves that lim x→3 g(x) = −2", "A few values cannot prove a limit."],
      [
        "lim x→3 g(x) cannot be estimated from a table",
        "Tables can be used to estimate limits.",
      ],
      ["The table suggests that lim x→3 g(x) is about −2", null],
    ],
    "B",
    "The nearby values approach −2 from both sides. A table supports an estimate, so “suggests” and “about” are the right words.",
    "The number is the same in both. The difference is between evidence and proof.",
    mixed,
  ),
  question(
    "mixing-forms",
    1,
    "hard",
    "Based on the graph of f, what is lim x→2 f(x² − 1)?",
    [
      ["1", "This is f(3), but x² − 1 is not equal to 3 for x near 2 with x ≠ 2."],
      ["4", null],
      ["3", "This is the limit of the inside, x² − 1."],
      [
        "The limit does not exist.",
        "From both sides of 2, the inside approaches 3 and f heads to height 4.",
      ],
    ],
    "A",
    "As x→2, x² − 1 approaches 3 without equaling it. Near 3, f approaches the open circle at height 4.",
    "Two steps: where the inside goes, and then where f goes near there.",
    mixed,
  ),
]);
