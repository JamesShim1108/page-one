import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.10", {
  summary:
    "How to integrate rational functions by long division and by completing the square.",
  minutes: 12,
  learningGoals: [
    "FUN-6.D.a Determine indefinite integrals that require substitution or rearrangement into equivalent forms.",
    "FUN-6.D.b Evaluate definite integrals that require substitution or rearrangement into equivalent forms.",
  ],
  bigIdea:
    "If a fraction does not match any rule, change how it is written. Compare the degree of the top with the degree of the bottom to see which move to try.",
  context:
    "You know how to integrate 1/x and 1/(1 + x²). Many other fractions are one of these in disguise, and algebra takes off the disguise.",
  sections: [
    section(
      "divide",
      "If the top is at least as big as the bottom, divide.",
      [
        "Take ∫ (x² + 3x + 5)/(x + 1) dx. The top has degree 2, and the bottom has degree 1. Long division gives x + 2 with a remainder of 3, so the fraction equals x + 2 + 3/(x + 1).",
        "Each piece is easy to integrate. The answer is x²/2 + 2x + 3 ln|x + 1| + C.",
        order(
          "Divide x² + 3x + 5 by x + 1",
          "Put the steps of the long division in order.",
          [
            "Ask how many times x goes into x². The answer is x.",
            "Multiply x by x + 1 and subtract. This leaves 2x + 5.",
            "Ask how many times x goes into 2x. The answer is 2.",
            "Multiply 2 by x + 1 and subtract. This leaves 3.",
            "Write the result: x + 2 + 3/(x + 1).",
          ],
          "The division stops when what is left has a lower degree than x + 1.",
        ),
        "When the degrees are equal, there is a shortcut. Add and subtract to copy the bottom into the top: (x + 3)/(x + 1) = ((x + 1) + 2)/(x + 1) = 1 + 2/(x + 1).",
      ],
      "Degree of top ≥ degree of bottom → long division.",
    ),
    section(
      "square",
      "If the bottom is a quadratic that does not factor, complete the square.",
      [
        "The integral ∫ 1/(x² + 4x + 5) dx has no x on top, so substitution with the whole bottom will not work. Complete the square: half of 4 is 2, and 2² = 4, so x² + 4x + 5 = (x + 2)² + 1.",
        "Now the integral matches the arctangent rule, with u = x + 2. The answer is arctan(x + 2) + C.",
        table(
          "Forms to aim for (a > 0)",
          ["Integral", "Answer"],
          [
            ["∫ 1/(u² + a²) du", "(1/a) arctan(u/a) + C"],
            ["∫ 1/√(a² − u²) du", "arcsin(u/a) + C"],
          ],
        ),
        "For ∫ 1/(x² + 6x + 13) dx, the bottom is (x + 3)² + 4, so u = x + 3 and a = 2. The answer is (1/2) arctan((x + 3)/2) + C.",
        [
          "A minus sign on x²",
          "For 5 − 4x − x², take out the minus sign first: −(x² + 4x − 5) = −((x + 2)² − 9) = 9 − (x + 2)². Under a square root, this leads to arcsin((x + 2)/3).",
        ],
      ],
      "Quadratic bottom with a constant top → complete the square, and look for arctan or arcsin.",
    ),
    section(
      "which",
      "Check for substitution before you do either one.",
      [
        "If the top is the derivative of the bottom, up to a constant, the answer is a logarithm and no algebra is needed.",
        sort(
          "Choose the first move",
          "What would you do first with each integrand?",
          ["Divide", "Complete the square", "Substitute"],
          [
            ["x³/(x² + 1)", 0, "The top has degree 3, and the bottom has degree 2."],
            ["1/(x² − 2x + 5)", 1, "The bottom is (x − 1)² + 4."],
            ["(2x + 4)/(x² + 4x + 9)", 2, "The top is the derivative of the bottom."],
            ["(x + 5)/(x − 2)", 0, "The degrees are equal. It is 1 + 7/(x − 2)."],
            ["1/√(3 + 2x − x²)", 1, "Under the root is 4 − (x − 1)²."],
          ],
        ),
      ],
      "Substitute if you can. If not, compare degrees.",
    ),
  ],
  terms: {
    "Degree of a polynomial":
      "The highest power of the variable. The degree of x³ − 5x is 3.",
    "Completing the square": "Writing x² + bx + c as (x + b/2)² plus or minus a number.",
    "Improper rational function":
      "A fraction of polynomials whose top has a degree at least as large as the bottom’s.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Turn the question into algebra you know",
      body: "This is one of the most missed topics of the unit in Fiveable’s practice data. Practice the algebra on its own until each move takes less than a minute. Then the calculus is short.",
      transferQuestion: "What is (x² + 1)/(x − 1) after long division?",
      feedback:
        "It is x + 1 + 2/(x − 1). Check: (x + 1)(x − 1) + 2 = x² − 1 + 2 = x² + 1.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
