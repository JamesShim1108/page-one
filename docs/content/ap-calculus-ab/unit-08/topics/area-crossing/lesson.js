import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.6", {
  summary:
    "When two curves cross, the top becomes the bottom. If you do not notice, the areas cancel.",
  minutes: 7,
  learningGoals: ["CHA-5.A Calculate areas in the plane using the definite integral."],
  bigIdea: "Split at every crossing, and make every piece positive.",
  context:
    "You have met this problem before, as total distance. It is the same idea in a new picture.",
  sections: [
    section(
      "crossings",
      "Find every crossing",
      [
        graph(
          "y = x³ and y = x",
          "The cubic and the line meet at x = −1, 0, and 1. From −1 to 0 the cubic is on top, and from 0 to 1 the line is on top. The two regions are shaded in different colors.",
          [-1.7, 1.7],
          [-1.7, 1.7],
          {
            height: 290,
            ticks: { x: 1, y: 1 },
            interactive: false,
            regions: [
              { expr: "x^3", base: "x", from: -1, to: 0, color: 3 },
              { expr: "x", base: "x^3", from: 0, to: 1 },
            ],
            functions: [
              { expr: "x^3", domain: [-1.18, 1.18], color: 2 },
              { expr: "x", domain: [-1.5, 1.5] },
            ],
          },
        ),
        "x³ = x gives x(x − 1)(x + 1) = 0, so the curves meet at −1, 0, and 1. From −1 to 0, the cubic is on top. From 0 to 1, the line is. The total area is 1/4 + 1/4 = 1/2.",
        "Three crossings make two regions. The number of integrals is one less than the number of crossings, unless the curves only touch and do not trade places.",
      ],
      "One integral for each region.",
    ),
    section(
      "absolute",
      "Or use an absolute value",
      [
        "∫[a, b] |f(x) − g(x)| dx gives the total area in one line. By hand, you still have to split it. On a calculator, you can type it just as it is.",
        [
          "Inside, not outside",
          "|∫ (f − g) dx| is not the same. By then, the parts have already canceled.",
        ],
      ],
      "The absolute value goes inside the integral.",
    ),
    section(
      "signs",
      "What the plain integral tells you",
      [
        "Suppose that f is on top in a region of area 5, and g is on top in the next, of area 2. Then ∫ (f − g) dx = 5 − 2 = 3, and the total area is 7. If the plain integral is 0, the curves must cross, or be the same.",
        sort(
          "Net or total?",
          "What does each expression give, if the curves cross?",
          ["Total area", "A net amount"],
          [
            ["∫ |f(x) − g(x)| dx", 0, "Nothing cancels."],
            ["∫ (f(x) − g(x)) dx", 1, "Regions where g is on top count as negative."],
            [
              "The sum of ∫ (top − bottom) dx over each region",
              0,
              "Each piece is positive.",
            ],
            [
              "|∫ (f(x) − g(x)) dx|",
              1,
              "The canceling happens before the absolute value.",
            ],
          ],
        ),
        order(
          "Find the total area when curves cross",
          "Put the steps in order.",
          [
            "Set the curves equal, and find every crossing.",
            "Test a point in each region.",
            "Write one integral for each region, top minus bottom.",
            "Add the areas.",
          ],
          "If the regions match, you can find one and double it. Say why they match.",
        ),
      ],
      "Net can be zero. Total cannot, unless the curves are the same.",
    ),
  ],
  terms: {
    "Total area": "The sum of the areas of all of the regions, each counted as positive.",
    "Net area":
      "The result of an integral in which regions on opposite sides count with opposite signs.",
  },
  connections: [
    {
      type: "Look back",
      title: "The same idea, three times",
      body: "Displacement and distance. The net and the total area under a curve. The net and the total area between two curves.",
      transferQuestion: "What do the three pairs have in common?",
      feedback:
        "In each pair, the first is a plain integral, in which positive and negative parts cancel. The second is the integral of an absolute value, in which nothing does. If you can say which one a question wants, you have done the hard part.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
