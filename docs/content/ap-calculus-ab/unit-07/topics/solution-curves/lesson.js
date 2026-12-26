import { lesson as build, order, section, slopeField, sort } from "../../../kit.js";

export const lesson = build("7.4", {
  summary: "Drop a cork in a river and watch where it goes. A slope field is the river.",
  minutes: 9,
  learningGoals: ["FUN-7.C Estimate solutions to differential equations."],
  bigIdea:
    "A solution curve follows the segments. The initial condition says where it starts.",
  context: "The slope field is drawn. Now you put a point in it and let go.",
  sections: [
    section(
      "sketch",
      "Follow the segments",
      [
        slopeField(
          "One solution to dy/dx = y, through (0, 1)",
          "The slope field for dy/dx = y with the curve y = e to the x drawn on it. The curve passes through (0, 1), is close to the x-axis on the left, and rises faster and faster on the right.",
          (x, y) => y,
          [-3.5, 3.5],
          [-2.5, 3.5],
          {
            ticks: { x: 1, y: 1 },
            functions: [{ expr: "e^x", domain: [-3.4, 1.22], color: 3 }],
            points: [{ at: [0, 1], label: "(0, 1)", position: "se" }],
          },
        ),
        "Start at the given point. Go right, staying parallel to the segments that you pass, and then go back and do the same to the left. The curve does not have to pass through the grid points. Between them, use a slope that is in between.",
        [
          "What graders look for",
          "The curve passes through the given point, goes to the edges of the field or as far as it is defined, and never crosses a segment at an angle.",
        ],
      ],
      "Through the point, along the segments, in both directions.",
    ),
    section(
      "equilibria",
      "Where nothing changes",
      [
        "For dy/dt = y(5 − y), the slope is zero at y = 0 and at y = 5. If you start on one of these lines, you stay there. These are equilibrium solutions.",
        slopeField(
          "dy/dt = y(5 − y)/5, with three solutions",
          "A slope field with flat rows at y = 0 and y = 5. Between them the segments rise, and above 5 they fall. One curve starts at (0, 1) and rises toward 5. Another starts at (0, 7) and falls toward 5. A flat line runs along y = 5.",
          (x, y) => (y * (5 - y)) / 5,
          [-0.6, 6.4],
          [-0.6, 7.6],
          {
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "t", y: "y" },
            functions: [
              { expr: "5/(1 + 4*e^(-x))", domain: [0, 6.3], color: 3 },
              { expr: "5/(1 - (2/7)*e^(-x))", domain: [0, 6.3], color: 2 },
              { expr: "5", domain: [0, 6.3], dashed: true },
            ],
            points: [{ at: [0, 1] }, { at: [0, 7] }],
          },
        ),
        "Between 0 and 5, the slope is positive, so solutions rise toward 5. Above 5, it is negative, so they fall toward 5. A solution never crosses an equilibrium line, because there is only one solution through each point.",
      ],
      "Set the slope to zero. Then find its sign in between.",
    ),
    section(
      "concavity",
      "How it bends",
      [
        "You can find the concavity from the equation, with no formula for y. If dy/dx = xy, then y″ = y + x(dy/dx) = y + x²y. For y > 0, this is positive, so the solutions above the axis are concave up.",
        "This tells you whether a tangent line gives too much or too little. For the solution with f(1) = 2, the slope at x = 1 is 2. The tangent line gives f(1.1) ≈ 2 + 2(0.1) = 2.2. Since the curve is concave up, it is above its tangent line, and 2.2 is too small.",
        order(
          "Estimate, and judge the estimate",
          "Put the steps in order.",
          [
            "Find the slope at the point from the differential equation.",
            "Write the tangent line.",
            "Use the line to estimate the value.",
            "Find y″ from the differential equation.",
            "Use the sign of y″ to say whether the estimate is too large or too small.",
          ],
          "Concave up: the line is below, so the estimate is too small.",
        ),
      ],
      "Differentiate the equation, and read the sign of y″.",
    ),
    section(
      "family",
      "A family of curves",
      [
        slopeField(
          "dy/dx = −x/y: three of its solutions",
          "A slope field whose segments follow circles around the origin. The upper halves of circles with radius 1, 2, and 3 are drawn on it.",
          (x, y) => (y === 0 ? NaN : -x / y),
          [-4, 4],
          [-0.5, 3.7],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "sqrt(1 - x^2)", domain: [-1, 1], color: 3 },
              { expr: "sqrt(4 - x^2)", domain: [-2, 2], color: 3 },
              { expr: "sqrt(9 - x^2)", domain: [-3, 3], color: 3 },
            ],
          },
        ),
        sort(
          "What does the field tell you?",
          "Can you answer each question from the slope field alone?",
          ["Yes", "No"],
          [
            [
              "Is the solution through (0, 1) rising or falling there?",
              0,
              "Look at the segment.",
            ],
            [
              "What is the exact value of the solution at x = 1.7?",
              1,
              "You can only estimate it.",
            ],
            ["Is there a constant solution?", 0, "Look for a row that is all flat."],
            [
              "What is the formula for the solution?",
              1,
              "You need the next lessons for that.",
            ],
          ],
        ),
      ],
      "One field holds every solution at once.",
    ),
  ],
  terms: {
    "Solution curve": "The graph of a solution to a differential equation.",
    "Initial condition":
      "A point, such as f(0) = 1, that a solution has to pass through.",
    "Equilibrium solution": "A constant solution, where the slope is always zero.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say why it levels off",
      body: "A question shows a slope field and asks for the limit of f(t) as t goes to infinity.",
      transferQuestion: "What would count as a reason?",
      feedback:
        "Name the equilibrium and the sign of the slope near it. “f(0) = 1 is between 0 and 5, where dy/dt > 0, so f increases. It cannot cross y = 5, where dy/dt = 0. So the limit is 5.” Pointing to the picture is not enough.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
