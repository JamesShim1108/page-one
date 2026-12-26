import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.6", {
  summary:
    "This topic is a free-response favorite. A particle moves in the plane, and you say where, how fast, and how far.",
  minutes: 8,
  learningGoals: [
    "FUN-8.B Determine values for positions and rates of change in problems involving planar motion.",
  ],
  bigIdea:
    "Speed is the length of the velocity vector. Distance is the integral of speed.",
  context:
    "In Units 4 and 8, particles moved along a line. Now they have a whole plane, and the same five words come back.",
  sections: [
    section(
      "words",
      "Five words",
      [
        table(
          "Motion in the plane",
          ["Word", "How to find it", "What it is"],
          [
            ["Position", "⟨x(t), y(t)⟩", "a vector"],
            ["Velocity", "⟨x′(t), y′(t)⟩", "a vector"],
            ["Acceleration", "⟨x″(t), y″(t)⟩", "a vector"],
            ["Speed", "√((x′)² + (y′)²)", "a number"],
            ["Distance", "∫[a, b] speed dt", "a number"],
          ],
        ),
        "The signs of the velocity tell you the direction. If x′(t) < 0, the particle is moving to the left. If y′(t) > 0, it is moving up. It is at rest only when both are 0 at the same time.",
        sort(
          "Which way is it going?",
          "Read each velocity.",
          ["Left and up", "Right and down", "Straight up", "At rest"],
          [
            ["⟨−2, 5⟩", 0, "x′ is negative, and y′ is positive."],
            ["⟨3, −1⟩", 1, "x′ is positive, and y′ is negative."],
            ["⟨0, 4⟩", 2, "It is not moving sideways at that moment."],
            ["⟨0, 0⟩", 3, "Both parts are 0."],
          ],
        ),
      ],
      "Vectors have two parts. Speed and distance are numbers.",
    ),
    section(
      "far",
      "Displacement or distance?",
      [
        graph(
          "v(t) = ⟨2t, t² − 1⟩, from t = 0 to t = 3, starting at the origin",
          "A curve starts at the origin, dips a little below the x-axis, reaching its lowest point at (1, −0.67), and then rises to the right to (9, 6). A dashed line joins the origin to (9, 6).",
          [-1, 10.5],
          [-1.6, 7],
          {
            height: 333,
            ticks: { x: 1, y: 1 },
            interactive: false,
            parametric: [{ x: "t^2", y: "t^3/3 - t", domain: [0, 3], arrows: [2] }],
            segments: [
              {
                from: [0, 0],
                to: [9, 6],
                dashed: true,
                label: "displacement",
                labelAt: 5.2,
                color: 4,
              },
            ],
            points: [
              { at: [0, 0], label: "t = 0", position: "nw" },
              { at: [9, 6], label: "t = 3", position: "n" },
            ],
          },
        ),
        "Displacement is the integral of the velocity: ∫[0, 3] ⟨2t, t² − 1⟩ dt = ⟨9, 6⟩. It goes straight from the start to the end, and its length is √117, about 10.8.",
        "Distance is the integral of the speed. Here, √(4t² + (t² − 1)²) = √(t⁴ + 2t² + 1) = t² + 1. So the distance is ∫[0, 3] (t² + 1) dt = 12. The path bends, so it is longer than the dashed line.",
        [
          "Do not integrate x′ and y′ and then combine",
          "√(9² + 6²) is the length of the displacement and not the distance traveled. Take the root first, and then integrate.",
        ],
      ],
      "Root first, then integrate.",
    ),
    section(
      "speeding",
      "Is it speeding up?",
      [
        "To see whether the speed is increasing, differentiate it. Its derivative has the same sign as x′x″ + y′y″.",
        order(
          "Is the particle speeding up? v = ⟨−2, 5⟩ and a = ⟨1, 2⟩",
          "Put the steps in order.",
          [
            "Multiply the x parts: (−2)(1) = −2.",
            "Multiply the y parts: (5)(2) = 10.",
            "Add: 8.",
            "The sum is positive, so the speed is increasing.",
          ],
          "If the sum were negative, the particle would be slowing down.",
        ),
      ],
      "Positive sum: faster.",
    ),
  ],
  terms: {
    "Speed in the plane": "The length of the velocity vector, √((x′)² + (y′)²).",
    "Displacement vector": "The change in position: the integral of the velocity vector.",
    "Distance traveled": "The integral of the speed over an interval of time.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Put the setup on paper",
      body: "This question often allows a calculator. The number alone earns little.",
      transferQuestion:
        "For x′(t) = cos(t²) and y′(t) = e^(0.5t), write the speed at t = 1.5 and the distance traveled from t = 0 to t = 1.5.",
      feedback:
        "Speed = √((x′(1.5))² + (y′(1.5))²). Distance = ∫[0, 1.5] √((x′(t))² + (y′(t))²) dt. Write both before you touch the calculator, and set it to radians.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
