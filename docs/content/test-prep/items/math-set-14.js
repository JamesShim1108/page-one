// Fourteenth math set: two or more for every skill. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s14");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Algebra ----------
  typed("001", "linear-equations-one", "easy", {
    stem: "If 6x − 4 = 20, what is the value of 3x − 2?",
    acceptedAnswers: ["10"],
    compute: "20 / 2",
    explanation:
      "3x − 2 is half of 6x − 4, so it equals half of 20, or 10. Solving for x first gives x = 4 and the same answer.",
  }),
  typed("002", "linear-equations-one", "hard", {
    stem: "8 − 3(2x − k) = 4 − 6x\n\nIn the given equation, k is a constant. The equation has infinitely many solutions. What is the value of k?",
    acceptedAnswers: ["-4/3", "-1.333"],
    compute: "R(-4, 3)",
    explanation:
      "The left side is 8 − 6x + 3k. The x-terms already match, so the constants must match too: 8 + 3k = 4, and k = −4/3.",
  }),
  typed("003", "linear-equations-one", "medium", {
    stem: "Ana’s phone is at 88% and loses 6 percentage points of charge each hour. Ben’s phone is at 64% and gains 10 percentage points each hour while it is plugged in. After how many hours do the two phones have the same charge?",
    acceptedAnswers: ["1.5", "3/2"],
    compute: "R(3, 2)",
    explanation:
      "The charges are 88 − 6t and 64 + 10t. Setting them equal gives 24 = 16t, so t = 1.5.",
  }),
  typed("004", "linear-equations-two", "medium", {
    stem: "Line p in the xy-plane has the equation y = (2/3)x − 4. Line q is perpendicular to line p and passes through the point (6, 1). What is the y-coordinate of the y-intercept of line q?",
    acceptedAnswers: ["10"],
    compute: "1 + 6 * 3 / 2",
    explanation:
      "The slope of line q is −3/2, the negative reciprocal of 2/3. Then 1 = (−3/2)(6) + b, so b = 1 + 9 = 10.",
  }),
  choice("005", "linear-equations-two", "easy", {
    stem: "A store sells pens for $2 each and notebooks for $5 each. Leo spends a total of $37, before tax, on p pens and n notebooks. Which equation represents this situation?",
    options: [
      ["5p + 2n = 37", "This switches the two prices."],
      ["2p + 5n = 37", null],
      ["7(p + n) = 37", "This charges $7 for every item."],
      ["p + n = 37", "This says that he bought 37 items."],
    ],
    near: "A",
    // The price that each equation gives to a pen and to a notebook.
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 2 && b === 5",
      choicePoints: { A: [5, 2], B: [2, 5], C: [7, 7], D: [1, 1] },
    },
    explanation:
      "The pens cost 2p dollars, and the notebooks cost 5n dollars. Together they cost $37.",
  }),
  typed("006", "linear-functions", "easy", {
    stem: "The function f is defined by f(x) = 7x − 3. For what value of x does f(x) = 25?",
    acceptedAnswers: ["4"],
    compute: "(25 + 3) / 7",
    explanation: "Set 7x − 3 equal to 25. Then 7x = 28, and x = 4.",
  }),
  typed("007", "linear-functions", "hard", {
    stem: "The table shows three values of x and their corresponding values of f(x), where f is a linear function and a is a constant. What is the value of a?",
    table: {
      title: "Values of the function f",
      columns: ["x", "f(x)"],
      rows: [
        ["1", "a"],
        ["4", "a + 12"],
        ["10", "37"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["1"],
    compute: "37 - (10 - 1) * 12 / 3",
    explanation:
      "From x = 1 to x = 4, f(x) rises by 12, so the slope is 4. From x = 1 to x = 10, it rises by 9(4) = 36. Therefore, a + 36 = 37, and a = 1.",
  }),
  typed("008", "linear-systems", "easy", {
    stem: "x + y = 9\nx = 2y\n\nThe solution to the given system of equations is (x, y). What is the value of y?",
    acceptedAnswers: ["3"],
    compute: "9 / 3",
    explanation: "Put 2y in for x: 2y + y = 9, so 3y = 9 and y = 3.",
  }),
  typed("009", "linear-systems", "medium", {
    stem: "y = 2x + 3\nax − 4y = 8\n\nIn the given system of equations, a is a constant. The system has no solution. What is the value of a?",
    acceptedAnswers: ["8"],
    compute: "2 * 4",
    explanation:
      "Lines with no point in common have the same slope. The second equation is y = (a/4)x − 2, so a/4 = 2 and a = 8.",
  }),
  typed("010", "linear-inequalities", "easy", {
    stem: "A taxi charges $4 plus $3 for each mile. Mia has $25. What is the greatest number of miles that she can travel?",
    acceptedAnswers: ["7"],
    compute: "(25 - 4) / 3",
    explanation: "4 + 3m ≤ 25, so 3m ≤ 21 and m ≤ 7.",
  }),
  typed("011", "linear-inequalities", "hard", {
    stem: "y ≥ 2x − 5\ny ≥ −x + 4\n\nIn the xy-plane, a point (x, y) is a solution to the given system of inequalities. What is the least possible value of y?",
    acceptedAnswers: ["1"],
    compute: "2 * (9 / 3) - 5",
    explanation:
      "The solutions are the points on or above both lines, so the lowest one is where the lines meet. 2x − 5 = −x + 4 gives x = 3, and then y = 1.",
  }),
  choice("042", "linear-inequalities", "medium", {
    stem: "A student needs at least 90 points to earn a badge. Each quiz is worth 10 points, and each project is worth 25 points. Which inequality gives the numbers of quizzes, q, and projects, p, that earn the badge?",
    options: [
      ["10q + 25p ≤ 90", "“At least 90” means 90 or more."],
      ["25q + 10p ≥ 90", "This switches the points for quizzes and projects."],
      ["35(q + p) ≥ 90", "This gives 35 points for each item."],
      ["10q + 25p ≥ 90", null],
    ],
    near: "A",
    // The points for a quiz and a project, and 1 if the total must be 90 or more.
    verification: {
      kind: "predicate",
      variables: ["a", "b", "s"],
      condition: "a === 10 && b === 25 && s === 1",
      choicePoints: { A: [10, 25, -1], B: [25, 10, 1], C: [35, 35, 1], D: [10, 25, 1] },
    },
    explanation:
      "The quizzes earn 10q points, and the projects earn 25p points. The total must be 90 or more.",
  }),

  // ---------- Data and proportion ----------
  typed("012", "ratios-rates", "medium", {
    stem: "A cyclist rides at a constant speed of 5 meters per second. What is the speed, in kilometers per hour? (1 kilometer = 1,000 meters)",
    acceptedAnswers: ["18"],
    compute: "5 * 3600 / 1000",
    explanation:
      "There are 3,600 seconds in an hour, so the cyclist rides 5(3,600) = 18,000 meters, or 18 kilometers, in an hour.",
  }),
  typed("013", "ratios-rates", "easy", {
    stem: "A photo is 4 inches wide and 6 inches tall. It is enlarged so that its sides keep the same ratio, and the new width is 10 inches. What is the new height, in inches?",
    acceptedAnswers: ["15"],
    compute: "6 * 10 / 4",
    explanation: "The width is multiplied by 10/4 = 2.5, so the height is 6(2.5) = 15.",
  }),
  choice("014", "percentages", "medium", {
    stem: "The original price of a coat is c dollars. The coat is on sale for 15% off, and then a sales tax of 8% is added to the sale price. Which expression gives the total cost, in dollars?",
    options: [
      [
        "0.93c",
        "This combines −15% and +8% as if they were percents of the same amount.",
      ],
      ["0.85c + 0.08", "The tax is 8% of the sale price rather than 8 cents."],
      ["(0.85c)(1.08)", null],
      ["(0.15c)(1.08)", "This is the tax on the amount that was taken off."],
    ],
    near: "A",
    verification: {
      kind: "expression",
      compute: "(c - 0.15 * c) + 0.08 * (c - 0.15 * c)",
      choiceExpressions: {
        A: "0.93 * c",
        B: "0.85 * c + 0.08",
        C: "0.85 * c * 1.08",
        D: "0.15 * c * 1.08",
      },
      variables: ["c"],
    },
    explanation:
      "The sale price is 85% of c, or 0.85c. With the tax, the cost is 108% of the sale price.",
  }),
  typed("015", "percentages", "hard", {
    stem: "A mixture of salt and water has a mass of 40 grams and is 15% salt by mass. How many grams of salt must be added to make a mixture that is 20% salt by mass?",
    acceptedAnswers: ["2.5", "5/2"],
    compute: "R(5, 2)",
    explanation:
      "The mixture has 0.15(40) = 6 grams of salt. Adding x grams changes both the salt and the total: 6 + x = 0.20(40 + x). Therefore, 0.8x = 2, and x = 2.5.",
  }),
  typed("016", "one-variable-data", "medium", {
    stem: "The mean of a list of 9 numbers is 20. Each number in the list is multiplied by 3, and then 4 is added to each result. What is the mean of the new list?",
    acceptedAnswers: ["64"],
    compute: "20 * 3 + 4",
    explanation:
      "When every number changes in the same way, the mean changes in that way too: 3(20) + 4 = 64.",
  }),
  typed("017", "one-variable-data", "easy", {
    stem: "What is the median of the data set 14, 9, 21, 9, 17?",
    acceptedAnswers: ["14"],
    compute: "14",
    explanation: "In order, the numbers are 9, 9, 14, 17, and 21. The middle one is 14.",
  }),
  choice("018", "two-variable-data", "medium", {
    stem: "The table shows the number of cells, y, in a sample x hours after a count began. Which equation is the best model for the data?",
    table: {
      title: "Cells in a sample",
      columns: ["Hours, x", "Cells, y"],
      rows: [
        ["0", "5"],
        ["1", "10"],
        ["2", "21"],
        ["3", "39"],
      ],
      data: "illustrative",
    },
    options: [
      ["y = 5(2)ˣ", null],
      ["y = 5x + 5", "This gives 20 at x = 3, about half of 39."],
      ["y = 2(5)ˣ", "This starts at 2, but the table starts at 5."],
      ["y = 12x + 5", "This gives 17 at x = 1, but the table shows 10."],
    ],
    near: "D",
    // What each model gives at x = 0, 1, 2, and 3.
    verification: {
      kind: "predicate",
      variables: ["p", "q", "r", "s"],
      condition:
        "Math.abs(p - 5) < 2 && Math.abs(q - 10) < 2 && Math.abs(r - 21) < 2 && Math.abs(s - 39) < 2",
      choicePoints: {
        A: [5, 10, 20, 40],
        B: [5, 10, 15, 20],
        C: [2, 10, 50, 250],
        D: [5, 17, 29, 41],
      },
    },
    explanation:
      "The number of cells about doubles each hour: 5, 10, 21, 39. A model that starts at 5 and doubles is y = 5(2)ˣ.",
  }),
  typed("019", "two-variable-data", "easy", {
    stem: "The scatterplot shows the relationship between two variables, along with a line of best fit. For how many of the 7 data points is the actual value of y greater than the value that the line predicts?",
    figure: {
      type: "plot",
      alt: "Scatterplot with a line of best fit that passes through (0, 2) and (10, 12). The points are (1, 4), (2, 3), (4, 7), (5, 6), (7, 8), (8, 11), and (9, 10).",
      x: axis(0, 10, 2, "x"),
      y: axis(0, 14, 2, "y"),
      points: [
        [1, 4],
        [2, 3],
        [4, 7],
        [5, 6],
        [7, 8],
        [8, 11],
        [9, 10],
      ],
      lines: [
        {
          points: [
            [0, 2],
            [10, 12],
          ],
        },
      ],
    },
    acceptedAnswers: ["3"],
    compute: "3",
    explanation:
      "The actual value is greater where the point is above the line. Three points are above it: the ones at x = 1, x = 4, and x = 8.",
  }),
  typed("020", "probability", "medium", {
    stem: "The table shows how many students in three grades play a musical instrument. One of the students who play an instrument is chosen at random. What is the probability that the student is in grade 11?",
    table: {
      title: "Students and musical instruments",
      columns: ["Grade", "Play", "Do not play", "Total"],
      rows: [
        ["9", "18", "42", "60"],
        ["10", "24", "26", "50"],
        ["11", "33", "27", "60"],
        ["Total", "75", "95", "170"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["11/25", "33/75", ".44", "0.44"],
    compute: "R(33, 75)",
    explanation:
      "The student is one of the 75 who play, and 33 of them are in grade 11. The probability is 33/75 = 11/25, or 0.44.",
  }),
  typed("021", "probability", "easy", {
    stem: "Twenty cards are numbered from 1 to 20. One card is chosen at random. What is the probability that its number is a multiple of 6?",
    acceptedAnswers: ["3/20", ".15", "0.15"],
    compute: "R(3, 20)",
    explanation: "The multiples of 6 are 6, 12, and 18. That is 3 of the 20 cards.",
  }),
  typed("022", "inference", "easy", {
    stem: "An editor chose 60 pages at random from a 900-page book and found a mean of 1.5 typing errors per page. Based on this sample, what is the best estimate of the total number of typing errors in the book?",
    acceptedAnswers: ["1350"],
    compute: "900 * 1.5",
    explanation:
      "The sample mean is the best estimate of the mean for all pages, so the total is about 900(1.5) = 1,350.",
  }),
  choice("023", "inference", "hard", {
    stem: "Random samples were used to estimate the percentage of adults in each of two cities who own a bicycle. For city A, the estimate is 47%, with a margin of error of 4%. For city B, it is 52%, with a margin of error of 4%. Which conclusion is best supported?",
    options: [
      [
        "The percentage in city B is exactly 5 points higher.",
        "The estimates differ by 5 points, but each one could be off by as much as 4.",
      ],
      [
        "The percentage in city B must be higher than in city A.",
        "The two ranges, 43% to 51% and 48% to 56%, overlap.",
      ],
      [
        "The percentage in city A must be less than 47%.",
        "The true value could be on either side of the estimate.",
      ],
      ["The percentages in the two cities could be equal.", null],
    ],
    near: "B",
    // t: the statement is still true for every pair of plausible values, or claims only
    // that some pair exists.
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [0], B: [0], C: [0], D: [1] },
    },
    explanation:
      "Plausible values are 43% to 51% for city A and 48% to 56% for city B. A value such as 50% is in both ranges, so equal percentages are possible.",
  }),
  choice("024", "statistical-claims", "medium", {
    stem: "Two surveys asked about support for a new state park. Survey 1 used the 3,000 people who chose to answer a question on a hiking website. Survey 2 used 300 adults chosen at random from all adults in the state. Which survey gives the better estimate for all adults in the state, and why?",
    options: [
      [
        "Survey 1, because it has more people",
        "A large sample does not help if it is not like the population.",
      ],
      ["Survey 2, because its people were chosen at random", null],
      [
        "Survey 1, because hikers know the most about parks",
        "Hikers may support a park more than other adults do.",
      ],
      [
        "Neither, because neither one asked every adult in the state",
        "A random sample can estimate the value for a population.",
      ],
    ],
    near: "A",
    // r: names the survey that used a random sample, for that reason.
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "r === 1",
      choicePoints: { A: [0], B: [1], C: [0], D: [0] },
    },
    explanation:
      "A random sample is likely to look like the entire population. People who visit a hiking website and choose to answer are not a random sample, however many there are.",
  }),
  choice("025", "statistical-claims", "hard", {
    stem: "Researchers took 40 volunteers with back pain from one clinic and randomly assigned them either to stretch every day or not to stretch. Those who stretched had less pain. Which change would let the researchers apply the result to all adults in the country with back pain?",
    options: [
      [
        "Let each volunteer choose whether to stretch",
        "This would make it harder to say what caused the result.",
      ],
      [
        "Study twice as many volunteers from the same clinic",
        "They would still come from only one clinic.",
      ],
      ["Choose the people at random from all adults in the country with back pain", null],
      [
        "Measure the pain of each volunteer several times during the study",
        "Better measurements do not change who is being studied.",
      ],
    ],
    near: "B",
    // p: the change makes the sample represent the population.
    verification: {
      kind: "predicate",
      variables: ["p"],
      condition: "p === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "Random assignment shows cause. To apply a result to a population, the people studied must be chosen at random from that population.",
  }),

  // ---------- Advanced math ----------
  choice("026", "equivalent-expressions", "easy", {
    stem: "Which expression is equivalent to (x + 5)(x − 2)?",
    options: [
      ["x² − 10", "This omits the two middle terms."],
      ["x² − 3x − 10", "The middle terms are −2x and +5x, which total +3x."],
      ["x² + 7x − 10", "This adds 5 and 2, but the 2 is negative."],
      ["x² + 3x − 10", null],
    ],
    near: "B",
    verification: {
      kind: "expression",
      compute: "(x + 5) * (x - 2)",
      choiceExpressions: {
        A: "x ** 2 - 10",
        B: "x ** 2 - 3 * x - 10",
        C: "x ** 2 + 7 * x - 10",
        D: "x ** 2 + 3 * x - 10",
      },
      variables: ["x"],
    },
    explanation: "x² − 2x + 5x − 10 = x² + 3x − 10.",
  }),
  typed("027", "equivalent-expressions", "hard", {
    stem: "For x > 0, the expression √(x³) · ∛(x²) is equivalent to xᵏ, where k is a constant. What is the value of k?",
    acceptedAnswers: ["13/6", "2.166", "2.167"],
    compute: "R(13, 6)",
    explanation:
      "√(x³) is x to the power 3/2, and ∛(x²) is x to the power 2/3. Add the exponents: 3/2 + 2/3 = 9/6 + 4/6 = 13/6.",
  }),
  typed("028", "nonlinear-equations", "medium", {
    stem: "x² − 4x − 3 = 0\n\nOne solution to the given equation can be written as 2 + √k, where k is a constant. What is the value of k?",
    acceptedAnswers: ["7"],
    compute: "2 ** 2 + 3",
    explanation:
      "Complete the square: x² − 4x + 4 = 7, so (x − 2)² = 7 and x = 2 ± √7. The quadratic formula gives the same result.",
  }),
  typed("029", "nonlinear-equations", "hard", {
    stem: "y = x² + 3x − 7\ny = 5x − 8\n\nThe given system of equations has exactly one solution, (x, y). What is the value of xy?",
    acceptedAnswers: ["-3"],
    compute: "1 * (5 * 1 - 8)",
    explanation:
      "Set the two sides equal: x² + 3x − 7 = 5x − 8, so x² − 2x + 1 = 0. This is (x − 1)² = 0, so x = 1. Then y = 5 − 8 = −3, and xy = −3.",
  }),
  choice("041", "nonlinear-equations", "medium", {
    stem: "Which equation has no real solution?",
    options: [
      ["x² + 4x + 4 = 0", "This is (x + 2)² = 0, so x = −2 is a solution."],
      ["x² + 4x + 5 = 0", null],
      ["x² + 4x − 5 = 0", "This factors as (x + 5)(x − 1) = 0."],
      ["x² − 5 = 0", "The solutions are √5 and −√5."],
    ],
    near: "A",
    // b and c in x² + bx + c = 0.
    verification: {
      kind: "predicate",
      variables: ["b", "c"],
      condition: "b * b - 4 * c < 0",
      choicePoints: { A: [4, 4], B: [4, 5], C: [4, -5], D: [0, -5] },
    },
    explanation:
      "For x² + 4x + 5 = 0, the discriminant is 4² − 4(1)(5) = −4. A negative discriminant means that there is no real solution.",
  }),
  typed("030", "nonlinear-functions", "medium", {
    stem: "The function f is defined by f(x) = (x + 6)(x − 4). For what value of x does f(x) reach its minimum?",
    acceptedAnswers: ["-1"],
    compute: "(-6 + 4) / 2",
    explanation:
      "The graph crosses the x-axis at −6 and 4. The minimum is halfway between them, at x = (−6 + 4)/2 = −1.",
  }),
  typed("031", "nonlinear-functions", "easy", {
    stem: "A patient takes 80 milligrams of a medicine. The amount of the medicine in the patient’s body is cut in half every 5 hours. How many milligrams are in the body after 15 hours?",
    acceptedAnswers: ["10"],
    compute: "80 / 2 ** 3",
    explanation:
      "In 15 hours the amount is cut in half 3 times: 80, 40, 20, and then 10.",
  }),
  typed("032", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = x² − 6x + 11. The function g is defined by g(x) = f(x + 2) − 5. What is the minimum value of g(x)?",
    acceptedAnswers: ["-3"],
    compute: "11 - 3 ** 2 - 5",
    explanation:
      "f(x) = (x − 3)² + 2, so its minimum value is 2. Replacing x with x + 2 moves the graph to the left and leaves the minimum value alone. Subtracting 5 lowers it to −3.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("033", "area-volume", "easy", {
    stem: "What is the area, in square centimeters, of a triangle with a base of 14 centimeters and a height of 9 centimeters?",
    acceptedAnswers: ["63"],
    compute: "14 * 9 / 2",
    explanation: "The area is half of the base times the height: (1/2)(14)(9) = 63.",
  }),
  typed("034", "area-volume", "hard", {
    stem: "A paper cup is a right circular cone with its point at the bottom. It is filled with water to half of its height. What fraction of the cup’s volume is filled?",
    acceptedAnswers: ["1/8", ".125", "0.125"],
    compute: "R(1, 8)",
    explanation:
      "The water forms a cone that is similar to the cup, with every length half as long. Its volume is (1/2)³ = 1/8 of the volume of the cup.",
  }),
  typed("035", "lines-angles-triangles", "medium", {
    stem: "Two parallel lines are cut by a transversal. Two corresponding angles have measures of (5x − 10)° and (3x + 30)°. What is the value of x?",
    acceptedAnswers: ["20"],
    compute: "(30 + 10) / (5 - 3)",
    explanation:
      "Corresponding angles are congruent, so 5x − 10 = 3x + 30. Then 2x = 40, and x = 20.",
  }),
  typed("036", "lines-angles-triangles", "medium", {
    stem: "In the figure, line segment AB is parallel to line segment CD, and segments AD and BC intersect at point E. What is the length of CD?",
    figure: {
      type: "shapes",
      alt: "Segment AB is at the top, and segment CD is at the bottom, parallel to it. Segment AD goes from A at the top left to D at the bottom right. Segment BC goes from B at the top right to C at the bottom left. They cross at E. AB is 8, AE is 6, and ED is 9.",
      width: 15,
      height: 9,
      segments: [
        { from: [5.5, 8], to: [13.5, 8] },
        { from: [1, 0.8], to: [13, 0.8] },
        { from: [5.5, 8], to: [13, 0.8] },
        { from: [13.5, 8], to: [1, 0.8] },
      ],
      labels: [
        { at: [5, 8.4], text: "A", italic: true },
        { at: [14, 8.4], text: "B", italic: true },
        { at: [0.4, 0.5], text: "C", italic: true },
        { at: [13.6, 0.5], text: "D", italic: true },
        { at: [7.5, 5], text: "E", italic: true },
        { at: [9.5, 8.6], text: "8" },
        { at: [6.4, 6.4], text: "6" },
        { at: [11.4, 3.1], text: "9" },
      ],
    },
    acceptedAnswers: ["12"],
    compute: "8 * 9 / 6",
    explanation:
      "Triangles ABE and DCE are similar, because the parallel lines make equal angles. AE matches DE, so the scale factor is 9/6 = 1.5, and CD = 8(1.5) = 12.",
  }),
  typed("037", "right-triangles-trig", "easy", {
    stem: "In right triangle ABC, angle C is the right angle, AC = 8, and BC = 6. What is the value of tan A?",
    acceptedAnswers: ["3/4", "6/8", ".75", "0.75"],
    compute: "R(3, 4)",
    explanation:
      "BC is opposite angle A, and AC is adjacent to it. Therefore, tan A = 6/8 = 3/4.",
  }),
  typed("038", "right-triangles-trig", "medium", {
    stem: "In right triangle ABC, angle C is the right angle, sin A = 8/17, and BC = 24. What is the length of AC?",
    acceptedAnswers: ["45"],
    compute: "Math.sqrt(51 ** 2 - 24 ** 2)",
    explanation:
      "BC is opposite angle A, so 24/AB = 8/17 and AB = 51. Then AC = √(51² − 24²) = 45. The sides are 3 times as long as 8, 15, and 17.",
  }),
  typed("039", "circles", "medium", {
    stem: "A circle has a radius of 12. A sector of the circle has a central angle of 45°. The area of the sector is kπ. What is the value of k?",
    acceptedAnswers: ["18"],
    compute: "12 ** 2 * 45 / 360",
    explanation:
      "The sector is 45/360 = 1/8 of the circle. The area of the circle is 144π, and 1/8 of that is 18π.",
  }),
  choice("040", "circles", "easy", {
    stem: "In the xy-plane, a circle has the equation (x − 2)² + (y + 1)² = 25. Which point lies on the circle?",
    options: [
      ["(5, 3)", null],
      ["(2, −1)", "This is the center of the circle."],
      ["(7, 4)", "This gives 25 + 25 = 50."],
      ["(−1, 2)", "This gives 9 + 9 = 18."],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "(x - 2) ** 2 + (y + 1) ** 2 === 25",
      choicePoints: { A: [5, 3], B: [2, -1], C: [7, 4], D: [-1, 2] },
    },
    explanation: "For (5, 3), (5 − 2)² + (3 + 1)² = 9 + 16 = 25.",
  }),
];
