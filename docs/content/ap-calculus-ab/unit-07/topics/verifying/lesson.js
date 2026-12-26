import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "You do not have to solve an equation to know whether an answer is right. Take a derivative, and see whether the two sides agree.",
  minutes: 7,
  learningGoals: ["FUN-7.B Verify solutions to differential equations."],
  bigIdea:
    "A function is a solution if both sides of the equation come out the same when you put it in.",
  context:
    "Checking comes before solving. It needs nothing but the derivative rules from Units 2 and 3.",
  sections: [
    section(
      "verify",
      "Put it in, and compare",
      [
        "Is y = x² + 4 a solution to x(dy/dx) = 2y − 8? The derivative is dy/dx = 2x. The left side is x(2x) = 2x². The right side is 2(x² + 4) − 8 = 2x². They agree for every x, so it is.",
        order(
          "Verify y = sin(3x) for y″ + 9y = 0",
          "Put the steps in order.",
          [
            "Find y′ = 3 cos(3x).",
            "Find y″ = −9 sin(3x).",
            "Put both into the left side: −9 sin(3x) + 9 sin(3x).",
            "See that this is 0, as the equation says.",
          ],
          "Work on each side separately. Do not start by assuming that they are equal.",
        ),
        [
          "For every x",
          "It is not enough for the two sides to agree at one point. They have to be the same function.",
        ],
      ],
      "Differentiate, substitute, and compare.",
    ),
    section(
      "many",
      "One equation, many answers",
      [
        "What function has the derivative 2x? y = x² does. So do y = x² + 1 and y = x² − 7. All of them have the form y = x² + C. This is the general solution. It is a whole family of functions.",
        graph(
          "Five solutions to dy/dx = 2x",
          "Five parabolas with the same shape, y = x² + C for C = −2, −1, 0, 1, and 2, one above another.",
          [-2.6, 2.6],
          [-3, 6],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            interactive: false,
            functions: [
              { expr: "x^2 - 2" },
              { expr: "x^2 - 1", color: 2 },
              { expr: "x^2", color: 3 },
              { expr: "x^2 + 1", color: 2 },
              { expr: "x^2 + 2" },
            ],
          },
        ),
        "The constant is not always added at the end. For dy/dx = 3y, the general solution is y = Ce^(3x). There, C is a factor.",
      ],
      "A general solution has a C in it.",
    ),
    section(
      "find",
      "Which one is yours?",
      [
        "A single point picks out one member of the family. y = Cx² is the general solution to x(dy/dx) = 2y. If the graph passes through (3, 18), then 18 = 9C, and C = 2. The particular solution is y = 2x².",
        sort(
          "Solution or not?",
          "Is the function a solution to dy/dx = y?",
          ["Solution", "Not a solution"],
          [
            ["y = 7eˣ", 0, "Its derivative is 7eˣ, the same function."],
            ["y = eˣ + 7", 1, "Its derivative is eˣ, and y is eˣ + 7."],
            ["y = 0", 0, "Its derivative is 0 too."],
            ["y = e^(7x)", 1, "Its derivative is 7e^(7x)."],
          ],
        ),
        "You can also find a second derivative without solving anything. If dy/dx = x − y, then y″ = 1 − dy/dx. At the point (1, 4), dy/dx = −3, so y″ = 1 − (−3) = 4.",
      ],
      "Put in the point, and solve for C.",
    ),
  ],
  terms: {
    Solution:
      "A function that makes a differential equation true for every x in an interval.",
    "General solution": "The family of all solutions, written with a constant such as C.",
    "Particular solution": "The one solution that passes through a given point.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The second derivative of an unknown function",
      body: "A free-response question gives dy/dx = xy and asks for d²y/dx² in terms of x and y.",
      transferQuestion: "What is it, and what is the usual mistake?",
      feedback:
        "Use the product rule: y″ = y + x(dy/dx). Then replace dy/dx with xy: y″ = y + x²y. The usual mistake is to treat y as a constant and write y″ = y.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
