import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.1", {
  summary:
    "A graph shows where something went. Parametric equations also show when, because x and y each depend on time.",
  minutes: 8,
  learningGoals: ["CHA-3.G Calculate derivatives of parametric functions."],
  bigIdea: "dy/dx = (dy/dt)/(dx/dt), as long as dx/dt is not 0.",
  context:
    "Until now, y has depended on x, so a graph could not cross itself or turn back. With a third variable, t, it can do both.",
  sections: [
    section(
      "path",
      "A curve with a clock",
      [
        graph(
          "The curve x = t² − 3, y = t³ − 3t, for −2.15 ≤ t ≤ 2.15",
          "A curve comes in from the bottom right, crosses the origin going up and to the left, rounds a loop on the left side through (−3, 0), and crosses the origin again on its way to the top right. Arrows show the direction. Points mark t = −1 at (−2, 2), t = 0 at (−3, 0), and t = 1 at (−2, −2).",
          [-4, 3],
          [-3.5, 3.5],
          {
            height: 432,
            ticks: { x: 1, y: 1 },
            interactive: false,
            parametric: [
              {
                x: "t^2 - 3",
                y: "t^3 - 3t",
                domain: [-2.15, 2.15],
                arrows: [-1.95, -0.5, 0.5, 1.95],
              },
            ],
            points: [
              { at: [-2, 2], label: "t = −1", position: "n" },
              { at: [-3, 0], label: "t = 0", position: "sw" },
              { at: [-2, -2], label: "t = 1", position: "s" },
            ],
          },
        ),
        "Pick a value of t. One equation gives x, and the other gives y. At t = 1, this curve is at (1 − 3, 1 − 3) = (−2, −2). As t grows, the point moves, and the arrows show which way.",
        "Sometimes you can get rid of t. If x = 2t and y = t² + 1, then t = x/2, so y = x²/4 + 1. You keep the shape, but you lose the clock.",
      ],
      "t tells you when, and x and y tell you where.",
    ),
    section(
      "slope",
      "Slope is a ratio of two rates",
      [
        "In a tiny moment dt, the point moves dx to the side and dy up. The slope is dy/dx = (dy/dt)/(dx/dt).",
        "For the curve above, dx/dt = 2t and dy/dt = 3t² − 3. At t = 2, the slope is 9/4. Notice that you put in a value of t and not of x.",
        order(
          "Find the tangent line to x = t², y = t³ at t = 1",
          "Put the steps in order.",
          [
            "Find the point: (1, 1).",
            "Differentiate each equation: dx/dt = 2t, dy/dt = 3t².",
            "Divide: dy/dx = 3t²/(2t) = 3t/2.",
            "Put in t = 1: the slope is 3/2.",
            "Write the line: y − 1 = (3/2)(x − 1).",
          ],
          "You need both a point and a slope, and both come from t.",
        ),
      ],
      "Up over sideways, both per second.",
    ),
    section(
      "special",
      "Flat, vertical, or stuck",
      [
        sort(
          "What happens at this t?",
          "Read the two rates.",
          ["Horizontal tangent", "Vertical tangent", "Neither one"],
          [
            ["dx/dt = 4, dy/dt = 0", 0, "It moves sideways and not up or down."],
            ["dx/dt = 0, dy/dt = −5", 1, "It moves straight down."],
            ["dx/dt = −2, dy/dt = 6", 2, "The slope is −3."],
            ["dx/dt = −1, dy/dt = 0", 0, "It moves to the left. The slope is 0."],
          ],
        ),
        [
          "If both are 0",
          "Then 0/0 tells you nothing. The point may have stopped for a moment. Simplify dy/dx first, or take a limit.",
        ],
      ],
      "Top is 0: flat. Bottom is 0: vertical.",
    ),
  ],
  terms: {
    "Parametric equations":
      "A pair of equations that give x and y in terms of a third variable, often t.",
    Parameter: "The third variable, such as t, that x and y both depend on.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One point, two tangents",
      body: "The curve in this lesson passes through the origin twice, at t = −√3 and t = √3.",
      transferQuestion: "Find the slope of each tangent line there.",
      feedback:
        "dy/dx = (3t² − 3)/(2t). At t = √3, this is 6/(2√3) = √3. At t = −√3, it is −√3. A point can have two slopes, so always say which t you mean.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
