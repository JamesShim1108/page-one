// The two AB questions, and one on the BC-only methods.
import { writingQuizzes as shared } from "../../ap-calculus-ab/unit-06/writing.js";
import { fromAB } from "../from-ab.js";
import { frq } from "../kit.js";

export const writingQuizzes = [
  ...fromAB(shared),
  frq(6, 3, {
    title: "Three methods, one page",
    headline: "Use partial fractions, a limit, and integration by parts.",
    kind: "Techniques of integration, BC only",
    prompt: "Let f be the function defined by f(x) = 4/(x² + 4x + 3) for x ≥ 0.",
    parts: [
      {
        id: "a",
        ask: "Find ∫ f(x) dx. Show the work that leads to your answer.",
        points: [
          ["Form", "Earn the point for 4/((x + 1)(x + 3)) = A/(x + 1) + B/(x + 3)."],
          ["Constants", "Earn the point for A = 2 and B = −2."],
          [
            "Antiderivative",
            "Earn the point for 2 ln|x + 1| − 2 ln|x + 3| + C. The C is required.",
          ],
        ],
        answer:
          "x² + 4x + 3 = (x + 1)(x + 3), so 4 = A(x + 3) + B(x + 1). With x = −1, 4 = 2A and A = 2. With x = −3, 4 = −2B and B = −2. Therefore, ∫ f(x) dx = 2 ln|x + 1| − 2 ln|x + 3| + C.",
        review: ["6.12", "split", "Undoing a common denominator"],
      },
      {
        id: "b",
        ask: "Evaluate ∫[1, ∞] f(x) dx, or show that it diverges.",
        points: [
          ["Limit", "Earn the point for lim[b → ∞] ∫[1, b] f(x) dx."],
          [
            "Values",
            "Earn the point for using the limits 1 and b in your antiderivative: 2 ln((b + 1)/(b + 3)) − 2 ln(2/4).",
          ],
          ["Answer", "Earn the point for 2 ln 2, or an equal form such as ln 4."],
        ],
        answer:
          "∫[1, ∞] f(x) dx = lim[b → ∞] (2 ln((b + 1)/(b + 3)) − 2 ln(2/4)). As b → ∞, (b + 1)/(b + 3) → 1, so the first term approaches 0. The integral converges to −2 ln(1/2) = 2 ln 2.",
        review: ["6.13", "limit-form", "Writing the limit"],
      },
      {
        id: "c",
        ask: "Evaluate ∫[0, 1] x e^(2x) dx.",
        points: [
          [
            "Parts",
            "Earn the point for u = x and dv = e^(2x) dx, with du = dx and v = (1/2)e^(2x).",
          ],
          ["Antiderivative", "Earn the point for (1/2)x e^(2x) − (1/4)e^(2x)."],
          ["Answer", "Earn the point for (e² + 1)/4."],
        ],
        answer:
          "With u = x and v = (1/2)e^(2x), an antiderivative is (1/2)x e^(2x) − (1/4)e^(2x). At 1 it is e²/2 − e²/4 = e²/4, and at 0 it is −1/4. The integral is e²/4 + 1/4 = (e² + 1)/4.",
        review: ["6.11", "more", "Parts with limits"],
      },
    ],
    alternate:
      "In (a), you can combine the logarithms: 2 ln|(x + 1)/(x + 3)| + C. That form makes the limit in (b) easier to see.",
    errors: [
      "Omitting + C in part (a).",
      "Writing ln ∞ − ln ∞ = 0 in part (b). Combine the logarithms before you take the limit.",
      "Putting ∞ into the antiderivative instead of writing a limit.",
      "Losing the −(−1/4) at the lower limit in part (c).",
    ],
  }),
];
