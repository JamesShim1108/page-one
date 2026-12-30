import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.8", {
  summary:
    "How to sketch the graph of f from f′ and f″, and the graphs of its derivatives from f.",
  minutes: 11,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "The signs of f′ and f″ give four basic shapes. Put the shapes side by side, and you have a sketch.",
  context:
    "You can now find where a graph rises, falls, and bends. This topic puts the pieces together, and it also works in reverse.",
  sections: [
    section(
      "four-shapes",
      "Two signs, four shapes.",
      [
        table(
          "The shape of f from the signs of its derivatives",
          ["Signs", "The graph of f", "Example"],
          [
            ["f′ > 0, f″ > 0", "rises, more and more steeply", "eˣ"],
            ["f′ > 0, f″ < 0", "rises, but levels off", "√x"],
            ["f′ < 0, f″ > 0", "falls, but levels off", "1/x for x > 0"],
            ["f′ < 0, f″ < 0", "falls, more and more steeply", "−x² for x > 0"],
          ],
        ),
        "To sketch f, mark the critical points and the places where f″ changes sign. They cut the axis into intervals. Draw the right shape on each one, and join the pieces.",
        sort(
          "Which shape is it?",
          "Match each description with the signs of f′ and f″.",
          ["f′ > 0, f″ > 0", "f′ > 0, f″ < 0", "f′ < 0, f″ > 0", "f′ < 0, f″ < 0"],
          [
            [
              "A ball falls faster and faster. f is its height.",
              3,
              "The height falls, and the slope gets more negative.",
            ],
            [
              "Coffee cools quickly at first and then slowly. f is its temperature.",
              2,
              "The temperature falls, and the slope rises toward 0.",
            ],
            [
              "A rumor spreads faster every day. f is the number who have heard it.",
              0,
              "The number rises, and so does the rate.",
            ],
            [
              "A plant grows, but less each week. f is its height.",
              1,
              "The height rises, and the rate falls.",
            ],
          ],
        ),
      ],
      "f′ gives the direction, and f″ gives the bend. Together they give the shape.",
    ),
    section(
      "from-f-to-f-prime",
      "Draw f′ from a graph of f.",
      [
        "The height of f′ is the slope of f. So where f has a horizontal tangent, f′ is on the x-axis. Where f rises, f′ is above the axis, and where f falls, f′ is below it.",
        graph(
          "The height of the dashed curve is the slope of the solid one",
          "A solid cubic curve f with a peak at x = −1 and a valley at x = 1. A dashed parabola f′ crosses the x-axis at −1 and 1 and is lowest at x = 0, where f falls most steeply.",
          [-3, 3],
          [-3, 5],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "a",
                label: "x-value of the point",
                min: -2,
                max: 2,
                step: 0.25,
                value: -1.5,
              },
            ],
            functions: [
              { expr: "x^3/3 - x + 1", label: "f", labelAt: 2.1, labelPosition: "se" },
              {
                expr: "x^2 - 1",
                label: "f′",
                labelAt: -2.1,
                labelPosition: "sw",
                color: 2,
                dashed: true,
              },
            ],
            segments: [
              {
                from: ["a - 0.6", "a^3/3 - a + 1 - 0.6(a^2 - 1)"],
                to: ["a + 0.6", "a^3/3 - a + 1 + 0.6(a^2 - 1)"],
              },
            ],
            points: [
              { at: ["a", "a^3/3 - a + 1"] },
              { at: ["a", "a^2 - 1"], label: "{a^2 - 1}", position: "e" },
            ],
          },
        ),
        "Move x. The number beside the dashed curve is the slope of the short tangent line on f.",
        [
          "Corners become jumps",
          "Where f has a corner, f′ does not exist. The graph of f′ jumps from one slope to the other, with open circles at the jump.",
        ],
      ],
      "Slope of f = height of f′.",
    ),
  ],
  terms: {
    "Horizontal tangent": "A tangent line with slope 0. It marks a zero of f′.",
    Sketch:
      "A drawing that shows the correct direction, bend, and key points, but not an exact scale.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Two graphs on one page",
      body: "Before you answer, write down which function is drawn. A peak on a graph labeled f′ is not a maximum of f. It is a place where f has its steepest rise nearby.",
      transferQuestion:
        "f is a straight line that falls 3 units for every 1 unit to the right. Describe the graph of f′.",
      feedback:
        "It is the horizontal line y = −3, because the slope of f is −3 everywhere.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
