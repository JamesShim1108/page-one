import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.8", {
  summary:
    "How to trap a function between two others, and two famous limits that come from doing so.",
  minutes: 10,
  learningGoals: [
    "LIM-1.E Determine the limits of functions using equivalent expressions for the function or the squeeze theorem.",
  ],
  bigIdea:
    "If a function is trapped between two others that meet at the same height, it has to go through that height too.",
  context:
    "Factoring and conjugates cannot handle x² cos(1/x) or (sin x)/x. The squeeze theorem can.",
  sections: [
    section(
      "the-theorem",
      "Trap the function.",
      [
        "The squeeze theorem says: suppose g(x) ≤ f(x) ≤ h(x) for all x near c, except possibly at c. If lim x→c g(x) = L and lim x→c h(x) = L, then lim x→c f(x) = L.",
        "Consider lim x→0 x² cos(1/x). The cosine oscillates forever near 0, so its limit does not exist and the product law does not apply. But a cosine is always between −1 and 1.",
        order(
          "Squeeze x² cos(1/x)",
          "Put the argument in order.",
          [
            "Start with −1 ≤ cos(1/x) ≤ 1 for x ≠ 0",
            "Multiply by x², which is never negative: −x² ≤ x² cos(1/x) ≤ x²",
            "Note that −x² and x² both approach 0 as x→0",
            "Conclude by the squeeze theorem that the limit is 0",
          ],
          "The order matters: bound the function, find both outer limits, and then name the theorem.",
        ),
        graph(
          "x² cos(1/x) trapped between −x² and x²",
          "A wave that oscillates between the parabolas y = x squared and y = negative x squared and is pinched to 0 at the origin.",
          [-0.5, 0.5],
          [-0.25, 0.25],
          {
            ticks: { x: 0.25, y: 0.125 },
            functions: [
              { expr: "x^2", color: 2, dashed: true },
              { expr: "-x^2", color: 2, dashed: true },
              { expr: "x^2 cos(1/x)", domain: [-0.5, -0.02] },
              { expr: "x^2 cos(1/x)", domain: [0.02, 0.5] },
            ],
          },
        ),
      ],
      "Bound the function below and above by functions with the same limit, and it must share that limit.",
    ),
    section(
      "conditions",
      "Check that the outer limits match.",
      [
        "The bounds must meet at the same number. From −1 ≤ cos(1/x) ≤ 1 alone, the outer limits are −1 and 1, so nothing can be concluded.",
        "Be careful when you multiply an inequality by x. If x can be negative, the direction flips. Use |x| or x², which are never negative.",
        [
          "On the exam",
          "Write three things: the inequality, both outer limits, and the words “by the squeeze theorem.”",
        ],
      ],
      "Different outer limits give no conclusion.",
    ),
    section(
      "two-famous-limits",
      "Two limits worth memorizing.",
      [
        "Comparing areas in the unit circle gives cos x ≤ (sin x)/x ≤ 1 for x near 0. Both outer functions approach 1, so the middle one does too.",
        table(
          "Special trigonometric limits, with x in radians",
          ["Limit", "Value"],
          [
            ["lim x→0 (sin x)/x", "1"],
            ["lim x→0 (1 − cos x)/x", "0"],
          ],
        ),
        "To use the first one, the angle and the denominator must match. For lim x→0 sin(5x)/x, multiply by 5/5 to get 5 · sin(5x)/(5x). As x→0, so does 5x, and the limit is 5 · 1 = 5.",
      ],
      "(sin x)/x approaches 1. If the angle is kx, build kx in the denominator first.",
    ),
  ],
  terms: {
    "Squeeze theorem":
      "If a function lies between two functions with the same limit at c, it has that limit too.",
    Bounds: "Functions that stay below and above another function.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Where the derivative of sine comes from",
      body: "In Unit 2, these two limits are the key step in showing that the derivative of sin x is cos x.",
      transferQuestion: "What is lim x→0 sin(3x)/(4x)?",
      feedback:
        "Write it as (3/4) · sin(3x)/(3x). The second factor approaches 1, so the limit is 3/4.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
