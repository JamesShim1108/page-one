import { bank as build, question, stimulus } from "../../../kit.js";

const cubic = stimulus({
  type: "graph",
  caption: "The graph of g on the closed interval [−2, 4]",
  alt: "A curve that starts at 6 when x = −2, falls to −1 at x = 0, rises to 3 at x = 2, and falls to 0 at x = 4.",
  window: { x: [-3, 5], y: [-2, 7] },
  ticks: { x: 1, y: 1 },
  curves: [
    {
      through: [
        [-2, 6],
        [0, -1],
        [2, 3],
        [4, 0],
      ],
      label: "g",
    },
  ],
  points: [{ at: [-2, 6] }, { at: [4, 0] }],
});

export const bank = build("5.2", [
  question(
    "critical-points",
    4,
    "easy",
    "The function f is defined at x = c. When is there a critical point of f at x = c?",
    [
      ["When f(c) = 0", "This is a zero of f rather than of its derivative."],
      ["When f″(c) = 0", "This is a possible point of inflection."],
      [
        "When f(c) is the greatest value of f",
        "A greatest value at an endpoint does not need to be a critical point.",
      ],
      ["When f′(c) = 0 or f′(c) does not exist", null],
    ],
    "A",
    "By definition, a critical point is where the first derivative is 0 or does not exist.",
    "Zeros of f show where the graph meets the x-axis. Critical points come from f′.",
  ),
  question(
    "critical-points",
    1,
    "easy",
    "What are the critical points of f(x) = x³ − 12x?",
    [
      ["x = −2 and x = 2", null],
      ["x = 0 only", "This is the zero of f″(x) = 6x."],
      ["x = 0 and x = ±√12", "These are the zeros of f."],
      ["x = 4 only", "This solves 3x − 12 = 0, but the derivative has x²."],
    ],
    "C",
    "f′(x) = 3x² − 12, which is 0 when x² = 4.",
    "Set the derivative equal to 0 rather than the function.",
  ),
  question(
    "the-theorem",
    3,
    "easy",
    "The function f is continuous on [1, 5]. What does the Extreme Value Theorem guarantee?",
    [
      [
        "f′(c) = 0 for at least one value of c between 1 and 5.",
        "The extrema could be at the endpoints or at a corner.",
      ],
      ["f has an absolute maximum and an absolute minimum on [1, 5].", null],
      [
        "The greatest value of f on [1, 5] is either f(1) or f(5).",
        "The greatest value could be inside the interval.",
      ],
      [
        "f takes every value between 1 and 5 on the interval.",
        "The theorem concerns extreme values of f, and 1 and 5 are inputs.",
      ],
    ],
    "A",
    "A function that is continuous on a closed interval has both an absolute maximum and an absolute minimum there.",
    "The theorem says that extrema exist. It does not say that they come from f′ = 0.",
  ),
  question(
    "critical-points",
    1,
    "medium",
    "What are all the critical points of f(x) = 3x^(2/3) − 2x?",
    [
      ["x = 1 only", "f′(1) = 0, but f′ is also undefined at a point in the domain."],
      ["x = 0 only", "f′ is undefined at 0, but it also has a zero."],
      ["x = 0 and x = 1", null],
      ["x = 0 and x = 27/8", "These are the zeros of f."],
    ],
    "A",
    "f′(x) = 2x^(−1/3) − 2. It is 0 at x = 1 and does not exist at x = 0, where f(0) = 0 is defined.",
    "Look for where f′ is undefined as well as for where it is 0.",
  ),
  question(
    "the-theorem",
    3,
    "medium",
    "The function f(x) = 1/(x − 2) has no maximum value on [0, 4]. Why does this not contradict the Extreme Value Theorem?",
    [
      ["f is not continuous on [0, 4].", null],
      [
        "f has no critical points on the interval [0, 4].",
        "A function without critical points can have extrema at the endpoints.",
      ],
      [
        "The interval [0, 4] is not a closed interval.",
        "Square brackets mean that it is closed.",
      ],
      [
        "f is negative on part of the interval [0, 4].",
        "The theorem allows negative values.",
      ],
    ],
    "B",
    "f has a vertical asymptote at x = 2, inside the interval, so the theorem’s condition is not met.",
    "The theorem has two conditions, a closed interval and continuity. Critical points are not one of them.",
  ),
  question(
    "the-theorem",
    2,
    "medium",
    "The graph of g is shown. Which of the following statements is true on the interval [−2, 4]?",
    [
      [
        "The absolute maximum value of g is 3.",
        "The value at the left endpoint is greater.",
      ],
      ["The absolute minimum value of g is 0.", "g(0) = −1 is less than 0."],
      ["g has a relative maximum at x = 2 but not an absolute one.", null],
      [
        "g has no absolute maximum, because it is highest at an endpoint.",
        "An absolute maximum can be at an endpoint of a closed interval.",
      ],
    ],
    "A",
    "g(2) = 3 is greater than nearby values, but g(−2) = 6 is greater still.",
    "Compare the peak with the endpoints before you call it absolute.",
    cubic,
  ),
  question(
    "critical-points",
    3,
    "medium",
    "For f(x) = x³, f′(0) = 0. What does this indicate about f at x = 0?",
    [
      [
        "f has a relative minimum at x = 0.",
        "f(x) is negative just to the left of 0, so f(0) is not the least value nearby.",
      ],
      ["f has a critical point at x = 0 that is not a relative extremum.", null],
      [
        "f has a relative maximum at x = 0, since the graph levels off there.",
        "f(x) is positive just to the right of 0, so f(0) is not the greatest.",
      ],
      ["f is not differentiable at x = 0.", "f′(0) exists and equals 0."],
    ],
    "C",
    "f′(0) = 0 makes 0 a critical point. However, x³ is less than 0 on the left and greater than 0 on the right.",
    "A horizontal tangent alone does not make a maximum or a minimum.",
  ),
  question(
    "critical-points",
    3,
    "hard",
    "The function f is continuous on [0, 6], and its absolute maximum on this interval is at x = 2. Which of the following statements must be true?",
    [
      ["f′(2) = 0", "f could have a corner at 2, where the derivative does not exist."],
      ["f is differentiable at x = 2.", "f is only known to be continuous."],
      [
        "f has an absolute minimum at x = 0 or at x = 6.",
        "The minimum could also be inside the interval.",
      ],
      ["f′(2) = 0 or f′(2) does not exist.", null],
    ],
    "A",
    "x = 2 is inside the interval, so f also has a relative maximum there. Relative extrema occur only at critical points.",
    "Without knowing that f is differentiable, you must allow for a corner or a cusp.",
  ),
]);
