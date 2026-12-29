import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.15", {
  summary: "Do not start from zero. Take a series that you know, and change it.",
  minutes: 8,
  learningGoals: ["LIM-8.G Represent a given function as a power series."],
  bigIdea: "Substitute, multiply, differentiate, or integrate a series that you know.",
  context:
    "Finding ten derivatives of e^(−x²) would take an hour. With the right first step, it takes ten seconds.",
  sections: [
    section(
      "substitute",
      "Put something else in for x",
      [
        "Start with eᵘ = 1 + u + u²/2! + u³/3! + ⋯. Let u = −x². Then e^(−x²) = 1 − x² + x⁴/2! − x⁶/3! + ⋯. That is all.",
        "In the same way, 1/(1 + x) is 1/(1 − u) with u = −x: 1 − x + x² − x³ + ⋯. To multiply by x or x², raise each power: x cos x = x − x³/2! + x⁵/4! − ⋯.",
        sort(
          "How would you start?",
          "Pick the series and the substitution.",
          [
            "eᵘ, with u = 3x",
            "1/(1 − u), with u = −x²",
            "sin u, with u = x²",
            "cos u, and then multiply by x",
          ],
          [
            ["e^(3x)", 0, "Put 3x in for u."],
            ["1/(1 + x²)", 1, "1 + x² = 1 − (−x²)."],
            ["sin(x²)", 2, "Put x² in for u."],
            ["x cos x", 3, "Use the series for cosine, and raise each power by 1."],
          ],
        ),
      ],
      "Replace x everywhere, and simplify.",
    ),
    section(
      "calculus",
      "Term by term",
      [
        "A power series is like a very long polynomial. Inside its radius of convergence, you can differentiate or integrate it one term at a time.",
        order(
          "Find a series for arctan x",
          "Put the steps in order.",
          [
            "Start with 1/(1 − u) = 1 + u + u² + ⋯.",
            "Let u = −x²: 1/(1 + x²) = 1 − x² + x⁴ − x⁶ + ⋯.",
            "Integrate each term: C + x − x³/3 + x⁵/5 − x⁷/7 + ⋯.",
            "Use arctan 0 = 0 to find that C = 0.",
          ],
          "Remember the constant. Here it is 0, but it is not always.",
        ),
        "Some functions, such as e^(−x²), have no antiderivative that you can write in the usual way. But you can integrate the series: x − x³/3 + x⁵/(5 · 2!) − ⋯.",
      ],
      "Treat it like a long polynomial.",
    ),
    section(
      "read",
      "Get a high derivative for free",
      [
        "What is the fifth derivative of f(x) = x²sin x at 0? Do not differentiate five times. The series is x³ − x⁵/3! + ⋯. The coefficient of x⁵ is −1/6, and it equals f⁽⁵⁾(0)/5!. So f⁽⁵⁾(0) = −120/6 = −20.",
        [
          "Give the general term if you are asked",
          "“The first four nonzero terms and the general term” is worth points for both. For e^(−x²), the general term is (−1)ⁿx²ⁿ/n!.",
        ],
      ],
      "Coefficient times n! gives the derivative.",
    ),
  ],
  terms: {
    "Term-by-term differentiation":
      "Differentiating each term of a power series. The radius of convergence does not change.",
    "General term":
      "A formula for the nth term of a series. For e^(−x²), it is (−1)ⁿx²ⁿ/n!.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Limits, too",
      body: "Series can replace L’Hospital’s Rule.",
      transferQuestion: "Use a series to find lim[x → 0] (1 − cos x)/x².",
      feedback:
        "1 − cos x = x²/2! − x⁴/4! + ⋯. Divide by x²: 1/2 − x²/24 + ⋯. As x → 0, this goes to 1/2.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
