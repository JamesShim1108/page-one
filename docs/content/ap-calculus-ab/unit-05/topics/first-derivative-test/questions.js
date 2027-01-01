import { bank as build, question, stimulus, table } from "../../../kit.js";

const signs = stimulus(
  table(
    "Signs of f′ for a continuous function f",
    ["Interval", "x < 1", "1 < x < 4", "4 < x < 7", "x > 7"],
    [["Sign of f′(x)", "−", "−", "+", "−"]],
  ),
);

const primeGraph = stimulus({
  type: "graph",
  caption: "The graph of f′, the derivative of f",
  alt: "A cubic curve that crosses the x-axis from below to above at x = −2, reaches a peak between −2 and 1, crosses from above to below at x = 1, reaches a low point between 1 and 3, and crosses from below to above at x = 3.",
  window: { x: [-4, 5], y: [-5, 5] },
  ticks: { x: 1, y: 1 },
  axisLabels: { x: "x", y: "f′(x)" },
  functions: [
    { expr: "0.4(x + 2)(x - 1)(x - 3)", label: "f′", labelAt: -0.7, labelPosition: "n" },
  ],
});

export const bank = build("5.4", [
  question(
    "the-test",
    3,
    "easy",
    "The function f is differentiable, and f′ changes from positive to negative at x = 3. What does f have at x = 3?",
    [
      ["A relative minimum", "That needs a change from negative to positive."],
      ["A zero", "The sign of f′ does not address where f is 0."],
      ["A relative maximum", null],
      ["A point of inflection", "That needs a change in the sign of f″."],
    ],
    "A",
    "f rises before x = 3 and falls after it, so f(3) is greater than nearby values.",
    "Say it aloud: up, and then down. That is a peak.",
  ),
  question(
    "the-test",
    1,
    "easy",
    "Where does f(x) = x² + 8x have a relative minimum?",
    [
      ["x = −4", null],
      ["x = 0", "This is a zero of f. f′(0) = 8."],
      ["x = −8", "This is the other zero of f."],
      ["x = 4", "f′(4) = 16. The zero of 2x + 8 is negative."],
    ],
    "D",
    "f′(x) = 2x + 8 is 0 at x = −4 and changes there from negative to positive.",
    "Solving 2x + 8 = 0 gives a negative number.",
  ),
  question(
    "the-test",
    2,
    "easy",
    "The table shows the signs of f′ for a continuous function f. At which value of x does f have a relative minimum?",
    [
      ["x = 1", "f′ is negative on both sides of 1, so f keeps falling."],
      ["x = 4", null],
      ["x = 7", "f′ changes from positive to negative here."],
      ["f has no relative minimum.", "f falls and then rises at one of these values."],
    ],
    "C",
    "At x = 4, f′ changes from negative to positive.",
    "At x = 7 the change goes the other way, which makes a relative maximum.",
    signs,
  ),
  question(
    "the-test",
    1,
    "medium",
    "At what value of x does f(x) = x³ − 12x + 1 have a relative maximum?",
    [
      ["x = 2", "f′ changes from negative to positive at 2."],
      ["x = 0", "f′(0) = −12, so 0 is not a critical point."],
      ["x = 17", "This is the maximum value, f(−2), not where it occurs."],
      ["x = −2", null],
    ],
    "A",
    "f′(x) = 3(x − 2)(x + 2). It is positive for x < −2 and negative between −2 and 2, so f has a relative maximum at −2.",
    "Both 2 and −2 are critical points. Compare the signs on each side.",
  ),
  question(
    "the-test",
    3,
    "medium",
    "The derivative of f is f′(x) = (x + 1)²(x − 5). Which describes all the relative extrema of f?",
    [
      ["A relative minimum at x = 5 only", null],
      [
        "A relative maximum at x = −1 and a relative minimum at x = 5",
        "f′ is negative on both sides of −1, so there is no extremum there.",
      ],
      ["A relative maximum at x = 5 only", "f′ changes from negative to positive at 5."],
      ["Relative minimums at x = −1 and x = 5", "f′ does not change sign at −1."],
    ],
    "B",
    "(x + 1)² is never negative, so f′ changes sign only at x = 5, from negative to positive.",
    "A squared factor gives a zero of f′ without a change of sign.",
  ),
  question(
    "the-test",
    2,
    "medium",
    "The graph shows f′, the derivative of f. At which value of x does f have a relative maximum?",
    [
      [
        "x = −2",
        "f′ changes from negative to positive here, so f has a relative minimum.",
      ],
      [
        "Near x = −0.8, where the graph has its peak",
        "This is a relative maximum of f′ rather than of f.",
      ],
      ["x = 1", null],
      ["x = 3", "f′ changes from negative to positive here."],
    ],
    "B",
    "f has a relative maximum where f′ crosses the x-axis from above to below, which is at x = 1.",
    "The graph is of f′. Look for crossings rather than for peaks.",
    primeGraph,
  ),
  question(
    "the-test",
    3,
    "medium",
    "The function f is differentiable, and f′(2) = 0. Which additional fact proves that f has a relative minimum at x = 2?",
    [
      [
        "f(2) is negative.",
        "A minimum can be positive, and a negative value need not be a minimum.",
      ],
      [
        "f′(3) is positive.",
        "This describes only the right side of 2, and only one point of it.",
      ],
      [
        "f is continuous at x = 2.",
        "This is already known, because f is differentiable.",
      ],
      ["f′ changes from negative to positive at x = 2.", null],
    ],
    "B",
    "With this change of sign, f falls before 2 and rises after it.",
    "You need the sign of f′ on both sides of the critical point.",
  ),
  question(
    "no-derivative",
    1,
    "hard",
    "The derivative of the continuous function f(x) = x^(2/3)(x − 5) is f′(x) = 5(x − 2)/(3∛x). Where does f have a relative maximum?",
    [
      ["x = 2", "f′ changes from negative to positive at 2."],
      ["x = 5", "This is a zero of f. f′(5) is positive."],
      ["x = 0", null],
      [
        "f has no relative maximum.",
        "f′(0) does not exist, but f is continuous at 0 and f′ changes sign there.",
      ],
    ],
    "D",
    "For x < 0, x − 2 and ∛x are both negative, so f′ > 0. For 0 < x < 2, f′ < 0. Therefore, f has a relative maximum at 0, where the graph has a cusp.",
    "Critical points include places where f′ does not exist.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "no-derivative",
    3,
    "medium",
    "A function g is continuous for all real numbers. g′(4) does not exist, g′(x) > 0 for x < 4, and g′(x) < 0 for x > 4. Which statement is true?",
    [
      ["g has a relative maximum at x = 4.", null],
      [
        "g has a point of inflection at x = 4, and no extremum.",
        "The signs of g′ show rising and then falling. They say nothing about concavity.",
      ],
      [
        "g has no extremum at x = 4, because g′(4) does not exist.",
        "The test compares the signs on the two sides, so g′(4) itself is not needed.",
      ],
      [
        "g has a relative minimum at x = 4.",
        "g rises before 4 and falls after it, which makes a high point.",
      ],
    ],
    "C",
    "g is continuous at 4, it increases before 4, and it decreases after 4. So g(4) is a relative maximum.",
    "Check that the function is continuous, and then compare the two sides.",
    { bookOnly: true },
  ),
]);
