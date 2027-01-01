import { bank as build, question } from "../../../kit.js";

export const bank = build("1.11", [
  question(
    "definition",
    3,
    "easy",
    "Which of the following statements is equivalent to “f is continuous at x = 6”?",
    [
      ["f(6) exists.", "This is only one of the three conditions."],
      ["lim x→6 f(x) exists.", "The limit must also equal f(6)."],
      ["lim x→6⁻ f(x) = lim x→6⁺ f(x)", "This shows only that the limit exists."],
      ["lim x→6 f(x) = f(6)", null],
    ],
    "C",
    "This one equation says that the limit exists, that the value exists, and that they are equal.",
    "Matching sides give a limit. Continuity also needs the value to match.",
  ),
  question(
    "definition",
    3,
    "easy",
    "f(2) = 4 and lim x→2 f(x) = 7. Which condition for continuity at x = 2 fails?",
    [
      ["f(2) must exist.", "f(2) exists and equals 4."],
      ["lim x→2 f(x) must equal f(2).", null],
      ["lim x→2 f(x) must exist.", "The limit exists and equals 7."],
      [
        "None, so f is continuous at x = 2.",
        "The value and the limit are different numbers.",
      ],
    ],
    "C",
    "Both numbers exist, but 7 ≠ 4.",
    "Existing is not enough. The two numbers must be the same.",
  ),
  question(
    "justify",
    1,
    "medium",
    "Let f(x) = 3x − 2 for x < 1, f(1) = 1, and f(x) = x² for x > 1. Which of the following statements is true?",
    [
      ["f is continuous at x = 1, because both sides and f(1) equal 1.", null],
      [
        "f is not continuous at x = 1, because f has three parts.",
        "The number of parts does not matter if they meet.",
      ],
      [
        "f is not continuous at x = 1, because the limit does not exist.",
        "Both one-sided limits equal 1.",
      ],
      [
        "f is continuous at x = 1, because f(1) is defined.",
        "The value alone is not enough to show continuity.",
      ],
    ],
    "D",
    "The left limit is 3 − 2 = 1, the right limit is 1² = 1, and f(1) = 1. All three agree.",
    "Two choices reach a true conclusion, but only one gives a complete reason.",
  ),
  question(
    "justify",
    3,
    "medium",
    "Which is a complete justification that g is NOT continuous at x = 0, where g(x) = cos x for x < 0 and g(x) = 2x for x ≥ 0?",
    [
      [
        "g is piecewise, and piecewise functions have breaks.",
        "Many piecewise functions are continuous.",
      ],
      [
        "g(0) = 2(0) = 0, so g is defined at x = 0.",
        "This is true, but it does not show a break.",
      ],
      ["lim x→0⁻ g(x) = 1 and lim x→0⁺ g(x) = 0, so lim x→0 g(x) does not exist.", null],
      [
        "cos x and 2x are different functions, so they cannot meet.",
        "Different formulas can meet at the same point.",
      ],
    ],
    "B",
    "The one-sided limits differ, so the limit does not exist, and the second condition fails.",
    "A justification must name a condition that fails and show why.",
  ),
  question(
    "definition",
    3,
    "medium",
    "f is continuous at x = 3, and lim x→3⁻ f(x) = 8. What is f(3)?",
    [
      ["8", null],
      ["3", "This is the input."],
      [
        "It cannot be found from a one-sided limit.",
        "Continuity guarantees that both sides match the value.",
      ],
      ["11", "This adds the input and the limit."],
    ],
    "C",
    "Continuity means that the two-sided limit exists and equals f(3). The two-sided limit must equal the left-hand limit, 8.",
    "Without continuity, the left-hand limit alone would not be enough.",
  ),
  question(
    "justify",
    1,
    "medium",
    "For which function is f continuous at x = 2?",
    [
      ["f(x) = (x² − 4)/(x − 2)", "f(2) is undefined."],
      ["f(x) = x + 2 for x ≠ 2, and f(2) = 0", "The limit is 4, but the value is 0."],
      [
        "f(x) = 1/(x − 2) for x ≠ 2, and f(2) = 0",
        "f is unbounded near 2, so the limit does not exist.",
      ],
      ["f(x) = (x² − 4)/(x − 2) for x ≠ 2, and f(2) = 4", null],
    ],
    "A",
    "The limit at 2 is 4, and f(2) is defined to be 4, so they match.",
    "The formula by itself has a hole. The extra line fills it with the right value.",
  ),
  question(
    "definition",
    3,
    "hard",
    "If f is NOT continuous at x = 5, which must be true?",
    [
      ["f(5) is undefined.", "f(5) might exist but not match the limit."],
      ["At least one of the three conditions fails at x = 5.", null],
      ["lim x→5 f(x) does not exist.", "The limit might exist but not match f(5)."],
      ["f has a vertical asymptote at x = 5.", "The break could be a hole or a jump."],
    ],
    "C",
    "Continuity requires all three conditions, so its failure means that at least one of them fails.",
    "“Not all three” does not say which one.",
  ),
  question(
    "justify",
    4,
    "hard",
    "A student writes: “lim x→1⁻ f(x) = 2 and lim x→1⁺ f(x) = 2, so f is continuous at x = 1.” What is missing?",
    [
      ["A graph of f", "A graph is not required for a justification."],
      ["The limit as x→0", "The limit at another input is not relevant."],
      ["A comparison of the limit with f(1)", null],
      [
        "Nothing, because the justification is complete",
        "The limit exists, but f(1) might be missing or different.",
      ],
    ],
    "D",
    "The work shows that lim x→1 f(x) = 2. Continuity also needs f(1) = 2.",
    "Matching one-sided limits rule out a jump but not a hole.",
  ),
]);
