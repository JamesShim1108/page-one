import { bank as build, question, stimulus, table } from "../../../kit.js";

const f = stimulus(
  table(
    "Selected values of a continuous function f",
    ["x", "0", "2", "4", "6", "8"],
    [["f(x)", "−3", "5", "1", "4", "−2"]],
  ),
);

export const bank = build("1.16", [
  question(
    "statement",
    3,
    "easy",
    "A function f is continuous on [2, 5], f(2) = 1, and f(5) = 10. Which value must f take somewhere in (2, 5)?",
    [
      ["0", "0 is not between 1 and 10."],
      ["12", "12 is not between 1 and 10."],
      ["7", null],
      ["−5", "−5 is not between 1 and 10."],
    ],
    "A",
    "By the IVT, f takes every value between 1 and 10, and 7 is one of them.",
    "f might reach 0 or 12, but the theorem does not guarantee it.",
  ),
  question(
    "statement",
    3,
    "easy",
    "Which condition must be checked before using the IVT for f on [a, b]?",
    [
      ["f is continuous on [a, b].", null],
      ["f is increasing on [a, b].", "The function may rise and fall."],
      [
        "f(a) and f(b) have opposite signs.",
        "This is needed only when the target value is 0.",
      ],
      ["f is a polynomial.", "Any continuous function will do."],
    ],
    "C",
    "Continuity on the closed interval is the condition that prevents f from skipping values.",
    "Opposite signs help to locate zeros, but the theorem works for any value between f(a) and f(b).",
  ),
  question(
    "using-it",
    3,
    "medium",
    "On which interval does the IVT guarantee a solution of x³ − 2x − 5 = 0?",
    [
      ["[0, 1]", "The values at the ends are −5 and −6, which are both negative."],
      ["[1, 2]", "The values at the ends are −6 and −1, which are both negative."],
      ["[3, 4]", "The values at the ends are 16 and 51, which are both positive."],
      ["[2, 3]", null],
    ],
    "B",
    "Let f(x) = x³ − 2x − 5. f is a polynomial, so it is continuous. f(2) = −1 and f(3) = 16, and 0 is between them.",
    "Identify a sign change from one endpoint to the other.",
  ),
  question(
    "using-it",
    2,
    "medium",
    "Based on the table, what is the least number of solutions of f(x) = 2 on [0, 8]?",
    [
      ["1", "Every pair of neighboring values here has 2 between them."],
      ["2", "There are more than two crossings between neighboring values."],
      ["4", null],
      ["0", "2 is between several pairs of neighboring values."],
    ],
    "B",
    "2 is between −3 and 5, between 5 and 1, between 1 and 4, and between 4 and −2. Each interval guarantees at least one solution.",
    "Check each pair of neighbors, and not only the first and last values.",
    f,
  ),
  question(
    "statement",
    3,
    "medium",
    "Let f(x) = 1/x. f(−1) = −1 and f(1) = 1, but there is no c in (−1, 1) with f(c) = 0. Why does this not contradict the IVT?",
    [
      ["0 is not between −1 and 1.", "0 is between −1 and 1."],
      ["f is not continuous on [−1, 1].", null],
      ["f is not a polynomial.", "The IVT does not require a polynomial."],
      [
        "The IVT applies only to increasing functions.",
        "The function does not have to be increasing.",
      ],
    ],
    "C",
    "f is undefined at 0, so it is not continuous on the interval, and the theorem does not apply.",
    "When a theorem’s condition fails, it promises nothing, so it cannot be contradicted.",
  ),
  question(
    "using-it",
    3,
    "medium",
    "A student shows that f(1) = 3 and f(4) = −2, and concludes by the IVT that f(c) = 0 for some c in (1, 4). What is missing?",
    [
      ["The exact value of c in (1, 4)", "The IVT does not give the value of c."],
      [
        "A proof that f is decreasing on [1, 4]",
        "The function does not have to be decreasing.",
      ],
      ["The value f(0)", "0 is an output here rather than an input."],
      ["A statement that f is continuous on [1, 4]", null],
    ],
    "A",
    "Without continuity, the theorem cannot be used, even if the conclusion happens to be true.",
    "An existence theorem allows you to conclude that c exists without finding it.",
  ),
  question(
    "using-it",
    3,
    "hard",
    "f and g are continuous on [0, 3], with f(0) = 5, f(3) = 2, g(0) = 1, and g(3) = 6. Which of the following statements must be true?",
    [
      ["f(c) = g(c) for some c in (0, 3)", null],
      ["f(c) = 0 for some c in (0, 3)", "0 is not between 2 and 5."],
      ["f(x) + g(x) is constant on [0, 3]", "The sums at the ends are 6 and 8."],
      [
        "f(c) = g(c) for exactly one c in (0, 3)",
        "The IVT gives at least one, but there could be more.",
      ],
    ],
    "D",
    "Let h = f − g, which is continuous. h(0) = 4 and h(3) = −4, so h(c) = 0 for some c, and there f(c) = g(c).",
    "“At least one” is guaranteed. “Exactly one” is not.",
  ),
  question(
    "statement",
    3,
    "hard",
    "f is continuous on [−2, 6], f(−2) = 3, and f(6) = 3. Which of the following statements must be true?",
    [
      [
        "f(c) = 0 for some c in (−2, 6), by the IVT",
        "Nothing shows that f goes as low as 0.",
      ],
      [
        "f(x) = 3 for all x in [−2, 6], because the two endpoints match",
        "The function can move away from 3 and come back.",
      ],
      [
        "The IVT, applied to these endpoints, does not guarantee any value other than 3",
        null,
      ],
      [
        "f is not continuous on [−2, 6], because f(−2) = f(6)",
        "A continuous function can have equal values at two inputs.",
      ],
    ],
    "B",
    "There are no numbers strictly between 3 and 3, so the theorem does not address other values.",
    "Equal endpoints do not make a function constant. They only leave the IVT with nothing to guarantee.",
  ),
]);
