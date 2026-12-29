import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("9.4", {
  summary:
    "A vector-valued function is a parametric curve in new clothes. Its derivative is an arrow that points where the path is going.",
  minutes: 6,
  learningGoals: ["CHA-3.H Calculate derivatives of vector-valued functions."],
  bigIdea: "If r(t) = ⟨x(t), y(t)⟩, then r′(t) = ⟨x′(t), y′(t)⟩.",
  context:
    "Physics and the exam both like to put x and y into one package. The calculus does not change.",
  sections: [
    section(
      "package",
      "Two functions in one package",
      [
        "The vector r(t) = ⟨x(t), y(t)⟩ is an arrow from the origin to the point (x(t), y(t)). As t changes, the tip of the arrow draws the curve.",
        "To differentiate, take one part at a time. If r(t) = ⟨t³, sin 2t⟩, then r′(t) = ⟨3t², 2cos 2t⟩. The product rule, the chain rule, and all the others still work inside each part.",
        sort(
          "Match each function with its derivative at t = 0",
          "Differentiate each part, and then put in 0.",
          ["⟨0, 1⟩", "⟨1, 0⟩", "⟨2, 3⟩"],
          [
            ["⟨t², sin t⟩", 0, "⟨2t, cos t⟩ at 0."],
            ["⟨eᵗ, cos t⟩", 1, "⟨eᵗ, −sin t⟩ at 0."],
            ["⟨2t, e^(3t)⟩", 2, "⟨2, 3e^(3t)⟩ at 0."],
            ["⟨cos t, t⟩", 0, "⟨−sin t, 1⟩ at 0."],
          ],
        ),
      ],
      "One part at a time.",
    ),
    section(
      "tangent",
      "The arrow along the path",
      [
        graph(
          "r(t) = ⟨3cos t, 2sin t⟩, with r and r′ at t = π/3",
          "An ellipse, 6 wide and 4 high, traced counterclockwise. A dashed arrow goes from the origin to the point (1.5, 1.73) on the ellipse. A second arrow starts at that point and goes to the left and slightly up, along the ellipse.",
          [-4, 4],
          [-2.8, 3.4],
          {
            height: 344,
            ticks: { x: 1, y: 1 },
            interactive: false,
            parametric: [
              { x: "3cos(t)", y: "2sin(t)", domain: [0, "2pi"], arrows: [4] },
              {
                x: "1.5t",
                y: "1.732t",
                domain: [0, 1],
                arrows: [0.93],
                dashed: true,
                color: 4,
                label: "r",
                labelAt: 0.5,
                labelPosition: "se",
              },
              {
                x: "1.5 - 2.598t",
                y: "1.732 + t",
                domain: [0, 1],
                arrows: [0.97],
                color: 3,
                label: "r′",
                labelAt: 0.9,
                labelPosition: "n",
              },
            ],
            points: [{ at: [1.5, 1.732] }],
          },
        ),
        "Draw r′(t) with its tail on the curve. It points along the tangent line, in the direction of motion. Its length, √((x′)² + (y′)²), says how fast the tip is moving.",
        "The slope of the path is still y′(t)/x′(t). If r′(2) = ⟨4, −6⟩, the slope there is −6/4 = −3/2, and the point is moving to the right and down.",
        [
          "A vector is not a number",
          "An answer such as r′(1) = 5 cannot be right. You need two parts. Use ⟨ ⟩ so that no one confuses the vector with a point.",
        ],
      ],
      "The derivative points where the path is going.",
    ),
  ],
  terms: {
    "Vector-valued function":
      "A function whose output is a vector, such as r(t) = ⟨x(t), y(t)⟩.",
    Magnitude: "The length of a vector: √(a² + b²) for ⟨a, b⟩.",
    "Tangent vector":
      "The vector r′(t), which points along the curve in the direction of motion.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do it again",
      body: "Second derivatives work in the same way.",
      transferQuestion: "Let r(t) = ⟨t⁴, cos t⟩. Find r″(0).",
      feedback:
        "r′(t) = ⟨4t³, −sin t⟩ and r″(t) = ⟨12t², −cos t⟩. At t = 0, r″(0) = ⟨0, −1⟩.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
