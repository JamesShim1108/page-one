import { bank as build, question } from "../../../kit.js";

export const bank = build("1.2", [
  question(
    "meaning",
    2,
    "easy",
    "Which of the following statements is the meaning of lim x→5 f(x) = 8?",
    [
      ["f(5) = 8", "A limit does not say what happens at x = 5 itself."],
      ["As x gets close to 5, f(x) gets close to 8.", null],
      [
        "As x gets close to 8, f(x) gets close to 5.",
        "This switches the input and the output.",
      ],
      ["f(x) is never equal to 8.", "The function may or may not take the value 8."],
    ],
    "A",
    "The number under “lim” is what the inputs approach, and the number after the equals sign is what the outputs approach.",
    "f(5) = 8 might be true, but the limit statement does not say so.",
  ),
  question(
    "one-sided-notation",
    4,
    "easy",
    "Which notation means “the limit of g(x) as x approaches 2 from the left”?",
    [
      ["lim x→−2 g(x)", "This approaches the number −2, not 2 from the left."],
      ["lim x→2⁺ g(x)", "The plus sign means from the right."],
      ["lim x→2 g(x)", "With no sign, the limit is two-sided."],
      ["lim x→2⁻ g(x)", null],
    ],
    "A",
    "A superscript minus sign on c means that x approaches c through values less than c.",
    "The position of the minus sign matters: 2⁻ is a direction, and −2 is a number.",
  ),
  question(
    "one-sided-notation",
    1,
    "medium",
    "If lim x→4⁻ f(x) = 6, lim x→4⁺ f(x) = 6, and f(4) = 1, what is lim x→4 f(x)?",
    [
      ["1", "This is the function’s value at 4, which does not affect the limit."],
      [
        "3.5",
        "Limits are not averages of the function’s value and the one-sided limits.",
      ],
      ["6", null],
      [
        "The limit does not exist.",
        "The one-sided limits agree, so the two-sided limit exists.",
      ],
    ],
    "D",
    "Both one-sided limits equal 6, so the two-sided limit is 6. The value f(4) = 1 has no effect.",
    "A limit fails to exist when the two sides disagree, not when f(4) is different.",
  ),
  question(
    "meaning",
    3,
    "medium",
    "Suppose lim x→3 h(x) = 10. Which of the following must be true?",
    [
      ["h(x) is close to 10 for all x close enough to 3, except possibly x = 3", null],
      [
        "h(3) = 10, so the graph passes through (3, 10)",
        "The limit does not determine the value at x = 3.",
      ],
      [
        "h is defined at x = 3 and at every input near 3",
        "The limit can exist even when h(3) is undefined.",
      ],
      [
        "h(2.9) = h(3.1), because the two sides must agree",
        "Both values are near 10, but they do not have to be equal.",
      ],
    ],
    "B",
    "This is what the limit statement says. The point x = 3 itself is excluded.",
    "The words “except possibly” are what separate a limit from a function value.",
  ),
  question(
    "one-sided-notation",
    3,
    "medium",
    "For a function f, lim x→1⁻ f(x) = 2 and lim x→1⁺ f(x) = 5. Which of the following statements is true?",
    [
      ["lim x→1 f(x) = 3.5", "Averaging the two sides does not give a limit."],
      [
        "lim x→1 f(x) = 5",
        "The right side alone does not determine the two-sided limit.",
      ],
      ["f(1) does not exist", "The one-sided limits do not address f(1)."],
      ["lim x→1 f(x) does not exist", null],
    ],
    "C",
    "The one-sided limits are different, so there is no single value that f(x) approaches.",
    "It is the limit that fails to exist. The value f(1) could be anything or nothing.",
  ),
  question(
    "meaning",
    1,
    "medium",
    "Let f(x) = x + 1 for x ≠ 2 and f(2) = 9. What is lim x→2 f(x)?",
    [
      ["9", "This is f(2), the value at the point rather than the limit."],
      ["3", null],
      ["6", "This averages 3 and 9."],
      [
        "The limit does not exist.",
        "Both sides approach the same value, so the limit exists.",
      ],
    ],
    "A",
    "Near x = 2, but not at it, f(x) = x + 1. Those values approach 3.",
    "Changing one point of a function never changes a limit.",
  ),
  question(
    "one-sided-notation",
    4,
    "hard",
    "The population of a colony, in thousands, t days after a study begins is P(t). Which of the following statements means “as the time approaches 10 days from below, the population approaches 40 thousand”?",
    [
      [
        "lim t→40⁻ P(t) = 10",
        "This makes the time approach 40 and the population approach 10.",
      ],
      ["P(10⁻) = 40", "The arrow and “lim” are missing, so this is not limit notation."],
      ["lim t→10⁻ P(t) = 40", null],
      [
        "lim t→10⁻ P(t) = 40,000",
        "P is already measured in thousands, so the value is 40.",
      ],
    ],
    "D",
    "Time is the input and approaches 10 from the left. The output P(t), in thousands, approaches 40.",
    "Check the units of the function before writing the output.",
  ),
  question(
    "meaning",
    3,
    "hard",
    "Functions f and g satisfy f(x) = g(x) for every x except x = 7. If lim x→7 f(x) = 3, which of the following statements must be true?",
    [
      ["lim x→7 g(x) = 3", null],
      [
        "g(7) = 3",
        "The functions may differ at 7, and a limit gives no information about g(7).",
      ],
      [
        "lim x→7 g(x) does not exist, because f(7) ≠ g(7)",
        "The values at 7 have no effect on either limit.",
      ],
      ["f(7) = 3", "The limit does not determine f(7)."],
    ],
    "B",
    "A limit uses only inputs near 7 and never 7 itself. Near 7 the two functions are identical, so their limits are as well.",
    "Two functions that agree near a point share a limit there, whatever they do at the point.",
  ),
]);
