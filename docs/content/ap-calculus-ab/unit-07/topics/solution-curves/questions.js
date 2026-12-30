import { bank as build, question, stimulus, slopeField } from "../../../kit.js";

const fieldY = stimulus(
  slopeField(
    "A slope field",
    "A slope field for x and y from −3 to 3. All of the segments in a row have the same slope. On the x-axis they are flat. Above it they rise, and they are steeper farther up. Below it they fall, and they are steeper farther down.",
    (x, y) => y,
    [-3.5, 3.5],
    [-3.5, 3.5],
    { ticks: { x: 1, y: 1 } },
  ),
);

export const bank = build("7.4", [
  question(
    "sketch",
    4,
    "easy",
    "A solution curve in a slope field passes through a point where the segment has slope −2. What is true of the curve there?",
    [
      ["It crosses the segment at a right angle.", "The curve follows the segment."],
      ["Its tangent line has slope −2.", null],
      [
        "It has a minimum or a maximum.",
        "At a minimum of a smooth curve, the slope is zero.",
      ],
      [
        "It ends, and does not go any farther.",
        "A solution continues in both directions as long as it is defined.",
      ],
    ],
    "A",
    "Each segment is a small piece of the tangent line to the solution curve through that point.",
    "A segment shows the direction of the curve.",
  ),
  question(
    "sketch",
    2,
    "easy",
    "On the slope field shown, which best describes the solution curve through (0, 1)?",
    [
      ["A line with slope 1", "The slopes become steeper as y grows."],
      [
        "A curve that falls toward the x-axis as x increases",
        "The slopes above the x-axis are positive.",
      ],
      ["A horizontal line at y = 1", "The slope at height 1 is not zero."],
      ["A curve that rises faster and faster as x increases", null],
    ],
    "C",
    "The slope at (0, 1) is 1. As the curve rises, it enters rows with steeper segments.",
    "Start at (0, 1), and follow the segments to the right.",
    fieldY,
  ),
  question(
    "equilibria",
    3,
    "easy",
    "What is the equilibrium solution of dy/dx = 4 − 2y?",
    [
      ["y = 2", null],
      ["y = 4", "The slope would be −4."],
      ["y = 0", "The slope would be 4."],
      ["y = −2", "The slope would be 8."],
    ],
    "B",
    "An equilibrium solution is constant, so its slope is zero: 4 − 2y = 0, and y = 2.",
    "For which constant y is the slope always zero?",
  ),
  question(
    "equilibria",
    3,
    "medium",
    "For dy/dt = y(5 − y), what happens to the solution with y(0) = 1 as t increases?",
    [
      ["It falls toward 0.", "At y = 1, the slope is 4, which is positive."],
      ["It grows without bound.", "When y reaches 5, the slope is 0."],
      ["It rises toward 5.", null],
      ["It remains at 1.", "The slope at y = 1 is not zero."],
    ],
    "A",
    "Between 0 and 5, y(5 − y) is positive, so the solution rises. It cannot cross the equilibrium at y = 5.",
    "Find the constant solutions first. Then examine the sign of the slope between them.",
  ),
  question(
    "family",
    4,
    "medium",
    "The solutions of dy/dx = −x/y with y > 0 are the upper halves of circles centered at the origin. Which one passes through (3, 4)?",
    [
      ["y = √(7 − x²)", "At x = 3, this is not even defined."],
      ["y = −√(25 − x²)", "This is a lower half, and it passes through (3, −4)."],
      ["y = 25 − x²", "At x = 3, this gives 16."],
      ["y = √(25 − x²)", null],
    ],
    "C",
    "The distance from the origin to (3, 4) is 5. Therefore, the circle is x² + y² = 25, and y > 0 gives the upper half.",
    "What is the radius of the circle through (3, 4)?",
  ),
  question(
    "concavity",
    3,
    "medium",
    "Let y = f(x) be the solution to dy/dx = 2x + 1 that passes through (0, 3). What is true of its graph?",
    [
      ["It is concave down everywhere.", "The second derivative is 2."],
      ["It is concave up everywhere.", null],
      ["It is a line.", "The slope changes as x changes."],
      [
        "It has a point of inflection at x = 0.",
        "The second derivative never changes sign.",
      ],
    ],
    "D",
    "The second derivative is the derivative of 2x + 1, which is 2. It is always positive.",
    "Differentiate dy/dx.",
  ),
  question(
    "family",
    3,
    "hard",
    "On a slope field, two different solution curves of dy/dx = x + y seem to cross at a point. Why is this not possible?",
    [
      [
        "Solution curves never have the same slope.",
        "They can have the same slope at different points.",
      ],
      [
        "The curves would both have to be straight lines.",
        "Most solutions of this equation are not lines.",
      ],
      ["Each point has only one slope and only one solution through it.", null],
      [
        "The slope is not defined where the curves cross.",
        "x + y is defined everywhere.",
      ],
    ],
    "A",
    "For an equation such as this one, there is exactly one solution through each point. Two curves that met would be the same curve.",
    "How many solutions go through one point?",
  ),
  question(
    "concavity",
    3,
    "hard",
    "Let y = f(x) be the solution to dy/dx = xy with f(1) = 2. The tangent line at x = 1 is used to estimate f(1.1). What is the estimate, and is it too large or too small?",
    [
      ["2.2, and it is too small", null],
      ["2.02, and it is too small", "The slope at (1, 2) is 2 rather than 0.2."],
      [
        "4.2, and it is too large",
        "Multiply the slope by the change in x, which is 0.1.",
      ],
      [
        "2.2, and it is too large",
        "The curve is concave up near x = 1, so the tangent line is below it.",
      ],
    ],
    "C",
    "The slope is 1 · 2 = 2, so the estimate is 2 + 2(0.1) = 2.2. y″ = y + x(dy/dx) = 2 + 2 = 4 > 0, so the curve is above its tangent line.",
    "Find the slope for the estimate, and then the sign of the second derivative.",
  ),
]);
