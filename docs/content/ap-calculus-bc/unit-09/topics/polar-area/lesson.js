import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.8", {
  summary:
    "Area under a graph is made of rectangles. Area inside a polar curve is made of pizza slices.",
  minutes: 7,
  learningGoals: [
    "CHA-5.D Calculate areas of regions defined by polar curves using definite integrals.",
  ],
  bigIdea: "Area = (1/2) ∫[α, β] r² dθ.",
  context:
    "Polar regions spread out from a point, so vertical strips are a poor fit. Use thin wedges.",
  sections: [
    section(
      "wedge",
      "Why there is a half and a square",
      [
        graph(
          "One thin wedge of a polar region",
          "The region inside a cardioid from θ = 0 to θ = π is lightly shaded. One thin wedge, with its point at the origin and its edge on the curve, is shaded in a darker color.",
          [-1.5, 5],
          [-1, 3.6],
          {
            height: 317,
            ticks: { x: 1, y: 1 },
            interactive: false,
            polar: [{ expr: "2 + 2cos(θ)", domain: [0, "pi"] }],
            polarRegions: [
              { expr: "2 + 2cos(θ)", from: 0, to: "pi" },
              { expr: "2 + 2cos(θ)", from: 0.8, to: 1, color: 3 },
              { expr: "2 + 2cos(θ)", from: 0.8, to: 1, color: 3 },
            ],
          },
        ),
        "A slice of a circle with radius r and angle dθ is the fraction dθ/(2π) of the circle. Its area is πr² · dθ/(2π) = (1/2)r² dθ. Add up the slices, and you get (1/2) ∫ r² dθ.",
        "Test it. For r = 2 from 0 to 2π, (1/2) ∫ 4 dθ = 4π, which is the area of a circle with radius 2.",
      ],
      "Slices of a circle, added up.",
    ),
    section(
      "limits",
      "The limits are the hard part",
      [
        "You need the angles where the region begins and ends. For a petal or a loop, these are the angles where r = 0.",
        "A curve may be finished before 2π. The circle r = 4sin θ is drawn once from 0 to π. If you go to 2π, you count it twice.",
        sort(
          "Which limits give the region once?",
          "Think about where r = 0.",
          ["0 to π", "0 to 2π", "0 to π/2", "0 to π/3"],
          [
            ["All of r = 6sin θ", 0, "It is a circle that is finished at π."],
            ["All of r = 1 + sin θ", 1, "A cardioid needs the full turn."],
            ["One petal of r = 2sin 2θ", 2, "sin 2θ is 0 at 0 and at π/2."],
            ["One petal of r = 6sin 3θ", 3, "sin 3θ is 0 at 0 and at π/3."],
          ],
        ),
      ],
      "Solve r = 0, and sketch.",
    ),
    section(
      "compute",
      "Square, then use one identity",
      [
        order(
          "Find the area inside r = 2 + 2cos θ",
          "Put the steps in order.",
          [
            "Write (1/2) ∫[0, 2π] (2 + 2cos θ)² dθ.",
            "Expand: (1/2) ∫ (4 + 8cos θ + 4cos² θ) dθ.",
            "Use cos² θ = (1 + cos 2θ)/2, so that 4cos² θ = 2 + 2cos 2θ.",
            "Integrate from 0 to 2π. The cosine terms give 0.",
            "Finish: (1/2)(6 · 2π) = 6π.",
          ],
          "Over a full turn, cos θ and cos 2θ both add up to 0.",
        ),
        "You will need two identities in this unit: sin² θ = (1 − cos 2θ)/2 and cos² θ = (1 + cos 2θ)/2.",
      ],
      "Expand the square first.",
    ),
  ],
  terms: {
    "Polar area": "The area (1/2) ∫ r² dθ, swept out as the angle goes from α to β.",
    Sector: "A slice of a circle between two radii.",
    "Rose curve": "A polar curve with petals, such as r = 2sin 2θ.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use symmetry",
      body: "The cardioid r = 2 + 2cos θ looks the same above and below the x-axis.",
      transferQuestion: "How could you find its area with limits of 0 and π?",
      feedback:
        "Find the top half and double it: 2 · (1/2) ∫[0, π] (2 + 2cos θ)² dθ = ∫[0, π] (2 + 2cos θ)² dθ = 6π. The 2 cancels the 1/2.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
