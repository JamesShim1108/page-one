import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.12", {
  summary:
    "Two curves, one line, two distances. This is the last and longest setup in AB, and there is nothing new in it.",
  minutes: 8,
  learningGoals: [
    "CHA-5.C Calculate volumes of solids of revolution using definite integrals.",
  ],
  bigIdea:
    "Find both distances from the axis. The larger one is R, even if it belongs to the lower curve.",
  context: "Put together 8.10, where the axis moved, and 8.11, where there was a hole.",
  sections: [
    section(
      "distance",
      "An axis below the region",
      [
        "Spin the region between f (on top) and g around y = −1. The distances are f(x) + 1 and g(x) + 1. f is farther, so R = f(x) + 1 and r = g(x) + 1.",
        "Watch out for a region that sits on the x-axis. Under y = √x, spun around y = −1, the bottom of the region is the x-axis, which is 1 away from the line. So r = 1, and the volume is π ∫[0, 4] ((√x + 1)² − 1²) dx = 56π/3.",
        [
          "The hidden hole",
          "The x-axis is a curve too. If the region ends there and the line is somewhere else, there is a gap, and a hole.",
        ],
      ],
      "Add 1 to both, and then square each one.",
    ),
    section(
      "above",
      "An axis above the region",
      [
        graph(
          "The region between y = x and y = x², with the axis y = 2",
          "The line y = x and the parabola y = x squared on the interval from 0 to 1, with the region between them shaded and a dashed line at y = 2. At x = 0.6, two vertical segments go down from the dashed line: a shorter one to the line, and a longer one to the parabola.",
          [-0.4, 1.9],
          [-0.4, 2.5],
          {
            height: 290,
            ticks: { x: 1, y: 1 },
            interactive: false,
            regions: [{ expr: "x", base: "x^2", from: 0, to: 1 }],
            functions: [
              { expr: "x", domain: [0, 1.15] },
              { expr: "x^2", domain: [0, 1.1], color: 2 },
              { expr: "2", domain: [-0.4, 1.9], dashed: true, color: 3 },
            ],
            segments: [
              { from: [0.57, 2], to: [0.57, 0.57] },
              { from: [0.66, 2], to: [0.66, 0.436] },
            ],
            points: [
              { mark: false, at: [0.55, 1.4], label: "r = 2 − x", position: "w" },
              { mark: false, at: [0.68, 1.4], label: "R = 2 − x²", position: "e" },
            ],
          },
        ),
        "Now the lower curve is the one that is farther away. R = 2 − x² and r = 2 − x. The volume is π ∫[0, 1] ((2 − x²)² − (2 − x)²) dx = 8π/15.",
        sort(
          "Which curve gives R?",
          "f is above g. Which curve is farther from the axis?",
          ["f", "g"],
          [
            ["Axis below both curves", 0, "The upper curve is farther."],
            ["Axis above both curves", 1, "The lower curve is farther."],
            ["Axis y = 10, with f and g between 0 and 4", 1, "The line is above both."],
            ["Axis y = −3, with f and g between 0 and 4", 0, "The line is below both."],
          ],
        ),
      ],
      "Axis above: the lower curve makes the outer edge.",
    ),
    section(
      "vertical",
      "Around a vertical line",
      [
        "Do the same thing with x and y traded. For the region between x = y² and x = y on [0, 1], spun around x = 3, both curves are to the left of the line. y² is smaller, so it is farther left: R = 3 − y² and r = 3 − y.",
        order(
          "Set up any washer",
          "Put the steps in order.",
          [
            "Draw the axis, and see whether it is horizontal or vertical.",
            "Write both curves in terms of x for a horizontal axis, or y for a vertical one.",
            "Find the distance from the axis to each curve.",
            "Call the larger one R and the smaller one r.",
            "Write π ∫ (R² − r²), with the limits.",
          ],
          "This works for every problem in 8.9 to 8.12. If r is 0, you have a disc.",
        ),
      ],
      "Two distances, larger first.",
    ),
  ],
  terms: {
    Gap: "The space between a region and the axis of revolution, which makes a hole in the solid.",
    "Integral expression":
      "The setup for an answer, with its limits and integrand, before it is evaluated.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write, but do not evaluate",
      body: "Many questions say, “Write, but do not evaluate, an integral expression for the volume.”",
      transferQuestion: "What should you do with the time that you save?",
      feedback:
        "Check the setup. Is there a π? Are both radii squared, one at a time? Is the larger one first? Are the limits values of the right variable? Then stop. Evaluating it earns nothing, and an arithmetic mistake can only distract you.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
