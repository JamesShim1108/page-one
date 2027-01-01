import { bank as build, graph, question, stimulus } from "../../../kit.js";

const f = stimulus(
  graph(
    "Graph of f",
    "A line with an open circle at (−2, 1). At x = 1 the line ends at an open circle at height 4, and a new line begins at a filled circle at height −1. A filled circle at (−2, 5).",
    [-6, 6],
    [-4, 7],
    {
      ticks: { x: 1, y: 1 },
      functions: [
        {
          expr: "x + 3",
          domain: [-6, 1],
          endpoints: [null, "open"],
          label: "f",
          labelAt: -4.5,
          labelPosition: "nw",
        },
        { expr: "x - 2", domain: [1, 6], endpoints: ["closed", null] },
      ],
      points: [{ at: [-2, 1], open: true }, { at: [-2, 5] }],
      interactive: false,
    },
  ),
);

export const bank = build("1.10", [
  question(
    "three-types",
    3,
    "easy",
    "The graph of f is shown. What type of discontinuity does f have at x = −2?",
    [
      ["Jump", "Both sides approach the same height, 1."],
      ["Infinite", "The values remain close to 1 near x = −2."],
      ["Removable", null],
      ["None, because f(−2) is defined", "f(−2) = 5 does not equal the limit, 1."],
    ],
    "D",
    "The two-sided limit is 1, but f(−2) = 5, so the discontinuity is removable.",
    "Being defined is not enough. The value also has to match the limit.",
    f,
  ),
  question(
    "three-types",
    3,
    "easy",
    "The graph of f is shown. What type of discontinuity does f have at x = 1?",
    [
      ["Jump", null],
      [
        "Removable",
        "The two-sided limit does not exist, so no single value can repair the break.",
      ],
      ["Infinite", "Both one-sided limits are real numbers."],
      ["Oscillating", "Each side is a straight line."],
    ],
    "B",
    "The left-hand limit is 4 and the right-hand limit is −1. Both exist, but they differ.",
    "For a removable break, both sides must head to the same height.",
    f,
  ),
  question(
    "from-formulas",
    1,
    "medium",
    "At which x-value does f(x) = (x² − 3x)/(x² − 9) have a vertical asymptote?",
    [
      ["x = 0", "This is a zero of the numerator."],
      ["x = 3", "The factor x − 3 cancels, so there is a hole at x = 3."],
      ["x = 9", "The denominator is 72 at x = 9."],
      ["x = −3", null],
    ],
    "B",
    "f(x) = x(x − 3)/((x − 3)(x + 3)). Only x + 3 is left in the denominator.",
    "Both 3 and −3 make the denominator 0. Cancel first to tell them apart.",
  ),
  question(
    "from-formulas",
    3,
    "medium",
    "Let g(x) = (x − 5)/(x − 5)³. What type of discontinuity does g have at x = 5?",
    [
      ["Removable, because x − 5 cancels", "Only one of the three factors cancels."],
      ["Infinite, because a factor of x − 5 is left in the denominator", null],
      [
        "Jump, because the sides have opposite signs",
        "1/(x − 5)² is positive on both sides.",
      ],
      [
        "None, because g simplifies to a new function that is defined at x = 5",
        "The simplified form is 1/(x − 5)², which is still undefined at 5.",
      ],
    ],
    "A",
    "g(x) = 1/(x − 5)² for x ≠ 5, which is unbounded near 5.",
    "A discontinuity is removable only if the factor cancels completely from the denominator.",
  ),
  question(
    "three-types",
    3,
    "medium",
    "lim x→2⁻ h(x) = 6, lim x→2⁺ h(x) = 6, and h(2) = −6. Which of the following statements is true?",
    [
      [
        "h has a jump discontinuity at x = 2",
        "A jump needs one-sided limits that differ.",
      ],
      ["h is continuous at x = 2", "The value −6 does not match the limit, 6."],
      ["h has a removable discontinuity at x = 2", null],
      ["h has a vertical asymptote at x = 2", "The one-sided limits are finite."],
    ],
    "A",
    "The two-sided limit is 6, but h(2) = −6. Changing h(2) to 6 would repair the break.",
    "The jump from the curve to the single point is not a jump discontinuity. That name is about the two sides.",
  ),
  question(
    "from-formulas",
    1,
    "medium",
    "Let f(x) = x² for x < 1 and f(x) = 4 − x for x ≥ 1. How far does the graph jump at x = 1?",
    [
      ["2 units", null],
      ["3 units", "This is f(1), the height on the right side."],
      ["1 unit", "This is the height on the left side."],
      ["0 units", "The one-sided limits are 1 and 3, so there is a jump."],
    ],
    "B",
    "The left-hand limit is 1 and the right-hand limit is 3, a difference of 2.",
    "The size of a jump is the difference between the one-sided limits.",
  ),
  question(
    "from-formulas",
    3,
    "hard",
    "How many discontinuities does f(x) = (x² − 4)/((x² − 4)(x + 1)) have, and what types are they?",
    [
      ["One: infinite at x = −1", "The function is also undefined at 2 and −2."],
      [
        "Three: all infinite",
        "The factors of x² − 4 cancel, so those two breaks are holes.",
      ],
      [
        "Two: removable at x = 4 and infinite at x = −1",
        "x² − 4 is 0 at 2 and −2, not at 4.",
      ],
      ["Three: removable at x = 2 and x = −2, and infinite at x = −1", null],
    ],
    "A",
    "x² − 4 = (x − 2)(x + 2) cancels completely, leaving 1/(x + 1). There are holes at 2 and −2 and an asymptote at −1.",
    "Canceling simplifies the formula, but the original function is still undefined at those inputs.",
  ),
  question(
    "three-types",
    3,
    "hard",
    "Which of the following statements is true of every removable discontinuity at x = c?",
    [
      ["f(c) is undefined.", "f(c) may be defined but different from the limit."],
      ["lim x→c f(x) exists.", null],
      [
        "f is a rational function.",
        "Piecewise functions can also have removable discontinuities.",
      ],
      [
        "The graph of f has a filled circle above or below the hole.",
        "Some holes have no filled circle at all.",
      ],
    ],
    "A",
    "A discontinuity is removable exactly when the two-sided limit exists, so that a new value could match it.",
    "A missing value is common, but it is not required.",
  ),
]);
