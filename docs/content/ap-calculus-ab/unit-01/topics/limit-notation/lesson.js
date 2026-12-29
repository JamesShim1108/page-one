import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "What a limit says, how to write it, and why it can differ from the function’s value.",
  minutes: 9,
  learningGoals: [
    "LIM-1.A Represent limits analytically using correct notation.",
    "LIM-1.B Interpret limits expressed in analytic notation.",
  ],
  bigIdea:
    "A limit describes where a function’s outputs are heading as the inputs get close to a number. What happens at that number itself does not matter.",
  context:
    "Topic 1.1 ended with a number that average rates approach. Here you learn the notation for that idea and use it for any function.",
  sections: [
    section(
      "meaning",
      "A limit is about nearby inputs.",
      [
        "The statement lim x→c f(x) = R says that f(x) can be made as close to R as you like by taking x close enough to c, but not equal to c. R must be a real number.",
        "Read it aloud as “the limit of f of x, as x approaches c, equals R.”",
        "Consider f(x) = (x² − 4)/(x − 2). At x = 2 the formula gives 0/0, so f(2) is undefined. For every other input, f(x) = x + 2. As x gets close to 2, f(x) gets close to 4.",
        graph(
          "Graph of f(x) = (x² − 4)/(x − 2)",
          "A line with slope 1 and an open circle at (2, 4).",
          [-2, 6],
          [-1, 8],
          {
            ticks: { x: 1, y: 1 },
            functions: [{ expr: "(x^2 - 4)/(x - 2)", label: "f" }],
            points: [{ at: [2, 4], open: true, label: "(2, 4)", position: "nw" }],
          },
        ),
        "So lim x→2 f(x) = 4, even though f(2) does not exist. If someone defined f(2) to be 100, the limit would still be 4.",
      ],
      "lim x→c f(x) depends on inputs near c and never on f(c).",
    ),
    section(
      "one-sided-notation",
      "One-sided limits look from one direction.",
      [
        table(
          "Three kinds of limit statement",
          ["Notation", "Meaning"],
          [
            [
              "lim x→c⁻ f(x)",
              "The value f(x) approaches as x approaches c from the left, with x < c",
            ],
            [
              "lim x→c⁺ f(x)",
              "The value f(x) approaches as x approaches c from the right, with x > c",
            ],
            [
              "lim x→c f(x)",
              "The value f(x) approaches from both sides, if the two sides agree",
            ],
          ],
        ),
        "The two-sided limit exists only when both one-sided limits exist and are equal.",
        [
          "Watch the superscript",
          "In x→3⁻, the minus sign means “from the left.” It does not mean that x is negative, and 3⁻ is not −3.",
        ],
        [
          "Write it completely",
          "Keep writing “lim x→c” on each line until you substitute. A line such as “lim = 4” or “(x + 2) = 4” leaves out what is approaching what, and can lose credit.",
        ],
        sort(
          "Limit or function value?",
          "Decide what each statement is about.",
          ["The limit at x = 3", "The value f(3)"],
          [
            [
              "As x gets close to 3, the outputs get close to 7.",
              0,
              "“Gets close” describes nearby inputs.",
            ],
            ["When x is 3, the output is 7.", 1, "This is the output at one input."],
            [
              "The graph has a filled circle at (3, 7).",
              1,
              "A filled circle shows the function’s value.",
            ],
            [
              "The graph heads toward an open circle at (3, 7) from both sides.",
              0,
              "An open circle can mark a limit even when it is not a function value.",
            ],
          ],
        ),
      ],
      "A two-sided limit exists exactly when the left-hand and right-hand limits are equal.",
    ),
  ],
  terms: {
    Limit:
      "The value that a function’s outputs approach as its inputs approach a number.",
    "Left-hand limit":
      "The value approached using only inputs less than c, written lim x→c⁻ f(x).",
    "Right-hand limit":
      "The value approached using only inputs greater than c, written lim x→c⁺ f(x).",
    "Two-sided limit":
      "The common value of the left-hand and right-hand limits, when they are equal.",
  },
  connections: [
    {
      type: "Exam scope",
      title: "The formal definition is optional",
      body: "Some classes teach the epsilon-delta definition of a limit. The CED says that it is not assessed on the AP Exam, so Page One leaves it out.",
      transferQuestion:
        "Write in notation: as x approaches −1 from the right, g(x) approaches 5.",
      feedback:
        "lim x→−1⁺ g(x) = 5. The plus sign is a superscript that means “from the right.”",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
