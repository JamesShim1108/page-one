import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "How to find the greatest and least values of a function on a closed interval.",
  minutes: 9,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "On a closed interval, the absolute extrema can be only at critical points or endpoints. So list those few points, and compare the values of f.",
  context:
    "The First Derivative Test finds relative extrema. To find the absolute ones, you also have to look at the ends of the interval.",
  sections: [
    section(
      "the-method",
      "Make a short list and compare.",
      [
        "By the Extreme Value Theorem, a continuous function on [a, b] has an absolute maximum and an absolute minimum. Each is either at an endpoint or at a critical point inside the interval. Those points are the candidates.",
        order(
          "Use the Candidates Test on a continuous function",
          "Put the steps in order.",
          [
            "Find f′(x)",
            "Find the critical points that are inside the interval",
            "Add the two endpoints to the list",
            "Evaluate f at every candidate",
            "Choose the greatest and the least value",
          ],
          "The last comparison uses values of f and not values of f′.",
        ),
        "Take f(x) = x³ − 3x² + 1 on [−1, 4]. f′(x) = 3x(x − 2), so the critical points are 0 and 2, both inside the interval.",
        table(
          "Candidates for f(x) = x³ − 3x² + 1 on [−1, 4]",
          ["x", "Why it is a candidate", "f(x)"],
          [
            ["−1", "endpoint", "−3"],
            ["0", "f′(0) = 0", "1"],
            ["2", "f′(2) = 0", "−3"],
            ["4", "endpoint", "17"],
          ],
        ),
        "The absolute maximum value is 17, at x = 4. The absolute minimum value is −3, and it occurs twice, at x = −1 and x = 2.",
      ],
      "Critical points inside the interval, plus both endpoints. Compare values of f.",
    ),
    section(
      "watch-the-interval",
      "The interval decides.",
      [
        graph(
          "Change the right endpoint",
          "The curve y = x³ − 3x² + 1 from x = −0.5 to a movable right endpoint b, which starts at x = 1. The highest point is at x = 0 until b is greater than 3.",
          [-1, 4.4],
          [-4, 16],
          {
            ticks: { x: 1, y: 2 },
            sliders: [
              {
                name: "b",
                label: "Right endpoint b",
                min: 1,
                max: 4,
                step: 0.25,
                value: 1,
              },
            ],
            functions: [
              {
                expr: "x^3 - 3x^2 + 1",
                domain: [-0.5, "b"],
                endpoints: ["closed", "closed"],
              },
            ],
            points: [
              { at: [0, 1], label: "f(0) = 1", position: "n" },
              {
                at: ["b", "b^3 - 3b^2 + 1"],
                label: "f(b) = {b^3 - 3b^2 + 1}",
                position: "nw",
              },
            ],
          },
        ),
        "Move b to the right. At first the maximum is at x = 0. When b passes 3, the right endpoint takes over. The formula for f never changed.",
        [
          "Drop the points outside",
          "If a critical point is not in the interval, it is not a candidate. Evaluating it anyway can give a “maximum” that the interval does not include.",
        ],
      ],
      "Check that each critical point is in the interval before you evaluate it.",
    ),
  ],
  terms: {
    "Candidates Test":
      "A method for absolute extrema on a closed interval: compare f at the endpoints and at the critical points inside.",
    Candidate: "An endpoint or a critical point, where an absolute extremum could be.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The table is the justification",
      body: "For absolute extrema on a closed interval, show every candidate with its value of f, and then state the answer. This is a complete argument. A relative-extremum test alone is not, because it ignores the endpoints.",
      transferQuestion: "Find the absolute minimum value of f(x) = x² − 6x on [0, 4].",
      feedback: "f(0) = 0, f(3) = −9, and f(4) = −8. The absolute minimum value is −9.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
