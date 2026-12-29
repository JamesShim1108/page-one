import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "The derivative as a new function, the notations for it, and the tangent line that it describes.",
  minutes: 11,
  learningGoals: [
    "CHA-2.B Represent the derivative of a function as the limit of a difference quotient.",
    "CHA-2.C Determine the equation of a line tangent to a curve at a given point.",
  ],
  bigIdea:
    "The derivative of f is a function that gives the slope of the graph of f at each input.",
  context:
    "In Topic 2.1 you found a rate at one input. Leaving the input as x gives the rate at every input in one calculation.",
  sections: [
    section(
      "derivative-function",
      "Leave x in, and get a function.",
      [
        "The derivative of f is the function f′(x) = lim h→0 (f(x + h) − f(x))/h, defined wherever the limit exists.",
        order(
          "Differentiate f(x) = x² + 5x from the definition",
          "Put the steps in order.",
          [
            "lim h→0 ((x + h)² + 5(x + h) − (x² + 5x))/h",
            "lim h→0 (x² + 2xh + h² + 5x + 5h − x² − 5x)/h",
            "lim h→0 (2xh + h² + 5h)/h",
            "lim h→0 (2x + h + 5)",
            "f′(x) = 2x + 5",
          ],
          "h goes to 0, but x stays. The answer is a formula in x.",
        ),
        "Now f′(1) = 7 and f′(−3) = −1 take one substitution each, with no new limit.",
        table(
          "Notation for the derivative of y = f(x)",
          ["Notation", "Where it helps"],
          [
            ["f′(x)", "The function has a name. f′(3) is its value at 3."],
            ["y′", "A short form when y is the output."],
            ["dy/dx", "Shows both variables, so the units are easy to read."],
            ["d/dx [ ]", "An instruction: differentiate what follows."],
          ],
        ),
        [
          "f(3) and f′(3) answer different questions",
          "f(3) is the height of the graph at x = 3. f′(3) is its slope there.",
        ],
      ],
      "f′(x) = lim h→0 (f(x + h) − f(x))/h. Let h go to 0 and keep x.",
    ),
    section(
      "tangent-line",
      "The derivative is the slope of the tangent line.",
      [
        "The line tangent to the graph of f at x = a passes through (a, f(a)) with slope f′(a). In point-slope form it is y − f(a) = f′(a)(x − a).",
        graph(
          "Slide the point of tangency along y = x²",
          "The parabola y = x² with its tangent line at x = a. A slider moves a from −2 to 2. The slope of the line is 2a.",
          [-4, 4],
          [-4, 7],
          {
            ticks: { x: 1, y: 1 },
            sliders: [{ name: "a", label: "a", min: -2, max: 2, step: 0.5, value: 1 }],
            functions: [
              { expr: "x^2" },
              { expr: "2*a*(x - a) + a^2", color: 2, dashed: true },
            ],
            points: [{ at: ["a", "a^2"], label: "slope {2*a}", position: "se" }],
          },
        ),
        "Find the tangent line to f(x) = x² + 5x at x = 1. The point is (1, 6), and the slope is f′(1) = 7. The line is y − 6 = 7(x − 1).",
        [
          "The slope must be a number",
          "Evaluate f′ at a before you write the line. “y − 6 = (2x + 5)(x − 1)” is a parabola, not a tangent line.",
        ],
        "You can stop at point-slope form. On the free-response section, answers do not need to be simplified unless the question says so, and each extra step is a chance for an error.",
      ],
      "A tangent line needs two facts: the point (a, f(a)) and the slope f′(a).",
    ),
  ],
  terms: {
    Derivative:
      "The function f′ whose value at each input is the instantaneous rate of change of f there.",
    "Tangent line": "The line through (a, f(a)) with slope f′(a).",
    "Point-slope form":
      "The equation y − y₁ = m(x − x₁) of the line with slope m through (x₁, y₁).",
    "Leibniz notation": "The notation dy/dx for the derivative of y with respect to x.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a tangent line backward",
      body: "If the tangent line at x = 2 is y = 3x − 1, then f′(2) is its slope, 3. The line and the curve also share the point at x = 2, so f(2) = 3(2) − 1 = 5.",
      transferQuestion:
        "lim h→0 ((5 + h)² − 25)/h is a derivative in disguise. Of which function, and where?",
      feedback: "It is f′(5) for f(x) = x². From f′(x) = 2x, its value is 10.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
