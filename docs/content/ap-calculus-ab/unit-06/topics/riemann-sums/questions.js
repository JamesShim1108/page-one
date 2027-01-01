import { bank as build, question, stimulus, table } from "../../../kit.js";

const values = stimulus(
  table(
    "Selected values of a function f",
    ["x", "0", "3", "5", "9"],
    [["f(x)", "2", "4", "8", "10"]],
  ),
);
const equal = stimulus(
  table(
    "Selected values of a function g",
    ["x", "0", "2", "4", "6", "8"],
    [["g(x)", "1", "5", "6", "4", "3"]],
  ),
);

export const bank = build("6.2", [
  question(
    "rectangles",
    1,
    "easy",
    "What is the left Riemann sum for f(x) = x² + 1 on [0, 6] with three subintervals of equal width?",
    [
      ["23", "This adds the heights 1, 5, and 17 but forgets the width of 2."],
      ["118", "This is the right sum, 2(5 + 17 + 37)."],
      ["46", null],
      ["78", "This is the exact area, which a left sum does not reach here."],
    ],
    "A",
    "Each width is 2. The heights are f(0) = 1, f(2) = 5, and f(4) = 17, so the sum is 2(1 + 5 + 17) = 46.",
    "Every height must be multiplied by the width.",
  ),
  question(
    "too-big-or-small",
    3,
    "easy",
    "A function f is increasing on [a, b]. Which sum must be less than the area under the graph of f on [a, b]?",
    [
      ["A left Riemann sum", null],
      ["A right Riemann sum", "The right end is the highest point of each strip."],
      ["A trapezoidal sum", "That depends on concavity, which is not given."],
      ["A midpoint sum", "This also depends on which way the graph bends."],
    ],
    "B",
    "On an increasing function, the left end of each subinterval gives the smallest height.",
    "Picture one strip of a rising graph. The left edge is the short one.",
  ),
  question(
    "rectangles",
    1,
    "medium",
    "Use the table. What is the right Riemann sum for f on [0, 9] with the three subintervals shown?",
    [
      ["46", "This is the left sum, 3 · 2 + 2 · 4 + 4 · 8."],
      ["66", "This uses a width of 3 for every subinterval."],
      ["22", "This adds the heights without any widths."],
      ["68", null],
    ],
    "B",
    "The widths are 3, 2, and 4, and the right heights are 4, 8, and 10. The sum is 12 + 16 + 40 = 68.",
    "The x-values are not evenly spaced, so find each width by subtracting.",
    values,
  ),
  question(
    "trapezoids",
    1,
    "medium",
    "Use the table. What is the trapezoidal sum for f on [0, 9] with the three subintervals shown?",
    [
      ["114", "This omits the factor of 1/2."],
      ["57", null],
      ["54", "This uses a width of 3 for every subinterval."],
      ["68", "This is the right Riemann sum."],
    ],
    "A",
    "The areas are (1/2)(3)(2 + 4) = 9, (1/2)(2)(4 + 8) = 12, and (1/2)(4)(8 + 10) = 36, for a total of 57.",
    "A trapezoid’s height is the average of two values, so the 1/2 is needed.",
    values,
  ),
  question(
    "rectangles",
    1,
    "medium",
    "Use the table. What is the midpoint sum for g on [0, 8] with two subintervals of equal width?",
    [
      ["36", null],
      ["18", "Each subinterval is 4 wide, and this uses a width of 2."],
      ["28", "This is the left sum with two subintervals, 4(1 + 6)."],
      ["24", "This multiplies the single value g(4) = 6 by 4."],
    ],
    "B",
    "The subintervals are [0, 4] and [4, 8], with midpoints 2 and 6. The sum is 4(g(2) + g(6)) = 4(5 + 4) = 36.",
    "The table is 2 apart, but two subintervals of [0, 8] are each 4 wide.",
    equal,
  ),
  question(
    "too-big-or-small",
    3,
    "medium",
    "The graph of f is concave down on [1, 7]. Which of the following statements about a trapezoidal sum for f on [1, 7] is true?",
    [
      [
        "It is too large, because f is increasing.",
        "Concave down does not mean increasing, and trapezoids depend on the bend.",
      ],
      [
        "It is too large, because the trapezoids lie above the graph.",
        "That occurs when the graph is concave up.",
      ],
      ["It is too small, because the tops of the trapezoids lie below the graph.", null],
      [
        "It is exact, because the trapezoids touch the graph at both ends.",
        "They touch at the ends, but the graph curves away from the line between them.",
      ],
    ],
    "B",
    "A segment that joins two points on a concave down graph remains under the graph, so each trapezoid misses some area.",
    "Sketch an arch and join two of its points. The line is under the arch.",
  ),
  question(
    "trapezoids",
    1,
    "hard",
    "For a function f on [0, 10], the left Riemann sum with five equal subintervals is 34. If f(0) = 3 and f(10) = 9, what is the right Riemann sum with the same subintervals?",
    [
      ["40", "This adds 9 − 3 = 6 but forgets the width of 2."],
      ["52", "This adds 2 · 9 but never takes away 2 · 3."],
      ["22", "This subtracts 12, as if f were lower at the right end."],
      ["46", null],
    ],
    "A",
    "The two sums share every height except f(0) and f(10). Each width is 2, so the right sum is 34 − 2 · 3 + 2 · 9 = 46.",
    "Every height, including the two that change, is multiplied by the width.",
  ),
  question(
    "too-big-or-small",
    3,
    "hard",
    "On [2, 8], f is positive, decreasing, and concave up. Let L, R, and T be the left, right, and trapezoidal sums with four equal subintervals, and let A be the exact area. Which order is correct?",
    [
      [
        "L < A < T < R",
        "This is the order for an increasing function that is concave up.",
      ],
      ["R < A < T < L", null],
      [
        "R < T < A < L",
        "Concave up puts the trapezoids above the graph, so T is more than A.",
      ],
      ["L < T < A < R", "f is decreasing, so L is the largest of the four."],
    ],
    "C",
    "Because f is decreasing, R is less than A and L is greater. Because f is concave up, T is greater than A. T is the average of L and R, so it is less than L.",
    "Settle L and R first, and then use concavity to decide which side of A holds T.",
  ),
]);
