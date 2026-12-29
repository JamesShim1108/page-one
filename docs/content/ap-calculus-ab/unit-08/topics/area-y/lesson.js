import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.5", {
  summary: "Some regions are awkward from above and easy from the side. Turn your head.",
  minutes: 7,
  learningGoals: ["CHA-5.A Calculate areas in the plane using the definite integral."],
  bigIdea: "Area = ∫ (right − left) dy, with everything written in terms of y.",
  context:
    "The strips can lie down as well as stand up. This is the same idea with the letters traded.",
  sections: [
    section(
      "right-left",
      "Right minus left",
      [
        graph(
          "The region between x = y² and x = y + 2",
          "The sideways parabola x = y squared and the line x = y + 2 meet at (1, −1) and (4, 2). A horizontal strip at y = 1 runs from the parabola at x = 1 to the line at x = 3.",
          [-0.8, 5],
          [-1.8, 2.8],
          {
            height: 290,
            ticks: { x: 1, y: 1 },
            interactive: false,
            regions: [
              { expr: "sqrt(x)", base: "-1*sqrt(x)", from: 0, to: 1 },
              { expr: "sqrt(x)", base: "x - 2", from: 1, to: 4 },
            ],
            functions: [
              { expr: "sqrt(x)", domain: [0, 4.8], color: 2 },
              { expr: "-1*sqrt(x)", domain: [0, 2.4], color: 2 },
              { expr: "x - 2", domain: [0.4, 4.6] },
            ],
            segments: [{ from: [1, 1], to: [3, 1] }],
            points: [
              { at: [4, 2], label: "(4, 2)", position: "se" },
              { at: [1, -1], label: "(1, −1)", position: "s" },
            ],
          },
        ),
        "A strip at height y goes from x = y² on the left to x = y + 2 on the right. Its width is y + 2 − y². The curves meet at y = −1 and y = 2, so the area is ∫[−1, 2] (y + 2 − y²) dy = 9/2.",
      ],
      "Width = right − left.",
    ),
    section(
      "solve",
      "Solve for x",
      [
        "To use dy, you need each curve as x = something with y. y = √x becomes x = y². y = ln x becomes x = e^y. y = x³ becomes x = y^(1/3). The limits have to be values of y too.",
        [
          "One letter only",
          "If you see dy and there is still an x in the integral, or in the limits, something has not been changed over.",
        ],
      ],
      "Functions, limits, and d: all in y.",
    ),
    section(
      "choose",
      "Which way is easier?",
      [
        "In the picture above, vertical strips would need two integrals. From x = 0 to x = 1, the bottom is the lower half of the parabola. After x = 1, it is the line. Horizontal strips always go from the parabola to the line, so one integral is enough.",
        sort(
          "dx or dy?",
          "Which way needs only one simple integral?",
          ["dx", "dy"],
          [
            ["Between y = x² and y = 2x + 3", 0, "The line is on top the whole way."],
            [
              "Between x = y² − 1 and x = 3",
              1,
              "The line is on the right the whole way.",
            ],
            ["Between x = 4 − y² and the y-axis", 1, "Both are given in terms of y."],
            ["Under y = sin x from 0 to π", 0, "The strips stand on the axis."],
          ],
        ),
        order(
          "Decide which way to slice",
          "Put the steps in order.",
          [
            "Sketch the region.",
            "Draw a vertical strip, and slide it across.",
            "See whether its top or bottom ever moves to another curve.",
            "If it does, try a horizontal strip instead.",
          ],
          "Both ways give the same area. You are looking for less work.",
        ),
      ],
      "Pick the strip whose ends stay on the same two curves.",
    ),
  ],
  terms: {
    "Horizontal strip":
      "A thin slice of a region parallel to the x-axis, with thickness dy.",
    "Function of y": "A rule, such as x = y², that gives x for each value of y.",
  },
  connections: [
    {
      type: "Study skill",
      title: "Two ways, one answer",
      body: "The region bounded by y = x³, y = 8, and the y-axis can be done either way.",
      transferQuestion: "Set up both integrals. What does each one equal?",
      feedback:
        "With dx: ∫[0, 2] (8 − x³) dx = 16 − 4 = 12. With dy: ∫[0, 8] y^(1/3) dy = (3/4)(16) = 12. When you have time at the end of a test, doing it the other way is the best check that there is.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
