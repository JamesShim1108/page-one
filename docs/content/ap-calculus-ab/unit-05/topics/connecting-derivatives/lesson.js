import { graph, lesson as build, section, table, sort } from "../../../kit.js";

export const lesson = build("5.9", {
  summary: "How the key features of f, f′, and f″ are related.",
  minutes: 10,
  learningGoals: [
    "FUN-4.A Justify conclusions about the behavior of a function based on the behavior of its derivatives.",
  ],
  bigIdea:
    "f″ is to f′ exactly what f′ is to f. Learn one set of rules, and use it twice.",
  context:
    "Exam questions often show the graph of f′ and ask about f and f″. This topic is practice in moving up and down that chain.",
  sections: [
    section(
      "the-chain",
      "One rule, used twice.",
      [
        graph(
          "f, f′, and f″ on the same axes",
          "Three curves. f is a cubic with a peak at x = −1 and a valley at x = 1. f′ is a parabola that is 0 at −1 and 1 and lowest at x = 0. f″ is a line that is 0 at x = 0. A vertical line can be moved to compare them.",
          [-2.6, 2.6],
          [-4, 5],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "a",
                label: "x-value of the line",
                min: -2,
                max: 2,
                step: 0.5,
                value: -1,
              },
            ],
            functions: [
              { expr: "x^3/3 - x", label: "f", labelAt: 2.2, labelPosition: "se" },
              {
                expr: "x^2 - 1",
                label: "f′",
                labelAt: -1.9,
                labelPosition: "ne",
                color: 2,
                dashed: true,
              },
              { expr: "2x", label: "f″", labelAt: 1.9, labelPosition: "nw", color: 3 },
            ],
            segments: [{ from: ["a", -4], to: ["a", 5], dashed: true }],
            points: [
              { at: ["a", "a^3/3 - a"] },
              { at: ["a", "a^2 - 1"] },
              { at: ["a", "2a"] },
            ],
          },
        ),
        "Move the vertical line. At x = −1 and x = 1, f has a peak or a valley and f′ is 0. At x = 0, f has a point of inflection, f′ has a minimum, and f″ is 0.",
        table(
          "What you see on f′, and what it means for f and f″",
          ["On the graph of f′", "f", "f″"],
          [
            ["above the x-axis", "is increasing", "no information"],
            ["crosses the axis going down", "has a relative maximum", "is negative or 0"],
            ["is rising", "is concave up", "is positive"],
            ["has a peak or a valley", "has a point of inflection", "changes sign"],
          ],
        ),
      ],
      "A change of sign one level up is an extremum one level down.",
    ),
    section(
      "which-is-which",
      "Tell three unlabeled graphs apart.",
      [
        "Choose one curve and find its peaks and valleys. The curve that is 0 at those same x-values can be its derivative. Then check the direction: where the first curve falls, its derivative must be below the axis.",
        sort(
          "Which function does the statement describe?",
          "f has a relative maximum at x = 2 and a point of inflection at x = 5, and it is twice differentiable.",
          ["True of f", "True of f′", "True of f″"],
          [
            [
              "It changes from positive to negative at x = 2.",
              1,
              "f rises and then falls, so its slopes change sign.",
            ],
            ["It changes sign at x = 5.", 2, "The concavity of f changes there."],
            [
              "It has a relative extremum at x = 5.",
              1,
              "f′ stops falling and starts rising, or the reverse.",
            ],
            [
              "It has a greater value at x = 2 than at nearby points.",
              0,
              "This is what a relative maximum means.",
            ],
          ],
        ),
        [
          "Use names",
          "Write “the graph of f′ is increasing,” and not “it is increasing.” With three functions in one problem, a reader cannot tell what “it” is, and neither can a grader.",
        ],
      ],
      "Match extrema of one curve with zeros of another, and then check the signs.",
    ),
  ],
  terms: {
    "Zero of f′": "An x-value where f′(x) = 0. f has a horizontal tangent there.",
    "Extremum of f′":
      "A peak or valley on the graph of f′. f has a point of inflection there.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Reason from the graph you have",
      body: "If a question gives the graph of f′, base every reason on f′. “The graph of f is concave up on (2, 5) because f′ is increasing on (2, 5)” is a complete justification. You do not need a formula for f″.",
      transferQuestion:
        "The graph of f′ has a relative minimum at x = 3. What does the graph of f have there, and why?",
      feedback:
        "A point of inflection, because f′ changes from decreasing to increasing at x = 3.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
