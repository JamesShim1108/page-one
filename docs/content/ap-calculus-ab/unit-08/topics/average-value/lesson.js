import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.1", {
  summary: "How do you average infinitely many numbers? Level out the area.",
  minutes: 7,
  learningGoals: [
    "CHA-4.B Determine the average value of a function using definite integrals.",
  ],
  bigIdea:
    "The average value of f on [a, b] is the height of the rectangle that has the same area as the region under f.",
  context: "This unit asks what integrals are good for. The first answer is averages.",
  sections: [
    section(
      "define",
      "Integral over length",
      [
        "To average five numbers, you add them and divide by five. To average a function, you integrate it and divide by the length of the interval: (1/(b − a)) ∫[a, b] f(x) dx.",
        graph(
          "f(x) = 3x² on [0, 2], and its average value, 4",
          "The parabola y = 3x squared from x = 0 to x = 2, with the region under it shaded, and a dashed horizontal line at height 4. The rectangle under the line has the same area as the region under the curve.",
          [-0.4, 2.8],
          [-1, 12.6],
          {
            height: 280,
            ticks: { x: 1, y: 2 },
            interactive: false,
            regions: [{ expr: "3x^2", from: 0, to: 2 }],
            functions: [
              { expr: "3x^2", domain: [0, 2] },
              { expr: "4", domain: [0, 2], dashed: true, color: 3 },
            ],
            points: [{ mark: false, at: [2.05, 4], label: "average = 4", position: "e" }],
          },
        ),
        "Here the integral is 8, the length is 2, and the average is 4. It is not the average of the two ends, which would be 6. The curve spends more of its time low than high.",
        [
          "Two averages",
          "The average value of f uses an integral of f. The average rate of change of f is (f(b) − f(a))/(b − a). If the question gives you a rate and asks for its average, use the integral.",
        ],
      ],
      "(1/(b − a)) times the integral.",
    ),
    section(
      "meaning",
      "A rectangle with the same area",
      [
        "Think of the region under f as water in a narrow tank. When the water settles, its level is the average value. Whatever stood above that level has filled in the places below it.",
        sort(
          "Average value or average rate of change?",
          "Which one does each phrase ask for?",
          ["Average value", "Average rate of change"],
          [
            [
              "The average temperature T(t) from noon to 6 p.m.",
              0,
              "Average the values of T.",
            ],
            [
              "The average rate at which the temperature T(t) rose from noon to 6 p.m.",
              1,
              "This is (T(6) − T(0))/6.",
            ],
            [
              "The average velocity, when you are given v(t)",
              0,
              "Average the values of v.",
            ],
            [
              "The average velocity, when you are given the position s(t)",
              1,
              "This is the change in s over the change in t.",
            ],
          ],
        ),
      ],
      "Level out the area.",
    ),
    section(
      "theorem",
      "It is reached somewhere",
      [
        "If f is continuous on [a, b], then f takes on its average value at least once. If the integral from 1 to 5 is 20, the average is 5, and f(c) = 5 for some c between 1 and 5. This is the Mean Value Theorem for integrals.",
        "It does not say where. The point is usually not in the middle, and there may be more than one.",
      ],
      "Continuous functions reach their average.",
    ),
    section(
      "contexts",
      "In words",
      [
        "R(t) is a rate in gallons per minute. (1/10) ∫[0, 10] R(t) dt is the average rate over the first 10 minutes, in gallons per minute. Without the 1/10, it is the number of gallons.",
        order(
          "Answer an average-value question in context",
          "Put the steps in order.",
          [
            "Write the integral with 1 over the length in front.",
            "Find the integral.",
            "Divide by the length.",
            "Say what it means, with the units of f and the interval.",
          ],
          "The setup is usually worth a point by itself.",
        ),
      ],
      "The average has the same units as f.",
    ),
  ],
  terms: {
    "Average value":
      "The integral of a function over an interval, divided by the length of the interval.",
    "Mean Value Theorem for integrals":
      "The theorem that a continuous function takes on its average value somewhere in the interval.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Without a formula",
      body: "You are given a graph of f made of line segments, and asked for its average value on [0, 8].",
      transferQuestion: "What do you do?",
      feedback:
        "Find the integral with geometry: triangles and trapezoids above the axis count as positive, and those below as negative. Then divide by 8. The most common mistake is to stop before dividing.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
