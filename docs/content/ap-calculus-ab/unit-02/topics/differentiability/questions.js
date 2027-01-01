import { bank as build, graph, question, stimulus } from "../../../kit.js";

export const bank = build("2.4", [
  question(
    "differentiable-implies-continuous",
    3,
    "easy",
    "f is differentiable at x = 3. Which of the following statements must be true?",
    [
      [
        "f′(3) = 0, so the graph is level at x = 3",
        "A derivative can be any real number.",
      ],
      ["f is continuous at x = 3", null],
      [
        "f(3) = f′(3), so the height equals the slope",
        "The height and the slope are separate numbers.",
      ],
      [
        "f is differentiable at every real number x",
        "The statement is about one input only.",
      ],
    ],
    "D",
    "Differentiability at a point implies continuity at that point.",
    "Knowing about x = 3 indicates nothing about other inputs.",
  ),
  question(
    "where-derivatives-fail",
    3,
    "easy",
    "The graph of f is shown. Why is f not differentiable at x = 2?",
    [
      [
        "f(2) is not defined, so there is no point there",
        "The graph has a point at (2, 1).",
      ],
      [
        "f is not continuous at x = 2",
        "The two sides meet at (2, 1), so f is continuous there.",
      ],
      ["The slopes from the left and the right are different", null],
      [
        "The tangent line at x = 2 is vertical, with no slope",
        "Both sides have finite slopes, −1 and 1.",
      ],
    ],
    "B",
    "The slope is −1 on the left and 1 on the right, so the limit of the difference quotient does not exist.",
    "The graph is connected at x = 2. The slope is what breaks.",
    stimulus(
      graph(
        "Graph of f",
        "A V-shaped graph with its lowest point at (2, 1).",
        [-2, 6],
        [-1, 5],
        {
          ticks: { x: 1, y: 1 },
          functions: [
            { expr: "2 - x + 1", domain: [-2, 2] },
            { expr: "x - 1", domain: [2, 6] },
          ],
          points: [{ at: [2, 1], label: "(2, 1)", position: "s" }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "where-derivatives-fail",
    3,
    "medium",
    "Which describes f(x) = ∛x (the cube root of x) at x = 0?",
    [
      [
        "Differentiable, with f′(0) = 0 and a horizontal tangent line there",
        "The graph is steep at 0 rather than level.",
      ],
      [
        "Not continuous, so not differentiable, because of a break at x = 0",
        "The cube root of 0 is 0, and the graph passes through (0, 0) with no break.",
      ],
      [
        "Continuous, but not differentiable because of a corner",
        "A corner has two different finite slopes. These slopes grow without bound.",
      ],
      ["Continuous, but not differentiable because the tangent line is vertical", null],
    ],
    "C",
    "The difference quotient is ∛h/h = 1/h^(2/3), which grows without bound from both sides as h → 0.",
    "Check whether the one-sided slopes are finite and different, or unbounded.",
  ),
  question(
    "differentiable-implies-continuous",
    3,
    "medium",
    "Let f(x) = x² for x ≤ 1 and f(x) = 2x for x > 1. Which of the following statements is true at x = 1?",
    [
      ["f is neither continuous nor differentiable", null],
      [
        "f is differentiable, because both pieces have slope 2",
        "The slopes match, but the heights are 1 and 2. There is a jump.",
      ],
      [
        "f is continuous but not differentiable",
        "The left-hand limit is 1 and the right-hand limit is 2.",
      ],
      [
        "f is differentiable but not continuous",
        "This never happens, because differentiability requires continuity.",
      ],
    ],
    "B",
    "The left-hand limit is 1 and the right-hand limit is 2, so f is not continuous at 1, and it cannot be differentiable there.",
    "Check the heights first. Matching slopes cannot repair a jump.",
  ),
  question(
    "smooth-pieces",
    1,
    "hard",
    "Let f(x) = x² + 1 for x ≤ 3 and f(x) = ax + b for x > 3. For which a and b is f differentiable at x = 3?",
    [
      [
        "a = 3 and b = 1",
        "The heights match at 10, but the slope of the parabola at 3 is 6.",
      ],
      ["a = 6 and b = −8", null],
      ["a = 6 and b = 10", "The slopes match, but the line has height 28 at x = 3."],
      ["a = 10 and b = −20", "This uses the height, 10, as the slope."],
    ],
    "A",
    "Match the slopes: a = 2(3) = 6. Match the heights: 10 = 6(3) + b, so b = −8.",
    "Meeting at the same height makes f continuous. The slopes must match as well.",
  ),
  question(
    "where-derivatives-fail",
    2,
    "medium",
    "The graph of f is shown. At which x-values between −4 and 6 is f continuous but not differentiable?",
    [
      ["x = −2 only", null],
      ["x = 1 only", "The graph jumps at x = 1, so f is not continuous there."],
      ["x = 4 only", "The graph is smooth at its peak, where the derivative is 0."],
      [
        "x = −2 and x = 1",
        "f is not differentiable at either one, but it is continuous only at x = −2.",
      ],
    ],
    "D",
    "There is a corner at x = −2, a jump at x = 1, and a smooth peak at x = 4.",
    "The question sets two conditions. The jump fails the first one.",
    stimulus(
      graph(
        "Graph of f",
        "A line falls to a corner at (−2, 0), then a line rises to an open circle at (1, 3). A new curve starts at a filled circle at (1, −1.25), rises to a smooth peak at (4, 1), and falls.",
        [-4, 6],
        [-3, 5],
        {
          ticks: { x: 1, y: 1 },
          functions: [
            { expr: "-x - 2", domain: [-4, -2] },
            { expr: "x + 2", domain: [-2, 1], endpoints: [null, "open"] },
            { expr: "1 - (x - 4)^2/4", domain: [1, 6], endpoints: ["closed", null] },
          ],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "where-derivatives-fail",
    1,
    "hard",
    "For which function does lim h→0 (f(4 + h) − f(4))/h fail to exist?",
    [
      [
        "f(x) = |x + 4|",
        "The corner of this graph is at x = −4. At x = 4 it is a line with slope 1.",
      ],
      ["f(x) = |x|", "The corner is at x = 0."],
      [
        "f(x) = (x − 4)²",
        "This parabola has a horizontal tangent at x = 4, so the limit is 0.",
      ],
      ["f(x) = |x − 4|", null],
    ],
    "A",
    "|x − 4| has a corner at x = 4: the quotient is |h|/h, which is −1 on the left and 1 on the right.",
    "Find where the expression inside the bars is 0. That is where the corner is.",
  ),
  question(
    "differentiable-implies-continuous",
    3,
    "medium",
    "If f′(5) = 2, which equation must be true?",
    [
      [
        "lim x→5 f(x) = f′(5) = 2",
        "2 is the slope at x = 5. The limit of f(x) is a height.",
      ],
      ["f(5) = 2", "The derivative does not give the function’s value."],
      ["lim x→5 f(x) = f(5)", null],
      [
        "lim x→5 f′(x) = 0",
        "The information provided does not indicate that the derivative approaches 0.",
      ],
    ],
    "A",
    "f′(5) exists, so f is continuous at 5. That is exactly what lim x→5 f(x) = f(5) says.",
    "The number 2 belongs to the difference quotient rather than to f(x).",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "smooth-pieces",
    1,
    "medium",
    "Let f(x) = x² for x ≤ 1 and f(x) = ax + b for x > 1. For which a and b is f differentiable at x = 1?",
    [
      ["a = 2 and b = −1", null],
      [
        "a = 1 and b = 0",
        "The heights match at 1, but the slopes are 2 and 1, so there is a corner.",
      ],
      [
        "a = 2 and b = 1",
        "The slopes match, but the heights are 1 and 3, so the graph jumps.",
      ],
      [
        "a = 2 and b = 0",
        "The slopes match, but the line has a height of 2 at x = 1, and the parabola has a height of 1.",
      ],
    ],
    "B",
    "The slope of x² at 1 is 2, so a = 2. The heights match when 2(1) + b = 1, so b = −1.",
    "Use the slopes to find a, and then use the heights to find b.",
    { bookOnly: true },
  ),
]);
