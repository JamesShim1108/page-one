// Thirteenth math set: one or two more for every skill, many of them with a step that the
// question does not name. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s13");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Algebra ----------
  typed("001", "linear-equations-one", "medium", {
    stem: "If x/5 = 12, what is the value of x/3?",
    acceptedAnswers: ["20"],
    compute: "12 * 5 / 3",
    explanation: "Multiply by 5 to obtain x = 60. Then x/3 = 20.",
  }),
  typed("002", "linear-equations-one", "hard", {
    stem: "2(ax − 3) + 4x = 10x + 5\n\nIn the given equation, a is a constant. The equation has no solution. What is the value of a?",
    acceptedAnswers: ["3"],
    compute: "(10 - 4) / 2",
    explanation:
      "The left side is (2a + 4)x − 6. There is no solution when the x-terms match and the constants do not, so 2a + 4 = 10 and a = 3.",
  }),
  typed("003", "linear-equations-two", "hard", {
    stem: "In the xy-plane, a line passes through the points (−2, 7) and (4, −5). The point (k, 3k) also lies on the line. What is the value of k?",
    acceptedAnswers: ["3/5", ".6", "0.6"],
    compute: "R(3, 5)",
    explanation:
      "The slope is (−5 − 7)/(4 + 2) = −2, and the line is y = −2x + 3. Then 3k = −2k + 3, so 5k = 3 and k = 3/5.",
  }),
  choice("004", "linear-equations-two", "medium", {
    stem: "The table shows three values of x and their corresponding values of y. Which equation could represent the relationship?",
    table: {
      title: "Values of x and y",
      columns: ["x", "y"],
      rows: [
        ["−3", "10"],
        ["0", "4"],
        ["5", "−6"],
      ],
      data: "illustrative",
    },
    options: [
      ["2x + y = 4", null],
      ["y = 2x + 4", "At x = 5, this gives 14 rather than −6."],

      ["x + 2y = 8", "At x = −3, this gives 5.5 rather than 10."],
      ["2x − y = −4", "This is the same as y = 2x + 4, with a slope of the wrong sign."],
    ],
    near: "B",
    // (m, b): slope and y-intercept of each equation.
    verification: {
      kind: "predicate",
      variables: ["m", "b"],
      condition: "m * -3 + b === 10 && b === 4 && m * 5 + b === -6",
      choicePoints: { A: [-2, 4], B: [2, 4], C: [-0.5, 4], D: [2, 4] },
    },
    explanation:
      "The slope is (4 − 10)/(0 + 3) = −2, and y is 4 when x is 0. Therefore, y = −2x + 4, which is the same as 2x + y = 4.",
  }),
  typed("005", "linear-functions", "medium", {
    stem: "The function C(f) = (5/9)(f − 32) gives the temperature in degrees Celsius that is equal to f degrees Fahrenheit. A temperature rises by 27 degrees Fahrenheit. By how many degrees Celsius does it rise?",
    acceptedAnswers: ["15"],
    compute: "27 * 5 / 9",
    explanation:
      "The slope is 5/9, so each rise of 1 degree Fahrenheit is a rise of 5/9 degree Celsius. For 27 degrees, the rise is (5/9)(27) = 15. The 32 does not matter for a change.",
  }),
  typed("006", "linear-functions", "hard", {
    stem: "For the linear function f, f(2) + f(8) = 30. What is the value of f(5)?",
    acceptedAnswers: ["15"],
    compute: "30 / 2",
    explanation:
      "5 is halfway between 2 and 8. For a linear function, f(5) is then halfway between f(2) and f(8), which is their sum divided by 2, or 15.",
  }),
  typed("007", "linear-systems", "hard", {
    stem: "2x + 3y = a\n4x + by = 22\n\nIn the given system of equations, a and b are constants. The system has infinitely many solutions. What is the value of a + b?",
    acceptedAnswers: ["17"],
    compute: "22 / 2 + 3 * 2",
    explanation:
      "The second equation must be 2 times the first. Therefore, b = 2(3) = 6 and 2a = 22, or a = 11. The sum is 17.",
  }),
  typed("008", "linear-systems", "medium", {
    stem: "A parking lot holds only cars and motorcycles. There are 34 vehicles, and together they have 112 wheels. Each car has 4 wheels, and each motorcycle has 2. How many motorcycles are in the lot?",
    acceptedAnswers: ["12"],
    compute: "(4 * 34 - 112) / 2",
    explanation:
      "If all 34 were cars, there would be 136 wheels. That is 24 too many, and each motorcycle takes away 2, so there are 12 motorcycles.",
  }),
  typed("009", "linear-inequalities", "hard", {
    stem: "How many integer values of x satisfy the inequality 3 < 9 − 2x ≤ 15?",
    acceptedAnswers: ["6"],
    compute: "2 - -3 + 1",
    explanation:
      "Subtract 9 to obtain −6 < −2x ≤ 6. Dividing by −2 reverses the signs: 3 > x ≥ −3. The integers are −3, −2, −1, 0, 1, and 2.",
  }),
  choice("010", "linear-inequalities", "medium", {
    stem: "The graph of y = −x + 4 is shown in the xy-plane. The solutions to y < −x + 4 are all of the points on one side of this line. Which point is a solution to the inequality?",
    figure: {
      type: "plot",
      alt: "The line y = −x + 4, which passes through (0, 4) and (4, 0).",
      x: axis(-2, 7, 1, "x"),
      y: axis(-2, 7, 1, "y"),
      lines: [
        {
          points: [
            [-2, 6],
            [6, -2],
          ],
        },
      ],
    },
    options: [
      ["(1, 1)", null],
      ["(5, 1)", "Here −x + 4 = −1, and 1 is not less than −1."],
      [
        "(1, 3)",
        "This point is on the line, and the inequality does not include the line.",
      ],
      ["(3, 3)", "Here −x + 4 = 1, and 3 is not less than 1."],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y < -x + 4",
      choicePoints: { A: [1, 1], B: [5, 1], C: [1, 3], D: [3, 3] },
    },
    explanation:
      "For (1, 1), −x + 4 = 3, and 1 is less than 3. The point is below the line.",
  }),

  // ---------- Data and proportion ----------
  typed("011", "ratios-rates", "medium", {
    stem: "A rope that is 144 inches long is cut into three pieces. The lengths of the pieces are in the ratio 2 to 3 to 7. What is the length, in feet, of the longest piece? (1 foot = 12 inches)",
    acceptedAnswers: ["7"],
    compute: "144 / 12 * 7 / 12",
    explanation:
      "There are 2 + 3 + 7 = 12 parts, so each part is 12 inches, or 1 foot. The longest piece is 7 parts, or 7 feet.",
  }),
  typed("012", "ratios-rates", "hard", {
    stem: "A truck drives 120 miles to a warehouse at 40 miles per hour and returns by the same road at 60 miles per hour. What is the average speed, in miles per hour, for the whole trip?",
    acceptedAnswers: ["48"],
    compute: "240 / (120 / 40 + 120 / 60)",
    explanation:
      "The trip out takes 3 hours, and the trip back takes 2. The average speed is the total distance divided by the total time: 240/5 = 48. It is not 50, because the truck spends more time at the lower speed.",
  }),
  typed("013", "percentages", "hard", {
    stem: "At a school of 400 students, 45% are juniors. Of the juniors, 30% take chemistry, and of the other students, 20% take chemistry. How many students at the school take chemistry?",
    acceptedAnswers: ["98"],
    compute: "400 * 45 / 100 * 30 / 100 + 400 * 55 / 100 * 20 / 100",
    explanation:
      "There are 0.45(400) = 180 juniors and 220 other students. The number who take chemistry is 0.30(180) + 0.20(220) = 54 + 44 = 98.",
  }),
  choice("014", "percentages", "medium", {
    stem: "The number of members of a club rose from 64 to 80. By what percent did the number rise?",
    options: [
      ["16%", "This is the number of new members rather than the percent."],
      ["20%", "This compares the 16 new members with 80, the number at the end."],
      ["25%", null],
      ["125%", "This compares the new number, not the rise, with the old one."],
    ],
    near: "B",
    values: ["100 * (80 - 64) / 64", ["16", "20", "25", "125"]],
    explanation: "The rise is 16, and 16/64 = 0.25, or 25% of the starting number.",
  }),
  typed("015", "two-variable-data", "medium", {
    stem: "The scatterplot shows the number of weeks since a pond was cleaned and the number of water lilies in it, along with a line of best fit. According to the line of best fit, by how many lilies does the number increase each week?",
    figure: {
      type: "plot",
      alt: "Scatterplot of lilies against weeks, with a line of best fit that passes through (0, 10) and (10, 50). The points are (1, 12), (2, 21), (4, 24), (5, 32), (7, 36), (8, 45), and (10, 48).",
      x: axis(0, 10, 2, "Weeks"),
      y: axis(0, 60, 10, "Lilies"),
      points: [
        [1, 12],
        [2, 21],
        [4, 24],
        [5, 32],
        [7, 36],
        [8, 45],
        [10, 48],
      ],
      lines: [
        {
          points: [
            [0, 10],
            [10, 50],
          ],
        },
      ],
    },
    acceptedAnswers: ["4"],
    compute: "(50 - 10) / 10",
    explanation:
      "The line passes through (0, 10) and (10, 50), so its slope is (50 − 10)/10 = 4 lilies per week.",
  }),
  choice("016", "one-variable-data", "hard", {
    stem: "Data set P is 3, 5, 8, 12, 12. The number 8 is added to data set P to make data set Q. Which measure is different for the two data sets?",
    options: [
      ["The mean", "It is 40/5 = 8 for P and 48/6 = 8 for Q."],
      ["The median", "It is 8 for P and (8 + 8)/2 = 8 for Q."],
      ["The range", "It is 12 − 3 = 9 for both."],
      ["The standard deviation", null],
    ],
    near: "A",
    // d: how much the measure changes. The standard deviation goes from √(66/5) to √(66/6).
    verification: {
      kind: "predicate",
      variables: ["d"],
      condition: "d !== 0",
      choicePoints: { A: [0], B: [0], C: [0], D: [-0.3] },
    },
    explanation:
      "The new number is equal to the mean, so it adds a value with no distance from the center. The typical distance from the mean becomes smaller, and so does the standard deviation.",
  }),
  typed("017", "probability", "hard", {
    stem: "Each of the 150 people at a meeting is a teacher or a parent, and some are both. There are 90 teachers and 84 parents. If one of the teachers is selected at random, what is the probability that he or she is also a parent?",
    acceptedAnswers: ["4/15", "0.266", "0.267", ".2666", ".2667"],
    compute: "R(90 + 84 - 150, 90)",
    explanation:
      "90 + 84 = 174 counts the people who are both twice, so 174 − 150 = 24 people are both. Of the 90 teachers, 24 are parents, and 24/90 = 4/15.",
  }),
  choice("018", "inference", "easy", {
    stem: "Based on a random sample of customers, the mean time that all customers spend in a store is estimated to be 12.4 minutes, with a margin of error of 1.1 minutes. Which is a plausible value of the mean time, in minutes, for all customers?",
    options: [
      ["11.1", "This is below 12.4 − 1.1 = 11.3."],
      ["13.2", null],
      ["13.9", "This is above 12.4 + 1.1 = 13.5."],
      ["14.6", "This adds the margin of error twice."],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["m"],
      condition: "m >= 11.3 && m <= 13.5",
      choicePoints: { A: [11.1], B: [13.2], C: [13.9], D: [14.6] },
    },
    explanation: "Plausible values are from 12.4 − 1.1 = 11.3 to 12.4 + 1.1 = 13.5.",
  }),
  choice("019", "statistical-claims", "medium", {
    stem: "To find out if a new kind of light helps lettuce to grow, a farmer put 30 pots under the new lights in a warm greenhouse and 30 pots under the old lights in a cool shed. The lettuce under the new lights grew taller. Why can the farmer not conclude that the lights caused the difference?",
    options: [
      [
        "He used too few pots to see any difference.",
        "He did see a difference, and the question is what caused it.",
      ],
      [
        "He did not choose the pots at random from all lettuce in the world.",
        "This would limit where the result applies rather than what caused it.",
      ],
      ["The two groups differed in temperature as well as in light.", null],
      [
        "He used the same number of pots in each group.",
        "Equal groups are not a problem.",
      ],
    ],
    near: "B",
    // c: the statement names another difference between the two groups.
    verification: {
      kind: "predicate",
      variables: ["c"],
      condition: "c === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "The new lights were in a warm greenhouse, and the old ones were in a cool shed. The warmth could have made the lettuce grow taller.",
  }),

  // ---------- Advanced math ----------
  typed("020", "equivalent-expressions", "hard", {
    stem: "The expression x² + 10x + 7 is equivalent to (x + 5)² − k, where k is a constant. What is the value of k?",
    acceptedAnswers: ["18"],
    compute: "5 ** 2 - 7",
    explanation: "(x + 5)² = x² + 10x + 25. To obtain 7 in place of 25, subtract 18.",
  }),
  choice("021", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to 3x² − 12?",
    options: [
      ["3(x − 2)²", "This is 3x² − 12x + 12."],
      ["3(x − 2)(x + 2)", null],
      ["3(x − 4)(x + 4)", "This is 3x² − 48."],
      ["(3x − 2)(x + 6)", "This has an x-term, 16x."],
    ],
    near: "A",
    verification: {
      kind: "expression",
      compute: "3 * x ** 2 - 12",
      choiceExpressions: {
        A: "3 * (x - 2) ** 2",
        B: "3 * (x - 2) * (x + 2)",
        C: "3 * (x - 4) * (x + 4)",
        D: "(3 * x - 2) * (x + 6)",
      },
      variables: ["x"],
    },
    explanation:
      "Factor out 3 to obtain 3(x² − 4). Then x² − 4 is a difference of squares, (x − 2)(x + 2).",
  }),
  typed("022", "nonlinear-equations", "hard", {
    stem: "The equation x² − 6x + k = 0 has no real solutions, where k is an integer constant. What is the least possible value of k?",
    acceptedAnswers: ["10"],
    compute: "6 ** 2 / 4 + 1",
    explanation:
      "There are no real solutions when 6² − 4k is less than 0, which means that k is greater than 9. The least integer greater than 9 is 10.",
  }),
  typed("023", "nonlinear-equations", "medium", {
    stem: "The length of a rectangular rug is 3 feet greater than its width. The area of the rug is 88 square feet. What is the length, in feet, of the rug?",
    acceptedAnswers: ["11"],
    compute: "(-3 + Math.sqrt(9 + 4 * 88)) / 2 + 3",
    explanation:
      "If the width is w, then w(w + 3) = 88, so w² + 3w − 88 = 0 and (w + 11)(w − 8) = 0. The width is 8 feet, and the length is 11 feet.",
  }),
  typed("024", "nonlinear-functions", "medium", {
    stem: "The function N(t) = 200(3)^(t/5) gives the number of bees in a hive t weeks after it was built. How many bees are in the hive after 15 weeks?",
    acceptedAnswers: ["5400"],
    compute: "200 * 3 ** 3",
    explanation: "At t = 15, the exponent is 15/5 = 3, and 200(3³) = 200(27) = 5,400.",
  }),
  typed("025", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = −2(x − 3)² + 18. In the xy-plane, the graph of y = f(x) crosses the x-axis at two points. What is the distance between these points?",
    acceptedAnswers: ["6"],
    compute: "2 * Math.sqrt(18 / 2)",
    explanation:
      "Set f(x) equal to 0: (x − 3)² = 9, so x − 3 is 3 or −3. The points are at x = 6 and x = 0, and the distance is 6.",
  }),
  choice("026", "nonlinear-functions", "easy", {
    stem: "The graph shows the height, in feet, of a ball t seconds after it was thrown. What does the point (1.5, 36) mean?",
    figure: {
      type: "plot",
      alt: "A parabola that opens downward. It starts at (0, 0), reaches its highest point at (1.5, 36), and returns to (3, 0). The point (1.5, 36) is marked.",
      x: axis(0, 3.5, 0.5, "Time (seconds)"),
      y: axis(0, 40, 10, "Height (feet)"),
      curves: [{ expression: "36 - 16 * (x - 1.5) ** 2", from: 0, to: 3 }],
      points: [[1.5, 36]],
    },
    options: [
      [
        "The ball was in the air for 36 seconds.",
        "The 36 is a height, and the ball was in the air for 3 seconds.",
      ],
      ["The ball landed 1.5 feet away.", "The 1.5 is a time."],
      [
        "The ball was thrown at 36 feet per second.",
        "The graph shows height rather than speed.",
      ],
      ["The ball was 36 feet high after 1.5 seconds.", null],
    ],
    near: "A",
    // (t, h): the meaning given to each number of the point.
    verification: {
      kind: "predicate",
      variables: ["t", "h"],
      condition: "t === 1.5 && h === 36",
      choicePoints: { A: [36, 0], B: [0, 1.5], C: [0, 0], D: [1.5, 36] },
    },
    explanation:
      "The first number of the point is the time in seconds, and the second is the height in feet. This is also the greatest height.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("027", "area-volume", "medium", {
    stem: "A cylinder and a cone have the same radius and the same height. The cylinder is filled with 45 cubic inches of water, and then the solid cone is lowered into it, point up, until it rests on the bottom. How many cubic inches of water stay in the cylinder?",
    acceptedAnswers: ["30"],
    compute: "45 * 2 / 3",
    explanation:
      "The cone has one-third of the volume of the cylinder, or 15 cubic inches. It pushes out 15 cubic inches of water, and 30 stay.",
  }),
  typed("028", "area-volume", "hard", {
    stem: "The figure shows a floor with six sides. All of its corners are right angles, and lengths are in feet. What is the area, in square feet, of the floor?",
    figure: {
      type: "shapes",
      alt: "An L-shaped floor. The bottom side is 14, the left side is 10, the top side is 6, and the short right side is 4.",
      width: 14,
      height: 10,
      polygons: [
        {
          points: [
            [0, 0],
            [14, 0],
            [14, 4],
            [6, 4],
            [6, 10],
            [0, 10],
          ],
        },
      ],
      labels: [
        { at: [7, -0.6], text: "14" },
        { at: [-0.6, 5], text: "10" },
        { at: [3, 10.6], text: "6" },
        { at: [14.6, 2], text: "4" },
      ],
    },
    acceptedAnswers: ["92"],
    compute: "14 * 4 + 6 * (10 - 4)",
    explanation:
      "Cut the floor into a rectangle that is 14 by 4 and one that is 6 by 10 − 4 = 6. The area is 56 + 36 = 92.",
  }),
  typed("029", "circles", "medium", {
    stem: "In a circle with a radius of 6, a central angle of 2π/3 radians cuts off an arc with a length of kπ. What is the value of k?",
    acceptedAnswers: ["4"],
    compute: "6 * 2 / 3",
    explanation:
      "The length of an arc is the radius times the angle in radians: 6(2π/3) = 4π.",
  }),
  choice("030", "circles", "hard", {
    stem: "In the xy-plane, a circle has its center at (5, −3) and touches the y-axis at exactly one point. Which equation represents the circle?",
    options: [
      [
        "(x − 5)² + (y + 3)² = 9",
        "This circle has a radius of 3 and touches the x-axis.",
      ],
      ["(x + 5)² + (y − 3)² = 25", "The center of this circle is (−5, 3)."],
      [
        "(x − 5)² + (y + 3)² = 5",
        "The right side is the square of the radius, and the radius is 5.",
      ],
      ["(x − 5)² + (y + 3)² = 25", null],
    ],
    near: "A",
    // (h, k, s): center and right side.
    verification: {
      kind: "predicate",
      variables: ["h", "k", "s"],
      condition: "h === 5 && k === -3 && s === h ** 2",
      choicePoints: { A: [5, -3, 9], B: [-5, 3, 25], C: [5, -3, 5], D: [5, -3, 25] },
    },
    explanation:
      "The distance from the center to the y-axis is 5. The circle touches the axis once, so its radius is 5, and the right side is 25.",
  }),
  typed("031", "lines-angles-triangles", "medium", {
    stem: "In the figure, line m is parallel to line n. Two other lines cross at a point on line m and form a triangle with line n. What is the value of x?",
    figure: {
      type: "shapes",
      alt: "Two parallel horizontal lines, m above and n below. From a point on line m, two lines go down to line n and form a triangle. The angle between line m and the left side of the triangle, to the left of the point, is 50 degrees. The angle between line m and the right side, to the right of the point, is 65 degrees. The angle at the top of the triangle is x degrees.",
      width: 14,
      height: 8,
      segments: [
        { from: [0, 7], to: [13, 7] },
        { from: [0, 1], to: [13, 1] },
        { from: [7, 7], to: [1.97, 1] },
        { from: [7, 7], to: [9.8, 1] },
      ],
      labels: [
        { at: [4.9, 6.3], text: "50°" },
        { at: [8.7, 6.3], text: "65°" },
        { at: [6.8, 5.2], text: "x°" },
        { at: [13.6, 7], text: "m", italic: true },
        { at: [13.6, 1], text: "n", italic: true },
      ],
    },
    acceptedAnswers: ["65"],
    compute: "180 - 50 - 65",
    explanation:
      "The three angles below line m at the point make a straight line, so 50 + x + 65 = 180 and x = 65.",
  }),
  typed("032", "lines-angles-triangles", "hard", {
    stem: "Triangle ABC is similar to triangle DEF. Side AB, with a length of 5, corresponds to side DE, with a length of 15. The area of triangle ABC is 12. What is the area of triangle DEF?",
    acceptedAnswers: ["108"],
    compute: "12 * (15 / 5) ** 2",
    explanation:
      "The sides of DEF are 3 times as long. Areas grow by the square of this number, so the area is 9(12) = 108.",
  }),
  typed("033", "right-triangles-trig", "hard", {
    stem: "For an acute angle with a measure of x°, sin(x°) = cos((2x)°). What is the value of x?",
    acceptedAnswers: ["30"],
    compute: "90 / 3",
    explanation:
      "The sine of an acute angle is equal to the cosine of the angle that adds to 90° with it. Therefore, x + 2x = 90, and x = 30.",
  }),
  typed("034", "right-triangles-trig", "medium", {
    stem: "A ladder that is 25 feet long leans against a wall. Its foot is 7 feet from the wall. The foot is then moved to 15 feet from the wall. By how many feet does the top of the ladder slide down?",
    acceptedAnswers: ["4"],
    compute: "Math.sqrt(25 ** 2 - 7 ** 2) - Math.sqrt(25 ** 2 - 15 ** 2)",
    explanation:
      "At first, the top is at √(25² − 7²) = 24 feet. Afterward, it is at √(25² − 15²) = 20 feet. It slides down 4 feet.",
  }),
];
