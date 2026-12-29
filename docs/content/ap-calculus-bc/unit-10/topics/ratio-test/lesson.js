import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("10.8", {
  summary: "Factorials? Powers of n? Ask how each term compares with the one before it.",
  minutes: 7,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea:
    "If lim[n → ∞] |aₙ₊₁/aₙ| = L, the series converges when L < 1 and diverges when L > 1.",
  context:
    "In a geometric series, the ratio of terms is always the same. In many others, it settles down to a number in the long run, and that number decides.",
  sections: [
    section(
      "test",
      "Almost geometric",
      [
        "In Σ n/3ⁿ, the terms are 1/3, 2/9, 3/27, and so on. Far out, going from n to n + 1 hardly changes the n, but it always divides by 3. So each term is about 1/3 of the one before.",
        table(
          "The ratio test, with L = lim |aₙ₊₁/aₙ|",
          ["Value of L", "Conclusion"],
          [
            ["L < 1", "converges (absolutely)"],
            ["L > 1, or infinite", "diverges"],
            ["L = 1", "inconclusive"],
          ],
        ),
        order(
          "Test Σ n/3ⁿ",
          "Put the steps in order.",
          [
            "Write the ratio: ((n + 1)/3ⁿ⁺¹) ÷ (n/3ⁿ).",
            "Turn it into a product: ((n + 1)/3ⁿ⁺¹) · (3ⁿ/n).",
            "Simplify: (1/3) · (n + 1)/n.",
            "Take the limit: L = 1/3.",
            "1/3 < 1, so the series converges by the ratio test.",
          ],
          "Next term on top, this term below.",
        ),
      ],
      "Next over this, and then the limit.",
    ),
    section(
      "factorials",
      "Factorials melt away",
      [
        "(n + 1)! = (n + 1) · n!, so (n + 1)!/n! = n + 1. This is why the ratio test is so good with factorials.",
        "For Σ 2ⁿ/n!, the ratio is 2/(n + 1), and L = 0. It converges. For Σ n!/10ⁿ, the ratio is (n + 1)/10, which grows without limit. It diverges, although the first terms are tiny.",
        sort(
          "Simplify each ratio",
          "Find what is left.",
          ["n + 1", "1/(n + 1)", "5"],
          [
            ["(n + 1)!/n!", 0, "Everything but n + 1 cancels."],
            ["n!/(n + 1)!", 1, "It is upside down."],
            ["5ⁿ⁺¹/5ⁿ", 2, "One factor of 5 is left."],
            ["(n + 2)!/((n + 2) · n!)", 0, "(n + 2)! = (n + 2)(n + 1) · n!."],
          ],
        ),
      ],
      "(n + 1)!/n! = n + 1.",
    ),
    section(
      "which",
      "Which test, then?",
      [
        "The ratio test fails on every p-series. For Σ 1/n³, the ratio is (n/(n + 1))³, and L = 1. This says nothing.",
        sort(
          "Which test fits best?",
          "Look at the shape of the terms.",
          [
            "Ratio test",
            "Comparison with a p-series",
            "nth term test",
            "Alternating series test",
          ],
          [
            ["Σ n²/2ⁿ", 0, "A power with n in the exponent."],
            ["Σ n/(n³ + 1)", 1, "Only powers of n. It acts like 1/n²."],
            ["Σ (2n + 1)/(n + 4)", 2, "The terms go to 2."],
            ["Σ (−1)ⁿ/(5n + 2)", 3, "The signs alternate, and the sizes decrease to 0."],
          ],
        ),
      ],
      "Exponents and factorials: ratio.",
    ),
  ],
  terms: {
    "Ratio test":
      "A test that uses the limit L of |aₙ₊₁/aₙ|: below 1 converges, above 1 diverges, and 1 is inconclusive.",
    Factorial: "n! = n(n − 1)(n − 2) ⋯ 1. By definition, 0! = 1.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Six tests, and no more",
      body: "The course description lists the tests that the exam can ask for.",
      transferQuestion: "Can you name all six from memory?",
      feedback:
        "The nth term test for divergence, the integral test, the comparison test, the limit comparison test, the alternating series test, and the ratio test. You also need geometric series and p-series.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
