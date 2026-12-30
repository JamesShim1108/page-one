import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("10.14", {
  summary:
    "The Taylor and Maclaurin series to memorize, and how to construct others from them.",
  minutes: 7,
  learningGoals: [
    "LIM-8.E Represent a function as a Taylor series or a Maclaurin series.",
    "LIM-8.F Interpret Taylor series and Maclaurin series.",
  ],
  bigIdea: "eˣ = Σ xⁿ/n!. Know this one, sine, cosine, and 1/(1 − x).",
  context:
    "Let the degree of a Taylor polynomial go to infinity, and you have a Taylor series. For the functions here, it is not an estimate any more. It is equal to the function.",
  sections: [
    section(
      "four",
      "The four to memorize",
      [
        table(
          "Maclaurin series",
          ["Function", "Series", "Converges for"],
          [
            ["eˣ", "1 + x + x²/2! + x³/3! + ⋯", "all x"],
            ["sin x", "x − x³/3! + x⁵/5! − ⋯", "all x"],
            ["cos x", "1 − x²/2! + x⁴/4! − ⋯", "all x"],
            ["1/(1 − x)", "1 + x + x² + x³ + ⋯", "−1 < x < 1"],
          ],
        ),
        "Look for patterns. Sine is an odd function and has only odd powers. Cosine is even and has only even powers. The last one is the geometric series with a = 1 and r = x.",
        sort(
          "Which function is it?",
          "Look at the powers and the signs.",
          ["eˣ", "sin x", "cos x", "1/(1 − x)"],
          [
            ["Σ[n = 0, ∞] xⁿ/n!", 0, "Every power, with factorials."],
            [
              "Σ[n = 0, ∞] (−1)ⁿx²ⁿ⁺¹/(2n + 1)!",
              1,
              "Odd powers, with alternating signs.",
            ],
            ["Σ[n = 0, ∞] (−1)ⁿx²ⁿ/(2n)!", 2, "Even powers, with alternating signs."],
            ["Σ[n = 0, ∞] xⁿ", 3, "No factorials. It is geometric."],
          ],
        ),
      ],
      "Odd for sine, even for cosine.",
    ),
    section(
      "build",
      "From derivatives to a series",
      [
        order(
          "Find the Maclaurin series for sin x",
          "Put the steps in order.",
          [
            "Find derivatives: cos x, −sin x, −cos x, sin x, and then they repeat.",
            "Put in x = 0: 0, 1, 0, −1, 0, 1, and so on.",
            "Divide each one by n!.",
            "Write the terms that are not 0: x − x³/3! + x⁵/5! − ⋯.",
          ],
          "The first value, 0, is f(0) itself.",
        ),
        "The same recipe works about any center. For eˣ about x = 1, every derivative is e, so the series is Σ e(x − 1)ⁿ/n!.",
      ],
      "f⁽ⁿ⁾(a)/n!, for every n.",
    ),
    section(
      "sums",
      "A sum in disguise",
      [
        "What is 1 + 2 + 2²/2! + 2³/3! + ⋯? It is the series for eˣ with x = 2, so the sum is e². When you see factorials in a sum of numbers, look for one of the four series.",
        [
          "Check where it converges",
          "1/(1 − x) is defined at x = 3, but its series is 1 + 3 + 9 + ⋯, which diverges. The two are equal only for −1 < x < 1.",
        ],
      ],
      "Match it with one of the four.",
    ),
  ],
  terms: {
    "Taylor series": "The power series with coefficients f⁽ⁿ⁾(a)/n!.",
    "Maclaurin series": "A Taylor series centered at x = 0.",
  },
  connections: [
    {
      type: "Connection",
      title: "Derivatives, term by term",
      body: "The derivative of sin x is cos x.",
      transferQuestion: "Does the series agree? Differentiate x − x³/3! + x⁵/5! − ⋯.",
      feedback:
        "1 − 3x²/3! + 5x⁴/5! − ⋯ = 1 − x²/2! + x⁴/4! − ⋯, which is the series for cos x. This is also a good way to check your memory.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
