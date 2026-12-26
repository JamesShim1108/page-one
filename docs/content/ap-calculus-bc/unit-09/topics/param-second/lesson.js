import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.2", {
  summary: "The second derivative has one famous trap: you must divide by dx/dt again.",
  minutes: 6,
  learningGoals: ["CHA-3.G Calculate derivatives of parametric functions."],
  bigIdea: "d²y/dx² = (d/dt[dy/dx])/(dx/dt).",
  context:
    "You can find the slope of a parametric curve. Is the curve bending up or down?",
  sections: [
    section(
      "formula",
      "Divide by dx/dt again",
      [
        "The second derivative says how fast the slope changes as x changes. But the slope, dy/dx, is written in terms of t. So use the same trick as in Topic 9.1: differentiate it with respect to t, and divide by dx/dt.",
        order(
          "Find d²y/dx² for x = t², y = t³",
          "Put the steps in order.",
          [
            "Find dx/dt = 2t and dy/dt = 3t².",
            "Divide to get dy/dx = 3t/2.",
            "Differentiate dy/dx with respect to t: 3/2.",
            "Divide by dx/dt again: (3/2)/(2t).",
            "Simplify: 3/(4t).",
          ],
          "The step that people forget is the fourth one.",
        ),
        [
          "It is not a ratio of second derivatives",
          "(d²y/dt²)/(d²x/dt²) is wrong. For x = t² and y = t³ it would give 6t/2 = 3t, and the right answer is 3/(4t).",
        ],
      ],
      "Slope first, then the rate of the slope, then divide.",
    ),
    section(
      "concavity",
      "Which way does it bend?",
      [
        graph(
          "x = t² − 3, y = t³ − 3t: the lower half bends up",
          "The looping curve from Topic 9.1. The part for t greater than 0, which starts at (−3, 0), dips to (−2, −2), and rises through the origin, is drawn as a solid line. The part for t less than 0, its mirror image above the x-axis, is dashed.",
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
                domain: [0, 2.15],
                arrows: [1.5],
                label: "t > 0",
                labelAt: 0.5,
                labelPosition: "sw",
              },
              {
                x: "t^2 - 3",
                y: "t^3 - 3t",
                domain: [-2.15, 0],
                dashed: true,
                color: 2,
                label: "t < 0",
                labelAt: -0.5,
                labelPosition: "nw",
              },
            ],
          },
        ),
        "For this curve, dy/dx = (3t² − 3)/(2t) = 3t/2 − 3/(2t). Its derivative with respect to t is 3/2 + 3/(2t²). Divide by 2t, and d²y/dx² = (3t² + 3)/(4t³).",
        "The top is always positive, so the sign depends on t³. For t > 0, the curve is concave up. For t < 0, it is concave down. The picture agrees.",
        sort(
          "Concave up or down?",
          "Use the sign of d²y/dx².",
          ["Concave up", "Concave down"],
          [
            ["d²y/dx² = 3/(4t) at t = 2", 0, "3/8 is positive."],
            ["d²y/dx² = 3/(4t) at t = −1", 1, "−3/4 is negative."],
            [
              "d²y/dx² = −1/(3 sin³ t) at t = π/2",
              1,
              "This is −1/3, at the top of a circle.",
            ],
            ["d²y/dx² = e^(−t) at t = 5", 0, "e to any power is positive."],
          ],
        ),
      ],
      "Positive bends up, as always.",
    ),
  ],
  terms: {
    "Second derivative of a parametric curve":
      "The derivative of dy/dx with respect to t, divided by dx/dt.",
    Concavity:
      "The way that a curve bends: up where the second derivative is positive, and down where it is negative.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Check with an easy curve",
      body: "Not sure that you remember the formula? Test it on a curve that you know.",
      transferQuestion:
        "Let x = t² and y = t⁴, so that y = x². What should d²y/dx² be? Does the formula give it?",
      feedback:
        "It should be 2. dy/dx = 4t³/(2t) = 2t². Its derivative is 4t, and 4t/(2t) = 2. The wrong formula gives 12t²/2 = 6t².",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
