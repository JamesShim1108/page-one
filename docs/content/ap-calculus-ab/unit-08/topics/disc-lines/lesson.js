import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.10", {
  summary: "How to apply the disc method to revolution about lines other than the axes.",
  minutes: 7,
  learningGoals: [
    "CHA-5.C Calculate volumes of solids of revolution using definite integrals.",
  ],
  bigIdea: "The radius is a distance. Subtract the smaller number from the larger one.",
  context:
    "Discs work when the region touches the axis all the way along, whatever line the axis is.",
  sections: [
    section(
      "radius",
      "How far is the curve?",
      [
        graph(
          "The region between y = x² + 1 and y = 1, spun around y = 1",
          "The curve y = x squared + 1 from x = 0 to x = 2, and a dashed line at y = 1. The region between them is shaded. A vertical segment at x = 1.5 goes from the line up to the curve and is labeled radius x squared.",
          [-0.5, 3],
          [-0.6, 5.6],
          {
            height: 270,
            ticks: { x: 1, y: 1 },
            interactive: false,
            regions: [{ expr: "x^2 + 1", base: "1", from: 0, to: 2 }],
            functions: [
              { expr: "x^2 + 1", domain: [0, 2.1] },
              { expr: "1", domain: [-0.5, 3], dashed: true, color: 3 },
            ],
            segments: [{ from: [1.5, 1], to: [1.5, 3.25] }],
            points: [{ mark: false, at: [1.55, 2], label: "radius = x²", position: "e" }],
          },
        ),
        "The curve is at height x² + 1, and the axis is at height 1. The distance is x² + 1 − 1 = x². So the volume is π ∫[0, 2] (x²)² dx = 32π/5.",
        table(
          "The radius for some other axes",
          ["Axis", "Where the curve is", "Radius"],
          [
            ["y = 3", "above it", "f(x) − 3"],
            ["y = 3", "below it", "3 − f(x)"],
            ["y = −2", "above it", "f(x) + 2"],
            ["x = 4", "to its left", "4 − g(y)"],
          ],
        ),
      ],
      "Larger minus smaller.",
    ),
    section(
      "setup",
      "Then square the whole thing",
      [
        "Suppose that the region between y = √x and y = 2 is spun around y = 2. The radius is 2 − √x, and its square is (2 − √x)² = 4 − 4√x + x.",
        [
          "The usual mistake",
          "(2 − √x)² is not 4 − x. If you see a difference inside a square, expand it with its middle term, or leave it as it is and let the calculator do it.",
        ],
        order(
          "Set up a disc around another line",
          "Put the steps in order.",
          [
            "Draw the line and the region.",
            "Check that the region touches the line all the way along.",
            "Subtract to find the distance from the line to the curve.",
            "Square the whole distance.",
            "Integrate, and multiply by π.",
          ],
          "If there is a gap in step 2, you need the washers of the next lesson.",
        ),
      ],
      "The difference goes inside the square.",
    ),
    section(
      "vertical",
      "Around a vertical line",
      [
        "For the region between x = y² and x = 4, spun around x = 4, the radius at height y is 4 − y². The curve meets the line at y = −2 and y = 2, so the volume is π ∫[−2, 2] (4 − y²)² dy.",
        sort(
          "Find the radius",
          "Which is the radius?",
          ["5 − f(x)", "f(x) + 5", "f(x) − 5"],
          [
            [
              "Around y = 5, with the curve below the line",
              0,
              "The line is the larger one.",
            ],
            ["Around y = −5, with the curve above the x-axis", 1, "f(x) − (−5)."],
            [
              "Around y = 5, with the curve above the line",
              2,
              "The curve is the larger one.",
            ],
            [
              "Around y = 5, where f(x) goes from 1 to 4",
              0,
              "The curve is below the line.",
            ],
          ],
        ),
      ],
      "Vertical line: radius in terms of y.",
    ),
  ],
  terms: {
    "Radius of a disc": "The distance from the axis of revolution to the curve.",
    "Horizontal axis":
      "An axis such as y = 3. Its discs are lined up along x, so the integral uses dx.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Does the order matter?",
      body: "A student uses f(x) − 3 for a curve that is below the line y = 3. The true distance is 3 − f(x).",
      transferQuestion: "Does this change the answer?",
      feedback:
        "Not here. The square of a number and of its opposite are the same, so (f(x) − 3)² = (3 − f(x))². But get into the habit of writing the distance as positive. It helps you to see which radius is larger when you come to washers, and there the order does matter.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
