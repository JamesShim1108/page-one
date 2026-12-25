import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("3.2", {
  summary: "How to find dy/dx when x and y are mixed together in one equation.",
  minutes: 11,
  learningGoals: ["FUN-3.D Calculate derivatives of implicitly defined functions."],
  bigIdea:
    "Treat y as a function of x. Then every y that you differentiate brings a factor of dy/dx by the chain rule.",
  context:
    "The circle x² + y² = 25 is not the graph of one function, but it has a tangent line at every point. You can find the slope without solving for y.",
  sections: [
    section(
      "the-method",
      "Differentiate both sides, and then solve for dy/dx.",
      [
        "On the curve, y depends on x. So d/dx [y²] needs the chain rule: the outside is a square and the inside is y. The result is 2y · dy/dx.",
        order(
          "Find dy/dx for x² + y² = 25",
          "Put the steps in order.",
          [
            "Differentiate both sides with respect to x: 2x + 2y · dy/dx = 0",
            "Move terms without dy/dx to the other side: 2y · dy/dx = −2x",
            "Divide: dy/dx = −x/y",
            "Substitute the point (3, 4): dy/dx = −3/4",
          ],
          "Differentiate before you substitute. If you put in the point first, everything is constant and the derivative is 0.",
        ),
        graph(
          "Move the point around the circle",
          "The upper half of a circle of radius 5, with a tangent line at a point that a slider moves. The line falls on the right side of the circle and rises on the left.",
          [-7, 7],
          [-1, 8],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "a",
                label: "Angle (radians)",
                min: 0.4,
                max: 2.7,
                step: 0.1,
                value: 0.9,
              },
            ],
            functions: [
              { expr: "sqrt(25 - x^2)", domain: [-5, 5] },
              { expr: "(5 - cos(a)*x)/sin(a)", color: 2, dashed: true },
            ],
            points: [{ at: ["5cos(a)", "5sin(a)"] }],
          },
        ),
        "The slope −x/y uses both coordinates, because the circle has two points for most x-values. At (3, 4) the slope is −3/4, and at (3, −4) it is 3/4.",
        sort(
          "Differentiate with respect to x",
          "Choose the correct derivative for each expression. y is a function of x.",
          ["No dy/dx", "One term, with dy/dx", "Two terms, one with dy/dx"],
          [
            ["x³", 0, "3x². The variable is x itself."],
            ["y³", 1, "3y² · dy/dx, by the chain rule."],
            ["xy", 2, "y + x · dy/dx, by the product rule."],
            ["sin y", 1, "cos y · dy/dx."],
            ["x²y", 2, "2xy + x² · dy/dx, by the product rule."],
          ],
        ),
        [
          "Products need the product rule",
          "xy is a product of two functions of x. Its derivative is y + x · dy/dx, and not dy/dx alone.",
        ],
      ],
      "Each y-term brings dy/dx. Collect those terms, factor, and divide.",
    ),
    section(
      "tangent-lines",
      "Horizontal and vertical tangents.",
      [
        "When dy/dx is a fraction, a horizontal tangent occurs where the numerator is 0 and the denominator is not. A vertical tangent occurs where the denominator is 0 and the numerator is not.",
        "For x² + 4y² = 16, 2x + 8y · dy/dx = 0, so dy/dx = −x/(4y). The numerator is 0 at x = 0, where the curve gives y = 2 or y = −2. The denominator is 0 at y = 0, where x = 4 or x = −4.",
        [
          "Go back to the curve",
          "x = 0 is not a point. Substitute it into the original equation to find the y-values, and make sure that the points are on the curve.",
        ],
      ],
      "Numerator 0: horizontal. Denominator 0: vertical. Then use the equation of the curve to find the points.",
    ),
  ],
  terms: {
    "Implicit differentiation":
      "Differentiating both sides of an equation in x and y, with y treated as a function of x.",
    "Implicitly defined":
      "Given by an equation that relates x and y and is not solved for y.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Show that” questions",
      body: "Free-response questions often give dy/dx and ask you to show it. Write the differentiated equation on its own line, with dy/dx in every y-term, and then the algebra. The answer is given, so the steps are what earn the points.",
      transferQuestion: "Find dy/dx for y² = x³ + 1 at the point (2, 3).",
      feedback: "2y · dy/dx = 3x², so dy/dx = 3x²/(2y) = 12/6 = 2.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
