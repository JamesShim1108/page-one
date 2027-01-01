// Free-response practice in the AP Calculus format. Keys are checked in tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "A pot of water on the stove",
    headline: "Estimate a derivative from a table, and use the product rule.",
    kind: "Table of values",
    prompt:
      "The temperature of the water in a pot is modeled by a differentiable function H, where H(t) is measured in degrees Celsius and t is measured in minutes for 0 ≤ t ≤ 9. Selected values of H are given in the table. The water in a second pot has temperature G(t) = 20 + 24√t degrees Celsius.",
    blocks: [
      table(
        "Temperature in the first pot (hypothetical data)",
        ["t (minutes)", "0", "2", "5", "9"],
        [["H(t) (°C)", "20", "34", "55", "75"]],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Use the data in the table to approximate H′(3.5). Show the computations that lead to your answer, and give units.",
        points: [
          [
            "Approximation",
            "Earn the point for (55 − 34)/(5 − 2) = 7, with the difference and quotient shown.",
          ],
          ["Units", "Earn the point for degrees Celsius per minute."],
        ],
        answer:
          "H′(3.5) ≈ (H(5) − H(2))/(5 − 2) = (55 − 34)/3 = 7 degrees Celsius per minute.",
        review: ["2.3", "from-a-table", "Estimating from a table"],
      },
      {
        id: "b",
        ask: "Is there a time t, for 5 < t < 9, at which H(t) = 60? Justify your answer.",
        points: [
          [
            "Continuity",
            "Earn the point for stating that H is continuous because it is differentiable.",
          ],
          [
            "Conclusion",
            "Earn the point for noting that 60 is between H(5) = 55 and H(9) = 75, and concluding that such a time exists.",
          ],
        ],
        answer:
          "Yes. H is differentiable, so it is continuous on [5, 9]. H(5) = 55 and H(9) = 75, and 60 is between them. By the Intermediate Value Theorem, H(t) = 60 for some t with 5 < t < 9.",
        review: [
          "2.4",
          "differentiable-implies-continuous",
          "Differentiable implies continuous",
        ],
      },
      {
        id: "c",
        ask: "Find G′(4).",
        points: [
          ["Derivative", "Earn the point for G′(t) = 12/√t, or an equivalent form."],
          ["Answer", "Earn the point for G′(4) = 6."],
        ],
        answer:
          "G(t) = 20 + 24t^(1/2), so G′(t) = 12t^(−1/2) = 12/√t. Then G′(4) = 12/2 = 6 degrees Celsius per minute.",
        review: ["2.5", "rewrite-first", "Rewrite before differentiating"],
      },
      {
        id: "d",
        ask: "Let P(t) = t · H(t). If H′(5) = 6, find P′(5).",
        points: [
          ["Product rule, first term", "Earn the point for 1 · H(t), or H(5)."],
          [
            "Product rule, second term",
            "Earn the point for t · H′(t), or 5 · H′(5), added to the first term.",
          ],
          ["Answer", "Earn the point for 85, with the product rule shown."],
        ],
        answer:
          "P′(t) = 1 · H(t) + t · H′(t). Therefore, P′(5) = H(5) + 5 · H′(5) = 55 + 5(6) = 85.",
        review: ["2.8", "tables-and-graphs", "The product rule with a table"],
      },
    ],
    alternate:
      "In (c), the definition of the derivative also gives 6, but the power rule is much faster. In (d), you can write the rule in either order, H(5) + 5 · H′(5) or 5 · H′(5) + H(5).",
    errors: [
      "Leaving the approximation in part (a) as 21, without dividing by the change in t.",
      "Forgetting units in part (a).",
      "Stating only “the temperature passes 60” in part (b), without the condition that H is continuous.",
      "Multiplying the derivatives in part (d) to obtain 1 · 6 = 6.",
    ],
  }),
];
