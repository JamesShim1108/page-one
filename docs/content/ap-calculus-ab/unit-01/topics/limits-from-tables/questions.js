import { bank as build, question, stimulus, table } from "../../../kit.js";

const f = stimulus(
  table(
    "Selected values of f",
    ["x", "3.9", "3.99", "3.999", "4", "4.001", "4.01", "4.1"],
    [["f(x)", "6.8", "6.98", "6.998", "2", "7.002", "7.02", "7.2"]],
  ),
);
const h = stimulus(
  table(
    "Selected values of h",
    ["x", "0.9", "0.99", "0.999", "1.001", "1.01", "1.1"],
    [["h(x)", "−1.1", "−1.01", "−1.001", "1.001", "1.01", "1.1"]],
  ),
);

export const bank = build("1.4", [
  question(
    "reading-tables",
    2,
    "easy",
    "Based on the table, which is the best estimate of lim x→4 f(x)?",
    [
      ["2", "This is f(4), which does not affect the limit."],
      ["4", "This number comes from the x row, and the limit comes from the f(x) row."],
      ["7", null],
      ["The limit does not exist.", "The outputs approach 7 from both sides."],
    ],
    "A",
    "From the left the outputs are 6.8, 6.98, 6.998, and from the right they are 7.2, 7.02, 7.002. Both approach 7.",
    "The entry at x = 4 is a function value. The entries around it show the limit.",
    f,
  ),
  question(
    "reading-tables",
    2,
    "easy",
    "Based on the table, which is the best estimate of lim x→1⁻ h(x)?",
    [
      ["−1", null],
      ["0", "This averages the two sides, which is not how a limit works."],
      ["1", "This is the right-hand limit."],
      [
        "The one-sided limit does not exist.",
        "The outputs from the left settle toward one number.",
      ],
    ],
    "C",
    "Inputs less than 1 give −1.1, −1.01, −1.001, which approach −1.",
    "Use only the entries with x < 1 for a left-hand limit.",
    h,
  ),
  question(
    "reading-tables",
    3,
    "medium",
    "Based on the table, which of the following statements about lim x→1 h(x) is best supported?",
    [
      [
        "The limit is 0, the average of −1 and 1.",
        "Averages of one-sided limits are not limits.",
      ],
      [
        "The limit is 1, because h(1.001) is close to 1.",
        "The left side approaches a different number.",
      ],
      [
        "The limit does not exist, because h(1) is not in the table.",
        "A missing value at x = 1 is not a reason for a limit to fail.",
      ],
      [
        "The limit does not exist, because the two sides approach different numbers.",
        null,
      ],
    ],
    "C",
    "The left side approaches −1 and the right side approaches 1.",
    "Name the correct reason: what fails is the match between the sides, not the value at 1.",
    h,
  ),
  question(
    "table-traps",
    1,
    "medium",
    "Let f(x) = (√(x + 9) − 3)/x. To three decimal places, f(0.01) = 0.167 and f(−0.01) = 0.167. Which is the best estimate of lim x→0 f(x)?",
    [
      ["0", "The top of the fraction approaches 0, but so does the bottom."],
      ["1/6", null],
      ["1/3", "This would be about 0.333."],
      [
        "The limit does not exist, because f(0) is undefined.",
        "The function does not have to be defined at 0.",
      ],
    ],
    "D",
    "The outputs from both sides are close to 0.1667, which is 1/6.",
    "An undefined value at c is common in limit problems and does not settle the question.",
  ),
  question(
    "table-traps",
    3,
    "medium",
    "A student evaluates f at x = 2.5, 2.4, and 2.3 to estimate lim x→2 f(x). What is the best way to improve the estimate?",
    [
      [
        "Evaluate f(2) and use that value",
        "The function’s value may differ from the limit.",
      ],
      [
        "Use inputs farther from 2, such as x = 3 and x = 4",
        "Inputs farther from 2 say less about the behavior near 2.",
      ],
      [
        "Average the three outputs",
        "An average is not the value that the outputs approach.",
      ],
      ["Use inputs much closer to 2, on both sides of 2", null],
    ],
    "A",
    "The student used only the right side, and the inputs were not very close. Better evidence needs both.",
    "Closer inputs help only if they come from both sides.",
  ),
  question(
    "reading-tables",
    2,
    "medium",
    "For a function p, p(6.9) = 40, p(6.99) = 400, p(6.999) = 4,000, p(7.001) = 4,000, p(7.01) = 400, and p(7.1) = 40. Which of the following conclusions is best supported?",
    [
      ["lim x→7 p(x) = 4,000", "The outputs keep growing and do not settle at 4,000."],
      ["p(7) = 4,000", "The list does not give a value at 7."],
      ["p is unbounded near x = 7, so no real number is the limit", null],
      [
        "p oscillates near x = 7 between small and large values",
        "The outputs grow steadily and do not swing back and forth.",
      ],
    ],
    "A",
    "Each step closer to 7 multiplies the output by about 10. The values grow without bound.",
    "Large equal values on both sides do not make a limit. The outputs must settle.",
  ),
  question(
    "table-traps",
    3,
    "hard",
    "Let g(x) = cos(2π/x). A table lists g(0.1), g(0.01), and g(0.001), and each value is 1. Which of the following statements is correct?",
    [
      ["lim x→0 g(x) does not exist, because g oscillates near 0", null],
      [
        "lim x→0 g(x) = 1, because every value in the table is 1",
        "Other inputs give other outputs: g(0.03) = −0.5, for example.",
      ],
      [
        "lim x→0 g(x) = 0, because x approaches 0",
        "The outputs do not follow the inputs in this way.",
      ],
      [
        "lim x→0 g(x) = 1, because cos(0) = 1",
        "As x approaches 0, 2π/x grows without bound and does not approach 0.",
      ],
    ],
    "B",
    "As x approaches 0, 2π/x grows without bound, so the cosine keeps cycling between −1 and 1. The table shows only inputs where the cosine is 1.",
    "A pattern of convenient inputs can hide an oscillation.",
  ),
  question(
    "reading-tables",
    1,
    "hard",
    "Based on the table, which is the best estimate of lim x→4 (3f(x) − 5)?",
    [
      ["1", "This uses f(4) = 2 in place of the limit."],
      ["16", null],
      ["21", "This multiplies the limit by 3 but does not subtract 5."],
      ["7", "This is the limit of f(x) alone."],
    ],
    "A",
    "As x approaches 4, f(x) approaches 7, so 3f(x) − 5 approaches 3(7) − 5 = 16.",
    "Use the value that f approaches rather than the value f(4).",
    f,
  ),
]);
