import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.9", {
  summary:
    "How a graph, a table, a formula, and a sentence can all describe the same limit, and how to move between them.",
  minutes: 7,
  learningGoals: [
    "Connect graphical, numerical, analytical, and verbal representations of the same limit, drawing on objectives LIM-1.C, LIM-1.D, and LIM-1.E.",
  ],
  bigIdea:
    "One limit can wear four outfits. If two of them disagree, at least one has been misread.",
  context:
    "Exam questions often mix forms: f in a graph, g in a table, and h as a formula, all in one expression.",
  sections: [
    section(
      "one-limit-four-ways",
      "One limit, four ways.",
      [
        "Take f(x) = (x² − x − 2)/(x − 2) near x = 2.",
        table(
          "Four descriptions of the same behavior",
          ["Form", "What it shows"],
          [
            ["Formula", "(x − 2)(x + 1)/(x − 2) = x + 1 for x ≠ 2, which approaches 3"],
            ["Table", "f(1.99) = 2.99 and f(2.01) = 3.01"],
            ["Graph", "A line with an open circle at (2, 3)"],
            ["Words", "As x gets close to 2, f(x) gets close to 3"],
          ],
        ),
        "The formula gives an exact limit. The table and graph give estimates that support it. Checking one with another is a good way to catch mistakes.",
        sort(
          "Same limit, or not?",
          "The formula is f(x) = (x² − 9)/(x − 3). Decide whether each description matches its behavior near x = 3.",
          ["Matches", "Does not match"],
          [
            [
              "A table with f(2.99) = 5.99 and f(3.01) = 6.01",
              0,
              "The outputs approach 6, and x + 3 approaches 6.",
            ],
            [
              "A graph with a vertical asymptote at x = 3",
              1,
              "The factor x − 3 cancels, so there is a hole and not an asymptote.",
            ],
            [
              "A graph with an open circle at (3, 6)",
              0,
              "The function is undefined at 3, and its limit there is 6.",
            ],
            ["The words “f(3) equals 6”", 1, "The limit is 6, but f(3) is undefined."],
          ],
        ),
      ],
      "All forms of the same limit must agree.",
    ),
    section(
      "mixing-forms",
      "Combine information from different forms.",
      [
        "When a problem gives functions in different forms, find each limit from its own form, and then use the limit laws.",
        table(
          "Selected values of g",
          ["x", "0.9", "0.99", "1.01", "1.1"],
          [["g(x)", "4.2", "4.02", "3.98", "3.8"]],
        ),
        graph(
          "Graph of f",
          "A line that falls to an open circle at (1, 2), with a filled circle at (1, 5).",
          [-2, 5],
          [-2, 7],
          {
            ticks: { x: 1, y: 1 },
            functions: [{ expr: "3 - x", label: "f" }],
            points: [{ at: [1, 2], open: true }, { at: [1, 5] }],
          },
        ),
        "From the graph, lim x→1 f(x) = 2. From the table, lim x→1 g(x) ≈ 4. So lim x→1 f(x)g(x) ≈ 8. The filled circle at height 5 is there to tempt you.",
      ],
      "Find each limit in its own form, and combine the results with the limit laws.",
    ),
  ],
  terms: {
    "Analytical representation": "A description by formula.",
    "Numerical representation": "A description by a table of values.",
    "Graphical representation": "A description by a graph.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say which form your evidence came from",
      body: "If your evidence is a table, write “approximately.” If it is a formula, give the exact value and show the steps.",
      transferQuestion:
        "A formula gives a limit of 6, but your graph seems to approach 4. What should you check?",
      feedback:
        "Check the graphing window, how the formula was typed (especially parentheses), and the algebra. The two forms cannot both be right.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
