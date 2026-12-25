import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.12", {
  summary:
    "How to find horizontal and vertical tangents, extrema, and concavity on an implicit curve.",
  minutes: 11,
  learningGoals: [
    "FUN-4.D Determine critical points of implicit relations.",
    "FUN-4.E Justify conclusions about the behavior of an implicitly defined function based on evidence from its derivatives.",
  ],
  bigIdea:
    "Everything in this unit works for curves given by an equation in x and y. The only change is that the derivatives contain y as well as x.",
  context:
    "In Unit 3 you found dy/dx for curves such as circles. Now you use it to find their highest, lowest, leftmost, and rightmost points.",
  sections: [
    section(
      "tangents",
      "Zero on top, or zero on the bottom.",
      [
        "Take the curve x² + xy + y² = 27. Implicit differentiation gives dy/dx = −(2x + y)/(x + 2y).",
        "The tangent is horizontal where the numerator is 0 and the denominator is not. Here 2x + y = 0, so y = −2x. The point must also be on the curve: x² − 2x² + 4x² = 27 gives x = ±3. The points are (3, −6) and (−3, 6).",
        "The tangent is vertical where the denominator is 0 and the numerator is not. Here x = −2y, and the curve gives y = ±3. The points are (−6, 3) and (6, −3).",
        graph(
          "The curve x² + xy + y² = 27",
          "A tilted ellipse centered at the origin. Its highest point is (−3, 6), its lowest point is (3, −6), its leftmost point is (−6, 3), and its rightmost point is (6, −3).",
          [-9, 9],
          [-8, 8],
          {
            ticks: { x: 2, y: 2 },
            functions: [
              { expr: "(-x + sqrt(108 - 3x^2))/2", domain: [-6, 6] },
              { expr: "(-x - sqrt(108 - 3x^2))/2", domain: [-6, 6] },
            ],
            points: [
              { at: [-3, 6], label: "(−3, 6)", position: "n" },
              { at: [3, -6], label: "(3, −6)", position: "s" },
              { at: [-6, 3], label: "(−6, 3)", position: "w" },
              { at: [6, -3], label: "(6, −3)", position: "e" },
            ],
            segments: [
              { from: [-5, 6], to: [-1, 6], dashed: true },
              { from: [6, -5], to: [6, -1], dashed: true },
            ],
          },
        ),
        [
          "Use both equations",
          "y = −2x is a whole line of points. Only two of them are on the curve. Always substitute back into the original equation.",
        ],
        sort(
          "dy/dx = (x − 2)/(y + 1)",
          "Each point is on the curve. Describe the tangent line there.",
          ["Horizontal", "Vertical", "Neither"],
          [
            ["(2, 5)", 0, "dy/dx = 0/6 = 0."],
            ["(7, −1)", 1, "The numerator is 5 and the denominator is 0."],
            ["(3, 0)", 2, "dy/dx = 1/1 = 1."],
            ["(2, −4)", 0, "dy/dx = 0/(−3) = 0."],
          ],
        ),
      ],
      "Horizontal: numerator 0. Vertical: denominator 0. In both cases, check that the point is on the curve.",
    ),
    section(
      "second-derivative",
      "Decide between a maximum and a minimum.",
      [
        "To classify a point with a horizontal tangent, find d²y/dx² and substitute. The second derivative can contain x, y, and dy/dx, so put in all three values.",
        "Take y² − x² = 9. Then 2y(dy/dx) − 2x = 0, so dy/dx = x/y. The quotient rule gives d²y/dx² = (y − x · dy/dx)/y².",
        "At (0, 3), dy/dx = 0 and d²y/dx² = (3 − 0)/9 = 1/3. The tangent is horizontal, and the curve bends up, so this branch has a relative minimum at (0, 3).",
        [
          "A useful shortcut",
          "At a point where dy/dx = 0, every term with a factor of dy/dx disappears. Substitute early, and the algebra gets much shorter.",
        ],
      ],
      "At a horizontal tangent, the sign of d²y/dx² tells a maximum from a minimum.",
    ),
  ],
  terms: {
    "Implicit relation":
      "An equation in x and y, such as x² + y² = 25, that is not solved for y.",
    "Critical point of a relation":
      "A point on the curve where dy/dx is 0 or does not exist.",
    "Vertical tangent":
      "A tangent line with undefined slope. It can occur where the denominator of dy/dx is 0.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Show that there is no such point”",
      body: "Sometimes the numerator is 0 only at points that are not on the curve. Then there is no horizontal tangent. Substitute into the original equation, and show that it cannot be true.",
      transferQuestion:
        "For xy = 6, dy/dx = −y/x. Why does the curve have no horizontal tangent line?",
      feedback:
        "A horizontal tangent needs y = 0. But then xy = 0 and not 6, so no point with y = 0 is on the curve.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
