import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("6.7", {
  summary:
    "How to find an exact integral by subtracting two values of an antiderivative.",
  minutes: 11,
  learningGoals: [
    "FUN-6.B Evaluate definite integrals analytically using the Fundamental Theorem of Calculus.",
  ],
  bigIdea:
    "To add up infinitely many thin strips, find an antiderivative and subtract its values at the two ends.",
  context:
    "Riemann sums took a table and a limit to show that ∫[0, 3] x² dx = 9. With the second part of the Fundamental Theorem, the same answer takes one line.",
  sections: [
    section(
      "the-theorem",
      "Subtract the values at the ends.",
      [
        "An antiderivative of f is a function F whose derivative is f. For example, x³/3 is an antiderivative of x², because the derivative of x³/3 is x².",
        [
          "Fundamental Theorem of Calculus, Part 2",
          "If f is continuous on [a, b] and F is any antiderivative of f, then ∫[a, b] f(x) dx = F(b) − F(a).",
        ],
        "So ∫[0, 3] x² dx = 3³/3 − 0³/3 = 9.",
        "Why does this work? The area function g(x) = ∫[a, x] f(t) dt is one antiderivative of f, by Part 1. Any other antiderivative F differs from it by a constant. The constant cancels when you subtract, so F(b) − F(a) = g(b) − g(a), which is the area.",
        graph(
          "The area under one arch of y = sin x is exactly 2",
          "The curve y = sin x rises from (0, 0) to a peak at x = π/2 and returns to 0 at x = π. The region under the arch is shaded.",
          [-0.4, 3.6],
          [-0.4, 1.4],
          {
            height: 240,
            ticks: {
              x: [{ at: 0 }, { at: 1.5708, label: "π/2" }, { at: 3.1416, label: "π" }],
              y: 0.5,
            },
            regions: [{ expr: "sin(x)", from: 0, to: 3.14159 }],
            functions: [{ expr: "sin(x)" }],
            points: [
              { mark: false, at: [1.5708, 0.45], label: "area = 2", position: "n" },
            ],
          },
        ),
        "An antiderivative of sin x is −cos x. So ∫[0, π] sin x dx = −cos π − (−cos 0) = 1 + 1 = 2.",
      ],
      "∫[a, b] f(x) dx = F(b) − F(a), where F′ = f.",
    ),
    section(
      "steps",
      "Keep F(a) in parentheses.",
      [
        "Most mistakes happen in the subtraction. If F(a) has two terms or is negative, parentheses keep the signs right.",
        order(
          "Evaluate an integral",
          "Put the steps for ∫[−1, 2] (3x² − 4x) dx in order.",
          [
            "Find an antiderivative: F(x) = x³ − 2x².",
            "Find the value at the top limit: F(2) = 8 − 8 = 0.",
            "Find the value at the bottom limit: F(−1) = −1 − 2 = −3.",
            "Subtract, with parentheses: 0 − (−3).",
            "Simplify: 3.",
          ],
          "You need F before you can put numbers in, and the top value comes first in the subtraction.",
        ),
        "You do not need + C here. If you write it, it cancels.",
      ],
      "Top value minus (bottom value).",
    ),
    section(
      "net-change",
      "Read it backward: the integral of a rate is a change.",
      [
        "Because f is an antiderivative of f′, the theorem also says that ∫[a, b] f′(x) dx = f(b) − f(a). Rearrange it, and you get a formula for finding a later value: f(b) = f(a) + ∫[a, b] f′(x) dx.",
        "For example, let f(1) = 4 and let the area under the graph of f′ from 1 to 6 be 10. Then f(6) = 4 + 10 = 14. You never found a formula for f.",
        table(
          "Same theorem, two uses",
          ["You know", "You want", "Write"],
          [
            ["a formula for f", "an area", "∫[a, b] f(x) dx = F(b) − F(a)"],
            [
              "the rate f′ and one value f(a)",
              "another value f(b)",
              "f(b) = f(a) + ∫[a, b] f′(x) dx",
            ],
          ],
        ),
        [
          "Check that f is continuous",
          "1/x² is not defined at 0, so you cannot use the theorem for ∫[−1, 1] 1/x² dx. If you try, you get −2, which cannot be right for a function that is always positive.",
        ],
      ],
      "End value = start value + integral of the rate.",
    ),
  ],
  terms: {
    Antiderivative: "A function F whose derivative is f.",
    "Fundamental Theorem of Calculus, Part 2":
      "If f is continuous on [a, b] and F′ = f, then ∫[a, b] f(x) dx = F(b) − F(a).",
    "Net change theorem":
      "The integral of a rate of change f′ from a to b equals f(b) − f(a).",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the antiderivative",
      body: "On the no-calculator part of the exam, write the antiderivative and the two values before you simplify. A correct antiderivative often has its own point, and you can leave an answer such as 27/3 − 1/3 without simplifying.",
      transferQuestion: "What is ∫[1, 4] 3√x dx?",
      feedback:
        "An antiderivative of 3x^(1/2) is 2x^(3/2). So the answer is 2(8) − 2(1) = 14.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
