// Second math set. The mix follows what recent released SAT and PSAT practice
// tests ask students to do (read a graph, compare data displays, find a constant,
// rebuild a function, scale a figure); every question, number, and context here is
// original. Each key is computed by the build from `verification`.

const ids = ["A", "B", "C", "D"];
const letters = (list) =>
  Object.fromEntries(list.map((value, index) => [ids[index], value]));

// choice(id, skill, difficulty, { stem, options: [[text, why or null], ...], near, ... })
// The option whose reason is null is the answer.
const choice = (id, skill, difficulty, { options, near, values, ...rest }) => ({
  schemaVersion: 1,
  id: `tp-math-s2-${id}`,
  skillId: `math-${skill}`,
  difficulty,
  format: "single-select",
  choices: options.map(([text], index) => ({ id: ids[index], text })),
  answer: ids[options.findIndex(([, why]) => why === null)],
  nearMiss: near,
  rationales: Object.fromEntries(
    options.map(([, why], index) => [ids[index], why]).filter(([, why]) => why !== null),
  ),
  ...(values
    ? {
        verification: {
          kind: "value",
          compute: values[0],
          choiceValues: letters(values[1]),
        },
      }
    : {}),
  ...rest,
});
const typed = (id, skill, difficulty, { compute, ...rest }) => ({
  schemaVersion: 1,
  id: `tp-math-s2-${id}`,
  skillId: `math-${skill}`,
  difficulty,
  format: "grid-in",
  verification: { kind: "value", compute },
  ...rest,
});

