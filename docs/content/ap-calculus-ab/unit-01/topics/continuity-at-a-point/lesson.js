import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.11", {
  summary:
    "The three-part definition of continuity at a point, and how to use it in a written justification.",
  minutes: 9,
  learningGoals: [
    "LIM-2.A Justify conclusions about continuity at a point using the definition.",
  ],
  bigIdea:
    "A function is continuous at c when its limit and its value there are the same number: lim x→c f(x) = f(c).",
  context:
    "“You can draw it without lifting your pencil” is a helpful picture, but it earns no credit on the AP Exam. The definition does.",
  sections: [
    section(
      "definition",
      "Three conditions, all required.",
      [
        "A function f is continuous at x = c if all three of these are true.",
        {
          type: "list",
          ordered: true,
          items: ["f(c) exists.", "lim x→c f(x) exists.", "lim x→c f(x) = f(c)."],
        },
        sort(
          "Which condition fails first?",
          "Check the conditions in order at the given input.",
          ["f(c) does not exist", "The limit does not exist", "They are not equal"],
          [
            [
              "f(x) = (x² − 1)/(x − 1) at x = 1",
              0,
              "Substituting 1 gives 0/0, so f(1) is undefined.",
            ],
            [
              "f(x) = x for x ≤ 0 and x + 2 for x > 0, at x = 0",
              1,
              "f(0) = 0 exists, but the sides approach 0 and 2.",
            ],
            [
              "f(x) = x² for x ≠ 3 and f(3) = 10, at x = 3",
              2,
              "The limit is 9 and the value is 10.",
            ],
            ["f(x) = 1/x at x = 0", 0, "f(0) is undefined."],
          ],
        ),
      ],
      "Continuous at c: the value exists, the limit exists, and they are equal.",
    ),
    section(
      "justify",
      "Write it as an argument.",
      [
        "Let f(x) = x² + 1 for x < 2 and f(x) = 7 − x for x ≥ 2. Is f continuous at x = 2?",
        table(
          "A complete justification",
          ["Step", "Write"],
          [
            ["Left-hand limit", "lim x→2⁻ f(x) = 2² + 1 = 5"],
            ["Right-hand limit", "lim x→2⁺ f(x) = 7 − 2 = 5"],
            ["Value", "f(2) = 7 − 2 = 5"],
            ["Conclusion", "Since lim x→2 f(x) = f(2) = 5, f is continuous at x = 2"],
          ],
        ),
        graph(
          "Graph of f, with two pieces that meet at (2, 5)",
          "A parabola rises to (2, 5), and a line falls from that same point.",
          [-3, 7],
          [-1, 8],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              {
                expr: "x^2 + 1",
                domain: [-3, 2],
                label: "f",
                labelAt: -1.8,
                labelPosition: "ne",
              },
              { expr: "7 - x", domain: [2, 7] },
            ],
            points: [{ at: [2, 5], label: "(2, 5)", position: "ne" }],
          },
        ),
        order(
          "Build the argument",
          "Put the parts of a continuity justification in order.",
          [
            "Find the limit from the left",
            "Find the limit from the right",
            "State that the two-sided limit exists because the sides agree",
            "Find f(c)",
            "Conclude that f is continuous because the limit equals f(c)",
          ],
          "You may find f(c) earlier, but the conclusion must compare the limit with the value.",
        ),
        [
          "Do not skip the last line",
          "Many students compute all three numbers and never say why they matter. Write that the limit equals the value.",
        ],
      ],
      "Show both one-sided limits and the value, and then state that they are equal.",
    ),
  ],
  terms: {
    "Continuous at a point": "Having a limit at c that equals the function’s value at c.",
    Justification:
      "Reasons that connect given facts to a conclusion through a definition or theorem.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Continuity unlocks theorems",
      body: "The Intermediate Value Theorem in Topic 1.16 and several theorems in Unit 5 apply only to continuous functions, so you must state continuity before you use them.",
      transferQuestion:
        "f(4) = 9 and lim x→4⁻ f(x) = 9. Is that enough to show that f is continuous at 4?",
      feedback: "No. You also need the right-hand limit to equal 9.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
