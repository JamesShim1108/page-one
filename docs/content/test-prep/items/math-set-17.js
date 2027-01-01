// Seventeenth math set. It is weighted to algebra and advanced math, which make up
// about 70% of the math section. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s17");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Algebra ----------
  typed("001", "linear-equations-one", "easy", {
    stem: "A printer uses 3 cartridges of ink for every 1,050 pages. At this rate, x cartridges are needed for 2,800 pages, so 350x = 2,800. What is the value of x?",
    acceptedAnswers: ["8"],
    compute: "2800 / 350",
    explanation: "Divide both sides by 350: x = 2,800/350 = 8.",
  }),
  typed("002", "linear-equations-one", "medium", {
    stem: "If 7(2x − 3) − 4(2x − 3) = 27, what is the value of 2x − 3?",
    acceptedAnswers: ["9"],
    compute: "27 / (7 - 4)",
    explanation:
      "Treat 2x − 3 as one quantity. Seven of them minus four of them is three of them, so 3(2x − 3) = 27 and 2x − 3 = 9. There is no need to find x.",
  }),
  choice("003", "linear-equations-one", "hard", {
    stem: "a(3x + 2) = 12x − 5\n\nIn the given equation, a is a constant. For which value of a does the equation have no solution?",
    options: [
      ["3", "Then 9x + 6 = 12x − 5, which has one solution."],
      ["4", null],
      ["12", "The coefficient on the left is 3a rather than a."],
      ["−5/2", "This makes the constants equal and leaves one solution, x = 0."],
    ],
    near: "C",
    values: ["12 / 3", ["3", "4", "12", "R(-5, 2)"]],
    explanation:
      "There is no solution when the x-terms match and the constants do not. The x-terms match when 3a = 12, so a = 4. Then 12x + 8 = 12x − 5, which is never true.",
  }),
  choice("004", "linear-equations-two", "easy", {
    stem: "A bakery sells muffins for $3 each and loaves of bread for $7 each. On Monday, it sold m muffins and b loaves of bread for a total of $413. Which equation represents this situation?",
    options: [
      ["7m + 3b = 413", "This gives each item the price of the other."],
      ["10(m + b) = 413", "This charges $10 for each item sold."],
      ["m + b = 413", "This counts the items rather than the dollars."],
      ["3m + 7b = 413", null],
    ],
    near: "A",
    // The value for 5 muffins and 2 loaves: 15 + 14 = 29.
    values: [
      "3 * 5 + 7 * 2",
      ["7 * 5 + 3 * 2", "10 * (5 + 2)", "5 + 2", "3 * 5 + 7 * 2"],
    ],
    explanation:
      "The muffins bring in 3m dollars and the bread brings in 7b dollars. Together they make 3m + 7b = 413.",
  }),
  choice("005", "linear-equations-two", "medium", {
    stem: "In the xy-plane, line k passes through the points (0, −4) and (6, 0). Which equation defines line k?",
    options: [
      ["2x − 3y = 12", null],
      ["3x − 2y = 8", "At (6, 0), the left side is 18."],
      ["2x + 3y = 12", "At (0, −4), the left side is −12."],
      ["6x − 4y = 0", "This line passes through the origin."],
    ],
    near: "C",
    // The left side minus the right side at (0, -4) and at (6, 0).
    verification: {
      kind: "predicate",
      variables: ["p", "q"],
      condition: "p === 0 && q === 0",
      choicePoints: { A: [0, 0], B: [0, 10], C: [-24, 0], D: [16, 36] },
    },
    explanation:
      "Test both points. In 2x − 3y = 12, the point (0, −4) gives 0 + 12 = 12, and the point (6, 0) gives 12 − 0 = 12. Both are true.",
  }),
  typed("006", "linear-equations-two", "hard", {
    stem: "In the xy-plane, line p is defined by 5x − 2y = 9. Line q is perpendicular to line p and passes through the point (10, 1). What is the y-coordinate of the y-intercept of line q?",
    acceptedAnswers: ["5"],
    compute: "1 + 10 * 2 / 5",
    explanation:
      "Line p has a slope of 5/2, so line q has a slope of −2/5. From (10, 1), go back 10 units to x = 0. The value of y rises by 10(2/5) = 4, to 5.",
  }),
  typed("007", "linear-functions", "easy", {
    stem: "The function f is defined by f(x) = 4x − 15. For what value of x is f(x) = 21?",
    acceptedAnswers: ["9"],
    compute: "(21 + 15) / 4",
    explanation: "Set 4x − 15 equal to 21. Then 4x = 36, and x = 9.",
  }),
  choice("008", "linear-functions", "medium", {
    stem: "The function C(d) = 45d + 30 gives the total cost, in dollars, of renting a kayak for d days. What is the best interpretation of the number 30 in this context?",
    options: [
      [
        "The cost of each day of the rental",
        "This is 45, the number that is multiplied by d.",
      ],
      ["The cost of a rental that lasts for 30 days", "This would be 45(30) + 30."],
      [
        "The number of days that a person can afford",
        "The variable d stands for the number of days.",
      ],
      ["The part of the cost that does not depend on the number of days", null],
    ],
    near: "A",
    // m: the money left when d is 0.
    verification: {
      kind: "predicate",
      variables: ["m"],
      condition: "m === 45 * 0 + 30",
      choicePoints: { A: [45], B: [1380], C: [1], D: [30] },
    },
    explanation:
      "When d changes, 45d changes, and 30 remains the same. It is a fixed charge, such as a fee for a life jacket.",
  }),
  choice("009", "linear-functions", "hard", {
    stem: "For the linear function g, g(3) = 11 and g(8) = −4. Which equation defines g?",
    options: [
      ["g(x) = −3x + 11", "Here g(3) is 2, since 11 is the value at 3 rather than at 0."],
      ["g(x) = 3x + 2", "Here g(8) is 26, but the values fall as x rises."],
      ["g(x) = −3x + 20", null],
      ["g(x) = −(1/3)x + 12", "The slope is inverted, so g(8) is not −4."],
    ],
    near: "A",
    // The values of each function at 3 and at 8 (three times the values for D).
    verification: {
      kind: "predicate",
      variables: ["p", "q"],
      condition: "p === 11 && q === -4",
      choicePoints: { A: [2, -13], B: [11, 26], C: [11, -4], D: [11, 9.3] },
    },
    explanation: "The slope is (−4 − 11)/(8 − 3) = −3. Then 11 = −3(3) + b, so b = 20.",
  }),
  choice("010", "linear-functions", "medium", {
    stem: "The graph shows the amount of water, in gallons, that is left in a tank x minutes after a pump is turned on. How many gallons does the pump remove each minute?",
    figure: {
      type: "plot",
      alt: "A line in the xy-plane that falls from (0, 60) to (15, 0).",
      x: axis(0, 18, 3, "Minutes"),
      y: axis(0, 70, 10, "Gallons"),
      curves: [{ expression: "60 - 4 * x", from: 0, to: 15 }],
    },
    options: [
      ["4", null],
      ["15", "This is the number of minutes that it takes to empty the tank."],
      ["60", "This is the amount of water at the start."],
      ["1/4", "This is the number of minutes that it takes to remove 1 gallon."],
    ],
    near: "B",
    values: ["60 / 15", ["4", "15", "60", "R(1, 4)"]],
    explanation:
      "The tank loses 60 gallons in 15 minutes, so it loses 60/15 = 4 gallons each minute.",
  }),
  typed("011", "linear-systems", "medium", {
    stem: "A theater sold 210 tickets for a play. Adult tickets cost $12 each, and student tickets cost $7 each. The theater collected $2,070 in all. How many student tickets were sold?",
    acceptedAnswers: ["90"],
    compute: "(12 * 210 - 2070) / (12 - 7)",
    explanation:
      "If all 210 had been adult tickets, the total would have been $2,520. That is $450 too much. Each student ticket brings in $5 less, so there were 450/5 = 90 student tickets.",
  }),
  choice("012", "linear-systems", "hard", {
    stem: "6x − 9y = 15\nkx + 12y = −20\n\nIn the given system of equations, k is a constant. The system has infinitely many solutions. What is the value of k?",
    options: [
      ["−6", "The second equation is −4/3 of the first, not −1 of it."],
      [
        "8",
        "This has the incorrect sign, because the second equation is −4/3 of the first.",
      ],
      ["−8", null],
      ["−9/2", "This multiplies 6 by −3/4, which is the ratio inverted."],
    ],
    near: "B",
    values: ["6 * 12 / -9", ["-6", "8", "-8", "R(-9, 2)"]],
    explanation:
      "Both equations must describe one line. Since 12 is −4/3 of −9, and −20 is −4/3 of 15, k must be −4/3 of 6, which is −8.",
  }),
  typed("013", "linear-systems", "easy", {
    stem: "3x + y = 19\n3x − y = 5\n\nThe solution to the given system of equations is (x, y). What is the value of x?",
    acceptedAnswers: ["4"],
    compute: "(19 + 5) / 6",
    explanation: "Add the equations. The y-terms cancel, so 6x = 24 and x = 4.",
  }),
  typed("014", "linear-inequalities", "medium", {
    stem: "An elevator can hold at most 2,500 pounds. A worker who weighs 180 pounds wants to bring up boxes that weigh 65 pounds each. What is the greatest number of boxes that can go up with the worker in one trip?",
    acceptedAnswers: ["35"],
    compute: "Math.floor((2500 - 180) / 65)",
    explanation:
      "The boxes can weigh at most 2,500 − 180 = 2,320 pounds. Since 2,320/65 is about 35.7, there is room for 35 boxes. A 36th would be too much.",
  }),
  choice("015", "linear-inequalities", "hard", {
    stem: "y > 2x − 1\ny ≤ −x + 8\n\nWhich point (x, y) is a solution to the given system of inequalities in the xy-plane?",
    options: [
      ["(3, 5)", "The first inequality needs y to be greater than 5, and 5 is not."],
      ["(4, 4)", "The first inequality needs y to be greater than 7."],
      ["(2, 7)", "The second inequality needs y to be 6 or less."],
      ["(1, 7)", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y > 2 * x - 1 && y <= -x + 8",
      choicePoints: { A: [3, 5], B: [4, 4], C: [2, 7], D: [1, 7] },
    },
    explanation:
      "For (1, 7), the first inequality says 7 > 1, and the second says 7 ≤ 7. Both are true. A point on the line y = 2x − 1, such as (3, 5), is not a solution, because that inequality has no “or equal to.”",
  }),

  // ---------- Advanced math ----------
  choice("016", "equivalent-expressions", "easy", {
    stem: "Which expression is equivalent to 8x³ − 12x²?",
    options: [
      ["4x²(2x − 3)", null],
      ["4x²(2x − 12)", "The second term must also be divided by 4."],
      ["4x(2x − 3)", "This is 8x² − 12x."],
      ["−4x⁵", "Terms with different powers of x cannot be combined."],
    ],
    near: "B",
    // The value at x = 2 is 64 - 48.
    values: ["8 * 8 - 12 * 4", ["16 * 1", "16 * -8", "8 * 1", "-4 * 32"]],
    explanation: "Both terms have a factor of 4x². Dividing each by 4x² leaves 2x − 3.",
  }),
  typed("017", "equivalent-expressions", "medium", {
    stem: "The expression (3x − 5)(2x + 7) can be written as 6x² + bx − 35, where b is a constant. What is the value of b?",
    acceptedAnswers: ["11"],
    compute: "3 * 7 - 5 * 2",
    explanation:
      "The x-terms come from 3x(7) = 21x and −5(2x) = −10x. Their sum is 11x, so b = 11.",
  }),
  choice("018", "equivalent-expressions", "hard", {
    stem: "Which expression is equivalent to 3/(x − 2) + 5/(x + 1), where x > 2?",
    options: [
      ["8/(2x − 1)", "Fractions are not added by adding the tops and the bottoms."],
      ["(8x − 7)/((x − 2)(x + 1))", null],
      ["(8x − 1)/((x − 2)(x + 1))", "This multiplies each top by its own bottom."],
      ["15/((x − 2)(x + 1))", "This is the product rather than the sum."],
    ],
    near: "C",
    // The value at x = 4 is 3/2 + 1 = 5/2.
    values: ["R(5, 2)", ["R(8, 7)", "R(25, 10)", "R(31, 10)", "R(15, 10)"]],
    explanation:
      "Give both fractions the denominator (x − 2)(x + 1). The top becomes 3(x + 1) + 5(x − 2) = 3x + 3 + 5x − 10 = 8x − 7.",
  }),
  typed("019", "equivalent-expressions", "medium", {
    stem: "If x > 0 and √(x⁵) · √(x³) = xⁿ, where n is a constant, what is the value of n?",
    acceptedAnswers: ["4"],
    compute: "(5 + 3) / 2",
    explanation:
      "The product is √(x⁵ · x³) = √(x⁸) = x⁴. In powers, x to the 5/2 times x to the 3/2 is x to the 8/2.",
  }),
  typed("020", "nonlinear-equations", "easy", {
    stem: "(x − 7)² = 0\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["7"],
    compute: "7",
    explanation: "Only 0 has a square of 0, so x − 7 = 0 and x = 7.",
  }),
  typed("021", "nonlinear-equations", "medium", {
    stem: "2x² − 7x − 15 = 0\n\nWhat is the positive solution to the given equation?",
    acceptedAnswers: ["5"],
    compute: "(7 + Math.sqrt(49 + 120)) / 4",
    explanation:
      "The left side factors as (2x + 3)(x − 5). The solutions are −3/2 and 5, and the positive one is 5.",
  }),
  choice("022", "nonlinear-equations", "hard", {
    stem: "4x² + bx + 9 = 0\n\nIn the given equation, b is a constant. The equation has no real solutions. Which of the following could be the value of b?",
    options: [
      ["13", "Then b² − 144 is 25, so there are two real solutions."],
      ["12", "Then b² − 144 is 0, so there is one real solution."],
      ["−11", null],
      ["15", "Then b² − 144 is 81, so there are two real solutions."],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["b"],
      condition: "b * b - 144 < 0",
      choicePoints: { A: [13], B: [12], C: [-11], D: [15] },
    },
    explanation:
      "There are no real solutions when b² − 4(4)(9) is negative, which means b² < 144. Therefore, b must be between −12 and 12.",
  }),
  typed("023", "nonlinear-equations", "hard", {
    stem: "|2x − 9| = 15\n\nWhat is the sum of the solutions to the given equation?",
    acceptedAnswers: ["9"],
    compute: "(9 + 15) / 2 + (9 - 15) / 2",
    explanation:
      "Either 2x − 9 = 15, so x = 12, or 2x − 9 = −15, so x = −3. The sum is 12 + (−3) = 9.",
  }),
  choice("024", "nonlinear-functions", "easy", {
    stem: "The function f is defined by f(x) = 5 · 2ˣ. What is the value of f(3)?",
    options: [
      ["30", "This multiplies 5, 2, and 3."],
      ["1,000", "This multiplies 5 by 2 first and then uses the exponent."],
      ["40", null],
      ["13", "This adds 5 and 8."],
    ],
    near: "B",
    values: ["5 * 8", ["30", "1000", "40", "13"]],
    explanation: "Work out the power first: 2³ = 8. Then 5 · 8 = 40.",
  }),
  choice("025", "nonlinear-functions", "medium", {
    stem: "A sample contains 640 bacteria. The number of bacteria doubles every 3 hours. Which function gives the number of bacteria after t hours?",
    options: [
      ["N(t) = 640(2)^(3t)", "This doubles three times in every hour."],
      ["N(t) = 640(2)^(t/3)", null],
      ["N(t) = 640(3)^(t/2)", "This triples the number every 2 hours."],
      ["N(t) = 640 + 2t/3", "This adds the same small number each hour."],
    ],
    near: "A",
    // The value after 6 hours is 640 times 4.
    values: ["640 * 4", ["640 * 2 ** 18", "640 * 4", "640 * 27", "640 + 4"]],
    explanation:
      "After 3 hours, the number should be 640(2), and after 6 hours, 640(2)(2). The exponent counts groups of 3 hours, so it is t/3.",
  }),
  choice("026", "nonlinear-functions", "hard", {
    stem: "The graph of the function y = f(x) is shown. How many solutions does the equation f(x) = 3 have?",
    figure: {
      type: "plot",
      alt: "A curve in the xy-plane shaped like a letter W with rounded bottoms. It has low points at (−2, −1) and (2, −1) and a high point between them at (0, 3).",
      x: axis(-4, 4, 1, "x"),
      y: axis(-2, 6, 1, "y"),
      curves: [{ expression: "(x ** 2 - 4) ** 2 / 4 - 1", from: -3, to: 3 }],
    },
    options: [
      ["1", "This counts only the high point at (0, 3)."],
      ["2", "This counts only the two outer points."],
      ["3", null],
      ["4", "A line slightly lower than y = 3 would meet the curve four times."],
    ],
    near: "D",
    // The curve is at 3 when (x² − 4)² = 16, so x² = 0 or x² = 8.
    values: ["1 + 2", ["1", "2", "3", "4"]],
    explanation:
      "Draw the line y = 3. It meets the curve once on the left arm, once at the high point (0, 3), and once on the right arm.",
  }),
  typed("027", "nonlinear-functions", "medium", {
    stem: "The function f is defined by f(x) = (x − 3)(x + 11). For what value of x does f(x) reach its minimum?",
    acceptedAnswers: ["-4"],
    compute: "(3 - 11) / 2",
    explanation:
      "The graph crosses the x-axis at 3 and at −11. The lowest point of the parabola is halfway between them, at (3 − 11)/2 = −4.",
  }),

  // ---------- Data analysis and geometry ----------
  typed("028", "percentages", "medium", {
    stem: "After a 15% discount, a jacket costs $68. What was the price of the jacket, in dollars, before the discount?",
    acceptedAnswers: ["80"],
    compute: "68 * 100 / 85",
    explanation:
      "The price after the discount is 85% of the old price. Therefore, 0.85p = 68, and p = 80. Adding 15% of 68 would give too little, because the 15% was taken from the larger price.",
  }),
  choice("029", "ratios-rates", "medium", {
    stem: "A car travels at a constant speed of 66 feet per second. What is its speed in miles per hour? (1 mile = 5,280 feet)",
    options: [
      ["45", null],
      ["96.8", "This multiplies by 5,280/3,600 instead of dividing."],
      ["0.75", "This is the speed in miles per minute."],
      ["66", "This does not change the units."],
    ],
    near: "C",
    values: ["R(66 * 3600, 5280)", ["45", "R(484, 5)", "R(3, 4)", "66"]],
    explanation:
      "In one hour there are 3,600 seconds, so the car goes 66(3,600) = 237,600 feet. Divide by 5,280 feet per mile to obtain 45 miles.",
  }),
  typed("030", "circles", "medium", {
    stem: "A circle has a radius of 12 inches. An arc of the circle has a length of 5π inches. What is the measure, in degrees, of the central angle for this arc?",
    acceptedAnswers: ["75"],
    compute: "5 * 360 / 24",
    explanation:
      "The entire circle is 2π(12) = 24π inches around. The arc is 5π/24π = 5/24 of it, and 5/24 of 360° is 75°.",
  }),
];
