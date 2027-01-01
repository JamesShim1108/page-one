// Free-response practice in the AP Calculus format. Keys are checked in tests/frq.test.mjs.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Limits, continuity, and the IVT",
    headline: "Find limits, make a function continuous, and justify a zero.",
    kind: "Limits and continuity",
    prompt:
      "Let f(x) = (x² − x − 6)/(x − 3) for x < 3, and f(x) = kx − 1 for x ≥ 3, where k is a constant. Let g(x) = (6x² + x)/(2x² − 8), and let h(x) = x³ + x − 5.",
    parts: [
      {
        id: "a",
        ask: "Find the limit of f(x) as x approaches 3 from the left. Show the work that leads to your answer.",
        points: [
          [
            "Factors or uses an equivalent method",
            "Earn the point for rewriting f(x) as x + 2 for x < 3, with work such as (x − 3)(x + 2)/(x − 3).",
          ],
          ["Answer", "Earn the point for 5, with supporting work."],
        ],
        answer:
          "For x < 3, f(x) = (x − 3)(x + 2)/(x − 3) = x + 2. Therefore, the limit from the left is 3 + 2 = 5.",
        review: ["1.6", "factor-and-cancel", "Factor and cancel"],
      },
      {
        id: "b",
        ask: "Find the value of k that makes f continuous at x = 3. Use the definition of continuity to justify your answer.",
        points: [
          [
            "Limit from the right",
            "Earn the point for finding that the limit from the right, and f(3), equal 3k − 1.",
          ],
          ["Value of k", "Earn the point for solving 3k − 1 = 5 to obtain k = 2."],
          [
            "Justification",
            "Earn the point for stating that with k = 2 the two one-sided limits are equal and that they equal f(3).",
          ],
        ],
        answer:
          "From the right, f(x) = kx − 1 approaches 3k − 1, and f(3) = 3k − 1. Setting 3k − 1 = 5 gives k = 2. With k = 2, the limit from the left is 5, the limit from the right is 5, and f(3) = 5. The limit equals the value of the function, so f is continuous at x = 3.",
        review: ["1.11", "justify", "Justifying continuity"],
      },
      {
        id: "c",
        ask: "Find the equations of all horizontal and vertical asymptotes of the graph of g. Use a limit to justify the horizontal asymptote.",
        points: [
          [
            "Horizontal asymptote, with a limit",
            "Earn the point for y = 3, because the limit of g(x) as x approaches ∞ (and −∞) is 6/2 = 3.",
          ],
          ["Vertical asymptotes", "Earn the point for both x = 2 and x = −2."],
        ],
        answer:
          "As x approaches ∞ or −∞, g(x) approaches 6/2 = 3, so y = 3 is a horizontal asymptote. The denominator 2x² − 8 is 0 at x = 2 and x = −2. The numerator is 26 at x = 2 and 22 at x = −2, so neither is a hole. The vertical asymptotes are x = 2 and x = −2.",
        review: ["1.15", "horizontal-asymptotes", "Horizontal asymptotes"],
      },
      {
        id: "d",
        ask: "Explain why there must be a value c with 1 < c < 2 such that h(c) = 0.",
        points: [
          [
            "Continuity",
            "Earn the point for stating that h is continuous on [1, 2], for example because it is a polynomial.",
          ],
          [
            "Values and conclusion",
            "Earn the point for h(1) = −3 and h(2) = 5, and for concluding that 0 is between them, so such a c exists.",
          ],
        ],
        answer:
          "h is a polynomial, so it is continuous on [1, 2]. h(1) = −3 and h(2) = 5. Because 0 is between −3 and 5, the Intermediate Value Theorem says that h(c) = 0 for some c with 1 < c < 2.",
        review: ["1.16", "using-it", "Using the IVT"],
      },
    ],
    alternate:
      "In (a), a table of values that approach 5 from the left supports an estimate, but factoring shows the exact limit. In (c), dividing the top and bottom of g by x² also shows that the limit is 3.",
    errors: [
      "Writing that the limit “equals 0/0” in part (a).",
      "Finding k in part (b) without mentioning f(3).",
      "Naming only x = 2 in part (c), because x² = 4 has two solutions.",
      "Using the Intermediate Value Theorem in part (d) without stating that h is continuous.",
    ],
  }),
];
