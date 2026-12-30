// Eighth math set: every question is read from a graph or a diagram. Every question,
// number, and drawing is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s8");

const axis = (min, max, step = 1, label) => ({
  min,
  max,
  step,
  ...(label ? { label } : {}),
});
const plot = (alt, x, y, rest) => ({ type: "plot", alt, x, y, ...rest });
const shapes = (alt, width, height, rest) => ({
  type: "shapes",
  alt,
  width,
  height,
  ...rest,
});
// Names of points and lines are single letters, set in italics.
const label = (x, y, text) => ({
  at: [x, y],
  text,
  ...(/^[A-Za-z]$/.test(text) ? { italic: true } : {}),
});
const line = (from, to) => ({ from, to });

export const items = [
  // ---------- Lines ----------
  choice("001", "linear-functions", "easy", {
    stem: "The graph of a linear function is shown. What is the slope of the graph?",
    figure: plot(
      "A line that falls from left to right. It passes through (0, 4) and (6, 1).",
      axis(-2, 8),
      axis(-2, 6),
      {
        lines: [
          {
            points: [
              [-2, 5],
              [8, 0],
            ],
          },
        ],
        points: [
          [0, 4],
          [6, 1],
        ],
      },
    ),
    options: [
      ["−1/2", null],
      ["−2", "This divides the change in x by the change in y."],
      ["1/2", "The line falls from left to right, so its slope is negative."],
      ["4", "This is the y-coordinate of the y-intercept."],
    ],
    near: "B",
    explanation:
      "The line passes through (0, 4) and (6, 1), so its slope is (1 − 4)/(6 − 0) = −1/2.",
    values: ["(1 - 4) / (6 - 0)", ["-1 / 2", "-2", "1 / 2", "4"]],
  }),
  typed("002", "linear-systems", "easy", {
    stem: "The graph shows the two lines of a system of linear equations. The solution to the system is (x, y). What is the value of x + y?",
    figure: plot(
      "Two lines. One rises from (−1, −2) through (3, 2). The other falls from (0, 5) through (3, 2) to (5, 0).",
      axis(-2, 7),
      axis(-3, 6),
      {
        lines: [
          {
            points: [
              [-2, -3],
              [7, 6],
            ],
          },
          {
            points: [
              [-1, 6],
              [7, -2],
            ],
          },
        ],
      },
    ),
    acceptedAnswers: ["5"],
    compute: "3 + 2",
    explanation:
      "The solution is the point where the lines cross, (3, 2). Therefore, x + y = 3 + 2 = 5.",
  }),
  choice("003", "linear-equations-two", "medium", {
    stem: "Line m is shown in the xy-plane. Which equation defines line m?",
    figure: plot(
      "A line that rises from left to right. It crosses the x-axis at (−4, 0) and the y-axis at (0, 3).",
      axis(-6, 4),
      axis(-2, 6),
      {
        lines: [
          {
            points: [
              [-6, -1.5],
              [4, 6],
            ],
          },
        ],
        points: [
          [-4, 0],
          [0, 3],
        ],
      },
    ),
    options: [
      ["3x + 4y = 12", "This line crosses the x-axis at (4, 0)."],
      ["4x − 3y = −12", "This line crosses the axes at (−3, 0) and (0, 4)."],
      ["3x − 4y = 12", "This line crosses the axes at (4, 0) and (0, −3)."],
      ["3x − 4y = −12", null],
    ],
    near: "C",
    explanation:
      "Check both intercepts. In 3x − 4y = −12, y = 0 gives x = −4, and x = 0 gives y = 3.",
    verification: {
      kind: "predicate",
      variables: ["a", "b", "c"],
      condition: "a * -4 + b * 0 === c && a * 0 + b * 3 === c",
      choicePoints: { A: [3, 4, 12], B: [4, -3, -12], C: [3, -4, 12], D: [3, -4, -12] },
    },
  }),
  choice("004", "linear-functions", "medium", {
    stem: "The graph shows the amount of water y, in gallons, in a tank x minutes after a drain is opened. Which statement is the best interpretation of the point where the graph meets the x-axis?",
    figure: plot(
      "A line segment that falls from (0, 60) to (12, 0).",
      axis(0, 14, 2, "Time (minutes)"),
      axis(0, 70, 10, "Water (gallons)"),
      {
        lines: [
          {
            points: [
              [0, 60],
              [12, 0],
            ],
          },
        ],
        points: [
          [0, 60],
          [12, 0],
        ],
      },
    ),
    options: [
      [
        "The tank holds 60 gallons when the drain is opened.",
        "This describes the point where the graph meets the y-axis.",
      ],
      [
        "The water drains at a rate of 12 gallons per minute.",
        "The rate is 60/12 = 5 gallons per minute, which is the size of the slope.",
      ],
      ["The tank is empty 12 minutes after the drain is opened.", null],
      [
        "The tank holds 12 gallons when the drain is closed.",
        "At this point the amount of water is 0 gallons, and 12 is a number of minutes.",
      ],
    ],
    near: "D",
    explanation:
      "The graph meets the x-axis at (12, 0). After 12 minutes, there are 0 gallons in the tank.",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y === 0 && y === 60 - 5 * x",
      choicePoints: { A: [0, 60], B: [1, 12], C: [12, 0], D: [0, 12] },
    },
  }),

  // ---------- Curves ----------
  choice("005", "nonlinear-functions", "easy", {
    stem: "The graph of the quadratic function f is shown, and f(0) = 1. For what other value of x does f(x) = 1?",
    figure: plot(
      "A parabola that opens up. Its lowest point is (2, −3), and it crosses the y-axis at (0, 1).",
      axis(-2, 6),
      axis(-4, 6),
      {
        curves: [{ from: -1, to: 5, expression: "(x - 2) ** 2 - 3" }],
        points: [[2, -3]],
      },
    ),
    options: [
      ["2", "This is the value of x at the lowest point of the graph, where f(x) = −3."],
      ["4", null],
      ["−3", "This is the minimum value of f(x) rather than a value of x with f(x) = 1."],
      ["5", "The graph is at a height of 6 when x = 5."],
    ],
    near: "A",
    explanation:
      "The graph is symmetric about the vertical line through its vertex, x = 2. The point (0, 1) is 2 units to the left of this line, so the matching point is 2 units to the right, at x = 4.",
    values: ["2 + (2 - 0)", ["2", "4", "-3", "5"]],
  }),
  choice("006", "nonlinear-functions", "medium", {
    stem: "Which equation defines the quadratic function f shown in the graph?",
    figure: plot(
      "A parabola that opens up. It crosses the x-axis at (−1, 0) and (5, 0) and the y-axis at (0, −5). Its lowest point is (2, −9).",
      axis(-3, 7),
      axis(-10, 8, 2),
      {
        curves: [{ from: -2, to: 6, expression: "(x + 1) * (x - 5)" }],
        points: [
          [-1, 0],
          [5, 0],
          [0, -5],
        ],
      },
    ),
    options: [
      ["f(x) = (x − 1)(x + 5)", "The zeros of this function are 1 and −5."],
      ["f(x) = (x − 2)² + 9", "The lowest point of this graph is (2, 9)."],
      ["f(x) = (x + 1)(x − 5)", null],
      ["f(x) = −(x + 1)(x − 5)", "This parabola opens down."],
    ],
    near: "A",
    explanation:
      "The graph crosses the x-axis at −1 and 5, so x + 1 and x − 5 are factors. It opens up, and f(0) = (1)(−5) = −5 matches the graph.",
    verification: {
      kind: "expression",
      compute: "x * x - 4 * x - 5",
      choiceExpressions: {
        A: "(x - 1) * (x + 5)",
        B: "(x - 2) ** 2 + 9",
        C: "(x + 1) * (x - 5)",
        D: "-(x + 1) * (x - 5)",
      },
      variables: ["x"],
    },
  }),
  typed("007", "nonlinear-functions", "hard", {
    stem: "The graph of y = f(x) + 5 is shown, where f is an exponential function. What is the value of f(0)?",
    figure: plot(
      "A curve that falls from left to right and levels off just above y = 5. It crosses the y-axis at (0, 8).",
      axis(-2, 8),
      axis(0, 14, 1),
      {
        curves: [{ from: -1.4, to: 8, expression: "3 * (1 / 2) ** x + 5" }],
        points: [[0, 8]],
      },
    ),
    acceptedAnswers: ["3"],
    compute: "8 - 5",
    explanation: "The graph passes through (0, 8), so f(0) + 5 = 8 and f(0) = 3.",
  }),
  typed("008", "nonlinear-equations", "medium", {
    stem: "The graph shows a system of one linear equation and one quadratic equation. One solution (x, y) has a positive value of x. What is the value of y in this solution?",
    figure: plot(
      "A parabola that opens up with lowest point (0, −4), and a line that rises from left to right. They cross at (−2, 0) and (3, 5).",
      axis(-4, 5),
      axis(-5, 8),
      {
        curves: [{ from: -3.4, to: 3.4, expression: "x * x - 4" }],
        lines: [
          {
            points: [
              [-4, -2],
              [5, 7],
            ],
          },
        ],
      },
    ),
    acceptedAnswers: ["5"],
    compute: "3 * 3 - 4",
    explanation:
      "The solutions are the points where the graphs cross, (−2, 0) and (3, 5). The one with a positive value of x is (3, 5), so y = 5.",
  }),
  choice("009", "nonlinear-equations", "hard", {
    stem: "The graph of y = f(x) is shown. For how many values of x does f(x) = 2?",
    figure: plot(
      "A curve that rises from the lower left to a peak at (−1, 2), falls through (0, 0) to a low point at (1, −2), and rises through (2, 2) to the upper right.",
      axis(-3, 3),
      axis(-5, 5),
      {
        curves: [{ from: -2.25, to: 2.25, expression: "x ** 3 - 3 * x" }],
        points: [
          [-1, 2],
          [1, -2],
        ],
      },
    ),
    options: [
      ["One", "The line y = 2 also touches the graph at its peak."],
      ["Three", "This is the number of values for which f(x) = 0."],
      ["Four", "A horizontal line meets this graph in at most three points."],
      ["Two", null],
    ],
    near: "A",
    explanation:
      "Imagine the horizontal line y = 2. It touches the graph at the peak (−1, 2) and crosses it at (2, 2), so there are two values of x.",
    // f(x) − 2 = (x + 1)²(x − 2) at every x, so exactly two inputs give 2.
    verification: {
      kind: "predicate",
      variables: ["n"],
      condition:
        "n === 2 && 3 ** 3 - 3 * 3 - 2 === (3 + 1) ** 2 * (3 - 2) && 0 - 2 === 1 * (0 - 2)",
      choicePoints: { A: [1], B: [3], C: [4], D: [2] },
    },
  }),

  // ---------- Data ----------
  choice("010", "percentages", "medium", {
    stem: "The bar graph shows the number of bicycles that a shop sold in each of four months. By what percent did sales increase from March to April?",
    figure: {
      type: "bars",
      alt: "Bar graph of bicycles sold: January 40, February 50, March 45, and April 63.",
      y: axis(0, 70, 10, "Bicycles sold"),
      categories: ["Jan (40)", "Feb (50)", "Mar (45)", "Apr (63)"],
      series: [{ name: "Bicycles", values: [40, 50, 45, 63] }],
    },
    options: [
      ["18%", "This is the increase in the number of bicycles, 63 − 45."],
      ["40%", null],
      ["140%", "April’s sales were 140% of March’s, so the increase was 40%."],
      [
        "About 29%",
        "This divides the increase by April’s sales rather than by March’s, the starting amount.",
      ],
    ],
    near: "D",
    explanation: "The increase is 63 − 45 = 18, and 18/45 = 0.40, or 40%.",
    values: ["((63 - 45) / 45) * 100", ["18", "40", "140", "28.57"]],
  }),
  typed("011", "probability", "medium", {
    stem: "The bar graph shows the number of ninth-grade and tenth-grade students in three clubs. If one student in the robotics club is selected at random, what is the probability that the student is in tenth grade?",
    figure: {
      type: "bars",
      alt: "Bar graph with two bars for each club. Art: 12 in ninth grade and 8 in tenth. Robotics: 10 in ninth grade and 15 in tenth. Chess: 6 in ninth grade and 9 in tenth.",
      y: axis(0, 16, 1, "Students"),
      categories: ["Art", "Robotics", "Chess"],
      series: [
        { name: "Ninth grade", values: [12, 10, 6] },
        { name: "Tenth grade", values: [8, 15, 9] },
      ],
    },
    acceptedAnswers: ["0.6", ".6", "3/5"],
    compute: "R(15, 25)",
    explanation:
      "The robotics club has 10 + 15 = 25 students, and 15 of them are in tenth grade. The probability is 15/25 = 3/5.",
  }),

  // ---------- Angles and triangles ----------
  typed("012", "lines-angles-triangles", "easy", {
    stem: "In the figure, lines k and m are parallel, and line t crosses both. What is the value of x?",
    figure: shapes(
      "Two parallel horizontal lines, k above m, crossed by a slanted line t that rises to the right. Below line k and to the right of t, the angle is 118°. Above line m and to the right of t, the angle is x°.",
      12,
      8,
      {
        segments: [
          line([0.5, 6], [11.5, 6]),
          line([0.5, 2], [11.5, 2]),
          line([3.4, 0.2], [7.7, 7.8]),
        ],
        labels: [
          label(0.4, 6.5, "k"),
          label(0.4, 2.5, "m"),
          label(8.1, 7.6, "t"),
          label(7.5, 5.4, "118°"),
          label(5.5, 2.5, "x°"),
        ],
        note: "Figure not drawn to scale.",
      },
    ),
    acceptedAnswers: ["62"],
    compute: "180 - 118",
    explanation:
      "The two angles are between the parallel lines and on the same side of t, so they add to 180°. x = 180 − 118 = 62.",
  }),
  typed("013", "lines-angles-triangles", "medium", {
    stem: "In the figure, segments AE and BD cross at C, and AB is parallel to DE. If AB = 8, AC = 6, and CE = 9, what is the length of DE?",
    figure: shapes(
      "Two triangles that share the vertex C, like a bow tie. Triangle ABC is on the left with side AB marked 8 and side AC marked 6. Triangle EDC is on the right with side CE marked 9.",
      14,
      9,
      {
        polygons: [
          {
            points: [
              [0.8, 7],
              [0.8, 1.8],
              [5.6, 4.6],
            ],
          },
          {
            points: [
              [12.8, 0.9],
              [12.8, 8.7],
              [5.6, 4.6],
            ],
          },
        ],
        labels: [
          label(0.3, 7.5, "A"),
          label(0.3, 1.3, "B"),
          label(5.7, 5.5, "C"),
          label(13.3, 8.9, "D"),
          label(13.3, 0.6, "E"),
          label(0.2, 4.4, "8"),
          label(3.4, 6.5, "6"),
          label(9, 2.1, "9"),
        ],
        note: "Figure not drawn to scale.",
      },
    ),
    acceptedAnswers: ["12"],
    compute: "8 * (9 / 6)",
    explanation:
      "AB is parallel to DE, so angle A equals angle E, and the angles at C are vertical angles. The triangles are similar, with DE/AB = CE/AC = 9/6, so DE = 8(1.5) = 12.",
  }),
  typed("014", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, point D is on side AC and BD = BC. Angle C measures 70°, and angle ABD measures 25°. What is the measure of angle A, in degrees?",
    figure: shapes(
      "Triangle ABC with B at the top. A segment from B meets side AC at D. Angle C is marked 70°, and the angle between BA and BD is marked 25°.",
      12,
      8,
      {
        polygons: [
          {
            points: [
              [1, 1],
              [10.6, 1],
              [8.2, 7],
            ],
          },
        ],
        segments: [line([8.2, 7], [5.8, 1])],
        labels: [
          label(0.5, 0.9, "A"),
          label(11.1, 0.9, "C"),
          label(8.2, 7.6, "B"),
          label(5.8, 0.3, "D"),
          label(9.6, 1.6, "70°"),
          label(6.7, 5, "25°"),
        ],
        note: "Figure not drawn to scale.",
      },
    ),
    acceptedAnswers: ["45"],
    compute: "70 - 25",
    explanation:
      "Since BD = BC, angle BDC is also 70°. It is an exterior angle of triangle ABD, so it equals the sum of angles A and ABD. A = 70 − 25 = 45.",
  }),

  // ---------- Right triangles ----------
  choice("015", "right-triangles-trig", "easy", {
    stem: "In the right triangle shown, what is the value of sin A?",
    figure: shapes(
      "Right triangle ABC with the right angle at C. Side AC is 15, side BC is 8, and the hypotenuse AB is 17.",
      17,
      10,
      {
        polygons: [
          {
            points: [
              [1, 1],
              [16, 1],
              [16, 9],
            ],
          },
        ],
        rightAngles: [
          {
            at: [16, 1],
            toward: [
              [1, 1],
              [16, 9],
            ],
          },
        ],
        labels: [
          label(0.4, 0.8, "A"),
          label(16.6, 0.6, "C"),
          label(16.6, 9.4, "B"),
          label(8.5, 0.2, "15"),
          label(16.8, 5, "8"),
          label(7.6, 5.7, "17"),
        ],
      },
    ),
    options: [
      ["15/17", "This is cos A, the side next to A divided by the hypotenuse."],
      ["8/15", "This is tan A."],
      ["17/8", "This inverts the ratio."],
      ["8/17", null],
    ],
    near: "A",
    explanation:
      "The sine of an angle is the opposite side divided by the hypotenuse. The side opposite A is 8, so sin A = 8/17.",
    values: ["8 / Math.sqrt(15 * 15 + 8 * 8)", ["15 / 17", "8 / 15", "17 / 8", "8 / 17"]],
  }),
  typed("016", "right-triangles-trig", "hard", {
    stem: "In the figure, angle ABC is a right angle, and BD is perpendicular to AC. If AB = 15 and BC = 20, what is the length of BD?",
    figure: shapes(
      "Right triangle ABC with the right angle at B, at the top. The long side AC is at the bottom. A segment from B meets AC at a right angle at D. AB is 15, and BC is 20.",
      27,
      15,
      {
        polygons: [
          {
            points: [
              [1, 1],
              [26, 1],
              [10, 13],
            ],
          },
        ],
        segments: [line([10, 13], [10, 1])],
        rightAngles: [
          {
            at: [10, 1],
            toward: [
              [26, 1],
              [10, 13],
            ],
          },
          {
            at: [10, 13],
            toward: [
              [1, 1],
              [26, 1],
            ],
          },
        ],
        labels: [
          label(0.2, 0.6, "A"),
          label(26.8, 0.6, "C"),
          label(10, 14.3, "B"),
          label(10, -0.3, "D"),
          label(4.3, 7.6, "15"),
          label(19.3, 7.6, "20"),
        ],
      },
    ),
    acceptedAnswers: ["12"],
    compute: "(15 * 20) / Math.sqrt(15 * 15 + 20 * 20)",
    explanation:
      "AC = √(15² + 20²) = 25. The area of triangle ABC is (1/2)(15)(20) = 150, and it is also (1/2)(25)(BD). Therefore, BD = 300/25 = 12.",
  }),

  // ---------- Circles ----------
  typed("017", "circles", "medium", {
    stem: "Points A, B, and C are on the circle with center O. The measure of angle ABC is 35°. What is the measure of angle AOC, in degrees?",
    figure: shapes(
      "A circle with center O. Points A and C are on the lower part of the circle, and point B is at the top. Segments join B to A and C and join O to A and C. The angle at B is marked 35°.",
      12,
      12,
      {
        circles: [{ center: [6, 6], r: 5 }],
        segments: [
          line([6, 11], [3.13, 1.9]),
          line([6, 11], [8.87, 1.9]),
          line([6, 6], [3.13, 1.9]),
          line([6, 6], [8.87, 1.9]),
        ],
        points: [[6, 6]],
        labels: [
          label(6, 11.7, "B"),
          label(2.6, 1.3, "A"),
          label(9.4, 1.3, "C"),
          label(6.7, 6.4, "O"),
          label(6, 8.6, "35°"),
        ],
      },
    ),
    acceptedAnswers: ["70"],
    compute: "2 * 35",
    explanation:
      "Angle ABC is an inscribed angle, and angle AOC is the central angle for the same arc. A central angle is twice the inscribed angle, so it measures 70°.",
  }),
  typed("018", "circles", "medium", {
    stem: "In the figure, line PT is tangent to the circle with center O at point T. The radius of the circle is 5, and OP = 13. What is the length of PT?",
    figure: shapes(
      "A circle with center O and radius OT marked 5. A segment from T goes to a point P outside the circle, and segment OP is marked 13.",
      19,
      11,
      {
        circles: [{ center: [5.5, 5.5], r: 5 }],
        segments: [
          line([5.5, 5.5], [7.42, 10.12]),
          line([7.42, 10.12], [18.5, 5.5]),
          line([5.5, 5.5], [18.5, 5.5]),
        ],
        points: [
          [5.5, 5.5],
          [7.42, 10.12],
        ],
        labels: [
          label(4.9, 5.2, "O"),
          label(7.8, 10.8, "T"),
          label(18.7, 6.2, "P"),
          label(5.9, 8.1, "5"),
          label(13, 4.8, "13"),
        ],
      },
    ),
    acceptedAnswers: ["12"],
    compute: "Math.sqrt(13 * 13 - 5 * 5)",
    explanation:
      "A tangent line is perpendicular to the radius at the point where it touches the circle, so triangle OTP has a right angle at T. PT = √(13² − 5²) = √144 = 12.",
  }),
  choice("019", "circles", "hard", {
    stem: "A square is inscribed in a circle with radius 6, as shown. What is the area of the region that is inside the circle and outside the square?",
    figure: shapes(
      "A circle with a square inside it. All four corners of the square are on the circle. A dashed segment from the center to a corner is marked 6.",
      12,
      12,
      {
        circles: [{ center: [6, 6], r: 5.6 }],
        polygons: [
          {
            points: [
              [2.04, 2.04],
              [9.96, 2.04],
              [9.96, 9.96],
              [2.04, 9.96],
            ],
          },
        ],
        segments: [{ from: [6, 6], to: [9.96, 9.96], dashed: true }],
        points: [[6, 6]],
        labels: [label(7.5, 8.3, "6")],
      },
    ),
    options: [
      [
        "36π − 36",
        "This uses 6 as the side of the square, but 6 is half of its diagonal.",
      ],
      ["36π − 72", null],
      ["36π − 144", "This uses the diameter, 12, as the side of the square."],
      ["12π − 72", "This uses the circumference in place of the area of the circle."],
    ],
    near: "A",
    explanation:
      "The diagonal of the square is a diameter, 12, so its side is 12/√2 and its area is 144/2 = 72. The area of the circle is 36π, so the region has area 36π − 72.",
    values: [
      "Math.PI * 6 * 6 - (12 * 12) / 2",
      [
        "36 * Math.PI - 36",
        "36 * Math.PI - 72",
        "36 * Math.PI - 144",
        "12 * Math.PI - 72",
      ],
    ],
  }),

  // ---------- Area ----------
  choice("020", "area-volume", "medium", {
    stem: "The figure shows a rectangle that is 14 units long and 8 units wide. A circle touches the top and the bottom of the rectangle. What is the area of the part of the rectangle that is outside the circle?",
    figure: shapes(
      "A rectangle that is 14 units long and 8 units high, with a circle inside that touches its top and bottom sides.",
      14,
      8,
      {
        polygons: [
          {
            points: [
              [0, 0],
              [14, 0],
              [14, 8],
              [0, 8],
            ],
          },
        ],
        circles: [{ center: [7, 4], r: 4 }],
        labels: [label(7, -0.6, "14"), label(14.7, 4, "8")],
      },
    ),
    options: [
      ["112 − 64π", "This uses the diameter, 8, as the radius."],
      ["112 − 8π", "This uses the circumference rather than the area of the circle."],
      ["44 − 16π", "This uses the perimeter of the rectangle rather than its area."],
      ["112 − 16π", null],
    ],
    near: "A",
    explanation:
      "The area of the rectangle is 14 × 8 = 112. The diameter of the circle is 8, so its radius is 4 and its area is 16π. The part outside the circle has area 112 − 16π.",
    values: [
      "14 * 8 - Math.PI * 4 * 4",
      [
        "112 - 64 * Math.PI",
        "112 - 8 * Math.PI",
        "44 - 16 * Math.PI",
        "112 - 16 * Math.PI",
      ],
    ],
  }),
  typed("021", "area-volume", "hard", {
    stem: "In trapezoid ABCD, angles A and D are right angles. AB = 8, DC = 14, and BC = 10. What is the area of the trapezoid?",
    figure: shapes(
      "Trapezoid ABCD with the short side AB, marked 8, at the top and the long side DC, marked 14, at the bottom. The left side AD meets both at right angles. The slanted right side BC is marked 10.",
      14,
      8,
      {
        polygons: [
          {
            points: [
              [0, 0],
              [14, 0],
              [8, 8],
              [0, 8],
            ],
          },
        ],
        rightAngles: [
          {
            at: [0, 0],
            toward: [
              [14, 0],
              [0, 8],
            ],
          },
          {
            at: [0, 8],
            toward: [
              [8, 8],
              [0, 0],
            ],
          },
        ],
        labels: [
          label(-0.6, 8.4, "A"),
          label(8.4, 8.5, "B"),
          label(14.6, -0.3, "C"),
          label(-0.6, -0.3, "D"),
          label(4, 8.6, "8"),
          label(7, -0.6, "14"),
          label(11.9, 4.4, "10"),
        ],
      },
    ),
    acceptedAnswers: ["88"],
    compute: "((8 + 14) / 2) * Math.sqrt(10 * 10 - (14 - 8) ** 2)",
    explanation:
      "A line from B straight down to DC makes a right triangle with a base of 14 − 8 = 6 and a hypotenuse of 10, so the height is 8. The area is (8 + 14)/2 × 8 = 88.",
  }),
];
