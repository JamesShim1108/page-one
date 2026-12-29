import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.11", {
  summary:
    "How does a calculator know cos(0.3)? It uses a polynomial that copies the curve near one point.",
  minutes: 9,
  learningGoals: [
    "LIM-8.A Represent a function at a point as a Taylor polynomial.",
    "LIM-8.B Approximate function values using a Taylor polynomial.",
  ],
  bigIdea: "The coefficient of (x − a)ⁿ is f⁽ⁿ⁾(a)/n!.",
  context:
    "A tangent line matches a curve in height and slope. Why stop there? Match the bend too, and the change in the bend, and so on.",
  sections: [
    section(
      "match",
      "Copy one derivative at a time",
      [
        graph(
          "y = cos x, with polynomials of degree 2 and 4",
          "The cosine curve from −4 to 4. A dashed parabola, 1 − x²/2, follows it from about −1 to 1. A second dashed curve of degree 4 follows it from about −2 to 2 before it turns up.",
          [-4, 4],
          [-2, 2],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "cos(x)", label: "cos x", labelAt: 3.2 },
              {
                expr: "1 - x^2/2",
                dashed: true,
                color: 2,
                label: "P₂",
                labelAt: 2.1,
                labelPosition: "e",
              },
              {
                expr: "1 - x^2/2 + x^4/24",
                dashed: true,
                color: 3,
                label: "P₄",
                labelAt: 3.4,
                labelPosition: "nw",
              },
            ],
          },
        ),
        "P₂ has the same value, slope, and second derivative as cos x at 0. P₄ matches two more. As the degree goes up, the polynomial stays close to the curve for longer.",
      ],
      "Match the value, the slope, the bend, and more.",
    ),
    section(
      "formula",
      "Where n! comes from",
      [
        "Suppose P(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³. Differentiate three times and put in x = a. You get 3 · 2 · 1 · c₃. For this to equal f‴(a), c₃ must be f‴(a)/3!.",
        "So the Taylor polynomial about x = a is f(a) + f′(a)(x − a) + (f″(a)/2!)(x − a)² + (f‴(a)/3!)(x − a)³ + ⋯, up to the degree that you want.",
        order(
          "Find the polynomial of degree 2 for ln x about x = 1",
          "Put the steps in order.",
          [
            "Find the derivatives: 1/x and −1/x².",
            "Put in x = 1: f(1) = 0, f′(1) = 1, f″(1) = −1.",
            "Divide by the factorials: 0, 1, −1/2.",
            "Write (x − 1) − (1/2)(x − 1)².",
          ],
          "Keep (x − 1) as it is. Do not multiply it out.",
        ),
        [
          "Do not forget to divide by n!",
          "If f″(2) = 6, the coefficient of (x − 2)² is 3 and not 6.",
        ],
      ],
      "Derivative over factorial.",
    ),
    section(
      "use",
      "Use it, and read it backward",
      [
        "To estimate f(2.1), put x = 2.1 into the polynomial about 2. The closer you are to the center, the better the estimate.",
        "You can also go backward. If P₃(x) = 4 − 2x + 5x² − 3x³ is the polynomial for f about 0, then f‴(0)/3! = −3, so f‴(0) = −18.",
        sort(
          "Read the polynomial 4 − 2x + 5x² − 3x³",
          "Multiply each coefficient by the right factorial.",
          ["4", "−2", "10", "−18"],
          [
            ["f(0)", 0, "The constant term, times 0! = 1."],
            ["f′(0)", 1, "−2 · 1!."],
            ["f″(0)", 2, "5 · 2! = 10."],
            ["f‴(0)", 3, "−3 · 3! = −18."],
          ],
        ),
      ],
      "Coefficient times factorial gives the derivative.",
    ),
  ],
  terms: {
    "Taylor polynomial":
      "A polynomial that matches a function and its first n derivatives at x = a.",
    Center: "The value a where the polynomial matches the function.",
    "Maclaurin polynomial": "A Taylor polynomial centered at x = 0.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A maximum without a graph",
      body: "The Taylor polynomial of degree 2 for f about x = 1 is 7 − 4(x − 1)².",
      transferQuestion:
        "Does f have a relative maximum, a relative minimum, or neither at x = 1?",
      feedback:
        "There is no (x − 1) term, so f′(1) = 0. The next coefficient gives f″(1) = −4 · 2! = −8 < 0. By the second derivative test, f has a relative maximum at x = 1.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
