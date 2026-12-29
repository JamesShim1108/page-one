import { bank as build, question } from "../../../kit.js";

// AP Calculus BC uses these questions and adds two of its own.
export const entries = [
  question(
    "questions",
    1,
    "easy",
    "Which method fits ∫ x²/(x³ + 8) dx best?",
    [
      ["Substitution with u = x³ + 8", null],
      [
        "Long division of x² by x³ + 8",
        "The top has the lower degree, so there is nothing to divide.",
      ],
      ["Completing the square", "The bottom is a cubic, not a quadratic."],
      ["The basic rule for arctan x", "That needs the form 1/(1 + x²)."],
    ],
    "B",
    "The derivative of x³ + 8 is 3x², and x² is on top. Only the constant 3 is missing.",
    "Compare the degrees. Division is for a top that is at least as big as the bottom.",
  ),
  question(
    "questions",
    1,
    "easy",
    "What is the best first step for ∫ (x + 1)²/x dx?",
    [
      [
        "Let u = x + 1",
        "Then x in the bottom becomes u − 1, and the fraction is no simpler.",
      ],
      [
        "Integrate (x + 1)² and ln x and multiply",
        "The integral of a product is not a product of integrals.",
      ],
      ["Complete the square in the numerator", "The numerator is already a square."],
      ["Expand the top, and divide each term by x", null],
    ],
    "A",
    "(x² + 2x + 1)/x = x + 2 + 1/x, and each term has a basic rule.",
    "With one term on the bottom, splitting the fraction is quicker than a substitution.",
  ),
  question(
    "lookalikes",
    1,
    "medium",
    "Which integral can be found by completing the square and using an arctangent?",
    [
      [
        "∫ (2x + 8)/(x² + 8x + 17) dx",
        "The top is the derivative of the bottom, so this is a logarithm.",
      ],
      ["∫ 1/(x² + 8x + 16) dx", "The bottom is (x + 4)², so the power rule works."],
      ["∫ 1/(x² + 8x + 17) dx", null],
      ["∫ 1/(8x + 17) dx", "The bottom is linear, so this is a logarithm."],
    ],
    "B",
    "x² + 8x + 17 = (x + 4)² + 1, which gives arctan(x + 4) + C.",
    "For an arctangent, something positive has to be left over after the square.",
  ),
  question(
    "questions",
    1,
    "medium",
    "What is ∫ (x³ + x)/(x² + 1) dx?",
    [
      ["(1/2) ln(x² + 1) + C", "This would need x on top. The top is x(x² + 1)."],
      ["x²/2 + C", null],
      [
        "x²/2 + arctan x + C",
        "The division has no remainder, so there is no arctangent.",
      ],
      ["(x⁴/4 + x²/2) arctan x + C", "This multiplies the integrals of two factors."],
    ],
    "A",
    "The top factors as x(x² + 1), so the fraction is just x.",
    "Look for something that cancels before you choose a method.",
  ),
  question(
    "identities",
    1,
    "medium",
    "What is ∫ tan² x dx?",
    [
      ["tan³ x/3 + C", "The derivative of tan³ x/3 is tan² x sec² x."],
      ["2 tan x sec² x + C", "This is the derivative of tan² x."],
      ["sec² x − x + C", "sec² x should become tan x when you integrate it."],
      ["tan x − x + C", null],
    ],
    "A",
    "tan² x = sec² x − 1. The integral of sec² x is tan x, and the integral of 1 is x.",
    "The power rule needs a factor of du. For u = tan x, that would be sec² x dx.",
  ),
  question(
    "questions",
    1,
    "medium",
    "What is ∫ (eˣ + 1)² dx?",
    [
      ["(eˣ + 1)³/3 + C", "The derivative of this has an extra factor of eˣ."],
      ["e^(2x) + 2eˣ + x + C", "The derivative of e^(2x) is 2e^(2x), so divide by 2."],
      ["e^(2x)/2 + 2eˣ + x + C", null],
      ["e^(2x)/2 + x + C", "This leaves out the middle term, 2eˣ."],
    ],
    "A",
    "Expand to e^(2x) + 2eˣ + 1, and integrate each term.",
    "Substitution with u = eˣ + 1 needs a factor of eˣ dx, and it is not there.",
  ),
  question(
    "identities",
    1,
    "hard",
    "What is ∫ (2x + 3)/(x² + 1) dx?",
    [
      ["ln(x² + 1) + 3 arctan x + C", null],
      ["(x² + 3x) arctan x + C", "This multiplies two integrals."],
      ["ln(x² + 1) + 3 ln|x| + C", "3/(x² + 1) gives an arctangent."],
      [
        "(2x + 3) ln(x² + 1) + C",
        "The top cannot move outside the integral, because it has an x.",
      ],
    ],
    "C",
    "Split the fraction. 2x/(x² + 1) gives ln(x² + 1), and 3/(x² + 1) gives 3 arctan x.",
    "One piece has the derivative of the bottom on top. The other has only a constant.",
  ),
  question(
    "lookalikes",
    3,
    "hard",
    "Three integrands are x/(x² + 4), 1/(x² + 4), and x²/(x² + 4). In that order, which methods fit?",
    [
      [
        "Substitution, long division, arctangent form",
        "The second has a constant on top, and the third has equal degrees.",
      ],
      ["Substitution, arctangent form, long division", null],
      [
        "Arctangent form, substitution, long division",
        "The first has x on top, which is part of the derivative of the bottom.",
      ],
      [
        "Long division, arctangent form, substitution",
        "The first has the smaller degree on top, so there is nothing to divide.",
      ],
    ],
    "A",
    "An x on top gives du. A constant on top gives an arctangent. Equal degrees call for division.",
    "The bottom is the same each time, so the top decides.",
  ),
];

export const bank = build("6.14", entries);
