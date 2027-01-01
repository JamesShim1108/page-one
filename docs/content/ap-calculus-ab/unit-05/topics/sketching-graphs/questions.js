import { bank as build, question, stimulus, table } from "../../../kit.js";

const hill = stimulus({
  type: "graph",
  caption: "The graph of f",
  alt: "A curve that rises from the left to a peak at x = −2, falls to a valley at x = 1, and rises again. It falls most steeply near x = −0.5.",
  window: { x: [-4.5, 3.5], y: [-4, 6] },
  ticks: { x: 1, y: 1 },
  functions: [
    {
      expr: "0.3(x^3/3 + x^2/2 - 2x) + 1",
      label: "f",
      labelAt: 2.8,
      labelPosition: "nw",
    },
  ],
});

const signs = stimulus(
  table(
    "Signs of the derivatives of a continuous function f",
    ["Interval", "0 < x < 2", "2 < x < 5", "5 < x < 8"],
    [
      ["Sign of f′(x)", "+", "−", "−"],
      ["Sign of f″(x)", "−", "−", "+"],
    ],
  ),
);

const touching = stimulus({
  type: "graph",
  caption: "The graph of f′, the derivative of f",
  alt: "A curve that is above the x-axis for x less than 2, touches the axis at x = 2, rises to a small peak near x = 3.3, and crosses below the axis at x = 4.",
  window: { x: [-0.5, 5.5], y: [-3, 5] },
  ticks: { x: 1, y: 1 },
  axisLabels: { x: "x", y: "f′(x)" },
  functions: [
    { expr: "0.6(x - 2)^2 (4 - x)", label: "f′", labelAt: 0.7, labelPosition: "e" },
  ],
});

export const bank = build("5.8", [
  question(
    "from-f-to-f-prime",
    2,
    "easy",
    "The graph of a differentiable function f has a horizontal tangent line at x = 2. What must be true of the graph of f′?",
    [
      ["It has a horizontal tangent line at x = 2.", "That would describe f″(2) = 0."],
      [
        "It has a maximum or a minimum at x = 2.",
        "Extrema of f′ correspond to points of inflection of f.",
      ],
      ["It is undefined at x = 2.", "A horizontal line has slope 0, which is a number."],
      ["It meets the x-axis at x = 2.", null],
    ],
    "A",
    "A horizontal tangent means f′(2) = 0, so the graph of f′ passes through (2, 0).",
    "The slope of f is the height of f′.",
  ),
  question(
    "four-shapes",
    2,
    "easy",
    "On the interval (0, 3), the graph of f is rising and concave down. Which describes f′ on this interval?",
    [
      ["Positive and decreasing", null],
      ["Positive and increasing", "Concave down means that the slopes are decreasing."],
      ["Negative and decreasing", "f is rising, so its slopes are positive."],
      ["Negative and increasing", "This describes a graph that falls and is concave up."],
    ],
    "B",
    "Rising means that f′ is positive, and concave down means that f′ is decreasing.",
    "Take the two facts one at a time: direction first, and then bend.",
  ),
  question(
    "from-f-to-f-prime",
    2,
    "easy",
    "The graph of f is a line with slope −2. Which describes the graph of f′?",
    [
      ["A line with slope −2", "This is the graph of f itself."],
      ["The horizontal line y = −2", null],
      ["The x-axis", "This would mean that f has slope 0."],
      ["The vertical line x = −2", "A vertical line is not the graph of a function."],
    ],
    "A",
    "The slope of f is −2 at every x, so f′(x) = −2 for all x.",
    "f′ gives the slope as a height. A constant slope makes a horizontal line.",
  ),
  question(
    "from-f-to-f-prime",
    2,
    "medium",
    "The graph of f is shown. Which best describes the graph of f′?",
    [
      [
        "It is below the x-axis for −2 < x < 1 and above it elsewhere, apart from x = −2 and x = 1.",
        null,
      ],
      [
        "It is above the x-axis for −2 < x < 1 and below it elsewhere, apart from x = −2 and x = 1.",
        "f falls between −2 and 1, so its slopes there are negative.",
      ],
      [
        "It has a maximum at x = −2 and a minimum at x = 1.",
        "These are the extrema of f. f′ is 0 there.",
      ],
      ["It is increasing for x < −2.", "f is concave down there, so f′ is decreasing."],
    ],
    "C",
    "f rises, falls between −2 and 1, and rises again. Therefore, f′ is positive, then negative, and then positive.",
    "Turn directions of f into heights of f′.",
    hill,
  ),
  question(
    "four-shapes",
    2,
    "medium",
    "Use the table. Which describes the graph of f on the interval 5 < x < 8?",
    [
      ["It rises and is concave up.", "f′ is negative, so f falls."],
      ["It falls more and more steeply.", "f″ is positive, so the slopes rise toward 0."],
      ["It rises and levels off.", "f′ is negative, so f falls."],
      ["It falls and levels off.", null],
    ],
    "B",
    "f′ < 0 means that f falls. f″ > 0 means that the slopes are increasing, so the graph becomes less steep.",
    "A positive f″ with a negative f′ gives slopes such as −5, −3, −1.",
    signs,
  ),
  question(
    "from-f-to-f-prime",
    2,
    "medium",
    "The function f is continuous. For x < 1 its graph is a line with slope 2, and for x > 1 its graph is a line with slope −1. Which describes the graph of f′ at x = 1?",
    [
      [
        "It passes through the point (1, 0).",
        "The slope of f is never 0. It changes from 2 to −1 at once.",
      ],
      [
        "It passes through the point (1, 1/2).",
        "The average of the two slopes is not a derivative.",
      ],
      ["It has a jump, and f′(1) does not exist.", null],
      [
        "It has a vertical asymptote.",
        "The slopes near 1 are 2 and −1, which are not large.",
      ],
    ],
    "A",
    "f has a corner at 1. The slope is 2 on the left and −1 on the right.",
    "f has a maximum at 1, but f′(1) is undefined rather than 0.",
  ),
  question(
    "from-f-to-f-prime",
    2,
    "medium",
    "The graph of f′ touches the x-axis at x = 2 and crosses it at x = 4, as shown. What does the graph of f have at x = 2?",
    [
      [
        "A relative minimum with a horizontal tangent",
        "f′ is positive on both sides of 2, so f does not turn around.",
      ],
      ["A horizontal tangent but no relative extremum", null],
      [
        "A relative maximum with a horizontal tangent",
        "The relative maximum of f is at x = 4, where f′ crosses the axis.",
      ],
      ["A corner but no relative extremum", "f′(2) exists and equals 0."],
    ],
    "A",
    "f′(2) = 0, so the tangent is horizontal. f′ does not change sign at 2, so f rises, levels off for an instant, and rises again.",
    "Touching the axis is different from crossing it.",
    touching,
  ),
  question(
    "four-shapes",
    2,
    "hard",
    "For which function are f′(x) > 0 and f″(x) < 0 for all x > 0?",
    [
      ["f(x) = eˣ", "eˣ rises more and more steeply, so f″ > 0."],
      ["f(x) = 1/x", "1/x falls, so f′ < 0."],
      ["f(x) = √x", null],
      ["f(x) = −x²", "f″ = −2 is negative, but the graph falls for x > 0."],
    ],
    "A",
    "f′(x) = 1/(2√x) is positive, and f″(x) = −1/(4x√x) is negative. The graph rises and levels off.",
    "Both conditions must hold. eˣ rises, but it bends the other way.",
  ),
]);
