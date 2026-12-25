import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "How to differentiate one function divided by another, and when to rewrite instead.",
  minutes: 9,
  learningGoals: [
    "FUN-3.B Calculate derivatives of products and quotients of differentiable functions.",
  ],
  bigIdea:
    "The quotient rule has a subtraction, so order matters, and it always divides by the square of the denominator.",
  context:
    "Rational functions and trigonometric ratios are quotients. This rule completes the basic toolkit.",
  sections: [
    section(
      "the-rule",
      "Top derivative first, then subtract.",
      [
        "If f and g are differentiable and g(x) ≠ 0, then d/dx [f(x)/g(x)] = (f′(x)g(x) − f(x)g′(x))/(g(x))².",
        "One way to remember it starts with the bottom: low times the derivative of high, minus high times the derivative of low, over low squared.",
        order(
          "Differentiate y = x/(x² + 4)",
          "Put the steps in order.",
          [
            "Name the parts: f = x and g = x² + 4",
            "Find both derivatives: f′ = 1 and g′ = 2x",
            "Substitute: y′ = (1 · (x² + 4) − x · 2x)/(x² + 4)²",
            "Simplify the numerator: y′ = (4 − x²)/(x² + 4)²",
          ],
          "Put parentheses around g in the first product. The subtraction applies to the whole second product.",
        ),
        graph(
          "y = x/(x² + 4) has horizontal tangents at x = −2 and x = 2",
          "A curve that falls to a low point at (−2, −1/4), rises through the origin to a high point at (2, 1/4), and then falls toward the x-axis.",
          [-8, 8],
          [-0.5, 0.5],
          {
            ticks: { x: 2, y: 0.25 },
            functions: [{ expr: "x/(x^2 + 4)" }],
            points: [
              { at: [2, 0.25], label: "(2, 1/4)", position: "n" },
              { at: [-2, -0.25], label: "(−2, −1/4)", position: "s" },
            ],
          },
        ),
        "A fraction is 0 when its numerator is 0 and its denominator is not. So y′ = 0 when 4 − x² = 0, at x = −2 and x = 2.",
        [
          "Two common errors",
          "Reversing the subtraction changes the sign of the answer. Forgetting to square the denominator changes its size. The square stays; you do not need to expand it.",
        ],
      ],
      "(f/g)′ = (f′g − fg′)/g².",
    ),
    section(
      "rewrite-or-not",
      "Check whether you need it.",
      [
        "The rule always works, but it is not always the shortest path. If the denominator is a constant, factor it out: (x² + 1)/5 has derivative 2x/5. If the denominator is a power of x, rewrite: 5/x⁴ = 5x⁻⁴ has derivative −20x⁻⁵.",
        sort(
          "Quotient rule or rewrite?",
          "Choose the shorter path for each function.",
          ["Rewrite first", "Use the quotient rule"],
          [
            ["(x³ − 2x)/7", 0, "The denominator is a constant: multiply by 1/7."],
            ["9/x²", 0, "This is 9x⁻²."],
            ["x²/(x + 1)", 1, "The denominator has two terms, so it does not split."],
            ["(x⁴ + 3x)/x", 0, "Divide each term by x."],
            ["(sin x)/x", 1, "No algebra removes this quotient."],
          ],
        ),
      ],
      "One term or a constant on the bottom: rewrite. Otherwise, use the rule.",
    ),
  ],
  terms: {
    "Quotient rule": "(f/g)′ = (f′g − fg′)/g², where g is not 0.",
    "Rational function": "A quotient of two polynomials.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Do not divide the derivatives",
      body: "(f/g)′ is not f′/g′. For x³/x = x², the derivative is 2x, but f′/g′ would give 3x². (Topic 4.7 divides derivatives for a different purpose: evaluating certain limits.)",
      transferQuestion: "Differentiate y = eˣ/x.",
      feedback: "y′ = (eˣ · x − eˣ · 1)/x² = eˣ(x − 1)/x².",
    },
  ],
  sourceIds: ["khan-2", "fiveable-2", "albert-2"],
});
