import { bank as build, question, stimulus, table } from "../../../kit.js";

const values = stimulus(
  table(
    "Values of the derivatives of a twice-differentiable function f",
    ["x", "1", "2", "3", "4"],
    [
      ["f′(x)", "0", "−3", "0", "0"],
      ["f″(x)", "−2", "0", "5", "0"],
    ],
  ),
);

export const bank = build("5.7", [
  question(
    "the-test",
    3,
    "easy",
    "The function f is twice differentiable, f′(3) = 0, and f″(3) = −4. What does f have at x = 3?",
    [
      ["A relative minimum", "The graph bends down at 3, so it is the top of a hill."],
      ["A relative maximum", null],
      ["A point of inflection", "f″(3) is not 0."],
      [
        "Neither a maximum nor a minimum",
        "The test applies, because f′(3) = 0 and f″(3) is not 0.",
      ],
    ],
    "A",
    "The graph is flat at 3 and concave down, so f(3) is a relative maximum.",
    "A negative second derivative corresponds to a maximum. Picture the shape.",
  ),
  question(
    "the-test",
    3,
    "easy",
    "Which facts are enough to conclude that f has a relative minimum at x = 1?",
    [
      ["f′(1) = 0 and f″(1) = 5", null],
      [
        "f′(1) = 5 and f″(1) = 0",
        "Here f is increasing at 1, so 1 is not a critical point.",
      ],
      ["f′(1) = 0 and f″(1) = −5", "These give a relative maximum."],
      ["f(1) = 0 and f″(1) = 5", "You also need f′(1) = 0. A value of f does not help."],
    ],
    "D",
    "The graph is flat at 1 and bends up, so 1 is the bottom of a cup.",
    "The test starts with f′(1) = 0 rather than with f(1) = 0.",
  ),
  question(
    "the-test",
    1,
    "easy",
    "For f(x) = x³ − 27x, what does the Second Derivative Test show at x = 3?",
    [
      ["f has a relative maximum.", "f″(3) = 18 is positive."],
      [
        "f has a point of inflection.",
        "f″(3) = 18 is not 0. The point of inflection is at x = 0.",
      ],
      ["The test is inconclusive.", "f″(3) = 18, so the test gives an answer."],
      ["f has a relative minimum.", null],
    ],
    "A",
    "f′(3) = 3(9) − 27 = 0, and f″(3) = 6(3) = 18 > 0.",
    "Positive means bending up, and the bottom of a cup is a minimum.",
  ),
  question(
    "the-test",
    3,
    "medium",
    "The function g is twice differentiable, g′(2) = 0, and g″(2) = 0. What can be concluded about g at x = 2?",
    [
      [
        "g has a point of inflection.",
        "g(x) = (x − 2)⁴ fits these facts and has no point of inflection.",
      ],
      ["g has neither a maximum nor a minimum.", "g(x) = (x − 2)⁴ has a minimum at 2."],
      ["Nothing without more information", null],
      [
        "g is constant near x = 2.",
        "g(x) = (x − 2)³ fits these facts and is not constant.",
      ],
    ],
    "B",
    "The Second Derivative Test is inconclusive when the second derivative is 0. (x − 2)⁴, −(x − 2)⁴, and (x − 2)³ all fit.",
    "No conclusion from this test does not mean that there is no extremum.",
  ),
  question(
    "the-test",
    2,
    "medium",
    "The table gives values of f′ and f″. At which value of x must f have a relative minimum?",
    [
      ["x = 1", "f″(1) is negative, so this is a relative maximum."],
      ["x = 2", "f′(2) = −3, so 2 is not a critical point."],
      ["x = 3", null],
      ["x = 4", "f″(4) = 0, so the test is inconclusive there."],
    ],
    "D",
    "f′(3) = 0 and f″(3) = 5 > 0.",
    "At x = 4 there might be a minimum, but the table does not prove it.",
    values,
  ),
  question(
    "only-one",
    3,
    "medium",
    "The function f is continuous for all real numbers and has exactly one critical point, at x = 4. If f has a relative minimum at x = 4, what else must be true?",
    [
      ["f has an absolute minimum at x = 4.", null],
      [
        "f has an absolute maximum at some other point.",
        "f could increase without bound, as (x − 4)² does.",
      ],
      ["f(4) = 0", "The minimum value can be any number."],
      ["f″(4) > 0", "f could have a corner at 4, as |x − 4| does, or f″(4) could be 0."],
    ],
    "D",
    "To go below f(4), the graph would have to turn around, which would need another critical point.",
    "With a single critical point, a relative extremum is also absolute.",
  ),
  question(
    "only-one",
    1,
    "medium",
    "What is the minimum value of f(x) = x² + 16/x for x > 0?",
    [
      ["2", "This is where the minimum occurs."],
      ["8", "f(2) = 4 + 8, so add both terms."],
      ["6", "This is f″(2)."],
      ["12", null],
    ],
    "A",
    "f′(x) = 2x − 16/x² = 0 gives x³ = 8, so x = 2. f″(2) = 6 > 0, and it is the only critical point, so the minimum value is f(2) = 4 + 8 = 12.",
    "The question asks for the value of f rather than for x.",
  ),
  question(
    "the-test",
    3,
    "hard",
    "A function y = f(x) satisfies dy/dx = x − 2y, and its graph contains the point (4, 2). What does f have at x = 4?",
    [
      ["A relative maximum", "The second derivative there is positive."],
      ["A relative minimum", null],
      ["Neither, because dy/dx is not 0 there", "At (4, 2), dy/dx = 4 − 2(2) = 0."],
      [
        "Neither, because the second derivative is 0 there",
        "d²y/dx² = 1 − 2(dy/dx) = 1 at this point.",
      ],
    ],
    "A",
    "At (4, 2), dy/dx = 0. Differentiating gives d²y/dx² = 1 − 2(dy/dx) = 1 > 0, so f has a relative minimum.",
    "Differentiate x − 2y with respect to x, and then substitute dy/dx = 0.",
  ),
]);
