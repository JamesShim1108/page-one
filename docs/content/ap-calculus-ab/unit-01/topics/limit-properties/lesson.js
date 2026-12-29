import { graph, lesson as build, section, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "The limit laws, when you can simply substitute, and how to find limits of combined functions.",
  minutes: 10,
  learningGoals: ["LIM-1.D Determine the limits of functions using limit theorems."],
  bigIdea:
    "Limits respect arithmetic. If you know the limits of the parts, you can add, subtract, multiply, divide, and compose them.",
  context: "Graphs and tables give estimates. From here on you find limits exactly.",
  sections: [
    section(
      "limit-laws",
      "Take the limit of each part.",
      [
        table(
          "Limit laws, when lim x→c f(x) = L and lim x→c g(x) = M",
          ["Combination", "Limit"],
          [
            ["f(x) + g(x)", "L + M"],
            ["f(x) − g(x)", "L − M"],
            ["k · f(x), for a constant k", "k · L"],
            ["f(x) · g(x)", "L · M"],
            ["f(x)/g(x)", "L/M, if M ≠ 0"],
          ],
        ),
        "For example, if lim x→2 f(x) = 5 and lim x→2 g(x) = −3, then lim x→2 (4f(x) − g(x)) = 4(5) − (−3) = 23.",
        [
          "Check the condition",
          "Each law needs both limits to exist. If one does not, the law gives no information. The combined limit might still exist.",
        ],
        "Here is a case where that happens. Let f(x) = |x|/x and g(x) = −|x|/x. Neither has a limit at 0, but their sum is 0 for every x ≠ 0, so the sum has limit 0.",
      ],
      "If both limits exist, combine them the way the functions are combined. For a quotient, the limit of the denominator cannot be 0.",
    ),
    section(
      "substitution",
      "Often you can substitute.",
      [
        "For a polynomial, lim x→c p(x) = p(c). The same works for rational, root, exponential, logarithmic, and trigonometric functions at any c inside their domains.",
        "So lim x→3 (x² − 4x + 1) = 9 − 12 + 1 = −2, and lim x→0 (eˣ + cos x)/(x + 2) = (1 + 1)/2 = 1.",
        "For a piecewise function, find each one-sided limit with the piece that applies on that side. Let f(x) = x² + 1 for x < 2 and f(x) = 3x − 1 for x ≥ 2. The left limit at 2 is 5, and the right limit is 5, so lim x→2 f(x) = 5.",
        [
          "What substitution can tell you",
          "A number means you are done. A nonzero number over 0 means that the function is unbounded there. The form 0/0 means that you need another method. It is not an answer.",
        ],
      ],
      "Try substitution first. A real number is the limit, and 0/0 means keep working.",
    ),
    section(
      "composition",
      "Composite limits work from the inside out.",
      [
        "If lim x→c g(x) = M and f is continuous at M, then lim x→c f(g(x)) = f(M).",
        "For example, lim x→1 √(x² + 8) = √9 = 3, because x² + 8 approaches 9 and the square root is continuous at 9.",
        "If f is not continuous at M, look at how g approaches M. In the graph below, f has a hole at (1, 2) and a filled circle at (1, 4). Suppose g(x) = 1 + x². As x→0, g(x) approaches 1 but stays above it. So f(g(x)) follows the curve to 2 and never uses the value 4.",
        graph(
          "Graph of f",
          "A line with slope 1 through an open circle at (1, 2), with a filled circle at (1, 4).",
          [-2, 5],
          [-1, 6],
          {
            ticks: { x: 1, y: 1 },
            functions: [{ expr: "x + 1", label: "f" }],
            points: [{ at: [1, 2], open: true }, { at: [1, 4] }],
          },
        ),
      ],
      "Find the inner limit first. If the outer function is continuous there, evaluate it at that number.",
    ),
  ],
  terms: {
    "Limit laws":
      "Rules for finding the limit of a sum, difference, product, quotient, or multiple.",
    "Direct substitution":
      "Finding a limit by evaluating the function at c, valid when the function is continuous at c.",
    "Indeterminate form":
      "An expression such as 0/0 that does not determine the limit by itself.",
  },
  connections: [
    {
      type: "Link",
      title: "Substitution is continuity in disguise",
      body: "Saying that a limit equals f(c) is exactly what it means for f to be continuous at c. Topic 1.11 makes that a definition.",
      transferQuestion:
        "lim x→4 f(x) = 0 and lim x→4 g(x) = 6. What are the limits of f(x)/g(x) and g(x)/f(x) as x→4?",
      feedback:
        "The first is 0/6 = 0. The quotient law does not apply to the second, because the denominator approaches 0. Its values grow without bound in size, so there is no finite limit.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