export const items = [
  // ---------- Algebra ----------
  choice("001", "linear-functions", "medium", {
    stem: "The graph shows the relationship between the distance, in miles, that a delivery van has traveled and the amount of fuel, in gallons, left in its tank. What is the best interpretation of the point where the line crosses the x-axis?",
    figure: {
      type: "plot",
      alt: "A line falls from (0, 18) to (360, 0). The x-axis is distance in miles, and the y-axis is fuel left in gallons.",
      x: { min: 0, max: 400, step: 40, label: "Distance (miles)" },
      y: { min: 0, max: 20, step: 2, label: "Fuel left (gallons)" },
      lines: [
        {
          points: [
            [0, 18],
            [360, 0],
          ],
        },
      ],
    },
    options: [
      [
        "The van uses 360 gallons of fuel.",
        "360 is on the distance axis, so it counts miles, not gallons.",
      ],
      [
        "The van starts with 18 gallons of fuel.",
        "That is the meaning of the y-intercept, (0, 18), not the x-intercept.",
      ],
      ["The van runs out of fuel after 360 miles.", null],
      [
        "The van travels 20 miles on each gallon of fuel.",
        "That describes the rate of the line, not one point on it.",
      ],
    ],
    near: "B",
    explanation:
      "On the x-axis, the fuel left is 0. The line reaches the axis at 360 miles, so that is the distance at which the tank is empty.",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y === 0 && 18 - 18 * x / 360 === y",
      choicePoints: { A: [0, 360], B: [0, 18], C: [360, 0], D: [20, 1] },
    },
  }),
  choice("002", "linear-functions", "hard", {
    stem: "A parking garage charges $6 for the first hour and $2.50 for each additional hour. Which function C gives the total charge, in dollars, for h hours, where h is a positive integer?",
    options: [
      ["C(h) = 2.5h + 3.5", null],
      [
        "C(h) = 2.5h + 6",
        "This charges $2.50 for the first hour on top of the $6, so one hour would cost $8.50.",
      ],
      ["C(h) = 6h + 2.5", "This charges $6 for every hour instead of only the first."],
      [
        "C(h) = 8.5h − 2.5",
        "This adds the two prices to make an hourly rate, though only $2.50 repeats.",
      ],
    ],
    near: "B",
    explanation:
      "Only h − 1 of the hours cost $2.50, so C(h) = 6 + 2.5(h − 1) = 2.5h + 3.5. Check: C(1) = 6 and C(2) = 8.5.",
    verification: {
      kind: "expression",
      variables: ["h"],
      compute: "6 + 2.5 * (h - 1)",
      choiceExpressions: letters([
        "2.5 * h + 3.5",
        "2.5 * h + 6",
        "6 * h + 2.5",
        "8.5 * h - 2.5",
      ]),
      samples: [1, 2, 3, 5, 9],
    },
  }),
  typed("003", "linear-functions", "hard", {
    stem: "The function g is linear. The value of g(x) increases by 9 each time x increases by 6, and g(4) = 1. What is the value of g(−2) + g(10)?",
    acceptedAnswers: ["2"],
    compute: "(1 + (-2 - 4) * (9 / 6)) + (1 + (10 - 4) * (9 / 6))",
    explanation:
      "From x = 4, go down 6 to reach −2 and up 6 to reach 10. So g(−2) = 1 − 9 = −8 and g(10) = 1 + 9 = 10. The sum is 2, which is twice g(4) because 4 is halfway between −2 and 10.",
  }),
  choice("004", "linear-equations-two", "easy", {
    stem: "The graph of a line in the xy-plane is shown. Which equation represents the line?",
    figure: {
      type: "plot",
      alt: "A line through (0, 4) and (6, 0).",
      x: { min: -2, max: 8, step: 1 },
      y: { min: -2, max: 6, step: 1 },
      lines: [
        {
          points: [
            [-2, 5.3333],
            [8, -1.3333],
          ],
        },
      ],
      points: [
        [0, 4],
        [6, 0],
      ],
    },
    options: [
      ["2x − 3y = −12", "This line has y-intercept 4 but rises to the right."],
      [
        "3x + 2y = 12",
        "This swaps the intercepts, crossing the axes at (4, 0) and (0, 6).",
      ],
      ["2x + 3y = 24", "This has the right slope but crosses the y-axis at 8."],
      ["2x + 3y = 12", null],
    ],
    near: "B",
    explanation:
      "Test the two intercepts. In 2x + 3y = 12, x = 0 gives y = 4, and y = 0 gives x = 6. Both match the graph.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "4 - (4 / 6) * x",
      choiceExpressions: letters([
        "(2 * x + 12) / 3",
        "(12 - 3 * x) / 2",
        "(24 - 2 * x) / 3",
        "(12 - 2 * x) / 3",
      ]),
    },
  }),
  typed("005", "linear-equations-two", "medium", {
    stem: "In the xy-plane, line t passes through the points (3, −4) and (9, 8). Line t also passes through the point (a, 0). What is the value of a?",
    acceptedAnswers: ["5"],
    compute: "3 + 4 / ((8 - -4) / (9 - 3))",
    explanation:
      "The slope is (8 − (−4))/(9 − 3) = 2. From (3, −4), y must rise 4 to reach 0, so x increases by 4/2 = 2. Therefore a = 5.",
  }),
  choice("006", "linear-equations-two", "hard", {
    stem: "A chemist mixes x liters of a solution that is 20% salt with y liters of a solution that is 5% salt. The mixture contains 3 liters of salt. Which equation represents this situation?",
    options: [
      [
        "20x + 5y = 3",
        "This treats the percents as whole numbers, as if each liter held 20 liters of salt.",
      ],
      ["0.20x + 0.05y = 3", null],
      [
        "0.25(x + y) = 3",
        "This adds the percents and applies the total to every liter of both solutions.",
      ],
      [
        "x + y = 3",
        "This says the whole mixture is 3 liters, but 3 liters is only the salt.",
      ],
    ],
    near: "C",
    explanation:
      "Each liter of the first solution holds 0.20 liter of salt and each liter of the second holds 0.05 liter. Together that is 0.20x + 0.05y, which must equal 3.",
    verification: {
      kind: "expression",
      variables: ["x", "y"],
      compute: "x * 20 / 100 + y * 5 / 100 - 3",
      choiceExpressions: letters([
        "20 * x + 5 * y - 3",
        "0.2 * x + 0.05 * y - 3",
        "0.25 * (x + y) - 3",
        "x + y - 3",
      ]),
    },
  }),
  choice("007", "linear-systems", "medium", {
    stem: "The graph shows the two equations of a system of linear equations. What is the solution (x, y) to the system?",
    figure: {
      type: "plot",
      alt: "Two lines that cross at (2, 3). One passes through (0, −1), and the other passes through (0, 4).",
      x: { min: -4, max: 6, step: 1 },
      y: { min: -4, max: 8, step: 1 },
      lines: [
        {
          points: [
            [-1.5, -4],
            [4.5, 8],
          ],
        },
        {
          points: [
            [-4, 6],
            [6, 1],
          ],
          dashed: true,
        },
      ],
    },
    options: [
      ["(2, 3)", null],
      ["(3, 2)", "This reverses the coordinates; x is read across and y is read up."],
      [
        "(0, 4)",
        "This is where one line crosses the y-axis, but the other line does not pass through it.",
      ],
      ["(0, −1)", "This point is on only one of the two lines."],
    ],
    near: "B",
    explanation:
      "The solution is the point on both lines. They cross 2 units right of the origin and 3 units up, at (2, 3).",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y === 2 * x - 1 && y === 4 - x / 2",
      choicePoints: { A: [2, 3], B: [3, 2], C: [0, 4], D: [0, -1] },
    },
  }),
  typed("008", "linear-systems", "hard", {
    stem: "A museum sold 210 tickets in one day. Adult tickets cost $14, and student tickets cost $8. The museum collected $2,340 from the tickets. How many more adult tickets than student tickets were sold?",
    acceptedAnswers: ["10"],
    compute: "(2340 - 8 * 210) / 6 - (210 - (2340 - 8 * 210) / 6)",
    explanation:
      "If all 210 tickets were student tickets, the museum would collect $1,680. The extra $660 comes from adult tickets at $6 more each, so there were 110 adult and 100 student tickets. The difference is 10.",
  }),
  choice("009", "linear-systems", "hard", {
    stem: "One of the two equations in a system of linear equations is 4x − 6y = 10. The system has infinitely many solutions. Which could be the other equation in the system?",
    options: [
      [
        "4x − 6y = 20",
        "This line is parallel to the first one, so the system would have no solution.",
      ],
      [
        "6x − 4y = 10",
        "This swaps the coefficients, which gives a line with a different slope.",
      ],
      [
        "2x + 3y = 5",
        "This has the right sizes, but the sign of the y-term changes the slope.",
      ],
      ["−2x + 3y = −5", null],
    ],
    near: "A",
    explanation:
      "Infinitely many solutions means both equations describe the same line. Dividing 4x − 6y = 10 by −2 gives −2x + 3y = −5.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "(4 * x - 10) / 6",
      choiceExpressions: letters([
        "(4 * x - 20) / 6",
        "(6 * x - 10) / 4",
        "(5 - 2 * x) / 3",
        "(2 * x - 5) / 3",
      ]),
    },
  }),
  choice("010", "linear-inequalities", "medium", {
    stem: "The shaded region in the xy-plane contains every solution to an inequality. The boundary line is solid and passes through (0, 3) and (3, −3), and the point (0, 0) is in the shaded region. Which inequality is represented?",
    options: [
      [
        "y < −2x + 3",
        "The region and slope are right, but a strict inequality has a dashed boundary, not a solid one.",
      ],
      [
        "y ≥ −2x + 3",
        "This is the other side of the line; (0, 0) gives 0 ≥ 3, which is false.",
      ],
      ["y ≤ −2x + 3", null],
      [
        "y ≤ 2x + 3",
        "This line rises to the right, so it does not pass through (3, −3).",
      ],
    ],
    near: "A",
    explanation:
      "The slope is (−3 − 3)/(3 − 0) = −2 and the y-intercept is 3. At (0, 0), 0 ≤ 3 is true, and the solid line means the boundary is included, so the symbol is ≤.",
    verification: {
      kind: "predicate",
      variables: ["m", "s", "e"],
      condition: "3 * m + 3 === -3 && s === -1 && e === 1",
      choicePoints: { A: [-2, -1, 0], B: [-2, 1, 1], C: [-2, -1, 1], D: [2, -1, 1] },
    },
  }),
  typed("011", "linear-inequalities", "medium", {
    stem: "A band wants to sell at least 400 songs in one month. In the first 12 days, it sells 130 songs. If it sells the same whole number of songs on each of the remaining 18 days, what is the least number of songs per day it must sell?",
    acceptedAnswers: ["15"],
    compute: "Math.ceil((400 - 130) / 18)",
    explanation:
      "The band needs 400 − 130 = 270 more songs in 18 days: 18s ≥ 270, so s ≥ 15.",
  }),
  typed("012", "linear-equations-one", "medium", {
    stem: "(3x − 5)/4 = (x + 7)/2\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["19"],
    compute: "(2 * 7 + 5) / (3 - 2)",
    explanation:
      "Multiply both sides by 4: 3x − 5 = 2(x + 7) = 2x + 14. Subtract 2x and add 5: x = 19.",
  }),
  choice("013", "linear-equations-one", "hard", {
    stem: "3(kx + 4) = 15x + 9\n\nIn the given equation, k is a constant. The equation has no solution. What is the value of k?",
    options: [
      [
        "3",
        "This matches k to the 3 outside the parentheses rather than to the x-terms.",
      ],
      ["5", null],
      [
        "12",
        "This is the constant 3 · 4 on the left side, not the value that matches the x-terms.",
      ],
      ["15", "This sets k equal to 15 and forgets that k is multiplied by 3."],
    ],
    near: "D",
    values: ["15 / 3", ["3", "5", "12", "15"]],
    explanation:
      "Distribute: 3kx + 12 = 15x + 9. There is no solution when the x-terms match and the constants differ. So 3k = 15 and k = 5, which leaves 12 = 9, never true.",
  }),

  // ---------- Advanced Math ----------
  choice("014", "nonlinear-functions", "easy", {
    stem: "The graph of y = f(x) is shown in the xy-plane. For how many distinct values of x does f(x) = 0?",
    figure: {
      type: "plot",
      alt: "A cubic curve that crosses the x-axis at x = −3 and touches it without crossing at x = 1.",
      x: { min: -5, max: 4, step: 1 },
      y: { min: -4, max: 6, step: 1 },
      curves: [{ expression: "0.4 * (x + 3) * (x - 1) * (x - 1)", from: -4, to: 3 }],
    },
    options: [
      [
        "One",
        "This counts only the point where the graph crosses the axis and leaves out where it touches.",
      ],
      ["Two", null],
      [
        "Three",
        "This is the greatest number a cubic can have, but this graph meets the axis fewer times.",
      ],
      ["Four", "A cubic can never have four zeros, and the graph does not show four."],
    ],
    near: "A",
    values: ["[-3, 1].length", ["1", "2", "3", "4"]],
    explanation:
      "f(x) = 0 wherever the graph meets the x-axis, whether it crosses or only touches. That happens at x = −3 and x = 1, so there are two values.",
  }),
  choice("015", "nonlinear-functions", "medium", {
    stem: "The function f is defined by f(x) = (x − 2)² + 1. In the xy-plane, the graph of y = g(x) is the graph of y = f(x) moved 5 units left and 4 units down. Which equation defines g?",
    options: [
      [
        "g(x) = (x − 7)² − 3",
        "This moves the graph 5 units right; subtracting inside the parentheses moves it right.",
      ],
      ["g(x) = (x + 3)² + 5", "This moves the graph 4 units up instead of down."],
      [
        "g(x) = (x − 6)² − 4",
        "This swaps the two moves, using 4 for left and right and 5 for down.",
      ],
      ["g(x) = (x + 3)² − 3", null],
    ],
    near: "A",
    explanation:
      "Moving left 5 replaces x with x + 5, so x − 2 becomes x + 3. Moving down 4 subtracts 4, so 1 becomes −3. The vertex goes from (2, 1) to (−3, −3).",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "(x + 5 - 2) * (x + 5 - 2) + 1 - 4",
      choiceExpressions: letters([
        "(x - 7) * (x - 7) - 3",
        "(x + 3) * (x + 3) + 5",
        "(x - 6) * (x - 6) - 4",
        "(x + 3) * (x + 3) - 3",
      ]),
    },
  }),
  typed("016", "nonlinear-functions", "hard", {
    stem: "A ball is thrown upward from a platform 21 feet above the ground. Its height above the ground is modeled by a quadratic function of time. The ball reaches its greatest height, 37 feet, 1 second after it is thrown. According to the model, what is the height, in feet, of the ball 2.5 seconds after it is thrown?",
    acceptedAnswers: ["1"],
    compute: "(21 - 37) * (2.5 - 1) * (2.5 - 1) + 37",
    explanation:
      "Use vertex form: h(t) = a(t − 1)² + 37. Since h(0) = 21, a + 37 = 21 and a = −16. Then h(2.5) = −16(1.5)² + 37 = −36 + 37 = 1.",
  }),
  choice("017", "nonlinear-functions", "hard", {
    stem: "The function P(t) = 300(4)^(t/6) gives the number of fish in a pond t months after the pond was stocked. Which statement is the best interpretation of the function?",
    options: [
      ["The number of fish becomes 4 times as large every 6 months.", null],
      [
        "The number of fish becomes 6 times as large every 4 months.",
        "This swaps the growth factor and the time it takes.",
      ],
      [
        "The number of fish increases by 4% every 6 months.",
        "A factor of 4 is an increase of 300%, not 4%.",
      ],
      [
        "The number of fish becomes 4 times as large every month.",
        "This ignores the division by 6 in the exponent.",
      ],
    ],
    near: "D",
    explanation:
      "When t goes up by 6, the exponent t/6 goes up by 1, so the output is multiplied by 4 once. The number of fish is multiplied by 4 every 6 months.",
    verification: {
      kind: "predicate",
      variables: ["f", "m"],
      condition: "Math.abs(Math.pow(4, m / 6) - f) < 0.000001",
      choicePoints: { A: [4, 6], B: [6, 4], C: [1.04, 6], D: [4, 1] },
    },
  }),
  choice("018", "nonlinear-functions", "medium", {
    stem: "The table shows three values of x and their corresponding values of f(x), where f is an exponential function of the form f(x) = a(b)ˣ. What is the value of a?",
    table: {
      title: "Values of f",
      columns: ["x", "f(x)"],
      rows: [
        ["1", "12"],
        ["2", "36"],
        ["3", "108"],
      ],
      data: "illustrative",
    },
    options: [
      ["3", "This is b, the factor from one row to the next, not a."],
      ["4", null],
      ["12", "This is f(1), but the value of a is f(0), one step earlier."],
      [
        "24",
        "This is the difference between the first two outputs, which matters for a linear function.",
      ],
    ],
    near: "C",
    values: ["12 / (36 / 12)", ["3", "4", "12", "24"]],
    explanation:
      "Each output is 3 times the one before, so b = 3. The value of a is f(0), so divide f(1) by 3: 12/3 = 4.",
  }),
  choice("019", "nonlinear-equations", "hard", {
    stem: "x − 7√x + 10 = 0\n\nWhat is the sum of all solutions to the given equation?",
    options: [
      ["7", "This adds the values of √x, 2 and 5, instead of the values of x."],
      ["10", "This is the constant term, the product of the two values of √x."],
      ["29", null],
      ["49", "This squares the sum 2 + 5 instead of adding the squares."],
    ],
    near: "A",
    values: ["2 * 2 + 5 * 5", ["7", "10", "29", "49"]],
    explanation:
      "Let u = √x, so x = u². Then u² − 7u + 10 = 0 factors as (u − 2)(u − 5) = 0. So √x = 2 or √x = 5, which gives x = 4 or x = 25. Both check, and 4 + 25 = 29.",
  }),
  typed("020", "nonlinear-equations", "medium", {
    stem: "|2x − 9| = 15\n\nWhat is the positive solution to the given equation?",
    acceptedAnswers: ["12"],
    compute: "(15 + 9) / 2",
    explanation:
      "Either 2x − 9 = 15, which gives x = 12, or 2x − 9 = −15, which gives x = −3. The positive solution is 12.",
  }),
  typed("021", "nonlinear-equations", "hard", {
    stem: "√(3x + 10) = x\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["5"],
    compute: "(3 + Math.sqrt(9 + 40)) / 2",
    explanation:
      "Square both sides: 3x + 10 = x², so x² − 3x − 10 = 0 and (x − 5)(x + 2) = 0. Test both. For x = 5, √25 = 5 works. For x = −2, √4 = 2, not −2, so it is not a solution.",
  }),
  choice("022", "nonlinear-equations", "medium", {
    stem: "y = x² − 4x + 1\ny = −2\n\nIf (x, y) is a solution to the given system of equations, which could be the value of x?",
    options: [
      ["−3", "This has the wrong sign; x² − 4x + 3 factors as (x − 1)(x − 3)."],
      ["−2", "This is the value of y, not x."],
      ["2", "This is the x-value of the parabola’s vertex, where y = −3."],
      ["3", null],
    ],
    near: "A",
    explanation:
      "Substitute −2 for y: −2 = x² − 4x + 1, so x² − 4x + 3 = 0. This factors as (x − 1)(x − 3) = 0, so x is 1 or 3.",
    verification: {
      kind: "predicate",
      variables: ["x"],
      condition: "x * x - 4 * x + 1 === -2",
      choicePoints: { A: [-3], B: [-2], C: [2], D: [3] },
    },
  }),
  choice("023", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to (6x³y² − 9x²y)/(3x²y), where x and y are not 0?",
    options: [
      ["2xy − 3", null],
      ["2xy − 9x²y", "This divides only the first term by 3x²y."],
      ["2xy + 3", "This changes the sign of the second term."],
      [
        "2x⁵y³ − 3",
        "This adds the exponents in the first term instead of subtracting them.",
      ],
    ],
    near: "B",
    explanation:
      "Divide each term by 3x²y. The first gives 6x³y²/(3x²y) = 2xy, and the second gives 9x²y/(3x²y) = 3, so the result is 2xy − 3.",
    verification: {
      kind: "expression",
      variables: ["x", "y"],
      compute: "(6 * x * x * x * y * y - 9 * x * x * y) / (3 * x * x * y)",
      choiceExpressions: letters([
        "2 * x * y - 3",
        "2 * x * y - 9 * x * x * y",
        "2 * x * y + 3",
        "2 * Math.pow(x, 5) * Math.pow(y, 3) - 3",
      ]),
      samples: [-3, -1.5, 1, 0.5, 2, 4, 7],
    },
  }),
  typed("024", "equivalent-expressions", "hard", {
    stem: "The expression 4x² + 28x + c, where c is a constant, is equivalent to (2x + k)², where k is a constant. What is the value of c?",
    acceptedAnswers: ["49"],
    compute: "(28 / 4) * (28 / 4)",
    explanation:
      "Expand: (2x + k)² = 4x² + 4kx + k². Match the middle terms: 4k = 28, so k = 7. Then c = k² = 49.",
  }),
  choice("025", "equivalent-expressions", "hard", {
    stem: "Which expression is equivalent to 3/(x + 2) + 5/(x − 1), where x > 1?",
    options: [
      [
        "8/(2x + 1)",
        "This adds the tops and adds the bottoms, which is not how fractions are added.",
      ],
      [
        "8/((x + 2)(x − 1))",
        "This finds the common denominator but does not multiply the numerators to match.",
      ],
      ["(8x + 7)/((x + 2)(x − 1))", null],
      [
        "(8x + 13)/((x + 2)(x − 1))",
        "This makes a sign error: 3(x − 1) is 3x − 3, not 3x + 3.",
      ],
    ],
    near: "D",
    explanation:
      "Use (x + 2)(x − 1) as the common denominator. The numerator is 3(x − 1) + 5(x + 2) = 3x − 3 + 5x + 10 = 8x + 7.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "3 / (x + 2) + 5 / (x - 1)",
      choiceExpressions: letters([
        "8 / (2 * x + 1)",
        "8 / ((x + 2) * (x - 1))",
        "(8 * x + 7) / ((x + 2) * (x - 1))",
        "(8 * x + 13) / ((x + 2) * (x - 1))",
      ]),
      samples: [2, 3, 4.5, 6, 11],
    },
  }),

  // ---------- Problem-Solving and Data Analysis ----------
  choice("026", "two-variable-data", "easy", {
    stem: "The scatterplot shows the age, in years, and the height, in meters, of 8 trees, along with a line of best fit. Which is closest to the height, in meters, that the line predicts for a tree that is 10 years old?",
    figure: {
      type: "plot",
      alt: "Scatterplot of tree height against age, with a line of best fit through (0, 1) and (14, 8). The point at age 10 is at height 7.",
      x: { min: 0, max: 14, step: 2, label: "Age (years)" },
      y: { min: 0, max: 9, step: 1, label: "Height (meters)" },
      lines: [
        {
          points: [
            [0, 1],
            [14, 8],
          ],
        },
      ],
      points: [
        [2, 2.4],
        [3, 2.1],
        [5, 3.8],
        [6, 3.6],
        [8, 5.4],
        [9, 5.2],
        [10, 7],
        [12, 6.7],
      ],
    },
    options: [
      [
        "5",
        "This is the height the line predicts at 8 years, one grid line too far left.",
      ],
      ["6", null],
      [
        "7",
        "This is the height of the actual 10-year-old tree, not the height on the line.",
      ],
      ["8", "This is where the line ends, at 14 years."],
    ],
    near: "C",
    values: ["1 + 10 * (8 - 1) / 14", ["5", "6", "7", "8"]],
    explanation:
      "“Predicts” means read the line, not the dot. At 10 years the line is at 6 meters. The dot at 10 years is at 7 meters, 1 meter above the prediction.",
  }),
  choice("027", "two-variable-data", "medium", {
    stem: "The table shows the number of downloads of an app at the end of each of its first four weeks. Which type of model best fits the relationship between the week and the number of downloads?",
    table: {
      title: "App downloads",
      columns: ["Week", "Downloads"],
      rows: [
        ["1", "200"],
        ["2", "300"],
        ["3", "450"],
        ["4", "675"],
      ],
      data: "illustrative",
    },
    options: [
      [
        "Increasing linear, because the number goes up each week",
        "Any growing pattern goes up; a linear one goes up by equal amounts, and these rise by 100, 150, and 225.",
      ],
      [
        "Increasing linear, because the weeks are evenly spaced",
        "Even spacing of the weeks says nothing about how the downloads change.",
      ],
      [
        "Increasing exponential, because the number rises by 100 each week",
        "It rises by 100 only once, and equal increases would mean a linear model.",
      ],
      ["Increasing exponential, because each number is 1.5 times the last", null],
    ],
    near: "A",
    explanation:
      "Check the ratios: 300/200, 450/300, and 675/450 all equal 1.5. Equal ratios over equal steps mean exponential growth.",
    verification: {
      kind: "predicate",
      variables: ["e", "r"],
      condition: "e === 1 && r === 675 / 450 && r === 300 / 200",
      choicePoints: { A: [0, 1], B: [0, 0], C: [1, 100], D: [1, 1.5] },
    },
  }),
  typed("028", "two-variable-data", "hard", {
    stem: "A line of best fit for the relationship between the number of workers, w, on a crew and the number of meters of fence, f, the crew builds in a day is f = 13.5w + 8. Based on the line, how many more meters of fence does a crew of 9 build in a day than a crew of 5?",
    acceptedAnswers: ["54"],
    compute: "(13.5 * 9 + 8) - (13.5 * 5 + 8)",
    explanation:
      "The slope says each added worker adds 13.5 meters. Four more workers add 4 × 13.5 = 54 meters. The 8 appears in both predictions, so it cancels.",
  }),
  choice("029", "one-variable-data", "medium", {
    stem: "The bar graph shows the number of books read by each of 15 students in two classes last month. Which statement correctly compares the standard deviations of the two classes?",
    figure: {
      type: "bars",
      alt: "Books read. Class 1: 1 student read 1 book, 3 read 2, 7 read 3, 3 read 4, 1 read 5. Class 2: 5 read 1, 2 read 2, 1 read 3, 2 read 4, 5 read 5.",
      y: { min: 0, max: 8, step: 1, label: "Number of students" },
      categories: ["1 book", "2", "3", "4", "5"],
      series: [
        { name: "Class 1", values: [1, 3, 7, 3, 1] },
        { name: "Class 2", values: [5, 2, 1, 2, 5] },
      ],
    },
    options: [
      [
        "Class 1 has the greater standard deviation, because its tallest bar is higher.",
        "A tall bar in the middle means many values sit close to the mean, which makes the spread smaller.",
      ],
      [
        "Class 2 has the greater standard deviation, because more of its values are far from the mean.",
        null,
      ],
      [
        "They are equal, because both classes have a mean of 3 books.",
        "Equal centers do not mean equal spreads; standard deviation measures distance from the mean.",
      ],
      [
        "They are equal, because both classes range from 1 book to 5 books.",
        "The range uses only the two end values, while standard deviation uses all of them.",
      ],
    ],
    near: "D",
    explanation:
      "Both classes have a mean of 3. In Class 1 most students are at or next to 3, but in Class 2 ten students are at 1 or 5, as far from 3 as possible. So Class 2 is more spread out.",
    verification: {
      kind: "predicate",
      variables: ["d"],
      condition:
        "d === (S.sd([1,1,1,1,1,2,2,3,4,4,5,5,5,5,5]) > S.sd([1,2,2,2,3,3,3,3,3,3,3,4,4,4,5]) ? 1 : 0)",
      choicePoints: { A: [-1], B: [1], C: [0], D: [0.5] },
    },
  }),
  typed("030", "one-variable-data", "hard", {
    stem: "The mean score of the 12 students in one section of a class is 78. The mean score of the 18 students in another section is 88. What is the mean score of all 30 students?",
    acceptedAnswers: ["84"],
    compute: "(12 * 78 + 18 * 88) / 30",
    explanation:
      "Add the totals, not the means: 12(78) + 18(88) = 936 + 1,584 = 2,520. Then 2,520/30 = 84. It is closer to 88 because the second section is larger.",
  }),
  choice("031", "one-variable-data", "easy", {
    stem: "The table shows the number of pets owned by each of 11 families. What is the median number of pets?",
    table: {
      title: "Pets owned",
      columns: ["Number of pets", "Number of families"],
      rows: [
        ["0", "2"],
        ["1", "5"],
        ["2", "1"],
        ["3", "2"],
        ["4", "1"],
      ],
      data: "illustrative",
    },
    options: [
      ["1", null],
      [
        "2",
        "This is the middle row of the table, but the median is the middle family, not the middle row.",
      ],
      ["3", "This is far above the middle; only one family has more than 3 pets."],
      [
        "5",
        "This is the largest number of families, not a number of pets in the middle.",
      ],
    ],
    near: "B",
    values: ["S.median([0,0,1,1,1,1,1,2,3,3,4])", ["1", "2", "3", "5"]],
    explanation:
      "With 11 families in order, the median is the 6th. The first 2 families have 0 pets and the next 5 have 1 pet, so the 6th family has 1.",
  }),
  typed("032", "ratios-rates", "hard", {
    stem: "A tile has an area of 1.5 square feet. What is the area, in square inches, of the tile? (1 foot = 12 inches)",
    acceptedAnswers: ["216"],
    compute: "1.5 * 12 * 12",
    explanation:
      "One square foot is 12 inches by 12 inches, or 144 square inches. So 1.5 square feet is 1.5 × 144 = 216 square inches.",
  }),
  choice("033", "ratios-rates", "medium", {
    stem: "The density of a type of oak wood is 0.75 gram per cubic centimeter. A block of this wood has a volume of 240 cubic centimeters. What is the mass, in grams, of the block?",
    options: [
      ["180", null],
      ["240", "This is the volume; the mass would equal it only if the density were 1."],
      [
        "239.25",
        "This subtracts the density from the volume, but the units show they should be multiplied.",
      ],
      ["320", "This divides the volume by the density instead of multiplying."],
    ],
    near: "D",
    values: ["0.75 * 240", ["180", "240", "239.25", "320"]],
    explanation:
      "Grams per cubic centimeter times cubic centimeters leaves grams: 0.75 × 240 = 180.",
  }),
  typed("034", "percentages", "hard", {
    stem: "The number of visitors to a website in June was 40% greater than in May. The number in July was 25% less than in June. If there were 8,400 visitors in July, how many visitors were there in May?",
    acceptedAnswers: ["8000"],
    compute: "(8400 * 100 * 100) / (140 * 75)",
    explanation:
      "If May had m visitors, June had 1.4m and July had 0.75(1.4m) = 1.05m. So 1.05m = 8,400 and m = 8,000.",
  }),
  choice("035", "percentages", "medium", {
    stem: "The value of a is 60% of the value of b. The value of b is what percent of the value of a, to the nearest whole percent? Both values are positive.",
    options: [
      ["40%", "This subtracts 60% from 100%, which gives how much less a is than b."],
      ["60%", "This is a as a percent of b, the relationship already given."],
      [
        "140%",
        "This adds the missing 40% to 100%, but that 40% is a share of b, not of a.",
      ],
      ["167%", null],
    ],
    near: "C",
    values: ["Math.round(100 / 0.6)", ["40", "60", "140", "167"]],
    explanation:
      "a = 0.6b, so b = a/0.6 ≈ 1.67a. That is about 167% of a. Trying numbers helps: if b = 100, then a = 60, and 100/60 ≈ 1.67.",
  }),
  choice("036", "probability", "easy", {
    stem: "A bag holds 6 red tiles, 9 blue tiles, and 5 green tiles. If one tile is selected at random, what is the probability of selecting a tile that is not blue?",
    options: [
      ["9/20", "This is the probability of selecting a blue tile."],
      ["11/20", null],
      [
        "11/9",
        "This compares the other tiles with the blue tiles; a probability cannot be greater than 1.",
      ],
      [
        "2/3",
        "This treats the three colors as equally likely, but there are different numbers of each.",
      ],
    ],
    near: "A",
    values: ["(6 + 5) / (6 + 9 + 5)", ["9 / 20", "11 / 20", "11 / 9", "2 / 3"]],
    explanation:
      "There are 20 tiles, and 6 + 5 = 11 of them are not blue, so the probability is 11/20.",
  }),
  typed("037", "probability", "hard", {
    stem: "Each of the 80 members of a hiking club chose one trip: Canyon or Lake. Of the 48 members who chose Canyon, 30 are adults. Of all 80 members, 50 are adults. If a member who is not an adult is selected at random, what is the probability that the member chose Lake?",
    acceptedAnswers: ["2/5", "0.4", ".4", "4/10", "12/30", "6/15", "8/20"],
    compute: "R(30 - 18, 30)",
    explanation:
      "There are 80 − 50 = 30 members who are not adults. Of the Canyon group, 48 − 30 = 18 are not adults, so 30 − 18 = 12 of them chose Lake. The probability is 12/30 = 2/5.",
  }),
  choice("038", "inference", "medium", {
    stem: "From a random sample of 400 of a lake’s fish, a biologist estimates that 22% of the fish in the lake are trout, with a margin of error of 4%. The biologist plans a second study of the same lake. Which change would most likely give a smaller margin of error?",
    options: [
      ["Randomly sampling 100 fish", "A smaller sample gives a larger margin of error."],
      [
        "Sampling 1,600 fish from the shallowest cove",
        "The sample is larger, but it is not random, so it may not represent the lake.",
      ],
      ["Randomly sampling 1,600 fish", null],
      [
        "Randomly sampling 400 fish from another lake",
        "This keeps the same size and describes a different population.",
      ],
    ],
    near: "B",
    explanation:
      "With random sampling, more data means less uncertainty. Taking 1,600 fish at random, four times as many, cuts the margin of error to about half.",
    verification: {
      kind: "predicate",
      variables: ["n", "r", "s"],
      condition:
        "r === 1 && s === 1 && Math.sqrt(0.22 * 0.78 / n) < Math.sqrt(0.22 * 0.78 / 400)",
      choicePoints: { A: [100, 1, 1], B: [1600, 0, 1], C: [1600, 1, 1], D: [400, 1, 0] },
    },
  }),
  choice("039", "statistical-claims", "medium", {
    stem: "To test a new study app, researchers recruited 120 volunteers from one high school and randomly assigned half to use the app and half to use paper notes for a month. The app group’s scores improved significantly more. Which conclusion is best supported?",
    options: [
      ["The app caused greater improvement for the volunteers in this study.", null],
      [
        "The app causes greater improvement for all high school students.",
        "The volunteers were not a random sample, so the result cannot be extended to all students.",
      ],
      [
        "The app is linked to improvement, but no cause can be concluded.",
        "Random assignment is what allows a conclusion about cause, and this study used it.",
      ],
      [
        "Every volunteer who used the app improved more than every other volunteer.",
        "The result compares groups; it does not describe each person.",
      ],
    ],
    near: "C",
    explanation:
      "Random assignment supports a claim about cause. Because the students were volunteers and not a random sample, that claim covers the people in the study, not everyone.",
    verification: {
      kind: "study",
      design: { randomSample: false, randomAssignment: true },
      choiceClaims: {
        A: { cause: "yes", scope: "sample" },
        B: { cause: "yes", scope: "beyond" },
        C: { cause: "cannot", scope: "sample" },
        D: { cause: "yes", scope: "every-individual" },
      },
    },
  }),
  choice("040", "statistical-claims", "easy", {
    stem: "A city wants to know what share of its residents would use a new bus line. Which method would best let the city apply the results to all of its residents?",
    options: [
      [
        "Asking 500 people waiting at bus stops",
        "People already at bus stops are more likely to want a bus line.",
      ],
      [
        "Asking 500 people who answer an online ad",
        "People choose whether to respond, so the group may differ from the city as a whole.",
      ],
      [
        "Asking 500 residents of the largest neighborhood",
        "One neighborhood may not be like the others.",
      ],
      ["Asking 500 residents chosen at random from a list of all residents", null],
    ],
    near: "C",
    explanation:
      "Only a random sample gives every resident the same chance to be chosen, and that is what lets a result apply to the whole city.",
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "r === 1",
      choicePoints: { A: [0], B: [0], C: [0], D: [1] },
    },
  }),

  // ---------- Geometry and Trigonometry ----------
  choice("041", "area-volume", "medium", {
    stem: "A solid wooden cube has edges 6 inches long. A cylindrical hole with a radius of 2 inches is drilled straight through the cube from the center of one face to the center of the opposite face. What is the volume, in cubic inches, of the wood that is left?",
    options: [
      ["216 − 24π", null],
      ["216 − 12π", "This uses 2πr instead of πr² for the area of the circle."],
      ["216 − 96π", "This uses a radius of 4, the diameter of the hole, instead of 2."],
      ["36 − 4π", "This is the area of one face with the hole removed, not a volume."],
    ],
    near: "C",
    values: [
      "6 * 6 * 6 - Math.PI * 2 * 2 * 6",
      [
        "216 - 24 * Math.PI",
        "216 - 12 * Math.PI",
        "216 - 96 * Math.PI",
        "36 - 4 * Math.PI",
      ],
    ],
    explanation:
      "The cube’s volume is 6³ = 216. The hole is a cylinder with radius 2 and height 6, so its volume is π(2)²(6) = 24π. Subtract: 216 − 24π.",
  }),
  typed("042", "area-volume", "hard", {
    stem: "Triangle A and triangle B are similar. The area of triangle B is 9 times the area of triangle A. A side of triangle A is 7 centimeters long. What is the length, in centimeters, of the corresponding side of triangle B?",
    acceptedAnswers: ["21"],
    compute: "7 * Math.sqrt(9)",
    explanation:
      "Areas grow by the square of the length factor. If k² = 9, then k = 3, so the side is 7 × 3 = 21 centimeters.",
  }),
  choice("043", "lines-angles-triangles", "medium", {
    stem: "In the figure, segment DE is parallel to segment BC. What is the length of segment BC?",
    figure: {
      type: "shapes",
      alt: "Triangle ABC with D on AB and E on AC, and DE parallel to BC. AD is 4, DB is 6, and DE is 5.",
      width: 9,
      height: 7,
      polygons: [
        {
          points: [
            [4, 6.6],
            [0.4, 0.5],
            [8.6, 0.5],
          ],
        },
      ],
      segments: [{ from: [2.56, 4.16], to: [5.84, 4.16] }],
      labels: [
        { at: [4, 7.1], text: "A", italic: true },
        { at: [-0.1, 0.2], text: "B", italic: true },
        { at: [9.1, 0.2], text: "C", italic: true },
        { at: [2.05, 4.3], text: "D", italic: true },
        { at: [6.35, 4.3], text: "E", italic: true },
        { at: [2.8, 5.6], text: "4" },
        { at: [1, 2.4], text: "6" },
        { at: [4.2, 3.75], text: "5" },
      ],
      note: "Note: Figure not drawn to scale.",
    },
    options: [
      [
        "7.5",
        "This uses the ratio DB/AD = 6/4, but DB is not a side of the larger triangle.",
      ],
      ["10", "This doubles 5, as if D were the midpoint of AB."],
      ["11", "This adds 6 to 5; similar triangles multiply, they do not add."],
      ["12.5", null],
    ],
    near: "A",
    values: ["5 * (4 + 6) / 4", ["7.5", "10", "11", "12.5"]],
    explanation:
      "Triangles ADE and ABC are similar. The full side is AB = 4 + 6 = 10, so the scale factor is 10/4 = 2.5. Then BC = 5 × 2.5 = 12.5.",
  }),
  typed("044", "lines-angles-triangles", "easy", {
    stem: "In a triangle, the measures of two angles are 48° and 67°. What is the measure, in degrees, of the third angle?",
    acceptedAnswers: ["65"],
    compute: "180 - 48 - 67",
    explanation:
      "The angles of a triangle add to 180°. So the third angle is 180 − 48 − 67 = 65 degrees.",
  }),
  choice("045", "lines-angles-triangles", "hard", {
    stem: "Two sides of a triangle have lengths of 7 and 12. Which could be the length of the third side?",
    options: [
      [
        "4",
        "The two shorter sides would be 4 and 7, and 4 + 7 = 11 is not long enough to reach across 12.",
      ],
      [
        "5",
        "Here 5 + 7 equals 12, so the sides would lie flat in a line, not form a triangle.",
      ],
      ["18", null],
      [
        "19",
        "This equals 7 + 12, so the sides would lie flat in a line, not form a triangle.",
      ],
    ],
    near: "D",
    explanation:
      "The third side must be longer than 12 − 7 = 5 and shorter than 12 + 7 = 19. Only 18 is strictly between them.",
    verification: {
      kind: "predicate",
      variables: ["s"],
      condition: "s > 12 - 7 && s < 12 + 7",
      choicePoints: { A: [4], B: [5], C: [18], D: [19] },
    },
  }),
  typed("046", "right-triangles-trig", "medium", {
    stem: "A ramp rises 5 feet over a horizontal distance of 12 feet. What is the length, in feet, of the ramp’s sloped surface?",
    acceptedAnswers: ["13"],
    compute: "Math.sqrt(5 * 5 + 12 * 12)",
    explanation:
      "The rise, the horizontal distance, and the slope form a right triangle: 5² + 12² = 25 + 144 = 169, and √169 = 13.",
  }),
  choice("047", "right-triangles-trig", "hard", {
    stem: "An equilateral triangle has a height of 9 inches. What is the perimeter, in inches, of the triangle?",
    options: [
      ["27", "This treats the height as if it were a side."],
      [
        "9√3",
        "This is three times 3√3, which is half of a side, so it is half the perimeter.",
      ],
      ["18√3", null],
      [
        "27√3",
        "This uses 9√3 for the side, multiplying the height by √3 instead of dividing it.",
      ],
    ],
    near: "B",
    values: [
      "3 * (2 * 9 / Math.sqrt(3))",
      ["27", "9 * Math.sqrt(3)", "18 * Math.sqrt(3)", "27 * Math.sqrt(3)"],
    ],
    explanation:
      "The height splits the triangle into two 30-60-90 triangles, and 9 is the side across from 60°. Half of a side is 9/√3 = 3√3, so each side is 6√3 and the perimeter is 18√3.",
  }),
  typed("048", "right-triangles-trig", "hard", {
    stem: "In right triangle JKL, angle K is the right angle and tan J = 3/4. The length of the hypotenuse is 35. What is the length of side JK?",
    acceptedAnswers: ["28"],
    compute: "35 * 4 / Math.sqrt(3 * 3 + 4 * 4)",
    explanation:
      "tan J = KL/JK = 3/4, so the sides are in the ratio 3 : 4 : 5. The hypotenuse is 5 × 7 = 35, so JK, the side next to angle J, is 4 × 7 = 28.",
  }),
  choice("049", "circles", "medium", {
    stem: "A circle in the xy-plane has center (−3, 5) and passes through the point (1, 2). Which equation represents the circle?",
    options: [
      [
        "(x + 3)² + (y − 5)² = 5",
        "This puts the radius on the right side instead of the radius squared.",
      ],
      ["(x + 3)² + (y − 5)² = 25", null],
      [
        "(x − 3)² + (y + 5)² = 25",
        "This has center (3, −5), because the signs inside the parentheses are reversed.",
      ],
      [
        "(x + 3)² + (y − 5)² = 7",
        "This adds the distances 4 and 3 instead of using the distance formula.",
      ],
    ],
    near: "C",
    explanation:
      "The radius squared is (1 − (−3))² + (2 − 5)² = 16 + 9 = 25. With center (−3, 5), the equation is (x + 3)² + (y − 5)² = 25.",
    verification: {
      kind: "predicate",
      variables: ["h", "k", "r"],
      condition: "h === -3 && k === 5 && (1 - h) * (1 - h) + (2 - k) * (2 - k) === r",
      choicePoints: { A: [-3, 5, 5], B: [-3, 5, 25], C: [3, -5, 25], D: [-3, 5, 7] },
    },
  }),
  choice("050", "circles", "hard", {
    stem: "In a circle with center O, angle AOB is a central angle with a measure of 5π/6 radians. The radius of the circle is 12. What is the area of the sector formed by angle AOB?",
    options: [
      ["10π", "This is the length of the arc, rθ, not the area of the sector."],
      ["120π", "This uses r²θ and leaves out the factor of 1/2."],
      ["144π", "This is the area of the whole circle."],
      ["60π", null],
    ],
    near: "B",
    values: [
      "0.5 * 12 * 12 * 5 * Math.PI / 6",
      ["10 * Math.PI", "120 * Math.PI", "144 * Math.PI", "60 * Math.PI"],
    ],
    explanation:
      "A full circle is 2π radians, so the angle is (5π/6)/(2π) = 5/12 of the circle. The circle’s area is 144π, and 5/12 of that is 60π.",
  }),
  typed("051", "circles", "easy", {
    stem: "An angle has a measure of 7π/9 radians. What is the measure of the angle in degrees?",
    acceptedAnswers: ["140"],
    compute: "7 * 180 / 9",
    explanation: "π radians is 180 degrees, so replace π with 180: 7(180)/9 = 140.",
  }),
];
