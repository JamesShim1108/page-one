import { graph, lesson as build, section, sort, table } from "../../../kit.js";

const curve = {
  ticks: { x: 1, y: 2 },
  functions: [
    { expr: "x^2", domain: [0, 3], label: "y = x²", labelAt: 2.4, labelPosition: "nw" },
  ],
};
const pieces = {
  name: "n",
  label: "Number of rectangles",
  min: 1,
  max: 30,
  step: 1,
  value: 3,
};

export const lesson = build("6.2", {
  summary:
    "How to approximate the area under a curve with Riemann sums and trapezoidal sums.",
  minutes: 13,
  learningGoals: [
    "LIM-5.A Approximate a definite integral using geometric and numerical methods.",
  ],
  bigIdea:
    "Cut the region into thin strips, replace each strip with a shape you can measure, and add.",
  context:
    "Geometry handles triangles and rectangles. The region under a curve has a curved top, so there is no simple formula. A good estimate is the first step, and it is all you can get when the data come from a table.",
  sections: [
    section(
      "rectangles",
      "Each rectangle takes its height from the curve.",
      [
        "To estimate the area under a graph, cut the interval into subintervals. On each one, draw a rectangle. In a left Riemann sum, the height is the value of the function at the left end of the subinterval. In a right sum, it is the value at the right end. In a midpoint sum, it is the value in the middle.",
        graph(
          "A left Riemann sum for y = x² on [0, 3]",
          "The curve y = x² from 0 to 3 with three rectangles under it. The left end of each rectangle’s top touches the curve, so the rectangles leave gaps below the curve.",
          [-0.3, 3.5],
          [-0.8, 10],
          {
            ...curve,
            sliders: [pieces],
            rectangles: [{ expr: "x^2", from: 0, to: 3, count: "n", rule: "left" }],
            points: [
              {
                mark: false,
                at: [0.1, 8.4],
                label: "sum ≈ {27(n - 1)(2n - 1)/(6n^2)}",
                position: "e",
              },
            ],
          },
        ),
        "The exact area is 9. Move the slider and watch the sum climb toward it. With 3 rectangles, the heights are 0, 1, and 4, so the sum is 1 · 0 + 1 · 1 + 1 · 4 = 5. With 30, it is already above 8.5.",
        "The strips do not need the same width. When you work from a table, find each width by subtracting, and multiply each width by its own height.",
        table(
          "Speed of a runner (hypothetical data)",
          ["t (seconds)", "0", "2", "5", "6"],
          [["v(t) (meters per second)", "4", "6", "7", "5"]],
        ),
        "A right sum uses the widths 2, 3, and 1 and the heights 6, 7, and 5. The estimate is 2 · 6 + 3 · 7 + 1 · 5 = 38 meters.",
      ],
      "Riemann sum = width × height, added over every subinterval.",
    ),
    section(
      "trapezoids",
      "A trapezoid uses both ends.",
      [
        "Join the two ends of each strip with a straight line, and the strip becomes a trapezoid. Its area is the width times the average of the two heights: (1/2)(width)(left height + right height).",
        graph(
          "A trapezoidal sum for y = x² on [0, 3]",
          "The curve y = x² from 0 to 3 with two trapezoids. The slanted top of each trapezoid joins two points on the curve and lies slightly above it.",
          [-0.3, 3.5],
          [-0.8, 10],
          {
            ...curve,
            sliders: [{ ...pieces, label: "Number of trapezoids", max: 12, value: 2 }],
            rectangles: [{ expr: "x^2", from: 0, to: 3, count: "n", rule: "trapezoid" }],
            points: [
              {
                mark: false,
                at: [0.1, 8.4],
                label: "sum ≈ {9 + 9/(2n^2)}",
                position: "e",
              },
            ],
          },
        ),
        "For the runner, the trapezoidal sum is (1/2)(2)(4 + 6) + (1/2)(3)(6 + 7) + (1/2)(1)(7 + 5) = 10 + 19.5 + 6 = 35.5 meters. That is the average of the left sum, 33, and the right sum, 38.",
      ],
      "Trapezoid = width × the average of the two heights.",
    ),
    section(
      "too-big-or-small",
      "The shape of the graph tells you which way you missed.",
      [
        "If f is increasing, the left end is the lowest point of each strip. So a left sum is too small, and a right sum is too big. If f is decreasing, it is the other way around.",
        "Trapezoids depend on concavity instead. When the graph is concave up, the straight top lies above the curve, so the sum is too big. When it is concave down, the sum is too small.",
        table(
          "Over or under",
          ["Sum", "Too small when", "Too big when"],
          [
            ["Left", "f is increasing", "f is decreasing"],
            ["Right", "f is decreasing", "f is increasing"],
            ["Trapezoidal", "f is concave down", "f is concave up"],
            ["Midpoint", "f is concave up", "f is concave down"],
          ],
        ),
        sort(
          "Too big or too small?",
          "Decide what you know about each estimate of the area.",
          ["Underestimate", "Overestimate"],
          [
            [
              "A left sum when f is increasing",
              0,
              "Each rectangle uses the lowest height.",
            ],
            [
              "A right sum when f is increasing",
              1,
              "Each rectangle uses the highest height.",
            ],
            [
              "A trapezoidal sum when f is concave down",
              0,
              "The straight tops cut below the curve.",
            ],
            [
              "A left sum when f is decreasing",
              1,
              "On a falling graph, the left end is the highest point.",
            ],
            [
              "A trapezoidal sum when f is concave up",
              1,
              "The straight tops pass above the curve.",
            ],
          ],
        ),
      ],
      "Left and right: look at increasing or decreasing. Trapezoid and midpoint: look at concavity.",
    ),
  ],
  terms: {
    "Riemann sum":
      "An estimate of the area under a graph, made by adding the areas of rectangles whose heights are values of the function.",
    Partition: "The points that cut an interval into subintervals.",
    "Trapezoidal sum":
      "An estimate that uses a trapezoid on each subinterval. It equals the average of the left and right sums.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the products",
      body: "Table questions appear on the free-response section almost every year. Write out every width times every height, as in 2 · 6 + 3 · 7 + 1 · 5. The setup earns credit even if you slip in the arithmetic.",
      transferQuestion:
        "Use the runner’s table again. What is the left Riemann sum with the same three subintervals?",
      feedback: "2 · 4 + 3 · 6 + 1 · 7 = 8 + 18 + 7 = 33 meters.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
