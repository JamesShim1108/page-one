import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "One rule that differentiates every power of x, once it is written as a power.",
  minutes: 8,
  learningGoals: ["FUN-3.A Calculate derivatives of familiar functions."],
  bigIdea:
    "To differentiate xʳ, bring the exponent down as a factor and subtract 1 from the exponent.",
  context:
    "You have used the definition to find derivatives such as 2x for x². The results follow a pattern, and the pattern saves you the limit.",
  sections: [
    section(
      "the-pattern",
      "Bring down the exponent, then subtract 1.",
      [
        table(
          "Derivatives found from the definition",
          ["f(x)", "f′(x)"],
          [
            ["x", "1"],
            ["x²", "2x"],
            ["x³", "3x²"],
            ["x⁴", "4x³"],
          ],
        ),
        "The power rule says d/dx [xʳ] = r·xʳ⁻¹. It works for any real number r, including negatives and fractions.",
        "Why does it work for a whole number n? Expand (x + h)ⁿ = xⁿ + n·xⁿ⁻¹h + (terms with h² or more). Subtract xⁿ and divide by h. As h → 0, only n·xⁿ⁻¹ is left.",
        graph(
          "The slope of x³ is the height of 3x²",
          "The curve y = x³ with a tangent line at x = a, and the dashed curve y = 3x². A slider moves a. The height of the dashed curve at a equals the slope of the tangent line.",
          [-2.5, 2.5],
          [-6, 9],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              { name: "a", label: "a", min: -1.5, max: 1.5, step: 0.5, value: 1 },
            ],
            functions: [
              { expr: "x^3", label: "x³", labelAt: 1.8, labelPosition: "se" },
              {
                expr: "3x^2",
                color: 4,
                dashed: true,
                label: "3x²",
                labelAt: -1.5,
                labelPosition: "ne",
              },
              { expr: "3*a^2*(x - a) + a^3", color: 2 },
            ],
            points: [
              { at: ["a", "a^3"], label: "slope {3*a^2}", position: "se" },
              { at: ["a", "3*a^2"] },
            ],
          },
        ),
        [
          "A number is not a power of x",
          "π³ is a constant. Its graph is a horizontal line, so its derivative is 0, not 3π².",
        ],
      ],
      "d/dx [xʳ] = r·xʳ⁻¹ for any real number r.",
    ),
    section(
      "rewrite-first",
      "Rewrite roots and fractions as powers.",
      [
        table(
          "Rewrite, differentiate, rewrite back",
          ["f(x)", "As a power", "f′(x) by the rule", "Without negative exponents"],
          [
            ["1/x³", "x⁻³", "−3x⁻⁴", "−3/x⁴"],
            ["√x", "x^(1/2)", "(1/2)x^(−1/2)", "1/(2√x)"],
            ["1/√x", "x^(−1/2)", "(−1/2)x^(−3/2)", "−1/(2x√x)"],
          ],
        ),
        "Subtracting 1 from a negative exponent makes it more negative: −3 − 1 = −4. For a fraction, 1/2 − 1 = −1/2.",
        sort(
          "Which power?",
          "Match each expression to its exponent when written as xʳ.",
          ["r = −2", "r = 2/3", "r = 3/2", "r = −1/2"],
          [
            ["1/x²", 0, "A power in the denominator has a negative exponent."],
            ["The cube root of x²", 1, "The root is the denominator of the exponent."],
            ["x√x", 2, "x¹ · x^(1/2) = x^(3/2)."],
            ["1/√x", 3, "√x is x^(1/2), and it is in the denominator."],
          ],
        ),
      ],
      "Write it as xʳ before you use the rule.",
    ),
  ],
  terms: {
    "Power rule": "d/dx [xʳ] = r·xʳ⁻¹ for any real number r.",
    "Power function": "A function of the form f(x) = xʳ, with a constant exponent.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the rule to finish a limit",
      body: "lim h→0 ((2 + h)⁵ − 32)/h looks like a long expansion. It is the definition of f′(2) for f(x) = x⁵, so its value is 5(2)⁴ = 80.",
      transferQuestion: "Differentiate f(x) = 1/x⁵.",
      feedback: "f(x) = x⁻⁵, so f′(x) = −5x⁻⁶ = −5/x⁶.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
