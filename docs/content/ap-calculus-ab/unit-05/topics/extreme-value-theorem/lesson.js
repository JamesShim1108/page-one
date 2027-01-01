import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "How the extreme value theorem and critical points locate the extrema of a function.",
  minutes: 11,
  learningGoals: [
    "FUN-1.C Justify conclusions about functions by applying the Extreme Value Theorem.",
  ],
  bigIdea:
    "A continuous function on a closed interval always has a highest and a lowest value, and derivatives tell you where to look for them.",
  context:
    "The next three topics each give a test for extrema. This one says when extrema must exist and which points are worth testing.",
  sections: [
    section(
      "the-theorem",
      "When a maximum and a minimum must exist.",
      [
        "The Extreme Value Theorem: if f is continuous on the closed interval [a, b], then f has at least one absolute maximum and at least one absolute minimum on [a, b].",
        graph(
          "One function, four points to notice",
          "A curve on the closed interval from x = −1.5 to x = 2.5. It starts at about 4.1, rises to 5 at x = −1, falls to 1 at x = 1, and rises to about 11.1 at the right endpoint.",
          [-2, 3.4],
          [0, 13],
          {
            ticks: { x: 1, y: 2 },
            functions: [
              {
                expr: "x^3 - 3x + 3",
                domain: [-1.5, 2.5],
                endpoints: ["closed", "closed"],
              },
            ],
            points: [
              { at: [-1, 5], label: "local max", position: "n" },
              { at: [1, 1], label: "local and absolute min", position: "ne" },
              { at: [2.5, 11.125], label: "absolute max", position: "nw" },
            ],
          },
        ),
        "An absolute (global) maximum is the greatest value on the whole interval. A relative (local) maximum only has to be the greatest value nearby. Here the relative maximum at x = −1 is beaten by the right endpoint.",
        sort(
          "Does the theorem guarantee a maximum and a minimum?",
          "Look for continuity and a closed interval.",
          ["Yes", "No guarantee"],
          [
            [
              "x³ − 3x on [−2, 2]",
              0,
              "A polynomial is continuous, and the interval is closed.",
            ],
            [
              "x² on (0, 3)",
              1,
              "The interval is open. x² gets close to 0 and 9 but never reaches them.",
            ],
            [
              "1/x on [−1, 1]",
              1,
              "1/x is not continuous at 0. It has no greatest value.",
            ],
            ["sin x on [0, π]", 0, "sin x is continuous, and the interval is closed."],
          ],
        ),
      ],
      "Continuous + closed interval = an absolute maximum and an absolute minimum.",
    ),
    section(
      "critical-points",
      "Critical points are the suspects.",
      [
        "A critical point of f is a point in the domain where f′(x) = 0 or where f′(x) does not exist.",
        "Every relative extremum inside an interval is at a critical point. If f′(c) were positive or negative, the graph would be going up or down through c, and a nearby value would be greater.",
        "To find critical points, first find f′(x). Then look for zeros, and also for places where f′ is undefined but f is defined. For f(x) = 3x^(2/3) − 2x, f′(x) = 2/∛x − 2. It is 0 at x = 1 and undefined at x = 0, so both are critical.",
        [
          "A suspect is not always guilty",
          "For f(x) = x³, f′(0) = 0, but the graph rises on both sides of 0. The critical point is neither a maximum nor a minimum. You need a test, and that is the subject of the next topics.",
        ],
      ],
      "Relative extrema happen only at critical points. Not every critical point is an extremum.",
    ),
  ],
  terms: {
    "Extreme Value Theorem":
      "A function that is continuous on a closed interval has an absolute maximum and an absolute minimum there.",
    "Critical point": "A point in the domain where f′ is 0 or does not exist.",
    "Absolute (global) extremum":
      "The greatest or least value of a function on its whole domain or interval.",
    "Relative (local) extremum":
      "A value that is the greatest or least among nearby values.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "A value or a location?",
      body: "The maximum value is a y-value. The place where it occurs is an x-value. Read the question to see which one it asks for. “The maximum is 5, at x = −1” answers both.",
      transferQuestion: "What are the critical points of f(x) = |x − 4|?",
      feedback:
        "Only x = 4. The slope is −1 on the left and 1 on the right, so f′ is never 0, but f′(4) does not exist.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
