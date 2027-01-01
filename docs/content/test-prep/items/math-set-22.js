// Twenty-second math set. Half of the questions are easy, the level that had the fewest,
// and many use a graph, a table, or a figure. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s22");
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
  typed("001", "linear-equations-one", "easy", {
    stem: "2(x − 3) + 9 = 25\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["11"],
    compute: "(25 - 9) / 2 + 3",
    explanation:
      "Subtract 9 to obtain 2(x − 3) = 16. Divide by 2 to obtain x − 3 = 8, so x = 11.",
  }),
  choice("002", "linear-equations-one", "easy", {
    stem: "A gym charges $20 to join and $12 for each class. Rosa paid a total of $128. Which equation can be used to find c, the number of classes that she took?",
    options: [
      ["32c = 128", "This charges the $20 again for every class."],
      ["20c + 12 = 128", "This switches the fee for joining and the price of a class."],
      ["12c − 20 = 128", "The fee for joining adds to what she paid."],
      ["12c + 20 = 128", null],
    ],
    near: "B",
    values: ["12 * 9 + 20", ["288", "192", "88", "128"]],
    explanation:
      "She pays 12 dollars for each of c classes, or 12c, and 20 dollars once. The total is 12c + 20 = 128.",
  }),
  choice("003", "linear-equations-one", "hard", {
    stem: "k(4x − 6) = 10x + 3\n\nIn the given equation, k is a constant. The equation has no solution. What is the value of k?",
    options: [
      ["−1/2", "This makes the constant terms equal rather than the x terms."],
      ["5/2", null],
      ["10", "This compares 10x with x rather than with 4x."],
      ["2/5", "This turns the fraction over: 4k = 10."],
    ],
    near: "D",
    values: ["10 / 4", ["-0.5", "2.5", "10", "0.4"]],
    explanation:
      "The x terms must match: 4k = 10, so k = 5/2. The constants are then −15 and 3. They differ, so no value of x works.",
  }),
  typed("004", "linear-equations-two", "easy", {
    stem: "A line in the xy-plane passes through the points (0, 7) and (3, 19). What is the slope of the line?",
    acceptedAnswers: ["4"],
    compute: "(19 - 7) / 3",
    explanation:
      "The slope is the change in y divided by the change in x: (19 − 7)/(3 − 0) = 4.",
  }),
  choice("005", "linear-equations-two", "medium", {
    stem: "The graph shows all the combinations of adult tickets, x, and child tickets, y, that a family can buy for exactly $48. What is the price of a child ticket?",
    figure: {
      type: "plot",
      alt: "A line that falls from (0, 8) to (4, 0). Both points are marked.",
      x: axis(0, 6, 1, "Adult tickets"),
      y: axis(0, 10, 1, "Child tickets"),
      lines: [
        {
          points: [
            [0, 8],
            [4, 0],
          ],
        },
      ],
      points: [
        [0, 8],
        [4, 0],
      ],
    },
    options: [
      ["$12", "This is the price of an adult ticket: 48/4."],
      ["$8", "This is the number of child tickets that $48 can buy."],
      ["$6", null],
      [
        "$2",
        "This is the number of child tickets that cost as much as one adult ticket.",
      ],
    ],
    near: "A",
    values: ["48 / 8", ["12", "8", "6", "2"]],
    explanation:
      "At (0, 8), the family buys 8 child tickets and no adult tickets. Each child ticket costs 48/8 = $6.",
  }),
  choice("006", "linear-functions", "easy", {
    stem: "The table shows the cost of renting a boat for different numbers of hours. The cost is a linear function of the number of hours. What is the cost of renting the boat for 7 hours?",
    table: {
      title: "Cost of renting a boat",
      data: "illustrative",
      columns: ["Hours", "Cost"],
      rows: [
        ["1", "$40"],
        ["2", "$55"],
        ["4", "$85"],
      ],
    },
    options: [
      ["$130", null],
      ["$145", "This is the cost of 8 hours."],
      ["$105", "This is $15 for each of 7 hours, and it omits the fixed $25."],
      ["$280", "This multiplies the cost of the first hour by 7."],
    ],
    near: "C",
    values: ["85 + 3 * (55 - 40)", ["130", "145", "105", "280"]],
    explanation:
      "Each hour adds $15. From 4 hours to 7 hours is 3 more hours, so the cost is 85 + 3(15) = $130.",
  }),
  choice("007", "linear-functions", "medium", {
    stem: "The function d(t) = 310 − 62t gives the number of miles that a truck still has to drive t hours after it leaves a warehouse. What is the best interpretation of the t-intercept of the graph of y = d(t)?",
    options: [
      [
        "The truck has 310 miles to drive when it leaves.",
        "This is the meaning of the y-intercept, where t is 0.",
      ],
      ["The truck drives 62 miles each hour.", "This is what the slope shows."],
      ["The truck finishes its drive 5 hours after it leaves the warehouse.", null],
      [
        "The truck has 5 miles to drive after 1 hour.",
        "The 5 is a time, and at t = 1 there are 248 miles left.",
      ],
    ],
    near: "D",
    verification: idea("C"),
    explanation:
      "At the t-intercept, d(t) = 0, so there are no miles left. 310 − 62t = 0 gives t = 5.",
  }),
  typed("008", "linear-systems", "easy", {
    stem: "The graph shows two lines that represent a system of two linear equations. What is the y-coordinate of the solution to the system?",
    figure: {
      type: "plot",
      alt: "One line rises through (0, 1) and (3, 4). The other falls through (0, 7) and (6, 1). They cross at (3, 4).",
      x: axis(0, 7, 1, "x"),
      y: axis(0, 8, 1, "y"),
      lines: [
        {
          points: [
            [0, 1],
            [6, 7],
          ],
        },
        {
          points: [
            [0, 7],
            [7, 0],
          ],
        },
      ],
    },
    acceptedAnswers: ["4"],
    compute: "1 + (7 - 1) / 2",
    explanation: "The lines cross at (3, 4). The y-coordinate of this point is 4.",
  }),
  choice("009", "linear-systems", "medium", {
    stem: "At a bake sale, cookies cost $2 each and brownies cost $3 each. Ada sold 45 items for a total of $112. How many brownies did she sell?",
    options: [
      ["23", "This is the number of cookies."],
      ["22", null],
      ["37", "This divides 112 by 3 and omits the cookies."],
      ["24", "24 brownies and 21 cookies would bring in $114."],
    ],
    near: "A",
    values: ["112 - 2 * 45", ["23", "22", "37", "24"]],
    explanation:
      "If all 45 items were cookies, she would have $90. Each brownie adds $1 more, and 112 − 90 = 22, so she sold 22 brownies.",
  }),
  typed("010", "linear-systems", "hard", {
    stem: "ax + 6y = 14\n5x + 3y = b\n\nIn the given system of equations, a and b are constants. The system has infinitely many solutions. What is the value of a + b?",
    acceptedAnswers: ["17"],
    compute: "2 * 5 + 14 / 2",
    explanation:
      "The two equations must be the same line. The y term of the first is twice that of the second, so a = 2(5) = 10 and 14 = 2b, or b = 7. The sum is 17.",
  }),
  choice("011", "linear-inequalities", "easy", {
    stem: "An elevator can carry at most 2,000 pounds. Workers load it with crates that weigh 85 pounds each, and one worker who weighs 190 pounds rides along. Which inequality shows the possible numbers of crates, n?",
    options: [
      [
        "85n + 190 ≥ 2,000",
        "“At most” means that the total may not be greater than 2,000.",
      ],
      ["85n − 190 ≤ 2,000", "The worker’s weight adds to the load."],
      ["85n + 190 ≤ 2,000", null],
      ["275n ≤ 2,000", "This sends a worker along with every crate."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["s", "w"],
      condition: "s === -1 && w === 190",
      choicePoints: { A: [1, 190], B: [-1, -190], C: [-1, 190], D: [-1, 0] },
    },
    explanation:
      "The crates weigh 85n pounds, and the worker adds 190. The sum may be 2,000 or less.",
  }),
  choice("012", "linear-inequalities", "medium", {
    stem: "In the xy-plane, the solutions to an inequality are all points on or below the line that passes through (0, 3) and (6, 0). Which point is a solution to the inequality?",
    options: [
      ["(4, 2)", "At x = 4, the line is at y = 1, and 2 is above it."],
      ["(2, 3)", "At x = 2, the line is at y = 2."],
      ["(6, 1)", "At x = 6, the line is at y = 0."],
      ["(2, 1)", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y <= 3 - x / 2",
      choicePoints: { A: [4, 2], B: [2, 3], C: [6, 1], D: [2, 1] },
    },
    explanation:
      "The slope is (0 − 3)/(6 − 0) = −1/2, so the inequality is y ≤ 3 − x/2. For (2, 1), 1 ≤ 3 − 1 = 2 is true.",
  }),

  // ---------- Advanced math ----------
  choice("013", "equivalent-expressions", "easy", {
    stem: "Which expression is equivalent to (3x)(4x²)?",
    options: [
      ["7x³", "Multiply the coefficients, and do not add them."],
      ["12x³", null],
      ["12x²", "The x in 3x also counts: x · x² = x³."],
      ["7x²", "This adds 3 and 4 and omits one x."],
    ],
    near: "C",
    values: ["(3 * 2) * (4 * 4)", ["56", "96", "48", "28"]],
    explanation: "Multiply the numbers, 3 · 4 = 12, and the powers, x · x² = x³.",
  }),
  choice("014", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to 9x² − 30x + 25?",
    options: [
      ["(3x − 5)²", null],
      ["(3x + 5)(3x − 5)", "This gives 9x² − 25, with no x term."],
      ["(9x − 5)(x − 5)", "This gives −50x in the middle."],
      ["(3x + 5)²", "This gives +30x in the middle."],
    ],
    near: "D",
    values: ["9 * 4 - 30 * 2 + 25", ["1", "11", "-39", "121"]],
    explanation:
      "The first term is (3x)², the last is 5², and the middle term is −2(3x)(5) = −30x. Therefore, it is the square of 3x − 5.",
  }),
  typed("015", "equivalent-expressions", "hard", {
    stem: "For all positive values of x, the expression (x^(3/4))(x^(5/4))/√x is equivalent to xⁿ, where n is a constant. What is the value of n?",
    acceptedAnswers: ["3/2", "1.5"],
    compute: "R(4 * 2 - 2, 4)",
    explanation:
      "Add the exponents in the numerator: 3/4 + 5/4 = 2. Dividing by √x subtracts 1/2, so n = 3/2.",
  }),
  typed("016", "nonlinear-equations", "easy", {
    stem: "√(x + 5) = 6\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["31"],
    compute: "6 * 6 - 5",
    explanation: "Square both sides to obtain x + 5 = 36, so x = 31. Check: √36 = 6.",
  }),
  choice("017", "nonlinear-equations", "easy", {
    stem: "If |x − 4| = 9, which of these is a possible value of x?",
    options: [
      ["5", "|5 − 4| = 1."],
      ["−13", "|−13 − 4| = 17."],
      ["−5", null],
      ["9", "|9 − 4| = 5."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["x"],
      condition: "Math.abs(x - 4) === 9",
      choicePoints: { A: [5], B: [-13], C: [-5], D: [9] },
    },
    explanation:
      "x is 9 units from 4 on the number line, so x is 13 or −5. Only −5 is in the list.",
  }),
  typed("018", "nonlinear-equations", "hard", {
    stem: "x² − 6x + y² = 16\ny = x + 2\n\nIn the xy-plane, the graphs of the given equations meet at two points. What is the product of the x-coordinates of these points?",
    acceptedAnswers: ["-6"],
    compute: "(4 - 16) / 2",
    explanation:
      "Substitute: x² − 6x + (x + 2)² = 16, or 2x² − 2x − 12 = 0, or x² − x − 6 = 0. The solutions are 3 and −2, and their product is −6.",
  }),
  choice("019", "nonlinear-functions", "easy", {
    stem: "The graph of the function f is shown. What is the y-intercept of the graph?",
    figure: {
      type: "plot",
      alt: "A parabola that opens downward. It crosses the y-axis at (0, 3), has its highest point at (1, 4), and crosses the x-axis at −1 and 3.",
      x: axis(-3, 5, 1, "x"),
      y: axis(-5, 5, 1, "y"),
      curves: [{ expression: "3 + 2 * x - x * x", from: -1.8, to: 3.8 }],
      points: [
        [0, 3],
        [1, 4],
        [-1, 0],
        [3, 0],
      ],
    },
    options: [
      ["(1, 4)", "This is the highest point."],
      ["(3, 0)", "This is an x-intercept."],
      ["(−1, 0)", "The graph crosses the x-axis here."],
      ["(0, 3)", null],
    ],
    near: "B",
    values: ["3 + 2 * 0 - 0", ["4", "0", "-1", "3"]],
    explanation:
      "The y-intercept is where the graph meets the y-axis, so x is 0. This point is (0, 3).",
  }),
  typed("020", "nonlinear-functions", "easy", {
    stem: "The function f is defined by f(x) = (x − 3)² + 5. What is the minimum value of f(x)?",
    acceptedAnswers: ["5"],
    compute: "(3 - 3) ** 2 + 5",
    explanation:
      "A square is never negative. The smallest value of (x − 3)² is 0, at x = 3, so the smallest value of f(x) is 5.",
  }),
  choice("021", "nonlinear-functions", "medium", {
    stem: "A town has 8,000 people, and its population grows by 3% each year. Which function gives the population, P(t), after t years?",
    options: [
      ["P(t) = 8,000(0.03)ᵗ", "This keeps only 3% of the population each year."],
      [
        "P(t) = 8,000 + 240t",
        "This adds 240 people each year, but 3% of a growing number also grows.",
      ],
      ["P(t) = 8,000(1.03)ᵗ", null],
      ["P(t) = 8,000(1.3)ᵗ", "This is growth of 30%."],
    ],
    near: "B",
    values: ["8000 * 1.03 ** 2", ["7.2", "8480", "8487.2", "13520"]],
    explanation:
      "After each year, the town has 100% + 3% = 103% of the people that it had before, so multiply by 1.03 each year.",
  }),
  typed("022", "nonlinear-functions", "hard", {
    stem: "The function g is defined by g(x) = (x − a)(x − 9), where a is a constant. In the xy-plane, the vertex of the graph of y = g(x) is at (4, k). What is the value of k?",
    acceptedAnswers: ["-25"],
    compute: "(4 - (2 * 4 - 9)) * (4 - 9)",
    explanation:
      "The x-coordinate of the vertex is halfway between the zeros a and 9, so (a + 9)/2 = 4 and a = −1. Then k = (4 + 1)(4 − 9) = −25.",
  }),

  // ---------- Problem solving and data analysis ----------
  typed("023", "ratios-rates", "easy", {
    stem: "On a map, 2 inches represent 35 miles. Two towns are 6 inches apart on the map. What is the actual distance, in miles, between the towns?",
    acceptedAnswers: ["105"],
    compute: "(6 / 2) * 35",
    explanation:
      "6 inches is 3 times 2 inches, so the distance is 3 times 35 miles, or 105 miles.",
  }),
  choice("024", "ratios-rates", "medium", {
    stem: "A faucet drips 15 milliliters of water every 4 minutes. At this rate, how many liters of water drip from it in 24 hours? (1 liter = 1,000 milliliters)",
    options: [
      ["0.09", "This is the amount for 24 minutes."],
      ["5.4", null],
      ["21.6", "This is 15 milliliters every minute."],
      ["5,400", "This is the number of milliliters."],
    ],
    near: "D",
    values: ["((24 * 60) / 4) * 15 / 1000", ["0.09", "5.4", "21.6", "5400"]],
    explanation:
      "24 hours is 1,440 minutes, or 360 groups of 4 minutes. 360(15) = 5,400 milliliters, which is 5.4 liters.",
  }),
  choice("025", "percentages", "easy", {
    stem: "A phone battery was at 80% in the morning. By noon, the charge had dropped to 48%. The drop is what percentage of the morning charge?",
    options: [
      ["32%", "This is the drop in percentage points, which has to be compared with 80."],
      ["60%", "This is what is left of the morning charge."],
      ["66⅔%", "This compares the drop with 48 rather than with 80."],
      ["40%", null],
    ],
    near: "A",
    values: ["((80 - 48) / 80) * 100", ["32", "60", "66.6667", "40"]],
    explanation: "The charge dropped by 80 − 48 = 32. 32/80 = 0.40, or 40%.",
  }),
  typed("026", "percentages", "easy", {
    stem: "A shirt costs $24 before tax. The sales tax is 7.5%. What is the amount of the tax, in dollars?",
    acceptedAnswers: ["1.8", "9/5"],
    compute: "R(75, 1000).mul(24)",
    explanation: "7.5% is 0.075, and 0.075(24) = 1.80.",
  }),
  typed("027", "percentages", "hard", {
    stem: "In a mixture of nuts, 30% of the weight is cashews. After 5 pounds of cashews are added, 44% of the weight is cashews. What was the original weight, in pounds, of the mixture?",
    acceptedAnswers: ["20"],
    compute: "(500 - 44 * 5) / (44 - 30)",
    explanation:
      "Let w be the original weight: 0.30w + 5 = 0.44(w + 5). Therefore, 5 − 2.2 = 0.14w, and w = 2.8/0.14 = 20.",
  }),
  choice("028", "one-variable-data", "easy", {
    stem: "The bar graph shows how many hours Dana practiced the piano on each of 5 days. What is the mean number of hours that she practiced per day?",
    figure: {
      type: "bars",
      alt: "Bar graph. Monday: 1 hour. Tuesday: 2 hours. Wednesday: 1 hour. Thursday: 4 hours. Friday: 2 hours.",
      y: axis(0, 5, 1, "Hours"),
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      series: [{ name: "Hours", values: [1, 2, 1, 4, 2] }],
    },
    options: [
      ["1", "This is the least number of hours."],
      ["2", null],
      ["4", "This is the greatest number of hours."],
      ["10", "This is the total for all 5 days."],
    ],
    near: "D",
    values: ["(1 + 2 + 1 + 4 + 2) / 5", ["1", "2", "4", "10"]],
    explanation: "The total is 1 + 2 + 1 + 4 + 2 = 10 hours. 10/5 = 2 hours per day.",
  }),
  typed("029", "one-variable-data", "medium", {
    stem: "The mean score of 6 students on a quiz is 14. A seventh student takes the quiz, and the mean of all 7 scores is 15. What is the score of the seventh student?",
    acceptedAnswers: ["21"],
    compute: "7 * 15 - 6 * 14",
    explanation:
      "The first 6 scores total 84, and all 7 total 105. The seventh is 105 − 84 = 21.",
  }),
  choice("030", "one-variable-data", "easy", {
    stem: "The table shows waiting times for two bus routes. Which statement about the waiting times is true?",
    table: {
      title: "Waiting times, in minutes, for 5 riders on each route",
      data: "illustrative",
      columns: ["Route", "Waiting times"],
      rows: [
        ["North", "4, 5, 5, 6, 7"],
        ["South", "1, 3, 5, 9, 14"],
      ],
    },
    options: [
      [
        "The two medians are equal, and the North route has the greater range.",
        "The North times go only from 4 to 7.",
      ],
      [
        "The South route has the greater median and the greater range.",
        "The middle value is 5 on both routes.",
      ],
      ["The two medians are equal, and the South route has the greater range.", null],
      [
        "The two medians and the two ranges are equal.",
        "One range is 3, and the other is 13.",
      ],
    ],
    near: "B",
    verification: idea("C"),
    explanation:
      "The middle value of each list is 5. The ranges are 7 − 4 = 3 and 14 − 1 = 13.",
  }),
  choice("031", "two-variable-data", "easy", {
    stem: "The scatterplot shows the temperature and the number of cups of hot soup that a café sold on 8 days. Which statement describes the relationship?",
    figure: {
      type: "plot",
      alt: "Eight points that fall from upper left to lower right: (30, 90), (35, 84), (40, 80), (48, 66), (55, 60), (62, 45), (70, 38), and (78, 22).",
      x: axis(20, 90, 10, "Temperature (°F)"),
      y: axis(0, 100, 20, "Cups of soup"),
      points: [
        [30, 90],
        [35, 84],
        [40, 80],
        [48, 66],
        [55, 60],
        [62, 45],
        [70, 38],
        [78, 22],
      ],
    },
    options: [
      ["As the temperature rises, sales tend to fall.", null],
      [
        "As the temperature rises, sales tend to rise.",
        "The points go down from left to right.",
      ],
      [
        "Sales are the same at every temperature.",
        "They go from about 90 cups to about 20.",
      ],
      [
        "There is no relationship between temperature and sales.",
        "The points lie close to a line.",
      ],
    ],
    near: "B",
    verification: idea("A"),
    explanation:
      "The points fall from the upper left to the lower right, so warmer days correspond to fewer cups of soup.",
  }),
  typed("032", "two-variable-data", "medium", {
    stem: "The line of best fit for a set of data is y = −1.4x + 62. One of the points in the data set is (15, 44). How much greater is the actual value of y at this point than the value that the line predicts?",
    acceptedAnswers: ["3"],
    compute: "44 - (62 - (14 * 15) / 10)",
    explanation:
      "At x = 15, the line gives −21 + 62 = 41. The actual value, 44, is 3 greater.",
  }),
  choice("033", "probability", "easy", {
    stem: "The table shows the ages of 50 dogs at a shelter. If one of the dogs is chosen at random, what is the probability that it is less than 1 year old?",
    table: {
      title: "Ages of dogs at a shelter",
      data: "illustrative",
      columns: ["Age", "Dogs"],
      rows: [
        ["Less than 1 year", "12"],
        ["1 to 7 years", "28"],
        ["More than 7 years", "10"],
      ],
    },
    options: [
      ["6/25", null],
      ["1/3", "All three groups do not have the same number of dogs."],
      ["6/19", "This compares 12 with the 38 other dogs rather than with all 50."],
      ["1/12", "This is one dog out of the 12 young ones."],
    ],
    near: "C",
    values: ["12 / 50", ["0.24", "0.333333", "0.315789", "0.083333"]],
    explanation: "12 of the 50 dogs are less than 1 year old, and 12/50 = 6/25.",
  }),
  typed("034", "probability", "medium", {
    stem: "Of the 90 members of a choir, 54 can read music, and 30 play an instrument. Of those who play an instrument, 24 can read music. If a member who cannot read music is chosen at random, what is the probability that the member plays an instrument?",
    acceptedAnswers: ["1/6", "0.166", "0.167", ".1666", ".1667"],
    compute: "R(30 - 24, 90 - 54)",
    explanation:
      "36 members cannot read music. Of the 30 who play an instrument, 6 cannot read music. The probability is 6/36 = 1/6.",
  }),
  choice("035", "inference", "easy", {
    stem: "In a random sample of 200 voters in a city, 58% support building a new library. The margin of error is 4%. Which is the best conclusion about all voters in the city?",
    options: [
      [
        "Exactly 58% of them support the library.",
        "A sample gives an estimate rather than an exact value.",
      ],
      ["It is plausible that between 54% and 62% of them support the library.", null],
      [
        "At least 62% of them support the library.",
        "This is the upper end of the range.",
      ],
      ["116 of them support the library.", "This is the number in the sample."],
    ],
    near: "A",
    verification: idea("B"),
    explanation: "Subtract and add the margin of error: 58 − 4 = 54 and 58 + 4 = 62.",
  }),
  choice("036", "statistical-claims", "easy", {
    stem: "A coach wants to know if a new kind of warm-up helps runners at her school run faster. Which plan would let her conclude that the warm-up caused a difference?",
    options: [
      [
        "Let each runner choose a warm-up, and compare the times of the two groups.",
        "Faster runners may choose the same warm-up, so the groups may differ from the start.",
      ],
      [
        "Give the new warm-up to the varsity team and the old one to the other runners.",
        "The varsity runners are probably faster already.",
      ],
      [
        "Assign each runner to one of the two warm-ups at random, and compare the times.",
        null,
      ],
      [
        "Ask the runners which warm-up they like better.",
        "This measures opinions rather than speed.",
      ],
    ],
    near: "A",
    verification: idea("C"),
    explanation:
      "Random assignment makes the two groups alike on average, so a clear difference in times can be put down to the warm-up.",
  }),

  // ---------- Geometry and trigonometry ----------
  choice("037", "area-volume", "easy", {
    stem: "The figure shows the floor plan of a room. All angles are right angles, and lengths are in feet. What is the area of the floor, in square feet?",
    figure: {
      type: "shapes",
      alt: "An L-shaped room. The bottom side is 12 feet, the left side is 10 feet, the top side is 5 feet, and the right side is 4 feet.",
      width: 15,
      height: 13,
      polygons: [
        {
          points: [
            [2, 1.8],
            [14, 1.8],
            [14, 5.8],
            [7, 5.8],
            [7, 11.8],
            [2, 11.8],
          ],
        },
      ],
      labels: [
        { at: [8, 0.6], text: "12" },
        { at: [0.9, 6.8], text: "10" },
        { at: [4.5, 12.6], text: "5" },
        { at: [14.7, 3.8], text: "4" },
      ],
    },
    options: [
      ["120", "This is the area of a full 12-by-10 rectangle."],
      ["98", "This counts the corner of 5 by 4 twice."],
      ["44", "This is the perimeter, in feet."],
      ["78", null],
    ],
    near: "B",
    values: ["12 * 4 + 5 * (10 - 4)", ["120", "98", "44", "78"]],
    explanation:
      "Cut the room into a 12-by-4 rectangle and a 5-by-6 rectangle above it. The area is 48 + 30 = 78 square feet.",
  }),
  typed("038", "area-volume", "medium", {
    stem: "A cylindrical can has a radius of 3 inches and a volume of 72π cubic inches. What is the height of the can, in inches?",
    acceptedAnswers: ["8"],
    compute: "72 / 9",
    explanation: "The volume is πr²h, so 72π = 9πh, and h = 8.",
  }),
  typed("039", "lines-angles-triangles", "easy", {
    stem: "The measures of the three angles of a triangle are x°, 2x°, and 3x°. What is the value of x?",
    acceptedAnswers: ["30"],
    compute: "180 / 6",
    explanation: "The measures total 180°, so 6x = 180 and x = 30.",
  }),
  choice("040", "lines-angles-triangles", "medium", {
    stem: "In the figure, line DE is parallel to line BC. AD = 6, DB = 3, and DE = 8. What is the length of BC?",
    figure: {
      type: "shapes",
      alt: "Triangle ABC with a line DE parallel to BC. D is on AB, and E is on AC. AD is 6, DB is 3, and DE is 8.",
      width: 17,
      height: 12.5,
      polygons: [
        {
          points: [
            [2, 1.6],
            [14, 1.6],
            [6, 11.2],
          ],
        },
        {
          points: [
            [3.333, 4.8],
            [11.333, 4.8],
            [6, 11.2],
          ],
        },
      ],
      labels: [
        { at: [6, 12], text: "A" },
        { at: [1.3, 1.4], text: "B" },
        { at: [14.7, 1.4], text: "C" },
        { at: [2.6, 5], text: "D" },
        { at: [12.1, 5], text: "E" },
        { at: [3.9, 8.4], text: "6" },
        { at: [1.9, 3.3], text: "3" },
        { at: [7.3, 4], text: "8" },
      ],
    },
    options: [
      ["4", "This would make BC shorter than DE."],
      [
        "11",
        "This adds 3 to DE, but similar triangles have equal ratios and not equal differences.",
      ],
      ["12", null],
      ["16", "This uses 6/3 as the ratio, but AB is 9 rather than 3."],
    ],
    near: "D",
    values: ["(8 * (6 + 3)) / 6", ["4", "11", "12", "16"]],
    explanation: "Triangles ADE and ABC are similar. AB = 9, so BC/8 = 9/6, and BC = 12.",
  }),
  typed("041", "right-triangles-trig", "easy", {
    stem: "A ladder that is 13 feet long leans against a wall. The bottom of the ladder is 5 feet from the wall. How high up the wall, in feet, does the ladder reach?",
    figure: {
      type: "shapes",
      alt: "A right triangle. The horizontal leg is 5, the hypotenuse is 13, and the vertical leg is h.",
      width: 9.5,
      height: 14.5,
      polygons: [
        {
          points: [
            [2, 1.8],
            [7, 1.8],
            [7, 13.8],
          ],
        },
      ],
      labels: [
        { at: [4.5, 0.6], text: "5" },
        { at: [3.5, 8.4], text: "13" },
        { at: [7.9, 7.6], text: "h", italic: true },
      ],
    },
    acceptedAnswers: ["12"],
    compute: "Math.sqrt(169 - 25)",
    explanation: "5² + h² = 13², so h² = 169 − 25 = 144, and h = 12.",
  }),
  choice("042", "right-triangles-trig", "medium", {
    stem: "In a right triangle, one acute angle measures 30°, and the hypotenuse is 14 units long. What is the length of the longer leg?",
    options: [
      ["7", "This is the shorter leg, across from the 30° angle."],
      ["7√3", null],
      ["14√3", "A leg cannot be longer than the hypotenuse."],
      ["7√2", "This is a leg of a triangle with two 45° angles."],
    ],
    near: "A",
    values: [
      "14 * Math.cos(Math.PI / 6)",
      ["7", "12.12435565298214", "24.24871130596428", "9.899494936611665"],
    ],
    explanation:
      "In a 30°-60°-90° triangle, the shorter leg is half of the hypotenuse, 7. The longer leg is √3 times that: 7√3.",
  }),
  choice("043", "circles", "easy", {
    stem: "A circular pizza has a diameter of 16 inches and is cut into 8 equal slices. What is the area of one slice, in square inches?",
    options: [
      ["8π", null],
      ["32π", "This uses 16 as the radius, but the radius is 8."],
      ["2π", "This is the length of the crust of one slice."],
      ["64π", "This is the area of the entire pizza."],
    ],
    near: "B",
    values: [
      "(Math.PI * 64) / 8",
      [
        "25.132741228718345",
        "100.53096491487338",
        "6.283185307179586",
        "201.06192982974676",
      ],
    ],
    explanation:
      "The radius is 8, so the pizza has an area of 64π. One of 8 slices is 64π/8 = 8π.",
  }),
  typed("044", "circles", "medium", {
    stem: "In the xy-plane, a circle has its center at (−3, 5) and passes through the point (2, 17). What is the radius of the circle?",
    acceptedAnswers: ["13"],
    compute: "Math.sqrt(25 + 144)",
    explanation:
      "The radius is the distance between the two points: √((2 + 3)² + (17 − 5)²) = √(25 + 144) = 13.",
  }),
];
