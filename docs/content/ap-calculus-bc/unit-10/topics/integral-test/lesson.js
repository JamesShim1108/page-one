import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.4", {
  summary:
    "A series is a staircase, and an integral is a ramp. If one goes to infinity, so does the other.",
  minutes: 7,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea:
    "If f is positive, continuous, and decreasing, then Σ f(n) and ∫ f(x) dx do the same thing.",
  context: "In Topic 6.13, you learned to find improper integrals. Now they pay off.",
  sections: [
    section(
      "picture",
      "Rectangles and a curve",
      [
        graph(
          "Each rectangle has a width of 1 and a height of 1/n",
          "The curve y = 1/x from x = 1 to x = 7, with six rectangles of width 1 whose left tops touch the curve. The rectangles cover all of the area under the curve and a little more.",
          [0, 7.6],
          [-0.1, 1.2],
          {
            height: 260,
            ticks: { x: 1, y: 0.5 },
            interactive: false,
            functions: [
              { expr: "1/x", domain: [0.85, 7.4], label: "y = 1/x", labelAt: 1.35 },
            ],
            rectangles: [{ expr: "1/x", from: 1, to: 7, count: 6, rule: "left" }],
          },
        ),
        "The rectangles have areas 1, 1/2, 1/3, and so on. Together they are 1 + 1/2 + 1/3 + ⋯. They cover more than the area under y = 1/x, and that area is infinite. So the sum is infinite too.",
        "Slide the rectangles one step to the left, and they fit under the curve. That is how a finite integral shows that a sum is finite.",
      ],
      "Same shape, same fate.",
    ),
    section(
      "conditions",
      "Check three things first",
      [
        "The function f, with f(n) = aₙ, must be positive, continuous, and decreasing, at least from some point on. On the exam, you have to say so.",
        order(
          "Test Σ[n = 1, ∞] 1/(n² + 1)",
          "Put the steps in order.",
          [
            "Let f(x) = 1/(x² + 1).",
            "Say that f is positive, continuous, and decreasing for x ≥ 1.",
            "Write lim[b → ∞] ∫[1, b] 1/(x² + 1) dx.",
            "Find it: lim[b → ∞] (arctan b − arctan 1) = π/2 − π/4 = π/4.",
            "Conclude: the integral converges, so the series converges.",
          ],
          "The conditions come before the integral.",
        ),
        [
          "π/4 is not the sum",
          "The integral tells you that the series converges. It does not tell you what it converges to. The rectangles and the area are close but not equal.",
        ],
      ],
      "Positive, continuous, decreasing.",
    ),
    section(
      "when",
      "When to use it",
      [
        "Use this test when you can see an antiderivative. A good sign is a function with its derivative beside it, such as 1/(x ln x) or xe^(−x²).",
        sort(
          "What does the integral say?",
          "Each integral goes from 2 to infinity.",
          ["Converges", "Diverges"],
          [
            ["Σ 1/(n ln n)", 1, "ln(ln x) grows without limit."],
            ["Σ 1/(n(ln n)²)", 0, "−1/(ln x) goes to 0."],
            ["Σ n/(n² + 1)", 1, "(1/2)ln(x² + 1) grows without limit."],
            ["Σ ne^(−n²)", 0, "−(1/2)e^(−x²) goes to 0."],
          ],
        ),
      ],
      "Is there an easy antiderivative?",
    ),
  ],
  terms: {
    "Integral test":
      "If f is positive, continuous, and decreasing, then Σ f(n) and the improper integral of f both converge or both diverge.",
    "Improper integral":
      "An integral with an infinite limit or an integrand that has no bound, found with a limit.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Between two bounds",
      body: "Suppose that f meets the conditions, f(1) = 2, and ∫[1, ∞] f(x) dx = 3.",
      transferQuestion: "What can you say about Σ[n = 1, ∞] f(n)?",
      feedback:
        "The rectangles cover the area, so the sum is at least 3. Without the first rectangle, they fit under the curve, so the sum is at most 2 + 3 = 5.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
