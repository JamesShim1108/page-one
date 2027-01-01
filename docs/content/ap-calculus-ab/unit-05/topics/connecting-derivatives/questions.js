import { bank as build, question, stimulus, table } from "../../../kit.js";

const line = stimulus({
  type: "graph",
  caption: "The graph of f″, the second derivative of f",
  alt: "A line that rises from left to right. It crosses the x-axis at x = 1, so it is below the axis for x less than 1 and above it for x greater than 1.",
  window: { x: [-3, 5], y: [-4, 4] },
  ticks: { x: 1, y: 1 },
  axisLabels: { x: "x", y: "f″(x)" },
  functions: [{ expr: "x - 1", label: "f″", labelAt: 3, labelPosition: "nw" }],
});

const three = stimulus({
  type: "graph",
  caption: "The graphs of f, f′, and f″, labeled P, Q, and R in some order",
  alt: "P is a parabola that opens up and crosses the x-axis at x = −1 and x = 1. Q is a cubic curve with a peak at x = −1 and a valley at x = 1. R is a line through the origin with slope 2.",
  window: { x: [-2.6, 2.6], y: [-4, 5] },
  ticks: { x: 1, y: 1 },
  functions: [
    { expr: "x^2 - 1", label: "P", labelAt: -1.9, labelPosition: "ne" },
    {
      expr: "x^3/3 - x",
      label: "Q",
      labelAt: 2.2,
      labelPosition: "se",
      color: 2,
      dashed: true,
    },
    { expr: "2x", label: "R", labelAt: 1.9, labelPosition: "nw", color: 3 },
  ],
});

const primes = stimulus(
  table(
    "Values of f′, which is continuous and strictly decreasing",
    ["x", "0", "1", "2", "3", "4"],
    [["f′(x)", "5", "3", "0", "−2", "−6"]],
  ),
);

export const bank = build("5.9", [
  question(
    "the-chain",
    2,
    "easy",
    "The graph of f′ has a relative maximum at x = 5. What must the graph of the differentiable function f have at x = 5?",
    [
      [
        "A relative maximum",
        "f has a relative maximum where f′ changes from positive to negative.",
      ],
      [
        "A horizontal tangent",
        "That needs f′(5) = 0. A relative maximum of f′ can have any height.",
      ],
      ["A point of inflection", null],
      ["An x-intercept", "The graph of f′ gives no information about the height of f."],
    ],
    "A",
    "f′ changes from increasing to decreasing at 5, so f changes from concave up to concave down.",
    "Extrema of f′ correspond to points of inflection of f.",
  ),
  question(
    "the-chain",
    2,
    "easy",
    "The graph of f′ crosses the x-axis from below to above at x = 4. What does f have at x = 4?",
    [
      ["A relative minimum", null],
      ["A relative maximum", "That needs f′ to cross from above to below."],
      ["A point of inflection", "That needs a peak or a valley on the graph of f′."],
      ["A vertical tangent", "f′(4) = 0, so the tangent is horizontal."],
    ],
    "B",
    "f′ changes from negative to positive, so f falls and then rises.",
    "Below the axis means that f falls. Above the axis means that f rises.",
  ),
  question(
    "the-chain",
    2,
    "easy",
    "The function f is twice differentiable, and f″(x) > 0 for all x. Which must be true?",
    [
      ["f is increasing for all x.", "x² has f″ = 2 but falls for x < 0."],
      ["f(x) is positive for all x.", "x² − 5 has f″ = 2 but is negative at 0."],
      ["f has a relative minimum.", "eˣ has f″ > 0 but has no relative minimum."],
      ["f′ is increasing for all x.", null],
    ],
    "A",
    "f″ is the derivative of f′. A positive derivative means that f′ is increasing.",
    "f″ is one step from f′ and two steps from f.",
  ),
  question(
    "the-chain",
    2,
    "medium",
    "The graph shows f″. On which interval is f′ decreasing?",
    [
      ["x > 1", "f″ is positive here, so f′ is increasing."],
      ["x < 1", null],
      [
        "All real numbers",
        "f″ is increasing for all x, but it is not negative for all x.",
      ],
      ["No interval", "f″ is below the x-axis for some x."],
    ],
    "D",
    "f′ is decreasing where its derivative, f″, is negative. That is where the line is below the axis.",
    "The line itself always rises. What matters is where it is below the axis.",
    line,
  ),
  question(
    "which-is-which",
    2,
    "medium",
    "Which matches the three curves with f, f′, and f″?",
    [
      [
        "f = P, f′ = Q, f″ = R",
        "P has its lowest point at x = 0, but Q also is 0 at other places where P is not flat.",
      ],
      ["f = Q, f′ = R, f″ = P", "Q is flat at −1 and 1, but R is 0 only at 0."],
      ["f = Q, f′ = P, f″ = R", null],
      ["f = R, f′ = P, f″ = Q", "R is a line, so its derivative would be constant."],
    ],
    "B",
    "Q has a peak and a valley at −1 and 1, where P is 0. P has its lowest point at 0, where R is 0.",
    "Find the zeros under the peaks and valleys of each curve.",
    three,
  ),
  question(
    "the-chain",
    3,
    "medium",
    "Use the table. Which of the following statements about f on 0 < x < 4 must be true?",
    [
      ["f has a relative maximum at x = 2, and its graph is concave down.", null],
      [
        "f has a relative minimum at x = 2, and its graph is concave up.",
        "f′ changes from positive to negative at 2, and it is decreasing.",
      ],
      [
        "f has a point of inflection at x = 2, where f′(2) = 0.",
        "f′ is decreasing on both sides of 2, so the concavity does not change.",
      ],
      [
        "f is decreasing for all x, because f′ is decreasing.",
        "f′ is positive for x < 2, so f is increasing there.",
      ],
    ],
    "D",
    "f′ is positive before 2 and negative after it, so f has a relative maximum. f′ is decreasing, so the graph of f is concave down.",
    "Use the sign of f′ for direction and its trend for bend.",
    primes,
  ),
  question(
    "which-is-which",
    3,
    "medium",
    "The graph of f′ increases until x = 2 and decreases after it. Which is the best reason that the graph of f has a point of inflection at x = 2?",
    [
      [
        "f′(2) = 0",
        "The graph of f′ has a peak at 2, but its height there is not known.",
      ],
      [
        "f changes from increasing to decreasing at x = 2.",
        "f′ has a maximum at 2. This does not say where f′ changes sign.",
      ],
      ["f″(2) = 0", "This alone is not enough, since f″ must change sign."],
      ["f′ changes from increasing to decreasing at x = 2.", null],
    ],
    "C",
    "Increasing slopes mean concave up, and decreasing slopes mean concave down. Therefore, the concavity changes at 2.",
    "Name the change, and name the function that changes.",
  ),
  question(
    "the-chain",
    3,
    "hard",
    "The function f is twice differentiable, f′(3) = 0, and f″(x) > 0 for all x. Which must be true?",
    [
      ["f(3) = 0", "The height of the graph is not known."],
      ["f(5) > f(3)", null],
      [
        "f(5) > f(1)",
        "Both are greater than f(3), but they cannot be compared with each other.",
      ],
      ["f′(5) < f′(4)", "f′ is increasing, so f′(5) > f′(4)."],
    ],
    "C",
    "f′ is increasing and is 0 at 3, so f′(x) > 0 for x > 3. That makes f increasing for x > 3.",
    "f(3) is the least value of f. Values on opposite sides of 3 cannot be ranked.",
  ),
]);
