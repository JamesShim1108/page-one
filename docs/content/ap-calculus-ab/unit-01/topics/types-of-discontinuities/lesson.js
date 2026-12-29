import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.10", {
  summary: "The three ways a graph can break: a hole, a jump, or a vertical asymptote.",
  minutes: 8,
  learningGoals: [
    "LIM-2.A Justify conclusions about continuity at a point using the definition.",
  ],
  bigIdea:
    "To name a break, look at the limits at that point. They tell you which of three types it is.",
  context:
    "In Topic 1.3 you saw limits fail in different ways. Now those failures help classify the breaks in a graph.",
  sections: [
    section(
      "three-types",
      "Three types of discontinuity.",
      [
        graph(
          "A function with one break of each type",
          "From the left, a line with an open circle at (−4, 2). At x = 0 the curve ends at an open circle at height 6 and a new piece starts at a filled circle at height 1. At x = 4 there is a vertical asymptote.",
          [-8, 8],
          [-3, 9],
          {
            ticks: { x: 2, y: 1 },
            functions: [
              {
                expr: "x + 6",
                domain: [-8, 0],
                endpoints: [null, "open"],
                label: "f",
                labelAt: -6.5,
                labelPosition: "nw",
              },
              { expr: "4/(4 - x)", domain: [0, 3.95], endpoints: ["closed", null] },
              { expr: "4/(4 - x)", domain: [4.05, 8] },
            ],
            asymptotes: [{ x: 4 }],
            points: [{ at: [-4, 2], open: true }],
          },
        ),
        table(
          "How the limits tell the types apart",
          ["Type", "What the limits do at c", "What you see"],
          [
            [
              "Removable",
              "The two-sided limit exists, but f(c) is missing or different",
              "A hole",
            ],
            ["Jump", "Both one-sided limits exist, but they are not equal", "A step"],
            [
              "Infinite",
              "At least one one-sided limit is infinite",
              "A vertical asymptote",
            ],
          ],
        ),
        "In the graph, the break at x = −4 is removable, the break at x = 0 is a jump, and the break at x = 4 is infinite.",
      ],
      "Removable: the limit exists. Jump: the sides differ. Infinite: the function is unbounded.",
    ),
    section(
      "from-formulas",
      "Find the type from a formula.",
      [
        "For a rational function, factor first. A factor that cancels completely from the denominator gives a hole. A factor that remains in the denominator gives a vertical asymptote.",
        "For f(x) = ((x − 1)(x + 2))/((x − 1)(x − 5)), x = 1 is removable because x − 1 cancels. At x = 5 the discontinuity is infinite.",
        "Piecewise functions can have jumps where the formula changes, so compare the one-sided limits there.",
        sort(
          "Name the discontinuity",
          "Decide the type at the given input.",
          ["Removable", "Jump", "Infinite"],
          [
            ["(x² − 16)/(x − 4) at x = 4", 0, "x − 4 cancels, and the limit is 8."],
            ["1/(x − 3) at x = 3", 2, "Nothing cancels, so the function is unbounded."],
            ["|x|/x at x = 0", 1, "The one-sided limits are −1 and 1."],
            [
              "(x − 2)/(x − 2)² at x = 2",
              2,
              "One factor of x − 2 is left in the denominator.",
            ],
            [
              "x + 1 for x < 2 and 5x for x ≥ 2, at x = 2",
              1,
              "The one-sided limits are 3 and 10.",
            ],
          ],
        ),
        [
          "Common mistake",
          "A zero in the denominator does not always mean an asymptote. Check whether the factor cancels.",
        ],
      ],
      "Factor before you decide. A canceled factor means a hole, and a leftover factor means an asymptote.",
    ),
  ],
  terms: {
    Discontinuity: "An input at which a function is not continuous.",
    "Removable discontinuity":
      "A break where the two-sided limit exists but does not equal the function’s value, or the value is missing.",
    "Jump discontinuity": "A break where the one-sided limits exist but are not equal.",
    "Infinite discontinuity":
      "A break at a vertical asymptote, where the function is unbounded.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Only one type can be repaired",
      body: "Topic 1.13 shows how to fill a hole by choosing the right value. No single value can repair a jump or an asymptote.",
      transferQuestion: "Describe the discontinuities of (x² − x)/(x² − 1).",
      feedback:
        "It factors as x(x − 1)/((x − 1)(x + 1)). There is a removable discontinuity at x = 1 and an infinite one at x = −1.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
