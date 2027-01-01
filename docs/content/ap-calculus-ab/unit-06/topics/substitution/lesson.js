import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.9", {
  summary: "How to integrate by substitution, the reverse of the chain rule.",
  minutes: 14,
  learningGoals: [
    "FUN-6.D.a Determine indefinite integrals that require substitution or rearrangement into equivalent forms.",
    "FUN-6.D.b Evaluate definite integrals that require substitution or rearrangement into equivalent forms.",
  ],
  bigIdea:
    "If you see a function together with the derivative of its inside, call the inside u. The integral gets simpler.",
  context:
    "The derivative of sin(x²) is cos(x²) · 2x. So ∫ 2x cos(x²) dx must be sin(x²) + C. Substitution is a way to find that answer without guessing.",
  sections: [
    section(
      "the-method",
      "Name the inside, and replace everything.",
      [
        "Look at ∫ 2x cos(x²) dx. The inside of the cosine is x², and its derivative, 2x, is also there. Let u = x². Then du/dx = 2x, which we write as du = 2x dx.",
        "Now trade every x for a u. cos(x²) becomes cos u, and 2x dx becomes du. The integral is ∫ cos u du = sin u + C. Put x back: sin(x²) + C.",
        order(
          "Work through one",
          "Put the steps for ∫ x²(x³ + 5)⁴ dx in order.",
          [
            "Choose the inside: u = x³ + 5.",
            "Take its derivative: du = 3x² dx, so x² dx = (1/3) du.",
            "Replace everything: (1/3) ∫ u⁴ du.",
            "Integrate: (1/15)u⁵ + C.",
            "Put x back: (1/15)(x³ + 5)⁵ + C.",
          ],
          "You can integrate only after no x is left.",
        ),
        [
          "Only constants can be adjusted",
          "If you need 3x² and have x², a factor of 1/3 fixes it, because constants can move outside the integral. A missing x cannot be fixed that way.",
        ],
      ],
      "Choose u, find du, replace everything, integrate, and put x back.",
    ),
    section(
      "choosing-u",
      "Good choices for u.",
      [
        table(
          "Where to look",
          ["Integrand", "Try", "Because"],
          [
            [
              "x e^(x²)",
              "u = x²",
              "It is the exponent, and x is its derivative up to a constant.",
            ],
            ["(ln x)/x", "u = ln x", "Its derivative is 1/x."],
            ["x/(x² + 9)", "u = x² + 9", "The top is half of its derivative."],
            ["cos x · sin³ x", "u = sin x", "Its derivative is cos x."],
            ["cos(5x)", "u = 5x", "Its derivative is the constant 5."],
          ],
        ),
        "When the inside is linear, as in cos(5x) or e^(3x + 1), you can skip the writing. Integrate as usual, and divide by the coefficient of x. So ∫ cos(5x) dx = (1/5) sin(5x) + C.",
        "A useful pattern is a fraction whose top is the derivative of its bottom. Its integral is ln|bottom| + C. For example, tan x = sin x/cos x, so ∫ tan x dx = −ln|cos x| + C.",
        sort(
          "Will substitution work?",
          "Check whether the derivative of the inside is there, up to a constant.",
          ["Substitution works", "Something is missing"],
          [
            ["x sin(x²)", 0, "Let u = x². Then x dx = (1/2) du."],
            ["sin(x²)", 1, "There is no x to go with the dx."],
            ["x²√(x³ + 1)", 0, "Let u = x³ + 1. Then x² dx = (1/3) du."],
            ["1/(x ln x)", 0, "Let u = ln x. Then (1/x) dx = du."],
            ["e^(x³)", 1, "You would need a factor of x²."],
          ],
        ),
      ],
      "Pick a u whose derivative is already in the integral, apart from a constant.",
    ),
    section(
      "definite",
      "In a definite integral, change the limits too.",
      [
        "The limits in ∫[0, 1] 2x√(x² + 1) dx are values of x. With u = x² + 1, the integral runs over values of u instead. When x = 0, u = 1. When x = 1, u = 2. So the integral becomes ∫[1, 2] √u du.",
        graph(
          "Before: y = 2x√(x² + 1) from x = 0 to x = 1",
          "A curve that rises from (0, 0) to about (1, 2.83). The region under it from 0 to 1 is shaded, with area about 1.22.",
          [-0.3, 2.4],
          [-0.4, 3.2],
          {
            height: 220,
            ticks: { x: 0.5, y: 1 },
            regions: [{ expr: "2x*sqrt(x^2 + 1)", from: 0, to: 1 }],
            functions: [{ expr: "2x*sqrt(x^2 + 1)", domain: [0, 1.1] }],
            points: [{ mark: false, at: [1.2, 1], label: "area ≈ 1.22", position: "e" }],
            interactive: false,
          },
        ),
        graph(
          "After: y = √u from u = 1 to u = 2",
          "The square root curve. The region under it from u = 1 to u = 2 is shaded, with the same area, about 1.22.",
          [-0.3, 2.4],
          [-0.4, 3.2],
          {
            height: 220,
            ticks: { x: 0.5, y: 1 },
            axisLabels: { x: "u", y: "y" },
            regions: [{ expr: "sqrt(x)", from: 1, to: 2, color: 2 }],
            functions: [{ expr: "sqrt(x)", domain: [0, 2.3], color: 2 }],
            points: [
              { mark: false, at: [1.5, 1.7], label: "area ≈ 1.22", position: "n" },
            ],
            interactive: false,
          },
        ),
        "The two regions have different shapes and the same area. After you change the limits, you never go back to x: ∫[1, 2] √u du = (2/3)(2√2 − 1).",
        [
          "Do not mix the two",
          "Writing ∫[0, 1] √u du is wrong, because 0 and 1 are values of x. Either change the limits, or go back to x before you use the old ones.",
        ],
      ],
      "New variable, new limits.",
    ),
  ],
  terms: {
    "u-substitution":
      "A method that replaces an inside function with u and its derivative times dx with du. It undoes the chain rule.",
    Differential:
      "An expression such as du = 2x dx, which connects a small change in x to one in u.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When only f is given",
      body: "Some questions give ∫[1, 9] f(x) dx = 10 and ask for something like ∫[0, 2] f(4x + 1) dx. You cannot find a formula for f. Substitute u = 4x + 1, change the limits to 1 and 9, and use the number you were given.",
      transferQuestion: "What is the answer to that example?",
      feedback:
        "du = 4 dx, so dx = (1/4) du. The integral is (1/4) ∫[1, 9] f(u) du = 10/4 = 2.5.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
