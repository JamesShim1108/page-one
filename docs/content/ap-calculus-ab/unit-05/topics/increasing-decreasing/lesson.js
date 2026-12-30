import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary: "How the sign of f′ determines where f increases and decreases.",
  minutes: 10,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea: "Where f′ is positive, f goes up. Where f′ is negative, f goes down.",
  context:
    "You found critical points in the last topic. They divide the number line into intervals, and on each one f only rises or only falls.",
  sections: [
    section(
      "sign-of-f-prime",
      "Read the sign of the slope.",
      [
        "If f′(x) > 0 for all x in an interval, then f is increasing there. If f′(x) < 0, then f is decreasing. The Mean Value Theorem is the reason: if f fell between two points, f′ would have to be negative somewhere between them.",
        graph(
          "Slide along the curve and watch the slope",
          "The graph of a cubic that rises to a peak at x = −1, falls to a low point at x = 3, and rises again. A short tangent line moves along the curve and shows its slope.",
          [-4, 6],
          [-9, 8],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              {
                name: "a",
                label: "x-value of the point",
                min: -3,
                max: 5,
                step: 0.5,
                value: -2,
              },
            ],
            functions: [{ expr: "x^3/3 - x^2 - 3x + 2" }],
            segments: [
              {
                from: ["a - 0.8", "a^3/3 - a^2 - 3a + 2 - 0.8(a^2 - 2a - 3)"],
                to: ["a + 0.8", "a^3/3 - a^2 - 3a + 2 + 0.8(a^2 - 2a - 3)"],
              },
            ],
            points: [
              {
                at: ["a", "a^3/3 - a^2 - 3a + 2"],
                label: "slope {a^2 - 2a - 3}",
                position: "ne",
              },
            ],
          },
        ),
        [
          "Height does not matter",
          "At x = 2 this graph is below the x-axis, and at x = 5 it is above. That says nothing about rising or falling. Only the sign of f′ does.",
        ],
      ],
      "f′ > 0: f increasing. f′ < 0: f decreasing.",
    ),
    section(
      "sign-chart",
      "Test one number in each interval.",
      [
        "f′ can change sign only where it is 0 or does not exist. So one test value settles a whole interval.",
        order(
          "Find where f(x) = x³ − 3x² − 9x is increasing",
          "Put the steps in order.",
          [
            "Differentiate: f′(x) = 3x² − 6x − 9",
            "Factor: f′(x) = 3(x + 1)(x − 3)",
            "Mark the critical points, −1 and 3, on a number line",
            "Test a number in each interval, such as −2, 0, and 4",
            "Conclude: f is increasing for x < −1 and for x > 3",
          ],
          "Factoring first makes the critical points and the signs easy to read.",
        ),
        table(
          "Sign chart for f′(x) = 3(x + 1)(x − 3)",
          ["Interval", "Test value", "Sign of f′", "f is"],
          [
            ["x < −1", "f′(−2) = 15", "+", "increasing"],
            ["−1 < x < 3", "f′(0) = −9", "−", "decreasing"],
            ["x > 3", "f′(4) = 15", "+", "increasing"],
          ],
        ),
        "Mark points where f itself is undefined as well. For f(x) = 1/x, f′(x) = −1/x² is negative on both sides of 0, but f is not decreasing across 0.",
      ],
      "Critical points first, then one test value for each interval.",
    ),
  ],
  terms: {
    "Increasing on an interval":
      "For any two inputs in the interval, the greater input has the greater output.",
    "Decreasing on an interval":
      "For any two inputs in the interval, the greater input has the lesser output.",
    "Sign chart":
      "A number line or table that shows where a derivative is positive or negative.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The chart is not the reason",
      body: "Graders do not accept a sign chart by itself as a justification. Write the sentence that it stands for: “f is increasing on (3, ∞) because f′(x) > 0 there.” Name f and f′. Do not write “it.”",
      transferQuestion: "On which interval is f(x) = x² − 8x decreasing? Give a reason.",
      feedback: "f is decreasing for x < 4, because f′(x) = 2x − 8 is negative there.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
