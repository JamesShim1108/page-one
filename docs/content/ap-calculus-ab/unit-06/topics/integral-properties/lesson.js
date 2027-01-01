import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "How to evaluate definite integrals with geometry and the properties of integrals.",
  minutes: 11,
  learningGoals: [
    "FUN-6.A Calculate a definite integral using areas and properties of definite integrals.",
  ],
  bigIdea:
    "An integral is a sum, so it follows the rules of sums. You can split it, scale it, and join it to another one.",
  context:
    "Some integrals never need an antiderivative. If the graph is a triangle or part of a circle, you already know its area. If you are told the value of one integral, you can often find another.",
  sections: [
    section(
      "geometry",
      "Look for a shape before you do any calculus.",
      [
        "The graph of y = √(4 − x²) is the top half of the circle x² + y² = 4. So ∫[−2, 2] √(4 − x²) dx is half the area of a circle with radius 2: (1/2)π(2)² = 2π.",
        graph(
          "y = √(4 − x²), the top half of a circle",
          "A semicircle of radius 2 centered at the origin, from (−2, 0) over the top at (0, 2) to (2, 0). The region under it is shaded.",
          [-3, 3],
          [-0.6, 2.6],
          {
            height: 240,
            ticks: { x: 1, y: 1 },
            regions: [{ expr: "sqrt(4 - x^2)", from: -2, to: 2 }],
            functions: [{ expr: "sqrt(4 - x^2)", domain: [-2, 2] }],
            points: [
              { at: [0, 2], label: "radius 2", position: "ne" },
              { at: [-2, 0] },
              { at: [2, 0] },
            ],
          },
        ),
        "For a straight line or an absolute value, use triangles and rectangles. Remember that regions below the axis count as negative.",
        [
          "A jump is fine",
          "A function with a jump or a hole can still be integrated. Split the interval at the break, and add the pieces. One missing or moved point has no width, so it adds no area.",
        ],
      ],
      "Line → triangles and rectangles. √(r² − x²) → part of a circle.",
    ),
    section(
      "rules",
      "Four rules do most of the work.",
      [
        table(
          "Properties of definite integrals",
          ["Property", "In words"],
          [
            ["∫[a, b] c · f(x) dx = c ∫[a, b] f(x) dx", "A constant factor comes out."],
            [
              "∫[a, b] (f(x) + g(x)) dx = ∫[a, b] f(x) dx + ∫[a, b] g(x) dx",
              "A sum splits into two integrals.",
            ],
            [
              "∫[b, a] f(x) dx = −∫[a, b] f(x) dx",
              "Switching the limits changes the sign.",
            ],
            [
              "∫[a, b] f(x) dx + ∫[b, c] f(x) dx = ∫[a, c] f(x) dx",
              "Integrals that meet can be joined.",
            ],
          ],
        ),
        "Suppose ∫[1, 4] f(x) dx = 5 and ∫[4, 6] f(x) dx = −2. Then ∫[1, 6] f(x) dx = 5 + (−2) = 3, and ∫[6, 4] f(x) dx = 2.",
        "A constant that is added is different from a constant factor. For ∫[1, 4] (f(x) + 2) dx, the 2 makes a rectangle with height 2 and width 3. The answer is 5 + 6 = 11.",
        sort(
          "Can you find it?",
          "You know only that ∫[0, 5] f(x) dx = 8 and ∫[0, 2] f(x) dx = 3. Sort each integral.",
          ["You can find it", "Not enough information"],
          [
            ["∫[2, 5] f(x) dx", 0, "It is 8 − 3 = 5."],
            ["∫[5, 0] f(x) dx", 0, "Switching the limits gives −8."],
            [
              "∫[0, 5] (f(x))² dx",
              1,
              "The integral of a square is not the square of the integral.",
            ],
            ["∫[0, 5] (2f(x) − 1) dx", 0, "It is 2 · 8 − 1 · 5 = 11."],
            [
              "∫[0, 1] f(x) dx",
              1,
              "Nothing tells you how the 3 is split between 0 and 2.",
            ],
          ],
        ),
      ],
      "Pull out constant factors, split sums, flip limits with a minus sign, and join integrals that meet.",
    ),
    section(
      "symmetry",
      "Symmetry can cut the work in half or to nothing.",
      [
        "On an interval such as [−3, 3], an even function has the same area on both sides, so ∫[−3, 3] x² dx = 2 ∫[0, 3] x² dx.",
        "An odd function has opposite areas on the two sides, and they cancel. So ∫[−3, 3] x³ dx = 0, and ∫[−3, 3] sin x dx = 0.",
        "This works only when the interval is balanced around 0. It does not help with ∫[−3, 5] x³ dx.",
      ],
      "On [−a, a]: even functions double, and odd functions give 0.",
    ),
  ],
  terms: {
    "Additivity over intervals":
      "The rule that the integrals from a to b and from b to c add up to the integral from a to c.",
    "Even function":
      "A function with f(−x) = f(x). Its graph is symmetric about the y-axis.",
    "Odd function":
      "A function with f(−x) = −f(x). Its integral over [−a, a] is 0 when it is continuous there.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Draw a number line",
      body: "When a problem gives you two or three integrals, mark the limits on a number line and write each value above its piece. The missing piece is then a sum or a difference that you can see.",
      transferQuestion:
        "∫[2, 9] f(x) dx = 4 and ∫[5, 9] f(x) dx = 10. What is ∫[2, 5] f(x) dx?",
      feedback:
        "It is 4 − 10 = −6. The two pieces have to add up to 4, so the piece from 2 to 5 is negative.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
