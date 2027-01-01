import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary: "How to differentiate composite functions with the chain rule.",
  minutes: 11,
  learningGoals: [
    "FUN-3.C Calculate derivatives of compositions of differentiable functions.",
  ],
  bigIdea:
    "When one change drives another, the rates multiply. The derivative of f(g(x)) is the outside rate times the inside rate.",
  context:
    "The rules of Unit 2 handle x² and sin x, but not sin(x²). The chain rule covers compositions, and you will use it in almost every topic that follows.",
  sections: [
    section(
      "the-rule",
      "Outside derivative, times inside derivative.",
      [
        "If gear A turns 3 times for each turn of gear B, and gear B turns 2 times for each turn of gear C, then A turns 6 times for each turn of C. Rates in a chain multiply.",
        "For functions, d/dx [f(g(x))] = f′(g(x)) · g′(x). Differentiate the outside function, leave the inside alone, and then multiply by the derivative of the inside.",
        "In Leibniz notation, with y = f(u) and u = g(x), it is dy/dx = (dy/du)(du/dx).",
        order(
          "Differentiate y = (3x + 1)⁵",
          "Put the steps in order.",
          [
            "Name the inside: u = 3x + 1",
            "Name the outside: y = u⁵",
            "Differentiate the outside: 5u⁴",
            "Put the inside back: 5(3x + 1)⁴",
            "Multiply by du/dx = 3: 15(3x + 1)⁴",
          ],
          "The last step is the one that people forget. The inside changes 3 times as fast as x does.",
        ),
        graph(
          "The inside speeds up the outside",
          "The curve y = sin(kx) with its tangent line at the origin. A slider changes k. The tangent line’s slope is k.",
          [-3.5, 3.5],
          [-2, 2],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              { name: "k", label: "k in sin(kx)", min: 1, max: 5, step: 1, value: 2 },
            ],
            functions: [{ expr: "sin(k*x)" }, { expr: "k*x", color: 2, dashed: true }],
            points: [{ at: [0, 0], label: "slope {k}", position: "se" }],
          },
        ),
        table(
          "Common patterns, where u is a function of x",
          ["Function", "Derivative"],
          [
            ["uⁿ", "n·uⁿ⁻¹ · u′"],
            ["sin u", "cos u · u′"],
            ["eᵘ", "eᵘ · u′"],
            ["ln u", "u′/u"],
          ],
        ),
        [
          "Keep the inside the same",
          "The derivative of sin(x²) is cos(x²) · 2x. It is not cos(2x). The inside is differentiated in its own factor.",
        ],
      ],
      "d/dx [f(g(x))] = f′(g(x)) · g′(x).",
    ),
    section(
      "tables-and-layers",
      "Tables, and more than two layers.",
      [
        "Let h(x) = f(g(x)), with g(1) = 3, g′(1) = 2, f′(1) = 4, and f′(3) = 5. Then h′(1) = f′(g(1)) · g′(1) = f′(3) · 2 = 10. The value f′(1) = 4 is there to tempt you.",
        "With three layers, work from the outside in and multiply three factors. For y = sin³(2x), which means (sin(2x))³, y′ = 3 sin²(2x) · cos(2x) · 2 = 6 sin²(2x) cos(2x).",
        sort(
          "What is the outside function?",
          "Look for the operation that you would do last.",
          ["A power", "Sine", "Natural log", "An exponential"],
          [
            ["(x² + 1)⁴", 0, "Add first, and raise to the fourth power last."],
            ["sin(x⁴)", 1, "Raise x to a power first, and take the sine last."],
            ["sin⁴ x", 0, "This means (sin x)⁴, so the power comes last."],
            ["ln(cos x)", 2, "Take the cosine first, and the log last."],
            [
              "e^(sin x)",
              3,
              "The sine is in the exponent, so the exponential comes last.",
            ],
          ],
        ),
      ],
      "Evaluate f′ at g(x), not at x.",
    ),
  ],
  terms: {
    "Chain rule": "d/dx [f(g(x))] = f′(g(x)) · g′(x).",
    "Composite function": "A function inside another function, written f(g(x)).",
    "Inside function": "In f(g(x)), the function g, which is applied first.",
    "Outside function": "In f(g(x)), the function f, which is applied last.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Chain rule inside other rules",
      body: "The chain rule is often one step of a longer problem. For y = x·e^(2x), use the product rule, and use the chain rule on e^(2x): y′ = e^(2x) + 2x·e^(2x).",
      transferQuestion: "Differentiate y = √(x² + 9).",
      feedback: "y = (x² + 9)^(1/2), so y′ = (1/2)(x² + 9)^(−1/2) · 2x = x/√(x² + 9).",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
