import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.10", {
  summary:
    "How to turn a “greatest” or “least” question into a function of one variable.",
  minutes: 10,
  learningGoals: [
    "FUN-4.B Calculate minimum and maximum values in applied contexts or analysis of functions.",
  ],
  bigIdea:
    "Optimization is the work you already know, finding a maximum or a minimum. The new part is writing the function.",
  context:
    "What shape uses the least metal? Which price brings in the most money? Such questions all have the same structure.",
  sections: [
    section(
      "objective-constraint",
      "What do you want, and what limits you?",
      [
        "The objective is the quantity to make as large or as small as possible. The constraint is a fact that limits your choices. Write an equation for each.",
        graph(
          "Every rectangle here has a perimeter of 40",
          "A rectangle with one corner at the origin. Its width can be changed from 1 to 19, and its height changes so that the perimeter stays 40. Its area is shown. With width 4 the height is 16 and the area is 64.",
          [-1, 22],
          [-1, 21],
          {
            ticks: { x: 5, y: 5 },
            axisLabels: { x: "width", y: "height" },
            sliders: [{ name: "w", label: "Width", min: 1, max: 19, step: 1, value: 4 }],
            segments: [
              { from: [0, "20 - w"], to: ["w", "20 - w"] },
              { from: ["w", "20 - w"], to: ["w", 0] },
              { from: [0, 0], to: ["w", 0] },
              { from: [0, 0], to: [0, "20 - w"] },
            ],
            points: [{ at: ["w", "20 - w"], label: "area {w(20 - w)}", position: "ne" }],
          },
        ),
        "Find the width that gives the greatest area. The objective is A = wh. The constraint is 2w + 2h = 40, which gives h = 20 − w.",
        sort(
          "Objective or constraint?",
          "A farmer has 60 meters of fence for a rectangular pen. The pen should be as large as possible.",
          ["Objective", "Constraint"],
          [
            ["The area of the pen", 0, "This is what should be as large as possible."],
            ["2w + 2h = 60", 1, "The length of the fence is fixed."],
            ["A = wh", 0, "This is the formula for the quantity to maximize."],
            ["The amount of fence", 1, "It limits which pens are possible."],
          ],
        ),
      ],
      "Objective: the quantity to optimize. Constraint: the equation that limits it.",
    ),
    section(
      "one-variable",
      "Get down to one variable, with a domain.",
      [
        "You can differentiate only after the objective has a single variable. Use the constraint to replace the others.",
        order(
          "Set up the 40-unit rectangle",
          "Put the steps in order.",
          [
            "Name the variables: width w and height h",
            "Write the objective: A = wh",
            "Write the constraint: 2w + 2h = 40",
            "Solve the constraint for one variable: h = 20 − w",
            "Substitute: A(w) = w(20 − w), for 0 < w < 20",
          ],
          "Next, A′(w) = 20 − 2w = 0 gives w = 10. The best rectangle is a 10-by-10 square.",
        ),
        [
          "Minimize the square of a distance",
          "Distance formulas have a square root. The distance is least exactly when its square is least, so you can leave the root out and work with D².",
        ],
        "The domain matters. A width cannot be negative, and here it cannot be more than 20. If the domain is a closed interval, its endpoints are candidates too.",
      ],
      "Objective → constraint → one variable → domain. Then differentiate.",
    ),
  ],
  terms: {
    "Objective function": "The function whose greatest or least value you want.",
    Constraint: "An equation or a limit that the variables must satisfy.",
    Optimization: "Finding the greatest or least value of a quantity.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Differentiating too soon",
      body: "Do not differentiate A = wh with two variables, and do not differentiate the constraint. First use the constraint to write the objective in one variable.",
      transferQuestion:
        "Two positive numbers have a product of 100. Write their sum as a function of one of the numbers, x.",
      feedback: "The other number is 100/x, so S(x) = x + 100/x, for x > 0.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
