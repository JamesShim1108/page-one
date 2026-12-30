import { bank as build, graph, question, stimulus } from "../../../kit.js";

const pair = stimulus(
  graph(
    "Graphs of f and g",
    "The graph of f is a line of slope 1 with an open circle at (2, 3) and a filled circle at (2, 5). The graph of g is a line that falls through (2, −1).",
    [-2, 6],
    [-5, 7],
    {
      ticks: { x: 1, y: 1 },
      functions: [
        { expr: "x + 1", label: "f", labelAt: 4.5, labelPosition: "nw" },
        {
          expr: "1 - x",
          label: "g",
          labelAt: 4.5,
          labelPosition: "ne",
          color: 2,
          dashed: true,
        },
      ],
      points: [{ at: [2, 3], open: true }, { at: [2, 5] }],
      interactive: false,
    },
  ),
);

export const bank = build("1.5", [
  question(
    "limit-laws",
    1,
    "easy",
    "If lim x→3 f(x) = 4 and lim x→3 g(x) = −2, what is lim x→3 (2f(x) + 5g(x))?",
    [
      ["−2", null],
      ["18", "This adds 10 instead of subtracting it, ignoring the sign of −2."],
      ["2", "This adds the two limits without using the constants."],
      ["14", "This multiplies the sum of the limits, 2, by 7."],
    ],
    "B",
    "By the limit laws, the limit is 2(4) + 5(−2) = 8 − 10 = −2.",
    "Keep the sign of each limit when you multiply by a constant.",
  ),
  question(
    "substitution",
    1,
    "easy",
    "What is lim x→−1 (x³ − 2x + 4)?",
    [
      ["1", "This uses −2 for the middle term instead of +2."],
      ["7", "This uses +1 for the cube of −1."],
      ["3", "This treats −(−1)·2 as 0."],
      ["5", null],
    ],
    "A",
    "A polynomial’s limit is its value: (−1)³ − 2(−1) + 4 = −1 + 2 + 4 = 5.",
    "Substituting a negative number changes −2x into +2.",
  ),
  question(
    "substitution",
    1,
    "medium",
    "Let f(x) = x² − 1 for x < 3 and f(x) = 2x + 1 for x ≥ 3. What is lim x→3 f(x)?",
    [
      ["8, from the piece for x < 3", "This is only the left-hand limit."],
      ["The limit does not exist, because the sides differ.", null],
      [
        "7, from the piece for x ≥ 3",
        "This is only the right-hand limit, which is also f(3).",
      ],
      ["7.5, the average of the pieces", "Averaging the one-sided limits is not valid."],
    ],
    "C",
    "The left limit is 9 − 1 = 8 and the right limit is 6 + 1 = 7. They differ, so the two-sided limit does not exist.",
    "f(3) = 7 exists, but the limit needs both sides to agree.",
  ),
  question(
    "limit-laws",
    2,
    "medium",
    "The graphs of f and g are shown. What is lim x→2 f(x) · g(x)?",
    [
      ["−5", "This uses f(2) = 5 in place of the limit of f."],
      ["3", "This drops the negative sign on the limit of g."],
      ["−3", null],
      [
        "The limit does not exist.",
        "Both f and g have limits at 2, so the product does as well.",
      ],
    ],
    "A",
    "lim x→2 f(x) = 3 and lim x→2 g(x) = −1, so the product has limit −3.",
    "Read the open circle for the limit rather than the filled one.",
    pair,
  ),
  question(
    "composition",
    1,
    "medium",
    "If lim x→0 g(x) = 9 and f(x) = √x + 1, what is lim x→0 f(g(x))?",
    [
      ["1", "This is f(0), which uses x→0 as the input of f."],
      ["10", "This adds 1 to 9 without taking the square root."],
      ["√10", "This adds 1 before taking the square root."],
      ["4", null],
    ],
    "A",
    "The inside approaches 9, and f is continuous at 9, so the limit is f(9) = √9 + 1 = 4.",
    "The outer function acts on what g approaches rather than on what x approaches.",
  ),
  question(
    "limit-laws",
    3,
    "medium",
    "Suppose lim x→a f(x) = 0 and lim x→a g(x) = 0. What can be concluded about lim x→a f(x)/g(x)?",
    [
      [
        "The limit equals 1, because the parts match.",
        "This occurs for some pairs, such as f = g, but not for all.",
      ],
      [
        "The limit equals 0, because the top does.",
        "This occurs for some pairs, such as f(x) = x² and g(x) = x at a = 0.",
      ],
      ["Nothing yet, because 0/0 is indeterminate.", null],
      [
        "The limit does not exist.",
        "For many pairs the limit exists, so this cannot be concluded.",
      ],
    ],
    "D",
    "The quotient law needs a nonzero denominator limit. With 0/0 the result depends on the functions.",
    "“Undefined at a” and “no limit at a” are different claims.",
  ),
  question(
    "limit-laws",
    3,
    "hard",
    "Neither lim x→0 f(x) nor lim x→0 g(x) exists. Which of the following statements about lim x→0 (f(x) + g(x)) is true?",
    [
      [
        "It cannot exist.",
        "If f(x) = 1/x and g(x) = −1/x, the sum is 0 for x ≠ 0 and has limit 0.",
      ],
      ["It must exist.", "If f = g = 1/x, the sum is unbounded and has no limit."],
      ["It may or may not exist.", null],
      ["It exists only if f = g.", "If f = g, the sum is 2f, which has no limit."],
    ],
    "A",
    "The sum law requires both limits to exist. When they do not, the law is silent, and examples go both ways.",
    "A theorem whose conditions fail gives no conclusion. It does not give the opposite conclusion.",
  ),
  question(
    "composition",
    2,
    "hard",
    "The graph of f is shown. What is lim x→0 f(2 + x²)?",
    [
      ["3", null],
      ["5", "This is f(2), but 2 + x² is never equal to 2 when x ≠ 0."],
      ["2", "This is the limit of the inside function."],
      [
        "The limit does not exist, because f is not continuous at 2.",
        "The limit still exists, because the inside approaches 2 only from above and f settles on one height.",
      ],
    ],
    "B",
    "As x→0, 2 + x² approaches 2 from above without equaling it. Along the curve, f approaches 3.",
    "Determine whether the inside ever equals 2 for x near 0. Here it does not.",
    pair,
  ),
]);
