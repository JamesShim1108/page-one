// Free-response practice in the AP Calculus BC format (9 points each).
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(10, 1, {
    title: "A series and its derivative",
    headline:
      "Find an interval of convergence, differentiate a power series, and name the function.",
    kind: "Power series, no calculator",
    prompt:
      "The function f is defined by the power series f(x) = Σ[n = 1, ∞] (x − 3)ⁿ/(n · 2ⁿ) for all x for which the series converges.",
    parts: [
      {
        id: "a",
        ask: "Use the ratio test to find the interval of convergence of the power series. Show the work that leads to your answer.",
        points: [
          [
            "Ratio",
            "Earn the point for |((x − 3)ⁿ⁺¹/((n + 1) · 2ⁿ⁺¹)) · (n · 2ⁿ/(x − 3)ⁿ)|, or the same thing simplified.",
          ],
          ["Limit", "Earn the point for |x − 3|/2."],
          ["Interior", "Earn the point for |x − 3| < 2, or 1 < x < 5."],
          ["Endpoints", "Earn the point for testing x = 1 and x = 5."],
          [
            "Answer",
            "Earn the point for 1 ≤ x < 5, with a correct reason at each endpoint.",
          ],
        ],
        answer:
          "The ratio of the sizes of the terms is (|x − 3|/2) · n/(n + 1), and its limit is |x − 3|/2. This is less than 1 when |x − 3| < 2, so 1 < x < 5. At x = 5, the series is Σ 1/n, the harmonic series, which diverges. At x = 1, it is Σ (−1)ⁿ/n, which converges by the alternating series test, because 1/n decreases to 0. The interval of convergence is 1 ≤ x < 5.",
        review: ["10.13", "ratio", "The ratio test finds R"],
      },
      {
        id: "b",
        ask: "Write the first three nonzero terms and the general term of the power series for f′(x).",
        points: [
          ["First three terms", "Earn the point for 1/2 + (x − 3)/4 + (x − 3)²/8."],
          ["General term", "Earn the point for (x − 3)ⁿ⁻¹/2ⁿ, starting at n = 1."],
        ],
        answer:
          "Differentiate term by term: n(x − 3)ⁿ⁻¹/(n · 2ⁿ) = (x − 3)ⁿ⁻¹/2ⁿ. Therefore, f′(x) = 1/2 + (x − 3)/4 + (x − 3)²/8 + ⋯ + (x − 3)ⁿ⁻¹/2ⁿ + ⋯.",
        review: ["10.15", "calculus", "Term by term"],
      },
      {
        id: "c",
        ask: "The series in part (b) is geometric. Find a rational function that is equal to f′(x) for |x − 3| < 2.",
        points: [
          ["First term and ratio", "Earn the point for a = 1/2 and r = (x − 3)/2."],
          ["Answer", "Earn the point for 1/(5 − x)."],
        ],
        answer:
          "a = 1/2 and r = (x − 3)/2, so f′(x) = (1/2)/(1 − (x − 3)/2) = 1/(2 − (x − 3)) = 1/(5 − x).",
        review: ["10.2", "sum", "First term over 1 − r"],
      },
    ],
    alternate:
      "In (a), you can test the endpoints in either order, and you may call Σ 1/n a p-series with p = 1.",
    errors: [
      "Omitting the absolute value signs in the ratio.",
      "Stopping at 1 < x < 5. The endpoints are worth two points.",
      "Writing “converges at x = 1” with no test and no reason.",
      "Using a = 1 in part (c). The first term is 1/2.",
    ],
  }),
  frq(10, 2, {
    title: "What four derivatives can tell you",
    headline:
      "Construct and apply a Taylor polynomial, bound its error, and derive new series from it.",
    kind: "Taylor polynomials and error, no calculator",
    prompt:
      "A function f has derivatives of all orders. At x = 0, f(0) = 2, f′(0) = −1, f″(0) = 3, and f‴(0) = −6. For 0 ≤ x ≤ 1, |f⁽⁴⁾(x)| ≤ 12.",
    parts: [
      {
        id: "a",
        ask: "Write the Taylor polynomial of degree 3 for f about x = 0.",
        points: [
          ["Two terms", "Earn the point for any two correct terms."],
          ["All four terms", "Earn the point for 2 − x + (3/2)x² − x³."],
        ],
        answer: "P₃(x) = 2 − x + (3/2!)x² − (6/3!)x³ = 2 − x + (3/2)x² − x³.",
        review: ["10.11", "formula", "Where n! comes from"],
      },
      {
        id: "b",
        ask: "Use your polynomial to estimate f(1/2).",
        points: [["Estimate", "Earn the point for 7/4."]],
        answer: "P₃(1/2) = 2 − 1/2 + (3/2)(1/4) − 1/8 = 2 − 1/2 + 3/8 − 1/8 = 7/4.",
        review: ["10.11", "use", "Use it, and read it backward"],
      },
      {
        id: "c",
        ask: "Show that the estimate in part (b) differs from f(1/2) by less than 1/30.",
        points: [
          ["Form of the bound", "Earn the point for (12/4!)(1/2)⁴."],
          [
            "Conclusion",
            "Earn the point for 1/32 < 1/30, written as an inequality about the error.",
          ],
        ],
        answer:
          "By the Lagrange error bound, |f(1/2) − P₃(1/2)| ≤ (12/4!)(1/2)⁴ = (1/2)(1/16) = 1/32 < 1/30.",
        review: ["10.12", "formula", "It looks like the next term"],
      },
      {
        id: "d",
        ask: "Let g(x) = ∫[0, x] f(t²) dt. Write the first three nonzero terms of the Maclaurin series for g.",
        points: [
          ["Series for f(t²)", "Earn the point for 2 − t² + (3/2)t⁴."],
          ["Series for g", "Earn the point for 2x − x³/3 + (3/10)x⁵."],
        ],
        answer:
          "f(t²) = 2 − t² + (3/2)t⁴ − ⋯. Integrate each term from 0 to x: g(x) = 2x − x³/3 + (3/10)x⁵ − ⋯.",
        review: ["10.15", "calculus", "Term by term"],
      },
      {
        id: "e",
        ask: "Let h(x) = x f(x). Find h″(0).",
        points: [
          [
            "Series or product rule",
            "Earn the point for h(x) = 2x − x² + ⋯, or for h″(x) = 2f′(x) + x f″(x).",
          ],
          ["Answer", "Earn the point for −2."],
        ],
        answer:
          "h(x) = x(2 − x + ⋯) = 2x − x² + ⋯. The coefficient of x² is h″(0)/2! = −1, so h″(0) = −2.",
        review: ["10.15", "read", "Get a high derivative for free"],
      },
    ],
    alternate:
      "In (e), the product rule gives h″(x) = 2f′(x) + x f″(x), so h″(0) = 2(−1) + 0 = −2.",
    errors: [
      "Writing 3x² and −6x³ in part (a). Divide by 2! and 3!.",
      "Using the third derivative for the bound in part (c). The degree is 3, so use the fourth.",
      "Writing that the error “equals” 1/32. It is at most 1/32.",
      "Replacing t with t² in part (d) but not raising the powers: (t²)² = t⁴.",
    ],
  }),
];
