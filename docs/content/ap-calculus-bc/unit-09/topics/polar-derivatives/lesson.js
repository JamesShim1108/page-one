import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.7", {
  summary:
    "Polar coordinates give a direction and a distance. To find a slope, turn them back into x and y.",
  minutes: 8,
  learningGoals: [
    "FUN-3.G Calculate derivatives of functions written in polar coordinates.",
  ],
  bigIdea: "x = r cos θ, y = r sin θ, and dy/dx = (dy/dθ)/(dx/dθ).",
  context:
    "A polar curve is a parametric curve in disguise. The parameter is the angle, θ.",
  sections: [
    section(
      "convert",
      "Direction and distance",
      [
        "In polar coordinates, (r, θ) means: face the angle θ, and walk r units. If r is negative, walk backward.",
        "A right triangle links the two systems: x = r cos θ and y = r sin θ. The polar point (4, π/6) is (4 · √3/2, 4 · 1/2) = (2√3, 2).",
        sort(
          "Match each polar point with (x, y)",
          "Use x = r cos θ and y = r sin θ.",
          ["(0, 3)", "(−3, 0)", "(3, 0)"],
          [
            ["(3, π/2)", 0, "Face straight up, and walk 3."],
            ["(3, π)", 1, "Face left, and walk 3."],
            ["(−3, π)", 2, "Face left, and walk 3 backward."],
            ["(−3, 3π/2)", 0, "Face down, and walk 3 backward."],
          ],
        ),
      ],
      "Face the angle. Walk r.",
    ),
    section(
      "slope",
      "The slope of a polar curve",
      [
        graph(
          "r = 2 + 2cos θ and its tangent line at θ = π/2",
          "A heart-shaped curve, called a cardioid, with its point at the origin and its round side reaching x = 4. A dashed line with slope 1 touches it at (0, 2).",
          [-2.5, 5],
          [-3.5, 4],
          {
            height: 432,
            grid: "polar",
            ticks: { x: 1, y: 1 },
            interactive: false,
            polar: [{ expr: "2 + 2cos(θ)", domain: [0, "2pi"] }],
            segments: [{ from: [-2.2, -0.2], to: [1.9, 3.9], dashed: true, color: 3 }],
            points: [{ at: [0, 2], label: "θ = π/2", position: "nw" }],
          },
        ),
        order(
          "Find the slope of r = 2 + 2cos θ at θ = π/2",
          "Put the steps in order.",
          [
            "Write x = (2 + 2cos θ)cos θ and y = (2 + 2cos θ)sin θ.",
            "Use the product rule on each one.",
            "Put in θ = π/2: dx/dθ = −2 and dy/dθ = −2.",
            "Divide: dy/dx = (−2)/(−2) = 1.",
          ],
          "Every polar slope works like this. Only the function r changes.",
        ),
        [
          "dr/dθ is not the slope",
          "At θ = π/2, dr/dθ = −2sin θ = −2, but the slope of the curve is 1. The two answer different questions.",
        ],
      ],
      "Write x and y, differentiate both, and divide.",
    ),
    section(
      "rates",
      "What dr/dθ does tell you",
      [
        "dr/dθ says how r changes as you turn. The distance from the pole is |r|. So look at the signs of both r and dr/dθ.",
        table(
          "Is the curve moving toward the pole?",
          ["Value of r", "dr/dθ > 0", "dr/dθ < 0"],
          [
            ["r > 0", "farther away", "closer"],
            ["r < 0", "closer", "farther away"],
          ],
        ),
        "For r = 2 + 2cos θ at θ = π/2, r = 2 and dr/dθ = −2. The signs are opposite, so the curve is getting closer to the pole.",
      ],
      "Same signs: farther. Opposite signs: closer.",
    ),
  ],
  terms: {
    "Polar coordinates":
      "A pair (r, θ) that gives a distance from the pole and an angle.",
    Pole: "The origin in polar coordinates, where r = 0.",
    Cardioid: "A heart-shaped polar curve, such as r = 2 + 2cos θ.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Interpret in words",
      body: "For a polar curve, r(2) = 1.5 and dr/dθ = 0.4 at θ = 2.",
      transferQuestion: "What do these numbers say about the point on the curve?",
      feedback:
        "At θ = 2, the point is 1.5 units from the pole. Because r is positive and dr/dθ is positive, the distance from the pole is increasing there, by 0.4 units for each radian.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
