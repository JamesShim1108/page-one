import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.8", {
  summary:
    "How to find antiderivatives by reversing the derivative rules, and why the constant of integration is required.",
  minutes: 12,
  learningGoals: [
    "FUN-6.C Determine antiderivatives of functions and indefinite integrals, using knowledge of derivatives.",
  ],
  bigIdea:
    "Every derivative rule you know is also an antiderivative rule, read from right to left.",
  context:
    "The Fundamental Theorem needs an antiderivative. You already know dozens of them, because each fact such as “the derivative of tan x is sec² x” can be read in the other direction.",
  sections: [
    section(
      "family",
      "One function has many antiderivatives.",
      [
        "The derivative of x² is 2x. So is the derivative of x² + 7, and of x² − 100. A constant disappears when you take a derivative, so you cannot tell which one you started with.",
        graph(
          "Slide the graph up and down",
          "The parabola y = x² + C with a short tangent segment at x = 1. Moving C shifts the curve up or down, and the slope at x = 1 stays 2.",
          [-3, 3.4],
          [-4, 8],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              { name: "C", label: "Constant", min: -3, max: 4, step: 0.5, value: 1 },
            ],
            functions: [{ expr: "x^2", dashed: true, color: 2 }, { expr: "x^2 + C" }],
            segments: [
              { from: [0.2, "C + 1 - 1.6"], to: [1.8, "C + 1 + 1.6"], color: 3 },
            ],
            points: [{ at: [1, "C + 1"], label: "slope 2", position: "se" }],
          },
        ),
        "We write the whole family at once: ∫ 2x dx = x² + C. An integral sign with no limits is an indefinite integral. It stands for a family of functions, and a definite integral is a number.",
        "If you know one point on the graph, you can find C. Suppose f′(x) = 2x and f(3) = 4. Then 9 + C = 4, so C = −5 and f(x) = x² − 5.",
      ],
      "Indefinite integral: always add + C. One known point fixes C.",
    ),
    section(
      "rules",
      "Learn these pairs in both directions.",
      [
        "For powers, add 1 to the exponent and divide by the new exponent: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C. This works for every n except −1, because it would divide by 0. For n = −1, use ln|x|.",
        table(
          "Basic antiderivatives",
          ["Integral", "Answer"],
          [
            ["∫ xⁿ dx, n ≠ −1", "xⁿ⁺¹/(n + 1) + C"],
            ["∫ 1/x dx", "ln|x| + C"],
            ["∫ eˣ dx", "eˣ + C"],
            ["∫ aˣ dx", "aˣ/ln a + C"],
            ["∫ cos x dx", "sin x + C"],
            ["∫ sin x dx", "−cos x + C"],
            ["∫ sec² x dx", "tan x + C"],
            ["∫ sec x tan x dx", "sec x + C"],
            ["∫ 1/(1 + x²) dx", "arctan x + C"],
            ["∫ 1/√(1 − x²) dx", "arcsin x + C"],
          ],
        ),
        [
          "Two signs to watch",
          "The derivative of cos x is −sin x, so the antiderivative of sin x is −cos x. The antiderivative of cos x has no minus sign.",
        ],
      ],
      "Check any antiderivative by taking its derivative. You should get back what you started with.",
    ),
    section(
      "rewrite",
      "Rewrite first, and then integrate.",
      [
        "There is no product rule or quotient rule for integrals. You cannot integrate the top and bottom of a fraction separately. Instead, use algebra to turn the function into a sum of powers.",
        "For (x² + 1)/x, divide each term by x to get x + 1/x. The integral is x²/2 + ln|x| + C. For √x(x + 3), multiply to get x^(3/2) + 3x^(1/2). The integral is (2/5)x^(5/2) + 2x^(3/2) + C.",
        sort(
          "Ready to integrate?",
          "Decide whether a rule in the table applies now, or whether you should rewrite first.",
          ["Use a rule now", "Rewrite first"],
          [
            ["5x³ − 2 sin x", 0, "Each term is a constant times a basic function."],
            ["(x + 2)²", 1, "Expand it to x² + 4x + 4."],
            ["(x³ − x)/x²", 1, "Divide each term to get x − 1/x."],
            ["eˣ + 1/x", 0, "The antiderivative is eˣ + ln|x| + C."],
            ["x²(1 − x)", 1, "Multiply to get x² − x³."],
          ],
        ),
        "Some functions cannot be handled this way at all. No formula made of ordinary functions has e^(x²) as its derivative. An integral such as ∫[0, x] e^(t²) dt still exists, and you can still take its derivative with Part 1 of the Fundamental Theorem.",
      ],
      "Expand products and split fractions before you integrate.",
    ),
  ],
  terms: {
    "Indefinite integral":
      "∫ f(x) dx, the family of all antiderivatives of f. It is written with + C.",
    "Constant of integration": "The C in an indefinite integral. It can be any number.",
    "Initial condition":
      "A known value of a function, such as f(3) = 4, that lets you find C.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Check in ten seconds",
      body: "Taking a derivative is quicker and safer than finding an antiderivative. On a multiple-choice question, you can take the derivative of each choice until one matches the integrand.",
      transferQuestion: "Is x ln x − x + C an antiderivative of ln x?",
      feedback:
        "Yes. By the product rule, the derivative of x ln x is ln x + 1. Subtract the derivative of x, which is 1, and ln x is left.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
