import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "Slice the region into thin strips. Each strip is as tall as the top curve minus the bottom one.",
  minutes: 8,
  learningGoals: ["CHA-5.A Calculate areas in the plane using the definite integral."],
  bigIdea: "Area = ∫ (top − bottom) dx, between the places where the curves meet.",
  context:
    "In Unit 6, the bottom of the region was always the x-axis. Now it can be anything.",
  sections: [
    section(
      "top-bottom",
      "Top minus bottom",
      [
        graph(
          "The region between y = 2x and y = x²",
          "The line y = 2x and the parabola y = x squared meet at (0, 0) and (2, 4). The region between them is shaded, and one vertical strip at x = 1 runs from the parabola up to the line.",
          [-0.8, 3],
          [-0.8, 5],
          {
            height: 270,
            ticks: { x: 1, y: 1 },
            interactive: false,
            regions: [{ expr: "2x", base: "x^2", from: 0, to: 2 }],
            functions: [
              { expr: "2x", domain: [-0.4, 2.4] },
              { expr: "x^2", domain: [-0.8, 2.2], color: 2 },
            ],
            segments: [{ from: [1, 1], to: [1, 2] }],
            points: [{ at: [2, 4], label: "(2, 4)", position: "e" }],
          },
        ),
        "At x, a strip goes from x² up to 2x. Its height is 2x − x², and its width is dx. Add up the strips: ∫[0, 2] (2x − x²) dx = 4 − 8/3 = 4/3.",
      ],
      "The height of a strip is a difference.",
    ),
    section(
      "limits",
      "Where does it begin and end?",
      [
        "If the question does not give you the limits, the curves do. Set them equal. For y = x² and y = x + 2: x² − x − 2 = 0, so x = −1 or x = 2.",
        order(
          "Find the area between two curves",
          "Put the steps in order.",
          [
            "Set the curves equal to find the limits.",
            "Test a value between the limits to see which one is on top.",
            "Write the integral of top minus bottom.",
            "Evaluate it.",
          ],
          "If your answer is negative, you have the top and the bottom the wrong way around.",
        ),
        [
          "Do not divide by x",
          "For x² = 2x, dividing by x loses the solution x = 0. Move everything to one side, and factor.",
        ],
      ],
      "Set them equal, and test a point.",
    ),
    section(
      "below",
      "Below the axis",
      [
        "What if both curves are below the x-axis? Nothing changes. The strip still goes from the bottom curve to the top one, and its height is still top minus bottom. Slide both graphs up by 100, and the region between them keeps its shape.",
        sort(
          "Which one is on top?",
          "Between the places where they meet, which curve is on top?",
          ["The first", "The second"],
          [
            ["y = x and y = x², on (0, 1)", 0, "At 0.5: 0.5 and 0.25."],
            ["y = x² − 4 and y = 0, on (−2, 2)", 1, "At 0: −4 and 0."],
            ["y = −x² and y = −4, on (−2, 2)", 0, "At 0: 0 and −4."],
            ["y = x³ and y = x, on (0, 1)", 1, "At 0.5: 0.125 and 0.5."],
          ],
        ),
      ],
      "Top minus bottom, wherever the axis is.",
    ),
  ],
  terms: {
    "Representative strip":
      "One thin slice of a region, drawn to show its height and width.",
    "Point of intersection": "A point where two graphs meet.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Let the calculator do its part",
      body: "On the calculator section, the curves meet where eˣ = 4 − x², and there is no way to solve it by hand.",
      transferQuestion: "What should you do with the decimals?",
      feedback:
        "Find the intersections with the calculator, store them as A and B, and write the integral with A and B as limits. Do not round until the end. An answer has to be right to three decimal places, and rounding early can cost you the point.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
