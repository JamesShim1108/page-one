import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "Walk along the slope field with your eyes closed, and open them every few steps to check the direction.",
  minutes: 9,
  learningGoals: [
    "FUN-7.C Estimate solutions to differential equations (Euler’s method).",
  ],
  bigIdea: "Each step goes along a tangent line. New y = old y + step × slope.",
  context:
    "In 7.4, you used one tangent line to make one estimate. Euler’s method is the same idea, over and over.",
  sections: [
    section(
      "step",
      "One step",
      [
        "You know a point, and the differential equation gives the slope there. Go along that line for a short distance, h. Then stop, find the new slope, and go again.",
        graph(
          "Two steps for dy/dx = y with y(0) = 1 and h = 1",
          "The curve y = e to the x from x = 0 to x = 2, with two joined line segments below it. The first goes from (0, 1) to (1, 2), and the second from (1, 2) to (2, 4).",
          [-0.4, 2.6],
          [-0.6, 8],
          {
            height: 290,
            ticks: { x: 1, y: 1 },
            interactive: false,
            functions: [
              { expr: "e^x", domain: [0, 2.05], color: 2, label: "y = eˣ", labelAt: 1.5 },
            ],
            segments: [
              { from: [0, 1], to: [1, 2] },
              { from: [1, 2], to: [2, 4] },
            ],
            points: [
              { at: [0, 1], label: "(0, 1)", position: "se" },
              { at: [1, 2], label: "(1, 2)", position: "se" },
              { at: [2, 4], label: "(2, 4)", position: "e" },
            ],
          },
        ),
        "The slope at (0, 1) is 1, so one step of size 1 leads to (1, 2). The slope there is 2, so the next step leads to (2, 4). The true value of e² is about 7.39. Two large steps are not enough.",
      ],
      "y + h · (slope)",
    ),
    section(
      "table",
      "Keep a table",
      [
        table(
          "dy/dx = y − x, y(0) = 2, h = 1",
          ["x", "y", "slope y − x", "change h · slope"],
          [
            ["0", "2", "2", "2"],
            ["1", "4", "3", "3"],
            ["2", "7", "—", "—"],
          ],
        ),
        order(
          "One row of the table",
          "Put the steps in order.",
          [
            "Write x and y.",
            "Find the slope from the differential equation.",
            "Multiply the slope by the step.",
            "Add this to y, and add the step to x, to start the next row.",
          ],
          "Use the slope at the start of the step, not at the end.",
        ),
        "A question may work backward. If dy/dx = 3 + ky, y(0) = 1, and one step of size 0.2 gives 2, then 2 = 1 + 0.2(3 + k), so k = 2.",
      ],
      "x, y, slope, change.",
    ),
    section(
      "error",
      "Too large or too small?",
      [
        "Each step follows a tangent line. If the solution is concave up, its tangent lines are below it, and the estimate is too small. If it is concave down, the estimate is too large. Smaller steps bring it closer.",
        table(
          "Estimates of e² with Euler’s method",
          ["Steps", "h", "Estimate"],
          [
            ["1", "2", "3"],
            ["2", "1", "4"],
            ["4", "0.5", "5.06"],
            ["20", "0.1", "6.73"],
            ["exact", "—", "7.39"],
          ],
        ),
        sort(
          "Over or under?",
          "What does Euler’s method give for each solution?",
          ["Too small", "Too large"],
          [
            [
              "A solution with y″ > 0 all along the way",
              0,
              "The tangent lines are below the curve.",
            ],
            [
              "A solution with y″ < 0 all along the way",
              1,
              "The tangent lines are above the curve.",
            ],
            ["y = eˣ, going right from x = 0", 0, "It is concave up."],
            ["y = √x, going right from x = 1", 1, "It is concave down."],
          ],
        ),
      ],
      "Concave up: too small. Concave down: too large.",
    ),
  ],
  terms: {
    "Euler’s method":
      "A way to estimate a solution by following short tangent lines, one after another.",
    "Step size": "The change in x at each step, often written h or Δx.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Where the points are",
      body: "A free-response part asks for an estimate of f(1.4) with two steps of equal size, starting at x = 1.",
      transferQuestion: "What has to be on the page?",
      feedback:
        "The step size, 0.2, and both steps, with the slope at each one: f(1.2) ≈ f(1) + 0.2 · (slope at x = 1), and then f(1.4) ≈ (that value) + 0.2 · (slope at x = 1.2). A correct number with no steps shown may earn only part of the credit.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
