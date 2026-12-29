import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.13", {
  summary:
    "How long is a curve? Cut it into pieces so short that each one is nearly a line, and use the Pythagorean theorem.",
  minutes: 7,
  learningGoals: [
    "CHA-6.A Determine the length of a curve in the plane defined by a function, using a definite integral.",
  ],
  bigIdea: "Length = ∫ √(1 + (dy/dx)²) dx.",
  context:
    "You have measured areas and volumes. The last thing to measure in this unit is the edge itself.",
  sections: [
    section(
      "formula",
      "Pythagoras, many times",
      [
        graph(
          "A curve and four short lines that follow it",
          "The curve y = x squared over 2 from x = 0 to x = 2, with four joined line segments whose ends are on the curve. The segments are very close to the curve.",
          [-0.3, 2.6],
          [-0.4, 2.5],
          {
            height: 270,
            ticks: { x: 1, y: 1 },
            interactive: false,
            functions: [{ expr: "x^2/2", domain: [0, 2.15], color: 2 }],
            segments: [
              { from: [0, 0], to: [0.5, 0.125] },
              { from: [0.5, 0.125], to: [1, 0.5] },
              { from: [1, 0.5], to: [1.5, 1.125] },
              { from: [1.5, 1.125], to: [2, 2] },
            ],
            points: [
              { at: [0, 0] },
              { at: [0.5, 0.125] },
              { at: [1, 0.5] },
              { at: [1.5, 1.125] },
              { at: [2, 2] },
            ],
          },
        ),
        "A tiny piece of the curve goes dx to the right and dy up. Its length is √(dx² + dy²). Take dx² out of the root, and you get √(1 + (dy/dx)²) dx. Add up the pieces with an integral.",
        "A length is always positive, and it is never less than the distance between the ends. If your answer is smaller than that, something is wrong.",
      ],
      "√(1 + slope²), added up.",
    ),
    section(
      "setup",
      "Differentiate, square, add 1, take the root",
      [
        order(
          "Set up the length of y = x³ from 0 to 2",
          "Put the steps in order.",
          [
            "Differentiate: dy/dx = 3x².",
            "Square it: 9x⁴.",
            "Add 1: 1 + 9x⁴.",
            "Write the integral: ∫[0, 2] √(1 + 9x⁴) dx.",
          ],
          "Most of these integrals cannot be done by hand. The question will say “set up,” or you will have a calculator.",
        ),
        sort(
          "What goes under the root?",
          "Match each function with 1 + (dy/dx)².",
          ["1 + 4x²", "1 + 1/x²", "1 + x", "1 + cos² x"],
          [
            ["y = x²", 0, "dy/dx = 2x."],
            ["y = ln x", 1, "dy/dx = 1/x."],
            ["y = (2/3)x^(3/2)", 2, "dy/dx = √x."],
            ["y = sin x", 3, "dy/dx = cos x."],
          ],
        ),
      ],
      "The derivative goes in, and not the function.",
    ),
    section(
      "compute",
      "The ones that you can do by hand",
      [
        "A few functions are chosen so that the root comes out. For y = (2/3)x^(3/2), dy/dx = √x, and the integrand is √(1 + x). From 0 to 3, the length is (2/3)(8 − 1) = 14/3.",
        "For y = (eˣ + e^(−x))/2, 1 + (dy/dx)² is a perfect square, ((eˣ + e^(−x))/2)². So the root disappears. When a question gives you a strange function, expand 1 + (dy/dx)² and look for a square.",
        [
          "Later in the course",
          "In Unit 9, the same idea gives the length of a path described by x(t) and y(t): the integral of √((dx/dt)² + (dy/dt)²). It is also the distance that a particle travels.",
        ],
      ],
      "Look for a root that comes out.",
    ),
  ],
  terms: {
    "Arc length": "The length of a curve, found by integrating √(1 + (dy/dx)²).",
    "Smooth curve": "A curve whose derivative is continuous, so that it has no corners.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not mix up the three",
      body: "∫ f(x) dx, π ∫ (f(x))² dx, and ∫ √(1 + (f′(x))²) dx all begin with the same function.",
      transferQuestion:
        "What does each one measure? How can you tell them apart quickly?",
      feedback:
        "The area under the curve, the volume when the region is spun around the x-axis, and the length of the curve. Look for the signs: a plain f is an area, a π with a square is a volume, and a root with f′ is a length.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
