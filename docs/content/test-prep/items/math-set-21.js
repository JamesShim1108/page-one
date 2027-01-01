// Twenty-first math set. About two questions for every skill, medium and hard, with
// graphs, tables, and a figure. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s21");
const axis = (min, max, step, label) => ({ min, max, step, label });

const idea = (answer) => ({
  kind: "predicate",
  variables: ["t"],
  condition: "t === 1",
  choicePoints: Object.fromEntries(
    ["A", "B", "C", "D"].map((id) => [id, [id === answer ? 1 : 0]]),
  ),
});

export const items = [
  // ---------- Algebra ----------
  typed("001", "linear-equations-one", "medium", {
    stem: "5 − (3x − 1)/2 = x\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["11/5", "2.2"],
    compute: "R(11, 5)",
    explanation:
      "Multiply every term by 2: 10 − (3x − 1) = 2x. That gives 11 − 3x = 2x, so 5x = 11, and x = 11/5.",
  }),
  choice("002", "linear-equations-one", "hard", {
    stem: "The equation a(x + 3) − 2(x − b) = 5x + 20 is true for all values of x, where a and b are constants. What is the value of b?",
    options: [
      ["7", "This is a, which comes from matching the x terms."],
      ["1/2", "The constant terms give 21 + 2b = 20, so b is negative."],
      ["−1/2", null],
      ["41/2", "This adds 21 to 20, but it must be subtracted."],
    ],
    near: "B",
    values: ["(20 - 3 * 7) / 2", ["7", "0.5", "-0.5", "20.5"]],
    explanation:
      "Match the x terms: a − 2 = 5, so a = 7. Then match the constants: 3(7) + 2b = 20, so 2b = −1, and b = −1/2.",
  }),
  choice("003", "linear-equations-two", "medium", {
    stem: "The graph shows the number of gallons of water, y, that are left in a tank x minutes after a drain is opened. Which equation represents the graph?",
    figure: {
      type: "plot",
      alt: "A line that falls from (0, 40) to (8, 0). The points (0, 40) and (8, 0) are marked.",
      x: axis(0, 10, 1, "Minutes"),
      y: axis(0, 50, 10, "Gallons"),
      lines: [
        {
          points: [
            [0, 40],
            [8, 0],
          ],
        },
      ],
      points: [
        [0, 40],
        [8, 0],
      ],
    },
    options: [
      ["y = 40 − 8x", "The 8 is the number of minutes, not the rate."],
      ["y = 40 + 5x", "This tank would fill up."],
      ["y = 8 − 5x", "The graph crosses the y-axis at 40."],
      ["y = 40 − 5x", null],
    ],
    near: "A",
    values: ["40 - (40 / 8) * 2", ["24", "50", "-2", "30"]],
    explanation:
      "The tank starts with 40 gallons and loses all of it in 8 minutes. That is 40/8 = 5 gallons a minute.",
  }),
  typed("004", "linear-equations-two", "hard", {
    stem: "Line k has the equation 3x − 4y = 24. Line m is perpendicular to line k and passes through the x-intercept of line k. What is the y-coordinate of the y-intercept of line m?",
    acceptedAnswers: ["32/3", "10.66", "10.67"],
    compute: "R(4, 3).mul(8)",
    explanation:
      "Line k crosses the x-axis at (8, 0), and its slope is 3/4. Line m has the slope −4/3, so y = −(4/3)(x − 8). At x = 0, y = 32/3.",
  }),
  typed("005", "linear-functions", "medium", {
    stem: "The table shows three values of x and the values of f(x) for a linear function f. If f(k) = −15, what is the value of k?",
    table: {
      title: "Values of f",
      data: "illustrative",
      columns: ["x", "f(x)"],
      rows: [
        ["−2", "11"],
        ["1", "5"],
        ["4", "−1"],
      ],
    },
    acceptedAnswers: ["11"],
    compute: "4 + (-1 + 15) / 2",
    explanation:
      "f(x) falls by 6 when x increases by 3, so the slope is −2. From −1 down to −15 is 14, which takes 7 more steps: k = 4 + 7 = 11.",
  }),
  choice("006", "linear-functions", "hard", {
    stem: "A candle that is 9 inches tall burns at a constant rate and is 6.6 inches tall after 3 hours. A second candle, 7 inches tall, is lit at the same time and burns at half that rate. After how many hours are the candles the same height?",
    options: [
      ["5", null],
      ["2.5", "This uses the rate of the first candle, 0.8, for the gap between them."],
      ["11.25", "This is the time in which the first candle burns up."],
      ["7.8", "This is 9 − 0.4(3), a height rather than a time."],
    ],
    near: "B",
    values: ["(9 - 7) / ((9 - 6.6) / 3 / 2)", ["5", "2.5", "11.25", "7.8"]],
    explanation:
      "The first candle loses 2.4/3 = 0.8 inch an hour, and the second loses 0.4. The gap of 2 inches closes by 0.4 inch an hour, so it takes 2/0.4 = 5 hours.",
  }),
  typed("007", "linear-systems", "medium", {
    stem: "x + y = 19\n3x − 2y = 2\n\nThe solution to the given system of equations is (x, y). What is the value of x − y?",
    acceptedAnswers: ["-3"],
    compute: "8 - 11",
    explanation:
      "Double the first equation and add it to the second: 5x = 40, so x = 8. Then y = 11, and x − y = −3.",
  }),
  choice("008", "linear-systems", "hard", {
    stem: "A chemist mixes a solution that is 10% salt with a solution that is 25% salt to make 60 liters of a solution that is 20% salt. How many liters of the 25% solution does she use?",
    options: [
      ["20", "This is the amount of the 10% solution."],
      ["48", "This treats all 12 liters of salt as if they came from the 25% solution."],
      ["40", null],
      ["30", "Equal amounts would give 17.5% salt."],
    ],
    near: "A",
    values: ["(0.2 * 60 - 0.1 * 60) / (0.25 - 0.1)", ["20", "48", "40", "30"]],
    explanation:
      "Let x be the liters of the 25% solution: 0.25x + 0.10(60 − x) = 0.20(60). That is 0.15x + 6 = 12, so x = 40.",
  }),
  choice("009", "linear-inequalities", "medium", {
    stem: "A print shop charges $45 to set up a job and $0.60 for each flyer. A club needs at least 250 flyers and can spend at most $300. Which inequality gives all possible numbers of flyers, n, that the club can order?",
    options: [
      ["n ≤ 425", "This omits that the club needs at least 250."],
      ["250 ≤ n ≤ 425", null],
      ["250 ≤ n ≤ 500", "This omits the $45 for the setup."],
      ["250 ≤ n ≤ 575", "This adds the $45 to the budget."],
    ],
    near: "C",
    verification: idea("B"),
    explanation:
      "45 + 0.60n ≤ 300 gives 0.60n ≤ 255, so n ≤ 425. The club also needs n ≥ 250.",
  }),
  typed("010", "linear-inequalities", "hard", {
    stem: "The point (x, y) is a solution to the system of inequalities y ≥ 2x − 3 and x + y ≤ 12. What is the greatest possible value of x?",
    acceptedAnswers: ["5"],
    compute: "(12 + 3) / 3",
    explanation:
      "y must be at least 2x − 3 and at most 12 − x. Such a y exists only if 2x − 3 ≤ 12 − x, or x ≤ 5.",
  }),

  // ---------- Advanced math ----------
  choice("011", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to (2x − 3)(x² + 4x − 1)?",
    options: [
      ["2x³ + 5x² + 10x + 3", "The product of −3 and 4x is −12x, not 12x."],
      ["2x³ + 5x² − 14x + 3", null],
      ["2x³ + 8x² − 2x − 3", "This multiplies by 2x and then only subtracts 3."],
      ["2x³ + 11x² + 10x − 3", "This is the product with 2x + 3."],
    ],
    near: "A",
    values: ["(2 * 2 - 3) * (4 + 8 - 1)", ["59", "11", "41", "77"]],
    explanation:
      "Multiply by 2x to obtain 2x³ + 8x² − 2x. Multiply by −3 to obtain −3x² − 12x + 3. Add the like terms.",
  }),
  typed("012", "equivalent-expressions", "hard", {
    stem: "For x > 2, the expression 3/(x − 2) − 1/(x + 2) is equivalent to (ax + b)/(x² − 4), where a and b are constants. What is the value of a + b?",
    acceptedAnswers: ["10"],
    compute: "3 - 1 + 3 * 2 + 2",
    explanation:
      "With the common denominator, the top is 3(x + 2) − (x − 2) = 2x + 8. Therefore, a = 2 and b = 8.",
  }),
  choice("013", "nonlinear-equations", "medium", {
    stem: "What is the product of the solutions to the equation |2x − 5| = 11?",
    options: [
      ["5", "This is the sum of the solutions."],
      ["8", "This is only one of the solutions."],
      ["24", "One of the solutions is negative, so the product is negative."],
      ["−24", null],
    ],
    near: "C",
    values: ["((5 + 11) / 2) * ((5 - 11) / 2)", ["5", "8", "24", "-24"]],
    explanation:
      "2x − 5 = 11 gives x = 8, and 2x − 5 = −11 gives x = −3. The product is −24.",
  }),
  typed("014", "nonlinear-equations", "hard", {
    stem: "The solutions to the equation x² − 10x + 18 = 0 can be written as 5 + √k and 5 − √k, where k is a constant. What is the value of k?",
    acceptedAnswers: ["7"],
    compute: "25 - 18",
    explanation:
      "Complete the square: x² − 10x + 25 = 25 − 18, so (x − 5)² = 7, and x = 5 ± √7.",
  }),
  choice("015", "nonlinear-equations", "hard", {
    stem: "What is the positive solution to the equation 2/x + 3/(x + 1) = 2?",
    options: [
      ["1/2", "One of the solutions is −1/2, and it is not positive."],
      ["2", null],
      [
        "3/4",
        "This adds the fractions as 5/(2x + 1), but fractions need a common denominator.",
      ],
      ["3", "This gives 2/3 + 3/4, which is less than 2."],
    ],
    near: "A",
    values: ["(3 + Math.sqrt(9 + 16)) / 4", ["0.5", "2", "0.75", "3"]],
    explanation:
      "Multiply by x(x + 1): 2(x + 1) + 3x = 2x(x + 1). This becomes 2x² − 3x − 2 = 0, or (2x + 1)(x − 2) = 0. The positive solution is 2.",
  }),
  typed("016", "nonlinear-equations", "medium", {
    stem: "y = x² − 3x\ny = 2x + 14\n\nThe graphs of the given equations meet at two points. What is the greater of the two x-coordinates?",
    acceptedAnswers: ["7"],
    compute: "(5 + Math.sqrt(25 + 56)) / 2",
    explanation:
      "Set the two equal: x² − 5x − 14 = 0, or (x − 7)(x + 2) = 0. The greater solution is 7.",
  }),
  choice("017", "nonlinear-functions", "medium", {
    stem: "The graph of y = f(x) is a parabola. Which equation could define f?",
    figure: {
      type: "plot",
      alt: "A parabola that opens upward, crosses the x-axis at 1 and 5, and has its lowest point at (3, −4). These three points are marked.",
      x: axis(-1, 7, 1, "x"),
      y: axis(-5, 6, 1, "y"),
      curves: [{ expression: "(x - 1) * (x - 5)", from: -0.15, to: 6.15 }],
      points: [
        [1, 0],
        [5, 0],
        [3, -4],
      ],
    },
    options: [
      ["f(x) = (x + 1)(x + 5)", "This graph crosses the x-axis at −1 and −5."],
      ["f(x) = (x − 3)² + 4", "The lowest point of this graph is (3, 4)."],
      ["f(x) = (x − 1)(x − 5)", null],
      ["f(x) = (x + 3)² − 4", "The lowest point of this graph is (−3, −4)."],
    ],
    near: "A",
    values: ["(3 - 1) * (3 - 5)", ["32", "4", "-4", "32"]],
    explanation:
      "The zeros are 1 and 5, so the factors are x − 1 and x − 5. Check the lowest point: f(3) = (2)(−2) = −4.",
  }),
  typed("018", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = a · bˣ, where a and b are positive constants. If f(0) = 12 and f(2) = 27, what is the value of f(4)?",
    acceptedAnswers: ["243/4", "60.75"],
    compute: "R(27, 12).mul(27)",
    explanation:
      "From x = 0 to x = 2, the value is multiplied by 27/12 = 9/4. From x = 2 to x = 4 it is multiplied by 9/4 again: 27(9/4) = 243/4.",
  }),
  choice("019", "nonlinear-functions", "hard", {
    stem: "The function h(t) = −16t² + 48t + 28 gives the height, in feet, of a ball t seconds after it is thrown from a balcony. What is the maximum height of the ball, in feet?",
    options: [
      ["1.5", "This is the time at which the ball is highest."],
      ["64", null],
      ["28", "This is the height at which the ball starts."],
      ["36", "This is how far the ball rises above the balcony."],
    ],
    near: "D",
    values: ["-16 * 1.5 * 1.5 + 48 * 1.5 + 28", ["1.5", "64", "28", "36"]],
    explanation: "The vertex is at t = −48/(2(−16)) = 1.5. h(1.5) = −36 + 72 + 28 = 64.",
  }),
  typed("020", "nonlinear-functions", "medium", {
    stem: "The graph of y = 2ˣ + k, where k is a constant, passes through the point (3, 5). What is the y-coordinate of its y-intercept?",
    acceptedAnswers: ["-2"],
    compute: "2 ** 0 + (5 - 2 ** 3)",
    explanation: "5 = 2³ + k gives k = −3. At x = 0, y = 2⁰ − 3 = 1 − 3 = −2.",
  }),

  // ---------- Problem solving and data analysis ----------
  choice("021", "ratios-rates", "medium", {
    stem: "A recipe for 12 muffins uses 2.25 cups of flour. At this rate, how many cups of flour are needed for 20 muffins?",
    options: [
      ["10.25", "This adds 8 cups because there are 8 more muffins."],
      ["1.35", "This multiplies by 12/20 rather than by 20/12."],
      ["4.5", "This is the amount for 24 muffins."],
      ["3.75", null],
    ],
    near: "C",
    values: ["(2.25 * 20) / 12", ["10.25", "1.35", "4.5", "3.75"]],
    explanation:
      "Each muffin takes 2.25/12 = 0.1875 cup. For 20 muffins, that is 3.75 cups.",
  }),
  typed("022", "ratios-rates", "hard", {
    stem: "A city has an area of 48 square miles and a population density of 2,400 people per square mile. It adds a neighboring area of 12 square miles that has 900 people per square mile. What is the population density of the larger city, in people per square mile?",
    acceptedAnswers: ["2100"],
    compute: "(48 * 2400 + 12 * 900) / 60",
    explanation:
      "The populations are 48(2,400) = 115,200 and 12(900) = 10,800, which add to 126,000. Divide by 60 square miles to obtain 2,100.",
  }),
  choice("023", "percentages", "medium", {
    stem: "At a school, 40% of the students play a sport, and 30% of those who play a sport play more than one. If 54 students play more than one sport, how many students are at the school?",
    options: [
      ["180", "This is the number of students who play a sport."],
      ["450", null],
      ["135", "This divides 54 by 0.40 only."],
      ["77", "This divides 54 by 0.70, the sum of the two rates."],
    ],
    near: "A",
    values: ["54 / (0.4 * 0.3)", ["180", "450", "135", "77"]],
    explanation:
      "30% of 40% is 0.30(0.40) = 0.12 of all the students. If 0.12n = 54, then n = 450.",
  }),
  typed("024", "percentages", "hard", {
    stem: "The number x is 125% of the number y, and y is 40% of the number z. All three numbers are positive. The number x is p% of z. What is the value of p?",
    acceptedAnswers: ["50"],
    compute: "1.25 * 0.4 * 100",
    explanation: "x = 1.25y and y = 0.40z, so x = 1.25(0.40)z = 0.50z. That is 50% of z.",
  }),
  choice("025", "one-variable-data", "medium", {
    stem: "The table shows how many books each of 20 students read in March. What is the median number of books?",
    table: {
      title: "Books read in March",
      data: "illustrative",
      columns: ["Books", "Students"],
      rows: [
        ["0", "3"],
        ["1", "5"],
        ["2", "6"],
        ["3", "4"],
        ["4", "2"],
      ],
    },
    options: [
      ["1", "Only 8 of the 20 students read 1 book or fewer."],
      ["1.85", "This is the mean."],
      ["2", null],
      ["6", "This is the greatest number of students in one row."],
    ],
    near: "B",
    values: ["2", ["1", "1.85", "2", "6"]],
    explanation:
      "The median lies between the 10th and the 11th student in order. The first two rows hold 8 students and the next row holds students 9 to 14, so both of them read 2 books.",
  }),
  choice("026", "one-variable-data", "hard", {
    stem: "Data set A is 4, 6, 8, 10, 12. Data set B is 4, 8, 8, 8, 12. Which statement compares the two data sets correctly?",
    options: [
      [
        "The means are equal, and the standard deviations are equal.",
        "The ranges are equal, but the values of set A lie farther from the mean.",
      ],
      ["The means are equal, and set A has the greater standard deviation.", null],
      [
        "Set A has the greater mean, and the standard deviations are equal.",
        "Both sets total 40.",
      ],
      [
        "The means are equal, and set B has the greater standard deviation.",
        "Three of the five values in set B are exactly at the mean.",
      ],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "Each set totals 40, so each mean is 8. In set B, three values sit at the mean. In set A only one does, so its values are more spread out.",
  }),
  choice("027", "two-variable-data", "medium", {
    stem: "The scatterplot shows the length, in centimeters, of a plant over 10 weeks, with a line of best fit. If the trend continues, what length does the line predict for week 14?",
    figure: {
      type: "plot",
      alt: "Scatterplot of length against weeks with a line of best fit that passes through (0, 5) and (10, 25). The points are (1, 8), (3, 10), (4, 14), (6, 16), (8, 22), and (9, 22).",
      x: axis(0, 10, 1, "Weeks"),
      y: axis(0, 30, 5, "Length (cm)"),
      points: [
        [1, 8],
        [3, 10],
        [4, 14],
        [6, 16],
        [8, 22],
        [9, 22],
      ],
      lines: [
        {
          points: [
            [0, 5],
            [10, 25],
          ],
        },
      ],
    },
    options: [
      ["28", "This omits the 5 centimeters at the start."],
      ["33", null],
      [
        "29",
        "This adds 4 to the length at week 10, but the line gains 2 centimeters a week.",
      ],
      ["35", "This is 14 times 25/10, which would fit a line through the origin."],
    ],
    near: "C",
    values: ["5 + ((25 - 5) / 10) * 14", ["28", "33", "29", "35"]],
    explanation:
      "The line starts at 5 and rises 20 centimeters in 10 weeks, or 2 a week. At week 14 it gives 5 + 2(14) = 33.",
  }),
  choice("028", "two-variable-data", "hard", {
    stem: "The table shows the value, in dollars, of a machine x years after it was bought. Which function best models the data?",
    table: {
      title: "Value of the machine",
      data: "illustrative",
      columns: ["x", "Value"],
      rows: [
        ["0", "200.00"],
        ["1", "170.00"],
        ["2", "144.50"],
        ["3", "122.83"],
      ],
    },
    options: [
      [
        "f(x) = 200 − 30x",
        "This fits the first year, but the value falls by less than $30 in the second.",
      ],
      ["f(x) = 200(0.15)ˣ", "The machine loses 15% each year, so it keeps 85%."],
      ["f(x) = 200(0.85)ˣ", null],
      ["f(x) = 170(0.85)ˣ", "This gives 170 at x = 0."],
    ],
    near: "A",
    values: ["200 * 0.85 ** 2", ["140", "4.5", "144.5", "122.825"]],
    explanation:
      "170/200 = 0.85, and 144.50/170 = 0.85. Each value is 85% of the one before, so the model is exponential.",
  }),
  typed("029", "probability", "medium", {
    stem: "The table shows how 120 students come to school. If a student who comes by bus is chosen at random, what is the probability that the student is in grade 12?",
    table: {
      title: "How students come to school",
      data: "illustrative",
      columns: ["Grade", "Bus", "Car", "Total"],
      rows: [
        ["11", "24", "36", "60"],
        ["12", "16", "44", "60"],
        ["Total", "40", "80", "120"],
      ],
    },
    acceptedAnswers: ["2/5", "0.4", ".4"],
    compute: "R(16, 40)",
    explanation:
      "Only the 40 students who come by bus count. Of these, 16 are in grade 12: 16/40 = 2/5.",
  }),
  choice("030", "probability", "hard", {
    stem: "In a group of 80 travelers, 35 speak Spanish, 28 speak French, and 12 speak both. If one of the travelers is chosen at random, what is the probability that the traveler speaks neither language?",
    options: [
      ["17/80", "This subtracts the 12 who speak both languages twice."],
      ["51/80", "This is the probability of speaking at least one of the two."],
      [
        "5/80",
        "This subtracts 35, 28, and 12, but the 12 are part of the other two groups.",
      ],
      ["29/80", null],
    ],
    near: "A",
    values: [
      "R(80 - (35 + 28 - 12), 80)",
      ["R(17, 80)", "R(51, 80)", "R(5, 80)", "R(29, 80)"],
    ],
    explanation:
      "35 + 28 counts the 12 travelers who speak both twice, so 35 + 28 − 12 = 51 speak at least one. That leaves 80 − 51 = 29.",
  }),
  choice("031", "inference", "medium", {
    stem: "A factory made 8,000 light bulbs. In a random sample of 250 of them, 6 did not work. Based on the sample, which is the best estimate of the number of bulbs in all 8,000 that do not work?",
    options: [
      ["192", null],
      ["6", "This is the number in the sample only."],
      ["32", "This is how many times the sample fits into 8,000."],
      ["1,500", "This multiplies 250 by 6."],
    ],
    near: "C",
    values: ["(6 / 250) * 8000", ["192", "6", "32", "1500"]],
    explanation: "6/250 = 0.024 of the sample did not work. 0.024(8,000) = 192.",
  }),
  choice("032", "inference", "hard", {
    stem: "Two groups each choose a random sample of the voters in one state and ask the same question. Group 1 asks 400 voters, and group 2 asks 1,600. Each finds that about half of the voters say yes. How will the two results most likely differ?",
    options: [
      [
        "Group 1 will have the smaller margin of error, because it is easier to ask fewer people with care.",
        "The margin of error comes from the size of the sample rather than from the work of asking.",
      ],
      [
        "The margins of error will be equal, because both samples are random.",
        "Random samples of different sizes have different margins of error.",
      ],
      [
        "Group 2 will have a margin of error of zero, because its sample is large.",
        "Only asking every voter would remove the margin of error.",
      ],
      [
        "Group 2 will have the smaller margin of error, because its sample is larger.",
        null,
      ],
    ],
    near: "B",
    verification: idea("D"),
    explanation:
      "A larger random sample gives a more precise estimate, so its margin of error is smaller.",
  }),
  choice("033", "statistical-claims", "medium", {
    stem: "To learn how many hours the adults of a city exercise each week, a researcher asks the first 100 adults who walk out of a gym. What is the main problem with this plan?",
    options: [
      [
        "The sample is too small for any conclusion.",
        "A random sample of 100 could give a useful estimate.",
      ],
      ["People who go to a gym probably exercise more than other adults do.", null],
      ["Exercise cannot be measured in hours.", "Hours are a sensible unit for it."],
      [
        "The researcher did not assign the adults to groups.",
        "Assigning groups matters for cause and effect, and this plan only asks for a number.",
      ],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "The sample was not chosen at random from all adults. It comes from a place where people who exercise are easy to find, so the result will be too high.",
  }),
  choice("034", "statistical-claims", "hard", {
    stem: "Sixty adults who often have headaches volunteered for a study. They were assigned at random to drink either a new tea or warm water each day. The tea group had fewer headaches, and the difference was too large to be due to chance. Which conclusion is best supported?",
    options: [
      [
        "The tea reduces headaches for all adults.",
        "People who volunteer because they have headaches may differ from other adults.",
      ],
      [
        "The tea is linked with fewer headaches, but no cause can be shown.",
        "Random assignment is what allows a conclusion about cause.",
      ],
      [
        "The tea reduces headaches for adults like those who volunteered for the study.",
        null,
      ],
      [
        "Warm water causes headaches.",
        "The water group is there for comparison, and nothing shows that water did harm.",
      ],
    ],
    near: "B",
    verification: idea("C"),
    explanation:
      "Random assignment supports cause and effect. The volunteers were not chosen at random, so the result reaches only people like them.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("035", "area-volume", "medium", {
    stem: "An open box has a bottom and four sides but no lid. It is 10 inches long, 8 inches wide, and 5 inches high. What is the total area of its bottom and four sides, in square inches?",
    acceptedAnswers: ["260"],
    compute: "10 * 8 + 2 * 10 * 5 + 2 * 8 * 5",
    explanation:
      "The bottom is 80. Two sides are 10 by 5, and two are 8 by 5: 100 + 80 = 180. The total is 260.",
  }),
  choice("036", "area-volume", "hard", {
    stem: "A ball with a radius of 3 inches fits exactly inside a cylinder: it touches the top, the bottom, and the curved side. What is the volume of the space in the cylinder that the ball does not fill, in cubic inches?",
    options: [
      ["18π", null],
      ["36π", "This is the volume of the ball."],
      ["54π", "This is the volume of the entire cylinder."],
      ["9π", "This takes the height of the cylinder as 5 rather than as 6."],
    ],
    near: "B",
    values: [
      "Math.PI * (9 * 6 - (4 / 3) * 27)",
      ["18 * Math.PI", "36 * Math.PI", "54 * Math.PI", "9 * Math.PI"],
    ],
    explanation:
      "The cylinder has a radius of 3 and a height of 6, so its volume is 54π. The ball has the volume (4/3)π(27) = 36π. The difference is 18π.",
  }),
  typed("037", "lines-angles-triangles", "medium", {
    stem: "Lines p and q are parallel, and line t crosses both of them. Two alternate interior angles measure (3x + 20)° and (5x − 40)°. What is the measure, in degrees, of each of these angles?",
    acceptedAnswers: ["110"],
    compute: "3 * 30 + 20",
    explanation:
      "Alternate interior angles are equal: 3x + 20 = 5x − 40, so x = 30. Each angle measures 3(30) + 20 = 110 degrees.",
  }),
  choice("038", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, AB = AC, and side BC is extended to point D. The measure of angle ACD is 116°. What is the measure of angle A?",
    figure: {
      type: "shapes",
      alt: "Triangle ABC with A at the top, B at the lower left, and C at the lower right. Side BC continues past C to a point D. The angle between CA and CD is labeled 116°.",
      width: 13,
      height: 9,
      polygons: [
        {
          points: [
            [5, 7.15],
            [2, 1],
            [8, 1],
          ],
        },
      ],
      segments: [{ from: [8, 1], to: [12, 1] }],
      labels: [
        { at: [5, 7.8], text: "A" },
        { at: [1.6, 0.5], text: "B" },
        { at: [8, 0.4], text: "C" },
        { at: [12.4, 0.6], text: "D" },
        { at: [9.1, 1.7], text: "116°" },
      ],
    },
    options: [
      ["64°", "This is the measure of angle ACB."],
      ["58°", "This is half of 116°, but angle A is not half of the angle outside."],
      ["52°", null],
      ["116°", "This is the angle outside the triangle."],
    ],
    near: "A",
    values: ["180 - 2 * (180 - 116)", ["64", "58", "52", "116"]],
    explanation:
      "Angle ACB = 180° − 116° = 64°. Because AB = AC, angle B is also 64°. Therefore, angle A = 180° − 128° = 52°.",
  }),
  choice("039", "right-triangles-trig", "medium", {
    stem: "A straight ramp rises 2 feet from one end to the other. The sine of the angle between the ramp and the level ground is 0.08. How long is the ramp, in feet?",
    options: [
      ["0.16", "This multiplies 2 by 0.08."],
      ["25", null],
      ["12.5", "This is 1/0.08 and omits the rise of 2 feet."],
      ["16", "Divide 2 by 0.08, and do not multiply 2 by 8."],
    ],
    near: "C",
    values: ["2 / 0.08", ["0.16", "25", "12.5", "16"]],
    explanation:
      "The rise is opposite the angle, and the ramp is the hypotenuse. 0.08 = 2/L, so L = 2/0.08 = 25.",
  }),
  typed("040", "right-triangles-trig", "hard", {
    stem: "If cos x° = sin (2x − 15)°, and both angles are between 0° and 90°, what is the value of x?",
    acceptedAnswers: ["35"],
    compute: "(90 + 15) / 3",
    explanation:
      "The cosine of an acute angle equals the sine of the angle that completes it to 90°. Therefore, x + (2x − 15) = 90, 3x = 105, and x = 35.",
  }),
  choice("041", "circles", "medium", {
    stem: "A circle in the xy-plane has its center at (4, −1) and passes through the point (7, 3). Which equation represents the circle?",
    options: [
      ["(x − 4)² + (y + 1)² = 5", "The right side must be the square of the radius."],
      ["(x + 4)² + (y − 1)² = 25", "The center of this circle is (−4, 1)."],
      ["(x − 4)² + (y + 1)² = 25", null],
      ["(x − 7)² + (y − 3)² = 25", "This circle has its center at the given point."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["h", "k", "r"],
      condition: "h === 4 && k === -1 && r === 25",
      choicePoints: { A: [4, -1, 5], B: [-4, 1, 25], C: [4, -1, 25], D: [7, 3, 25] },
    },
    explanation:
      "The radius is the distance from (4, −1) to (7, 3): √(3² + 4²) = 5. Therefore, the right side is 25.",
  }),
  typed("042", "circles", "hard", {
    stem: "A circle has a radius of 17. A chord of the circle is 30 units long. What is the distance from the center of the circle to the chord?",
    acceptedAnswers: ["8"],
    compute: "Math.sqrt(17 * 17 - 15 * 15)",
    explanation:
      "The shortest line from the center meets the chord at a right angle and cuts it in half. That gives a right triangle with a leg of 15 and a hypotenuse of 17, so the other leg is √(289 − 225) = 8.",
  }),
  typed("043", "lines-angles-triangles", "medium", {
    stem: "Each interior angle of a regular polygon measures 156°. How many sides does the polygon have?",
    acceptedAnswers: ["15"],
    compute: "360 / (180 - 156)",
    explanation:
      "Each exterior angle is 180° − 156° = 24°. The exterior angles of any polygon add to 360°, and 360/24 = 15.",
  }),
];
