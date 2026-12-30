import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.11", {
  summary:
    "How to solve an optimization problem, justify the answer, and interpret it in context.",
  minutes: 11,
  learningGoals: [
    "FUN-4.C Interpret minimum and maximum values calculated in applied contexts.",
  ],
  bigIdea:
    "A solution has three parts: the critical point, a reason that it is the best one, and a sentence that answers the question.",
  context:
    "The last topic was about writing the function. This one takes a problem from the first sketch to the final sentence.",
  sections: [
    section(
      "full-solution",
      "Prove that your answer is the best.",
      [
        "A box with a square base and no top must have a volume of 32 cubic feet. Which dimensions use the least material?",
        order(
          "Solve the box problem",
          "The base has side x, and the height is h.",
          [
            "Objective: S = x² + 4xh, the base and four sides",
            "Constraint: x²h = 32, so h = 32/x²",
            "One variable: S(x) = x² + 128/x, for x > 0",
            "Critical point: S′(x) = 2x − 128/x² = 0, so x = 4",
            "Reason: S″(x) = 2 + 256/x³ > 0, and 4 is the only critical point",
            "Answer: the base is 4 feet by 4 feet, and the height is 2 feet",
          ],
          "The base has side 4, and h = 32/16 = 2. The least amount of material is 48 square feet.",
        ),
        graph(
          "The amount of material for each base",
          "The curve S = x² + 128/x for x > 0. It falls steeply from the left to its lowest point at (4, 48) and then rises.",
          [0, 11],
          [0, 160],
          {
            ticks: { x: 1, y: 20 },
            axisLabels: { x: "side of base (feet)", y: "material (square feet)" },
            functions: [{ expr: "x^2 + 128/x", domain: [0.9, 10.5] }],
            points: [{ at: [4, 48], label: "(4, 48)", position: "s" }],
          },
        ),
        [
          "Which reason should you use?",
          "On a closed interval, use the Candidates Test. On an open interval with one critical point, use the First or Second Derivative Test, and say that it is the only critical point.",
        ],
      ],
      "Critical point, justification, and answer. Leave none of them out.",
    ),
    section(
      "interpret",
      "Say what the numbers mean.",
      [
        "A maximum comes with two numbers. One says where it happens, and the other says how great it is. Suppose that P(x) is the profit, in dollars, from selling x shirts, and that P has its absolute maximum at x = 50, with P(50) = 800.",
        "Then the greatest possible profit is $800, and the shop earns it by selling 50 shirts.",
        sort(
          "Is this a correct interpretation?",
          "H(t) is the height of a ball in meters, t seconds after it is thrown. Its absolute maximum is H(2) = 25.",
          ["Correct", "Incorrect"],
          [
            ["The ball’s greatest height is 25 meters.", 0, "This is the maximum value."],
            [
              "The ball reaches its greatest height 2 seconds after it is thrown.",
              0,
              "This is when the maximum occurs.",
            ],
            ["The ball’s greatest height is 2 meters.", 1, "2 is the time, in seconds."],
            [
              "The ball is moving fastest at 2 seconds.",
              1,
              "H′(2) = 0, so its velocity is 0 at that moment.",
            ],
          ],
        ),
      ],
      "Give the value, the place or time, and the units.",
    ),
  ],
  terms: {
    "Applied context": "A real situation in which variables have meanings and units.",
    "Optimal value": "The greatest or least value of the objective function.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the last sentence again",
      body: "Some questions ask for the dimensions, some for the greatest area, and some for the time. Before you finish, read the question again and answer exactly that, with units.",
      transferQuestion:
        "A(x) = x(80 − 2x) is the area, in square meters, of a pen with width x. Its maximum is at x = 20. What is the greatest area?",
      feedback: "A(20) = 20(80 − 40) = 800, so the greatest area is 800 square meters.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
