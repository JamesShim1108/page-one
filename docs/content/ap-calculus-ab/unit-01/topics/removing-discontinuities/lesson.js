import { graph, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("1.13", {
  summary:
    "How to remove a discontinuity, and how to choose a constant that makes a piecewise function continuous.",
  minutes: 9,
  learningGoals: [
    "LIM-2.C Determine values of x or solve for parameters that make discontinuous functions continuous, if possible.",
  ],
  bigIdea:
    "To make a function continuous at c, set its value there equal to its limit there.",
  context:
    "Topic 1.10 said that only one type of break can be repaired by a single value. Here is how to do it.",
  sections: [
    section(
      "fill-the-hole",
      "Fill a hole with the limit.",
      [
        "If lim x→c f(x) exists, then f can be made continuous at c by defining f(c) to equal that limit.",
        "Let f(x) = (x² + 2x − 15)/(x − 3) for x ≠ 3, and f(3) = k. What value of k makes f continuous? Factor: (x + 5)(x − 3)/(x − 3) = x + 5, which approaches 8. So k = 8.",
        graph(
          "Move the point to fill the hole",
          "The line y = x + 5 with an open circle at (3, 8) and a point at (3, k) that a slider moves up and down.",
          [-2, 7],
          [0, 13],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "k",
                label: "k, the value of f(3)",
                min: 2,
                max: 12,
                step: 1,
                value: 4,
              },
            ],
            functions: [{ expr: "x + 5", label: "f" }],
            points: [
              { at: [3, 8], open: true },
              { at: [3, "k"], label: "(3, {k})", position: "e" },
            ],
          },
        ),
        "A jump cannot be repaired this way, because one value cannot match two different one-sided limits. Neither can a vertical asymptote.",
      ],
      "Set f(c) equal to the limit. If there is no limit, no value works.",
    ),
    section(
      "solve-for-a-parameter",
      "Choose a constant so that the pieces meet.",
      [
        "For a piecewise function, continuity at a boundary means that both pieces have the same height there.",
        "Let f(x) = ax + 1 for x < 2 and f(x) = x² + a for x ≥ 2. For which a is f continuous at x = 2?",
        order(
          "Solve for a",
          "Put the steps in order.",
          [
            "Left-hand limit at 2: 2a + 1",
            "Right-hand limit and value at 2: 4 + a",
            "Set them equal: 2a + 1 = 4 + a",
            "Solve: a = 3",
            "Check: both sides equal 7",
          ],
          "The equation comes from the definition of continuity: the left limit, the right limit, and the value must agree.",
        ),
        graph(
          "Slide a until the pieces meet",
          "A line on the left of x = 2 and a parabola on the right. A slider changes a. The pieces meet when a is 3.",
          [-2, 5],
          [-2, 14],
          {
            ticks: { x: 1, y: 2 },
            sliders: [{ name: "a", label: "a", min: 0, max: 5, step: 0.5, value: 1 }],
            functions: [
              { expr: "a*x + 1", domain: [-2, 2], endpoints: [null, "open"] },
              { expr: "x^2 + a", domain: [2, 5], endpoints: ["closed", null], color: 2 },
            ],
          },
        ),
        "With two boundaries and two constants, write one equation for each boundary and solve the system.",
      ],
      "Set the heights of the pieces equal at the boundary, and solve.",
    ),
  ],
  terms: {
    Parameter: "A constant, such as a or k, whose value you can choose.",
    Boundary: "An input at which a piecewise function changes formulas.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Smooth, and not only connected",
      body: "In Unit 2 you will choose constants so that two pieces meet and also have the same slope. That takes a second equation.",
      transferQuestion:
        "Let f(x) = (sin x)/x for x ≠ 0. What value of f(0) makes f continuous at 0?",
      feedback: "1, because lim x→0 (sin x)/x = 1.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
