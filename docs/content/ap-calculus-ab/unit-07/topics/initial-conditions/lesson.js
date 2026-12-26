import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.7", {
  summary:
    "One point turns a family of curves into one curve. It also chooses the sign, and the place where the curve ends.",
  minutes: 10,
  learningGoals: ["FUN-7.E Determine particular solutions to differential equations."],
  bigIdea: "Separate, integrate, add C, use the point, and solve for y, in that order.",
  context:
    "This is the whole free-response part in one lesson. It is usually worth about five points.",
  sections: [
    section(
      "solve",
      "The whole routine",
      [
        order(
          "Solve dy/dx = xy with y(0) = 4",
          "Put the steps in order.",
          [
            "Separate: (1/y) dy = x dx.",
            "Integrate, with a constant: ln|y| = x²/2 + C.",
            "Use the point: ln 4 = 0 + C.",
            "Put C back: ln|y| = x²/2 + ln 4.",
            "Solve for y: y = 4e^(x²/2).",
          ],
          "Use the point as soon as you have a C. The numbers stay simpler.",
        ),
        "Each of these lines can earn a point: separating, the two antiderivatives, the constant together with the initial condition, and the answer. If there is no constant, you cannot earn the points that come after it.",
      ],
      "Separate, integrate, C, point, y.",
    ),
    section(
      "sign",
      "Which root? Which sign?",
      [
        "Take dy/dx = x/y with y(0) = −3. Then y² = x² + C, and 9 = C. So y² = x² + 9. There are two square roots, and only one of them is a solution through (0, −3): y = −√(x² + 9).",
        "Absolute values work in the same way. ln|y − 5| = −2x + ln 4 gives |y − 5| = 4e^(−2x). If y(0) = 1, then y − 5 is negative, so |y − 5| = 5 − y, and y = 5 − 4e^(−2x).",
        sort(
          "Plus or minus?",
          "Which sign does the initial condition choose?",
          ["Positive root", "Negative root"],
          [
            ["y² = x + 4, with y(0) = 2", 0, "y is positive at the start."],
            ["y² = x + 4, with y(0) = −2", 1, "y is negative at the start."],
            ["y² = 25 − x², with y(3) = 4", 0, "This is the upper half of the circle."],
            ["y² = 2x² + 1, with y(0) = −1", 1, "y is negative at the start."],
          ],
        ),
      ],
      "The starting point decides.",
    ),
    section(
      "accumulation",
      "When you cannot integrate",
      [
        "What is the solution to dy/dx = sin(x²) with y(2) = 7? Nobody can write an ordinary formula for the integral of sin(x²). You can still write the answer: y = 7 + ∫[2, x] sin(t²) dt.",
        "Check it. At x = 2, the integral is 0, so y = 7. By the Fundamental Theorem, the derivative is sin(x²). The starting value goes in front, and the starting x goes at the bottom of the integral.",
      ],
      "y = (starting value) + ∫[starting x, x] (the rate).",
    ),
    section(
      "domain",
      "Where the solution lives",
      [
        graph(
          "The solution to dy/dx = y² with y(0) = 1",
          "The curve y = 1/(1 − x) for x less than 1. It passes through (0, 1), is close to the x-axis on the left, and shoots up toward a dashed vertical line at x = 1.",
          [-4, 2.5],
          [-1, 6],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            interactive: false,
            functions: [{ expr: "1/(1 - x)", domain: [-4, 0.83] }],
            asymptotes: [{ x: 1 }],
            points: [{ at: [0, 1], label: "(0, 1)", position: "se" }],
          },
        ),
        "The formula y = 1/(1 − x) makes sense for x > 1 too. But the solution cannot jump over the asymptote. A solution is one unbroken curve through the starting point, so its domain is x < 1.",
        [
          "Two checks for the domain",
          "The function has to be defined, and the interval has to contain the starting x.",
        ],
      ],
      "One interval, with the starting point in it.",
    ),
  ],
  terms: {
    "Particular solution": "The one solution that satisfies an initial condition.",
    "Domain of a solution":
      "The largest interval that contains the starting point and on which the solution is defined.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Points for a wrong answer",
      body: "A student separates correctly, makes a small error in one antiderivative, adds C, and uses the point.",
      transferQuestion: "Is the rest of the work worthless?",
      feedback:
        "No. The student earns the point for separating, the point for the antiderivative that is right, and usually the point for the constant and the initial condition. A student who leaves out the C earns fewer points, even with perfect antiderivatives.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
