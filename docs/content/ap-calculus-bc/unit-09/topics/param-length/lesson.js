import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.3", {
  summary:
    "Arc length again, and this time the formula is easier to remember than the old one.",
  minutes: 6,
  learningGoals: [
    "CHA-6.B Determine the length of a curve in the plane defined by parametric functions, using a definite integral.",
  ],
  bigIdea: "Length = ∫[a, b] √((dx/dt)² + (dy/dt)²) dt.",
  context:
    "In Topic 8.13, you found the length of a graph. A parametric curve can also loop and turn back, and one formula handles all of it.",
  sections: [
    section(
      "formula",
      "The same tiny triangle",
      [
        "In a moment dt, the point moves (dx/dt) dt to the side and (dy/dt) dt up. By the Pythagorean theorem, it covers √((dx/dt)² + (dy/dt)²) dt. Add these up from the first t to the last one.",
        "Test it on a circle. If x = 3cos t and y = 3sin t, then the root is √(9sin² t + 9cos² t) = 3. From 0 to 2π, the length is 3 · 2π = 6π, which is the circumference.",
        order(
          "Find the length of x = t², y = (2/3)t³ for 0 ≤ t ≤ √3",
          "Put the steps in order.",
          [
            "Differentiate: dx/dt = 2t, dy/dt = 2t².",
            "Square and add: 4t² + 4t⁴.",
            "Take the root: 2t√(1 + t²).",
            "Integrate: (2/3)(1 + t²)^(3/2).",
            "Put in the limits: (2/3)(8 − 1) = 14/3.",
          ],
          "The factor of 2t comes out of the root and makes the substitution work.",
        ),
      ],
      "Pythagoras, one moment at a time.",
    ),
    section(
      "traps",
      "How far, and how many times?",
      [
        graph(
          "One arch of a cycloid: x = t − sin t, y = 1 − cos t",
          "An arch starts at the origin, rises to a height of 2 at x = π, and comes back down to the x-axis at x = 2π. An arrow near the top points to the right.",
          [-0.4, 6.8],
          [-0.4, 2.6],
          {
            height: 203,
            ticks: {
              x: [
                { at: 3.1416, label: "π" },
                { at: 6.2832, label: "2π" },
              ],
              y: 1,
            },
            interactive: false,
            parametric: [
              { x: "t - sin(t)", y: "1 - cos(t)", domain: [0, "2pi"], arrows: [3.1416] },
            ],
            points: [{ at: [0, 0] }, { at: [6.2832, 0] }],
          },
        ),
        "A point on the rim of a rolling wheel follows this path. For a wheel with a radius of 1, the arch is exactly 8 units long, and the distance that the wheel rolls is 2π, about 6.28.",
        [
          "Traced twice, counted twice",
          "The integral measures the distance that the point travels. If x = cos t and y = sin t go from 0 to 4π, you get 4π, although the circle is only 2π around. For the length of the curve, stop after one trip.",
        ],
        sort(
          "Which limits trace the circle once?",
          "Each pair of equations gives a circle.",
          ["0 ≤ t ≤ 2π", "0 ≤ t ≤ π", "0 ≤ t ≤ 1"],
          [
            ["x = 5cos t, y = 5sin t", 0, "The angle is t, and one trip is 2π."],
            [
              "x = cos 2t, y = sin 2t",
              1,
              "The angle is 2t, so it reaches 2π when t = π.",
            ],
            [
              "x = cos 2πt, y = sin 2πt",
              2,
              "The angle is 2πt, so one trip takes 1 unit of time.",
            ],
            [
              "x = 2 + cos t, y = sin t",
              0,
              "The center has moved, but the angle is still t.",
            ],
          ],
        ),
      ],
      "Know when the point has been everywhere once.",
    ),
  ],
  terms: {
    "Arc length of a parametric curve":
      "The integral of √((dx/dt)² + (dy/dt)²) over an interval of t.",
    Cycloid: "The path of a point on the rim of a wheel that rolls along a line.",
  },
  connections: [
    {
      type: "Connection",
      title: "The old formula is inside the new one",
      body: "A graph y = f(x) is also parametric: let x = t and y = f(t).",
      transferQuestion: "What does the new formula become?",
      feedback:
        "dx/dt = 1 and dy/dt = f′(t), so the length is ∫ √(1 + (f′(t))²) dt. This is the formula from Topic 8.13.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
