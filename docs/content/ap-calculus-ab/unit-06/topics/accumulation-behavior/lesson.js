import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary: "How to describe an area function by looking at the graph of f.",
  minutes: 11,
  learningGoals: ["FUN-5.A Represent accumulation functions using definite integrals."],
  bigIdea:
    "If g(x) = ∫[a, x] f(t) dt, then f is the derivative of g. Everything you know about f′ and f from Unit 5 now applies to f and g.",
  context:
    "In Unit 5 you were given the graph of f′ and asked about f. This is the same skill with new names. The graph you see is a rate, and the question is about the total.",
  sections: [
    section(
      "same-rules",
      "Read the graph of f as if its label said g′.",
      [
        graph(
          "The graph of f, with g(x) = ∫[0, x] f(t) dt",
          "Four connected line segments: level from (0, 2) to (2, 2), down to (4, −2), up to (6, 0), and up to (8, 2). The graph crosses the x-axis at x = 3 and x = 6.",
          [-0.4, 8.8],
          [-3, 3],
          {
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "x", y: "f(x)" },
            regions: [
              { expr: "2 - (x - 2 + abs(x - 2))", from: 0, to: 3 },
              { expr: "6 - 2x", from: 3, to: 4, color: 3 },
              { expr: "x - 6", from: 4, to: 6, color: 3 },
              { expr: "x - 6", from: 6, to: 8 },
            ],
            segments: [
              { from: [0, 2], to: [2, 2] },
              { from: [2, 2], to: [4, -2] },
              { from: [4, -2], to: [8, 2] },
            ],
            points: [
              { at: [3, 0], label: "3", position: "ne" },
              { at: [6, 0], label: "6", position: "nw" },
            ],
          },
        ),
        "From 0 to 3, f is positive, so area is being added and g increases. From 3 to 6, f is negative, so g decreases. After 6, g increases again.",
        table(
          "What f tells you about g",
          ["On the graph of f", "So g"],
          [
            ["f is above the axis", "is increasing"],
            ["f is below the axis", "is decreasing"],
            ["f changes from positive to negative", "has a relative maximum"],
            ["f changes from negative to positive", "has a relative minimum"],
            ["f is increasing", "is concave up"],
            ["f is decreasing", "is concave down"],
          ],
        ),
        [
          "A peak of f is not a peak of g",
          "At a peak of f, the area is growing fastest. g keeps rising and changes concavity there.",
        ],
      ],
      "Sign of f → direction of g. Direction of f → concavity of g.",
    ),
    section(
      "values",
      "Values of g come from counting area.",
      [
        "Use geometry to find g at the important points of the same graph. From 0 to 2 there is a square of area 4. From 2 to 3 there is a triangle of area 1. So g(3) = 5.",
        "From 3 to 6 the triangle has base 3 and height 2, for an area of 3, and it is below the axis. So g(6) = 5 − 3 = 2. From 6 to 8 the triangle adds 2, so g(8) = 4.",
        "To find the absolute maximum of g on [0, 8], compare the endpoints and the points where f changes sign. The values are g(0) = 0, g(3) = 5, g(6) = 2, and g(8) = 4. The absolute maximum is 5, at x = 3, and the absolute minimum is 0, at x = 0.",
        [
          "To the left of the start",
          "If g starts at a and x is less than a, you are integrating backward. Take the net area and change its sign.",
        ],
      ],
      "Find g at each point where f changes sign and at both ends, and then compare.",
    ),
    section(
      "reasons",
      "On the exam, name f in your reason.",
      [
        "A justification has to connect what you see to what you claim. The picture shows f, so say what f does, and say that g′ = f.",
        sort(
          "Which reasons earn the point?",
          "The claim is that g has a relative maximum at x = 3, where g(x) = ∫[0, x] f(t) dt.",
          ["Earns credit", "Does not earn credit"],
          [
            [
              "g′ = f, and f changes from positive to negative at x = 3.",
              0,
              "It says what changes sign and connects it to g.",
            ],
            [
              "It goes from positive to negative.",
              1,
              "“It” does not say which function.",
            ],
            [
              "f(3) = 0.",
              1,
              "A zero of f gives a critical point of g. It could still be a minimum or neither.",
            ],
            [
              "g is increasing before 3 because f > 0, and decreasing after 3 because f < 0.",
              0,
              "This gives the same reason in a longer form.",
            ],
          ],
        ),
      ],
      "Write “g′ = f” first, and then describe f.",
    ),
  ],
  terms: {
    "Critical point of an accumulation function":
      "A value of x where g′(x) = f(x) is 0 or does not exist.",
    "Relative maximum of an accumulation function":
      "A point where f changes from positive to negative, so the area stops growing and begins to shrink.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The classic free-response graph",
      body: "Many AP Exams include a graph of f made of lines and a semicircle, with g defined as an integral of f. The parts ask for a value of g, a value of g′ or g″, extrema, and points of inflection.",
      transferQuestion: "In the graph above, what are g′(5) and g″(5)?",
      feedback:
        "g′(5) = f(5) = −1. g″(5) = f′(5), which is the slope of the segment from (4, −2) to (8, 2). It is 1.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
