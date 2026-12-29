import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "How to estimate a derivative when you have a table, a graph, or a calculator instead of a formula.",
  minutes: 9,
  learningGoals: ["CHA-2.D Estimate derivatives."],
  bigIdea:
    "Without a formula, the slope between two nearby points is the best estimate of the slope at a point.",
  context:
    "Measurements come as tables and graphs. This topic uses the difference quotient of Topic 2.1 without the limit.",
  sections: [
    section(
      "from-a-table",
      "Use the closest values on both sides.",
      [
        "To estimate f′(c) from a table, choose the nearest inputs on each side of c and find the slope between them.",
        table(
          "Water in a tank (practice data)",
          ["t (minutes)", "0", "3", "5", "9"],
          [["W(t) (liters)", "40", "52", "58", "66"]],
        ),
        "Estimate W′(4). The closest times around 4 are 3 and 5, so W′(4) ≈ (W(5) − W(3))/(5 − 3) = (58 − 52)/2 = 3 liters per minute.",
        "Using 0 and 9 would average over the whole table and tell you less about t = 4.",
        [
          "Say what it means",
          "A full interpretation names the time, the quantity, the direction, and the units: “At t = 4 minutes, the amount of water in the tank is increasing at a rate of about 3 liters per minute.”",
        ],
        sort(
          "Amount or rate?",
          "W is in liters and t is in minutes. Which does each sentence describe?",
          ["W(4)", "W′(4)", "W(5) − W(3)"],
          [
            [
              "There are about 55 liters in the tank.",
              0,
              "This is an amount at one time.",
            ],
            [
              "This is what the gauge on the tank reads at t = 4.",
              0,
              "A gauge shows an amount and not how fast it changes.",
            ],
            [
              "The tank is gaining about 3 liters per minute.",
              1,
              "Liters per minute is a rate.",
            ],
            [
              "The tank gained 6 liters over 2 minutes.",
              2,
              "This is a change in the amount over an interval.",
            ],
          ],
        ),
      ],
      "f′(c) ≈ the slope between the closest table values on each side of c.",
    ),
    section(
      "from-a-graph",
      "Draw the tangent line and count.",
      [
        "On a graph, sketch the tangent line at the point. Then choose two points on the line that are easy to read, and find rise over run.",
        graph(
          "Tangent line to f at x = 2",
          "A curve that rises to the point (2, 3) with a dashed tangent line there. The line also passes through (0, 1) and (4, 5).",
          [-1, 6],
          [-1, 7],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "0.25*x^2 + 2", label: "f", labelAt: 3.9, labelPosition: "nw" },
              { expr: "x + 1", color: 2, dashed: true },
            ],
            points: [
              { at: [2, 3], label: "(2, 3)", position: "nw" },
              { at: [0, 1] },
              { at: [4, 5], label: "(4, 5)", position: "se" },
            ],
          },
        ),
        "The line passes through (0, 1) and (4, 5), so f′(2) ≈ (5 − 1)/(4 − 0) = 1.",
        "Direction gives a quick check. The derivative is positive where the graph rises, negative where it falls, and 0 where the tangent line is horizontal. A steeper graph means a larger absolute value.",
        [
          "On a calculator",
          "In the calculator sections, you may use the numerical derivative feature. Write what you computed, such as “f′(1.5) = 2.817,” and give three decimal places.",
        ],
      ],
      "The slope of the curve at a point is the slope of the tangent line there.",
    ),
  ],
  terms: {
    "Symmetric difference quotient":
      "(f(c + h) − f(c − h))/(2h), the slope between inputs equally far on each side of c.",
    "Numerical derivative": "A calculator’s estimate of a derivative at one input.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the quotient",
      body: "When a free-response question asks you to approximate a derivative from a table, write the difference and the quotient with the numbers from the table, such as (58 − 52)/(5 − 3). An answer with no supporting work may not earn the point.",
      transferQuestion: "Use the tank table to estimate W′(7), with units.",
      feedback: "(66 − 58)/(9 − 5) = 2 liters per minute.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
