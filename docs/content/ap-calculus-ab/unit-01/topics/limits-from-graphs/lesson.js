import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How to read one-sided and two-sided limits from a graph, and the three ways a limit can fail to exist.",
  minutes: 10,
  learningGoals: ["LIM-1.C Estimate limits of functions."],
  bigIdea:
    "To read a limit from a graph, walk along the curve toward x = c from each side and note the height you are heading for.",
  context:
    "Topic 1.2 gave limits a notation. Now you read them from pictures, which the AP Exam asks for often.",
  sections: [
    section(
      "reading",
      "Trace from the left, and then from the right.",
      [
        "Put a finger on the curve to the left of c and move right. The height that you approach is the left-hand limit. Do the same from the right. If the heights match, that is the two-sided limit.",
        graph(
          "Graph of f",
          "A curve rises to an open circle at (1, 3). To the right of x = 1, a line starts at a filled circle at (1, 1) and rises to an open circle at (4, 4) and beyond. A filled circle sits at (4, 2).",
          [-2, 7],
          [-1, 7],
          {
            ticks: { x: 1, y: 1 },
            functions: [
              {
                expr: "x^2 + 2",
                domain: [-2, 1],
                endpoints: [null, "open"],
                label: "f",
                labelAt: -1.4,
                labelPosition: "ne",
              },
              { expr: "x", domain: [1, 7], endpoints: ["closed", null] },
            ],
            points: [{ at: [4, 4], open: true }, { at: [4, 2] }],
          },
        ),
        "At x = 1, the left side heads to 3 and the right side heads to 1. The one-sided limits differ, so lim x→1 f(x) does not exist, even though f(1) = 1.",
        "At x = 4, both sides head to the open circle at height 4, so lim x→4 f(x) = 4. The filled circle shows that f(4) = 2.",
        [
          "Open and filled circles",
          "Circles tell you about f(c). The curve tells you about the limit.",
        ],
      ],
      "Follow the curve, not the dot. The two-sided limit exists when both sides head to the same height.",
    ),
    section(
      "no-limit",
      "A limit can fail to exist in three ways.",
      [
        "First, the two sides can approach different heights. This is a jump.",
        "Second, the function can be unbounded, so its values grow without limit near c. An example is 1/x² near x = 0.",
        "Third, the function can oscillate, swinging back and forth faster and faster without settling. The classic example is sin(1/x) near x = 0.",
        graph(
          "Graph of y = sin(1/x)",
          "A wave that oscillates between −1 and 1 more and more rapidly as x approaches 0 from either side.",
          [-1, 1],
          [-1.5, 1.5],
          {
            ticks: { x: 0.5, y: 0.5 },
            functions: [
              { expr: "sin(1/x)", domain: [-1, -0.02] },
              { expr: "sin(1/x)", domain: [0.02, 1] },
            ],
          },
        ),
        sort(
          "Why is there no limit?",
          "Choose the reason that the limit at x = 0 does not exist.",
          ["The sides differ", "Unbounded", "Oscillating"],
          [
            ["f(x) = |x|/x", 0, "The function is −1 on the left and 1 on the right."],
            ["f(x) = 1/x²", 1, "The values grow without bound on both sides."],
            ["f(x) = cos(1/x)", 2, "The values swing between −1 and 1 without settling."],
            [
              "f(x) = x for x < 0 and x + 3 for x ≥ 0",
              0,
              "The left side approaches 0, and the right side approaches 3.",
            ],
          ],
        ),
      ],
      "No limit: the sides disagree, the function is unbounded, or it oscillates.",
    ),
    section(
      "scale",
      "A graph’s scale can hide things.",
      [
        "A graph gives an estimate. A small hole may be invisible on a calculator screen, and a window that is too wide can make a jump look like a steep but connected curve.",
        "For example, near x = 0 the graph of y = x + 0.001/x looks like a straight line in a standard window. Zoom in, and it shoots up on one side and down on the other.",
      ],
      "Treat a limit read from a graph as an estimate, and zoom in before you trust it.",
    ),
  ],
  terms: {
    Unbounded: "Growing in size without any limit near a point.",
    Oscillate: "To move back and forth between values without approaching one.",
    "Does not exist": "Said of a limit when no single real number is approached.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The three failures get names",
      body: "Topic 1.10 classifies breaks in a graph as removable, jump, or infinite. You have already seen an example of each.",
      transferQuestion:
        "A graph approaches a height of 5 from both sides of x = 2, and there is a filled circle at (2, 9). What are the limit and the value?",
      feedback: "lim x→2 f(x) = 5 and f(2) = 9.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
