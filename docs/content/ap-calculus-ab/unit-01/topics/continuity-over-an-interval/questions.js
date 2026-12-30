import { bank as build, question } from "../../../kit.js";

export const bank = build("1.12", [
  question(
    "families",
    1,
    "easy",
    "On which intervals is f(x) = (x + 1)/(x − 6) continuous?",
    [
      [
        "(−∞, −1) and (−1, ∞)",
        "At x = −1 the numerator is 0, so f(−1) = 0 and f is continuous there.",
      ],
      ["(−∞, 6) and (6, ∞)", null],
      ["(6, ∞) only", "The function is also defined and continuous for x < 6."],
      ["(−∞, ∞)", "f is undefined at x = 6."],
    ],
    "A",
    "A rational function is continuous wherever its denominator is not 0, which is every x except 6.",
    "Zeros of the denominator cause breaks. Zeros of the numerator do not.",
  ),
  question(
    "families",
    1,
    "easy",
    "Which function is continuous for all real numbers?",
    [
      ["f(x) = tan x", "Tangent is undefined where cos x = 0."],
      ["f(x) = ln x", "The logarithm is defined only for x > 0."],
      ["f(x) = 1/(x² − 1)", "The denominator is 0 at 1 and −1."],
      ["f(x) = 1/(x² + 1)", null],
    ],
    "C",
    "x² + 1 is never 0, so this rational function has no breaks.",
    "x² − 1 can equal 0, but x² + 1 is always at least 1.",
  ),
  question(
    "families",
    1,
    "medium",
    "On which interval is f(x) = √(x − 2)/(x − 5) continuous?",
    [
      ["[2, 5) and (5, ∞)", null],
      ["(2, ∞)", "This includes 5, where the denominator is 0."],
      ["(−∞, 5) and (5, ∞)", "For x < 2 the square root is not real."],
      ["(5, ∞) only", "f is also continuous for inputs from 2 up to 5."],
    ],
    "B",
    "The square root needs x ≥ 2, and the denominator needs x ≠ 5.",
    "Combine every restriction: one from the root and one from the denominator.",
  ),
  question(
    "endpoints",
    3,
    "medium",
    "Why is f(x) = √x continuous on [0, 4], even though lim x→0⁻ √x does not exist?",
    [
      [
        "Because f(0) = 0, and that value is a real number",
        "The value alone does not show continuity.",
      ],
      [
        "Because 0 is an endpoint and so is not in the interval",
        "The bracket shows that 0 is included.",
      ],
      ["Because only the right-hand limit is used at the left endpoint", null],
      [
        "Because the left-hand limit at 0 is also equal to 0",
        "√x is not real for x < 0, so there is no left-hand limit.",
      ],
    ],
    "A",
    "At the left endpoint of a closed interval, continuity requires lim x→0⁺ f(x) = f(0), and both are 0.",
    "The other side of an endpoint lies outside the interval.",
  ),
  question(
    "endpoints",
    1,
    "medium",
    "Let f(x) = x + 4 for x < −1, f(x) = 3 for −1 ≤ x ≤ 2, and f(x) = x² for x > 2. At which boundary is f NOT continuous?",
    [
      [
        "x = −1 only",
        "The left piece approaches 3 there, which matches the middle piece.",
      ],
      ["x = 2 only", null],
      ["Both x = −1 and x = 2", "At x = −1 the pieces meet."],
      [
        "Neither boundary",
        "At x = 2 the right piece approaches 4, and the middle piece is 3.",
      ],
    ],
    "C",
    "At −1, both sides equal 3. At 2, the left side is 3 and the right side approaches 4.",
    "Check each boundary separately with the pieces on either side of it.",
  ),
  question(
    "families",
    3,
    "medium",
    "Which of the following statements justifies that h(x) = eˣ cos x is continuous for all real numbers?",
    [
      [
        "Its graph can be drawn on a calculator without any visible breaks.",
        "Many functions with breaks can be graphed as well.",
      ],
      [
        "Every product of two functions is continuous for all real numbers.",
        "A product may fail to be continuous if a factor is not.",
      ],
      [
        "h(0) = 1 is defined, and the function has a value at every input near 0.",
        "One value does not show continuity everywhere.",
      ],
      [
        "Both factors are continuous for all reals, and products of continuous functions are continuous.",
        null,
      ],
    ],
    "B",
    "Exponential functions and cosine are continuous on all real numbers, and so is their product.",
    "The rule applies only because each factor is continuous.",
  ),
  question(
    "families",
    1,
    "hard",
    "For how many values of x in [0, 2π] is f(x) = 1/(sin x) NOT continuous?",
    [
      ["1", "This counts only π and omits the endpoints."],
      ["2", "This counts only the endpoints, or only one endpoint and π."],
      ["3", null],
      ["0", "sin x equals 0 at some inputs in the interval."],
    ],
    "A",
    "sin x = 0 at x = 0, π, and 2π. All three are in the closed interval, and f is undefined at each.",
    "Brackets include the endpoints, so check them as well.",
  ),
  question(
    "families",
    1,
    "hard",
    "On which interval is g(x) = ln(9 − x²) continuous?",
    [
      ["(−3, 3)", null],
      ["[−3, 3]", "At ±3 the inside is 0, and ln 0 is undefined."],
      ["(−∞, 3)", "For x < −3, 9 − x² is negative."],
      ["(0, 9)", "This solves 0 < x < 9 rather than 9 − x² > 0."],
    ],
    "B",
    "A logarithm needs a positive input: 9 − x² > 0 when −3 < x < 3.",
    "The logarithm of 0 is undefined, so the endpoints are excluded. For a square root, they would be included.",
  ),
]);
