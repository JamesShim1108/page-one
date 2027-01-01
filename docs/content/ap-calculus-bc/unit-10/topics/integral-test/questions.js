import { bank as build, question } from "../../../kit.js";

export const bank = build("10.4", [
  question(
    "conditions",
    3,
    "easy",
    "Which conditions must f satisfy for x ≥ 1 in order to apply the integral test?",
    [
      ["It is positive, increasing, and continuous.", "The terms must decrease."],
      ["It is positive, decreasing, and continuous.", null],
      [
        "It has an antiderivative that goes to 0.",
        "This is not a condition of the test.",
      ],
      [
        "It is differentiable, and its derivative is positive.",
        "Then it would increase.",
      ],
    ],
    "A",
    "These conditions let you compare rectangles with the area under the curve.",
    "Consider the staircase and the ramp.",
  ),
  question(
    "conditions",
    3,
    "easy",
    "∫[1, ∞] 1/(x² + 1) dx = π/4. What does the integral test say about Σ[n = 1, ∞] 1/(n² + 1)?",
    [
      ["It converges to π/4.", "The test does not give the sum."],
      [
        "It diverges, because π/4 is less than 1.",
        "Any finite value means that both converge.",
      ],
      [
        "Nothing, because π/4 is not 0.",
        "The question is whether the integral is finite.",
      ],
      ["It converges, but perhaps not to π/4.", null],
    ],
    "C",
    "A finite integral means that the series converges. The two values are not equal in general.",
    "Does the test indicate the sum?",
  ),
  question(
    "when",
    1,
    "medium",
    "Which of the following statements about Σ[n = 2, ∞] 1/(n ln n) is true?",
    [
      ["It diverges, because ln(ln x) grows without limit.", null],
      [
        "It converges, because 1/(n ln n) is smaller than 1/n.",
        "Smaller than a divergent series proves nothing.",
      ],
      [
        "It diverges, because ln n goes to infinity.",
        "This is not the reason. Use an integral.",
      ],
      [
        "It converges, because 1/(n ln n) goes to 0.",
        "Terms that go to 0 are not enough.",
      ],
    ],
    "B",
    "An antiderivative of 1/(x ln x) is ln(ln x), so the integral diverges.",
    "Let u = ln x.",
  ),
  question(
    "when",
    1,
    "medium",
    "What is the value of ∫[1, ∞] xe^(−x²) dx, which shows that Σ ne^(−n²) converges?",
    [
      ["1/2", "This is the value from 0 to infinity."],
      ["1/e", "The substitution gives a factor of 1/2."],
      ["1/(2e)", null],
      ["The integral diverges.", "e^(−x²) approaches 0 as x grows."],
    ],
    "A",
    "An antiderivative is −(1/2)e^(−x²). It approaches 0, and at x = 1 it is −1/(2e).",
    "Let u = −x².",
  ),
  question(
    "conditions",
    3,
    "medium",
    "Suppose that f is positive, continuous, and decreasing for x ≥ 1, and ∫[1, ∞] f(x) dx = 3. Which must be true?",
    [
      ["Σ[n = 1, ∞] f(n) = 3", "The rectangles and the area are not equal."],
      [
        "Σ[n = 1, ∞] f(n) diverges.",
        "A finite integral means that the series converges.",
      ],
      ["lim[n → ∞] f(n) = 3", "The terms of a convergent series go to 0."],
      ["Σ[n = 1, ∞] f(n) converges.", null],
    ],
    "A",
    "The series and the integral do the same thing.",
    "Is the integral finite?",
  ),
  question(
    "conditions",
    3,
    "medium",
    "Which function does NOT meet the conditions of the integral test for x ≥ 1?",
    [
      ["f(x) = 1/x³", "It is positive, continuous, and decreasing."],
      ["f(x) = (1 + sin x)/x", null],
      ["f(x) = 1/(x + 4)", "It meets all three conditions."],
      ["f(x) = e^(−x)", "It is positive, continuous, and decreasing."],
    ],
    "C",
    "It rises and falls repeatedly, so it is not decreasing.",
    "Which graph has waves?",
  ),
  question(
    "when",
    1,
    "medium",
    "Which integral shows that Σ[n = 2, ∞] 1/(n(ln n)²) converges?",
    [
      [
        "lim[b → ∞] (ln(ln b) − ln(ln 2)) = ∞",
        "This belongs to 1/(x ln x), and it diverges.",
      ],
      [
        "lim[b → ∞] (1/(ln b) − 1/(ln 2)) = −1/(ln 2)",
        "The integral of a positive function cannot be negative.",
      ],
      ["lim[b → ∞] (−1/(ln b) + 1/(ln 2)) = 1/(ln 2)", null],
      ["lim[b → ∞] (ln b − ln 2) = ∞", "This belongs to 1/x."],
    ],
    "B",
    "With u = ln x, the integral of 1/u² is −1/u.",
    "Let u = ln x, and integrate 1/u².",
  ),
  question(
    "picture",
    2,
    "hard",
    "Suppose that f is positive, continuous, and decreasing, f(1) = 2, and ∫[1, ∞] f(x) dx = 3. Which must be true of S = Σ[n = 1, ∞] f(n)?",
    [
      ["3 ≤ S ≤ 5", null],
      ["S > 5", "Without the first rectangle, the others fit under the curve."],
      ["S = 5", "S is somewhere between two bounds."],
      ["S < 3", "The rectangles cover the area under the curve, so S is at least 3."],
    ],
    "D",
    "The integral is a lower bound, and the first term plus the integral is an upper bound.",
    "Draw the rectangles in two ways.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "picture",
    2,
    "hard",
    "Let S = Σ[n = 1, ∞] 1/n². Rectangles of width 1 and heights 1/4, 1/9, 1/16, … fit under y = 1/x² from x = 1 on, and that area is 1. What does this show?",
    [
      [
        "S is equal to 1.",
        "The rectangles do not fill the area, and the first term, 1, is not among them.",
      ],
      ["S is less than 2.", null],
      [
        "S is infinite.",
        "The rectangles fit inside a finite area, so their total is finite.",
      ],
      [
        "S is greater than 2.",
        "The rectangles after the first add up to less than 1, not more.",
      ],
    ],
    "A",
    "The terms after the first add up to less than 1, and the first term is 1. So S converges, and S < 2.",
    "Add the first term back after you compare the rest with the area.",
    { bookOnly: true },
  ),
]);
