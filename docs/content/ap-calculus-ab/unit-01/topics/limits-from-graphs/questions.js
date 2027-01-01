import { bank as build, graph, question, stimulus } from "../../../kit.js";

const g = stimulus(
  graph(
    "Graph of g",
    "From the left, a line rises to an open circle at (2, 5). From (2, 1), a filled circle, a line rises to the right through (4, 3), where there is an open circle, with a filled circle at (4, 6).",
    [-2, 7],
    [-1, 8],
    {
      ticks: { x: 1, y: 1 },
      functions: [
        {
          expr: "x + 3",
          domain: [-2, 2],
          endpoints: [null, "open"],
          label: "g",
          labelAt: -1,
          labelPosition: "nw",
        },
        { expr: "x - 1", domain: [2, 7], endpoints: ["closed", null] },
      ],
      points: [{ at: [4, 3], open: true }, { at: [4, 6] }],
      interactive: false,
    },
  ),
);

export const bank = build("1.3", [
  question(
    "reading",
    2,
    "easy",
    "The graph of g is shown. What is lim x→2⁻ g(x)?",
    [
      ["1", "This is the right-hand limit and also g(2)."],
      ["2", "This is the input that x approaches, not an output."],
      ["5", null],
      [
        "The limit does not exist.",
        "The two-sided limit does not exist, but the left-hand limit does.",
      ],
    ],
    "A",
    "Moving toward x = 2 along the left piece, the height approaches 5.",
    "The minus sign asks only about the left side.",
    g,
  ),
  question(
    "reading",
    2,
    "easy",
    "The graph of g is shown. What is lim x→4 g(x)?",
    [
      ["3", null],
      ["6", "This is g(4), shown by the filled circle."],
      ["4", "This is the x-coordinate of the open circle, not its height."],
      [
        "The limit does not exist.",
        "Both sides head to the same open circle, so the limit exists.",
      ],
    ],
    "B",
    "From both sides the graph heads to the open circle at height 3.",
    "The filled circle gives the function’s value. The curve gives the limit.",
    g,
  ),
  question(
    "no-limit",
    3,
    "easy",
    "The graph of g is shown. Why does lim x→2 g(x) not exist?",
    [
      ["g(2) is not defined.", "The filled circle at (2, 1) shows that g(2) = 1."],
      ["The left-hand and right-hand limits are not equal.", null],
      ["g is unbounded near x = 2.", "The values near x = 2 stay between 1 and 5."],
      [
        "g oscillates near x = 2.",
        "Each side is a straight line and settles on one height.",
      ],
    ],
    "A",
    "The left side approaches 5 and the right side approaches 1.",
    "Even if g(2) were undefined, that would not be a reason for a limit to fail.",
    g,
  ),
  question(
    "no-limit",
    3,
    "medium",
    "Which function has no limit as x approaches 0 because it oscillates?",
    [
      ["f(x) = 1/x", "This is unbounded near 0 and does not oscillate."],
      ["f(x) = x²/x", "This equals x for x ≠ 0, so the limit is 0."],
      ["f(x) = |x|/x", "This approaches different values on the two sides."],
      ["f(x) = sin(2/x)", null],
    ],
    "A",
    "As x approaches 0, 2/x grows without bound, so the sine keeps swinging between −1 and 1.",
    "Both can fail to have a limit, but 1/x fails by growing without bound.",
  ),
  question(
    "reading",
    2,
    "medium",
    "The graph of a function f passes through the point (3, 7) with no breaks near it. Which of the following statements is the best conclusion?",
    [
      ["lim x→7 f(x) = 3", "This switches the input and the output."],
      [
        "lim x→3⁻ f(x) = 7, but lim x→3 f(x) cannot be found",
        "With no breaks nearby, both sides approach the same point.",
      ],
      ["lim x→3 f(x) = 7", null],
      [
        "lim x→3 f(x) does not exist, because f(3) = 7",
        "A limit can equal the function’s value.",
      ],
    ],
    "B",
    "With no break, the curve heads to the point (3, 7) from both sides.",
    "When a graph has no break at c, the limit is simply the height of the graph.",
  ),
  question(
    "scale",
    3,
    "medium",
    "On a calculator, the graph of f seems to pass smoothly through (1, 2). Which is the best reason to check further before claiming that lim x→1 f(x) = 2?",
    [
      ["The window’s scale may hide a break near x = 1.", null],
      [
        "Limits can never be read from a graph.",
        "Graphs can be used to estimate limits.",
      ],
      [
        "A limit at x = 1 requires that f(1) be undefined.",
        "Limits exist at many inputs where the function is defined.",
      ],
      [
        "Calculators graph only polynomials.",
        "Calculators can graph many types of functions.",
      ],
    ],
    "B",
    "Scale can hide important behavior, such as a small jump or a vertical asymptote with a very small effect.",
    "A graph supports an estimate. It does not prove one.",
  ),
  question(
    "reading",
    1,
    "hard",
    "The graph of g is shown. What is lim x→4 g(x) + lim x→2⁺ g(x) − g(2)?",
    [
      ["6", "This uses g(4) = 6 in place of the limit at 4."],
      ["3", null],
      [
        "7",
        "This uses the left-hand limit at 2, which is 5, in place of the right-hand limit.",
      ],
      [
        "The expression is undefined, because lim x→2 g(x) does not exist.",
        "The expression uses only the right-hand limit at 2, which exists.",
      ],
    ],
    "D",
    "lim x→4 g(x) = 3, lim x→2⁺ g(x) = 1, and g(2) = 1, so the value is 3 + 1 − 1 = 3.",
    "Check whether a limit is one-sided before deciding that it does not exist.",
    g,
  ),
  question(
    "no-limit",
    3,
    "hard",
    "For which function does lim x→0 f(x) exist?",
    [
      ["f(x) = 1/x²", "The values grow without bound, so no real number is approached."],
      ["f(x) = x/|x|", "The sides approach −1 and 1."],
      ["f(x) = 1 for x ≤ 0, and f(x) = 2 for x > 0", "The sides approach 1 and 2."],
      ["f(x) = 1 for x ≠ 0, and f(0) = 2", null],
    ],
    "C",
    "On both sides of 0 the function equals 1, so the limit is 1. The value f(0) = 2 does not matter.",
    "One stray point does not affect a limit, but a change that covers a whole side does.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "scale",
    3,
    "medium",
    "A calculator graph of f looks like one unbroken line near x = 2. Which step best tests whether lim x→2 f(x) exists?",
    [
      [
        "Conclude that the limit exists, because the line on the screen is unbroken",
        "The screen can hide a hole or a small jump.",
      ],
      [
        "Widen the window to see more of the graph",
        "A wider window hides more detail near x = 2.",
      ],
      ["Zoom in, and compute f at inputs close to 2 on both sides", null],
      [
        "Read f(2) from the graph and use it as the limit",
        "The value at x = 2 does not decide the limit there.",
      ],
    ],
    "A",
    "A graph gives only an estimate. Zooming in and checking values on both sides can show a break that the first window hides.",
    "A calculator joins the points that it plots, even across a small break.",
    { bookOnly: true },
  ),
]);
