import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.9", {
  summary:
    "Outer minus inner is back. The new part is deciding which curve is outside, and between which angles.",
  minutes: 8,
  learningGoals: [
    "CHA-5.D Calculate areas of regions defined by polar curves using definite integrals.",
  ],
  bigIdea: "Area between two polar curves = (1/2) ∫[α, β] (R² − r²) dθ.",
  context:
    "You know how to find the area between two graphs. In polar form, “top” becomes “farther from the pole.”",
  sections: [
    section(
      "outside",
      "Inside one and outside the other",
      [
        graph(
          "Inside r = 4cos θ and outside r = 2",
          "A circle of radius 2 centered at the origin and a circle of radius 2 centered at (2, 0). The crescent that is inside the right circle and outside the left one is shaded. The circles meet at (1, 1.73) and (1, −1.73).",
          [-2.5, 4.5],
          [-2.7, 2.7],
          {
            height: 342,
            grid: "polar",
            ticks: { x: 1, y: 1 },
            interactive: false,
            polar: [
              {
                expr: "4cos(θ)",
                domain: [0, "pi"],
                label: "r = 4cos θ",
                labelAt: 0.45,
                labelPosition: "ne",
              },
              {
                expr: "2",
                domain: [0, "2pi"],
                color: 2,
                label: "r = 2",
                labelAt: 2.3,
                labelPosition: "nw",
              },
            ],
            polarRegions: [{ expr: "4cos(θ)", base: "2", from: "-pi/3", to: "pi/3" }],
            points: [
              { at: [1, 1.732], label: "θ = π/3", position: "n" },
              { at: [1, -1.732], label: "θ = −π/3", position: "s" },
            ],
          },
        ),
        order(
          "Set up the area of the shaded crescent",
          "Put the steps in order.",
          [
            "Set the curves equal: 4cos θ = 2.",
            "Solve: θ = −π/3 and θ = π/3.",
            "Decide which is outside: 4cos θ is larger between these angles.",
            "Write (1/2) ∫[−π/3, π/3] (16cos² θ − 4) dθ.",
          ],
          "The value is 4π/3 + 2√3, about 7.65.",
        ),
        [
          "Square, and then subtract",
          "R² − r² is not (R − r)². With R = 4cos θ and r = 2, the wrong one gives the area inside a different curve.",
        ],
      ],
      "Outer squared minus inner squared.",
    ),
    section(
      "both",
      "Inside both curves",
      [
        graph(
          "Inside both r = 4cos θ and r = 2",
          "The same two circles. The overlap in the middle is shaded in two colors: a wedge from θ = −π/3 to π/3 that ends on the circle r = 2, and two thin pieces beyond those angles that end on the circle r = 4cos θ.",
          [-2.5, 4.5],
          [-2.7, 2.7],
          {
            height: 342,
            grid: "polar",
            ticks: { x: 1, y: 1 },
            interactive: false,
            polar: [
              { expr: "4cos(θ)", domain: [0, "pi"] },
              { expr: "2", domain: [0, "2pi"], color: 2 },
            ],
            polarRegions: [
              { expr: "2", from: "-pi/3", to: "pi/3", color: 2 },
              { expr: "4cos(θ)", from: "pi/3", to: "pi/2" },
              { expr: "4cos(θ)", from: "-pi/2", to: "-pi/3" },
            ],
          },
        ),
        "Now do not subtract. As you turn, ask which curve you hit first. From 0 to π/3, you hit r = 2. From π/3 to π/2, you hit r = 4cos θ. Use the nearer curve in each piece, and add.",
        "By symmetry, double the top half: ∫[0, π/3] 4 dθ + ∫[π/3, π/2] 16cos² θ dθ = 8π/3 − 2√3, about 4.91.",
      ],
      "Use the nearer curve in each piece.",
    ),
    section(
      "choose",
      "Subtract, or add?",
      [
        sort(
          "What does the region need?",
          "The curves are r = 4cos θ and r = 2.",
          ["Outer² − inner²", "Pieces that you add"],
          [
            [
              "Inside r = 4cos θ and outside r = 2",
              0,
              "One curve is the far edge, and the other is the near edge.",
            ],
            ["Inside both curves", 1, "The far edge changes at θ = π/3."],
            [
              "Inside r = 2 and outside r = 4cos θ, for angles from 0 to π/2",
              0,
              "The far edge is r = 2. This piece starts at π/3.",
            ],
            [
              "The part that the two circles share above the x-axis",
              1,
              "First r = 2 is the edge, and then r = 4cos θ.",
            ],
          ],
        ),
        "Curves can also meet at the pole and give no solution to r₁ = r₂. The curves r = sin θ and r = cos θ both pass through the pole, but at different angles. A sketch shows this at once.",
      ],
      "Sketch first, always.",
    ),
  ],
  terms: {
    "Area between polar curves":
      "The integral (1/2) ∫ (R² − r²) dθ, where R is farther from the pole.",
    "Point of intersection":
      "A point that lies on both curves. In polar form, check the pole separately.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Check with the whole",
      body: "The circle r = 4cos θ has a radius of 2, so its area is 4π.",
      transferQuestion: "Use the two areas in this lesson to check your work.",
      feedback:
        "The crescent and the overlap make up the whole circle: (4π/3 + 2√3) + (8π/3 − 2√3) = 12π/3 = 4π. It works.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
