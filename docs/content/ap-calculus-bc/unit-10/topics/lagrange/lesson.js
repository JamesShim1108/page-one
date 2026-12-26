import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.12", {
  summary:
    "A Taylor polynomial is only an estimate. This bound says how far off it can be, in the worst case.",
  minutes: 8,
  learningGoals: [
    "LIM-8.C Determine the error bound associated with a Taylor polynomial approximation.",
  ],
  bigIdea: "|f(x) − Pₙ(x)| ≤ M · |x − a|ⁿ⁺¹/(n + 1)!.",
  context:
    "The alternating bound from Topic 10.10 needs alternating signs. This one works for any function, as long as you can put a limit on the next derivative.",
  sections: [
    section(
      "formula",
      "It looks like the next term",
      [
        "The next term of the polynomial would be f⁽ⁿ⁺¹⁾(a)/(n + 1)! · (x − a)ⁿ⁺¹. The error bound is the same thing with one change: in place of the derivative at a, use M, the largest size that this derivative can have between a and x.",
        order(
          "How good is P₃(x) = x − x³/6 as an estimate of sin x at x = 0.5?",
          "Put the steps in order.",
          [
            "The degree is 3, so use the fourth derivative of sin x, which is sin x.",
            "Its size is never more than 1, so let M = 1.",
            "Write the bound: 1 · |0.5 − 0|⁴/4!.",
            "Calculate: 0.0625/24, about 0.0026.",
          ],
          "The true error is about 0.00026. A bound is a promise and not a measurement.",
        ),
      ],
      "The next term, with the worst derivative.",
    ),
    section(
      "m",
      "How to choose M",
      [
        "M must be at least as large as |f⁽ⁿ⁺¹⁾| everywhere between a and x. Often the question gives it: “|f⁽⁴⁾(x)| ≤ 12 for 0 ≤ x ≤ 1.” For sin x and cos x, use 1.",
        "For eˣ between 0 and 1, every derivative is eˣ, and the largest value is e. Because e < 3, you can use M = 3. A larger M is safe. A smaller one is not.",
        sort(
          "Which M would you use?",
          "You need the largest size of the next derivative.",
          ["1", "3", "6"],
          [
            [
              "f(x) = cos x, any degree",
              0,
              "Every derivative of cosine is between −1 and 1.",
            ],
            ["f(x) = eˣ for 0 ≤ x ≤ 1", 1, "e is less than 3."],
            [
              "P₂ for a function with |f‴(x)| ≤ 6",
              2,
              "The degree is 2, so use the third derivative.",
            ],
            [
              "f(x) = sin x, any degree",
              0,
              "Every derivative of sine is between −1 and 1.",
            ],
          ],
        ),
        [
          "One degree higher",
          "For a polynomial of degree 3, use the fourth derivative, the fourth power, and 4!. All three numbers match.",
        ],
      ],
      "Largest size, one degree higher.",
    ),
    section(
      "use",
      "What the answer means",
      [
        "If P₃(1) = 2.4 and the error is at most 0.05, then f(1) is between 2.35 and 2.45. You do not know whether it is above or below 2.4.",
        "If the series for f(x) alternates and its terms decrease to 0, you may use the alternating bound in place of this one. It is usually easier.",
      ],
      "Estimate, plus or minus the bound.",
    ),
  ],
  terms: {
    "Lagrange error bound":
      "M · |x − a|ⁿ⁺¹/(n + 1)!, where M is at least as large as the next derivative between a and x.",
    "Error of an approximation": "The size of the difference |f(x) − Pₙ(x)|.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Work backward to the degree",
      body: "You want to estimate sin 1 with an error below 0.001.",
      transferQuestion: "Which degree is enough, by this bound?",
      feedback:
        "With M = 1 and |x − a| = 1, the bound is 1/(n + 1)!. 6! = 720 is too small, and 7! = 5,040 is enough, so n = 6. (The polynomial of degree 6 for sine has no x⁶ term, so it is the same as the one of degree 5.)",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
