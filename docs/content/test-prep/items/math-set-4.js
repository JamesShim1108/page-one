// Fourth math set: inequalities, lines, and data displays. Many items use a graph or a
// dot plot, as released tests do. Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s4");
const dots = (counts) =>
  Object.entries(counts).flatMap(([x, count]) =>
    Array.from({ length: count }, (_, index) => [Number(x), index + 1]),
  );

export const items = [
  // ---------- Linear inequalities ----------
  choice("001", "linear-inequalities", "medium", {
    stem: "For which pair of points are both points solutions to the inequality y > 4x − 3?",
    options: [
      [
        "(1, 1) and (2, 6)",
        "At x = 1 the line is at y = 1, so (1, 1) is on the line rather than above it.",
      ],
      [
        "(1, 2) and (2, 5)",
        "At x = 2 the line is at y = 5, so (2, 5) is on the line rather than above it.",
      ],
      ["(1, 2) and (2, 6)", null],
      [
        "(1, 0) and (2, 4)",
        "Both points are below the line, so they satisfy y < 4x − 3.",
      ],
    ],
    near: "B",
    explanation:
      "Find the line’s height at each x-value: 4(1) − 3 = 1 and 4(2) − 3 = 5. Each point must be above that height, and only 2 > 1 and 6 > 5 both work.",
    verification: {
      kind: "predicate",
      variables: ["a", "b", "c", "d"],
      condition: "b > 4 * a - 3 && d > 4 * c - 3",
      choicePoints: {
        A: [1, 1, 2, 6],
        B: [1, 2, 2, 5],
        C: [1, 2, 2, 6],
        D: [1, 0, 2, 4],
      },
    },
  }),
  typed("002", "linear-inequalities", "medium", {
    stem: "The length of a rectangular garden is 5 feet more than twice its width. The perimeter of the garden is at most 94 feet. What is the greatest possible width, in feet, of the garden?",
    acceptedAnswers: ["14"],
    compute: "(94 - 2 * 5) / 6",
    explanation:
      "With width w, the length is 2w + 5 and the perimeter is 2(w + 2w + 5) = 6w + 10. From 6w + 10 ≤ 94, w ≤ 14.",
  }),
  typed("003", "linear-inequalities", "hard", {
    stem: "Notebooks cost $4 each and binders cost $7 each. Nora wants to buy at least 12 of these items and spend no more than $60, not including tax. If she buys exactly 4 binders, how many notebooks must she buy?",
    acceptedAnswers: ["8"],
    compute: "(60 - 7 * 4) / 4",
    explanation:
      "She needs at least 12 − 4 = 8 notebooks. The money left is 60 − 28 = 32 dollars, which buys at most 8. Only 8 meets both limits.",
  }),
  choice("004", "linear-inequalities", "easy", {
    stem: "A greenhouse must be kept at a temperature of at least 66 degrees and no more than 74 degrees Fahrenheit. Which inequality represents every allowed temperature, t, in degrees Fahrenheit?",
    options: [
      ["66 ≤ t ≤ 74", null],
      ["66 < t < 74", "The words “at least” and “no more than” include 66 and 74."],
      ["t ≥ 74", "This gives only temperatures at or above the upper limit."],
      ["t ≤ 66", "This gives only temperatures at or below the lower limit."],
    ],
    near: "B",
    explanation:
      "“At least 66” means t ≥ 66, and “no more than 74” means t ≤ 74. Together they give 66 ≤ t ≤ 74.",
    verification: {
      kind: "predicate",
      variables: ["l", "h", "i"],
      condition: "l === 66 && h === 74 && i === 1",
      choicePoints: { A: [66, 74, 1], B: [66, 74, 0], C: [74, 999, 1], D: [-999, 66, 1] },
    },
  }),
  typed("005", "linear-inequalities", "hard", {
    stem: "The point (x, y) is a solution to the system of inequalities y ≤ 3x + 1 and x + y ≥ 9. What is the least possible value of x?",
    acceptedAnswers: ["2"],
    compute: "(9 - 1) / (3 + 1)",
    explanation:
      "The second inequality gives y ≥ 9 − x. For some y to work, 9 − x must be no more than 3x + 1. Therefore, 8 ≤ 4x, and x ≥ 2.",
  }),

  // ---------- Linear equations in two variables ----------
  typed("006", "linear-equations-two", "easy", {
    stem: "A shop sells small prints for $2 each and large prints for $5 each. The equation 2s + 5g = 41 represents an order of s small prints and g large prints. If the order has 3 large prints, how many small prints does it have?",
    acceptedAnswers: ["13"],
    compute: "(41 - 5 * 3) / 2",
    explanation: "Substitute 3 for g: 2s + 15 = 41. Then 2s = 26, and s = 13.",
  }),
  choice("007", "linear-equations-two", "medium", {
    stem: "In the xy-plane, line p has equation 2x − 5y = 10. Line q is perpendicular to line p. What is the slope of line q?",
    options: [
      ["2/5", "This is the slope of line p, so a line with this slope is parallel to p."],
      ["−2/5", "This changes the sign of the slope but does not take the reciprocal."],
      ["5/2", "This takes the reciprocal but does not change the sign."],
      ["−5/2", null],
    ],
    near: "C",
    values: ["-1 / (2 / 5)", ["2 / 5", "-2 / 5", "5 / 2", "-5 / 2"]],
    explanation:
      "Solving for y gives y = (2/5)x − 2, so line p has slope 2/5. A perpendicular line has the opposite reciprocal, −5/2.",
  }),
  typed("008", "linear-equations-two", "medium", {
    stem: "The table shows two values of x and their corresponding values of y, where k is a constant. The graph of the linear relationship between x and y passes through both points. What is the slope of the line?",
    table: {
      title: "Two points on a line",
      columns: ["x", "y"],
      rows: [
        ["k", "13"],
        ["k + 7", "−15"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["-4"],
    compute: "(-15 - 13) / 7",
    explanation:
      "The change in y is −15 − 13 = −28. The change in x is (k + 7) − k = 7, whatever k is. The slope is −28/7 = −4.",
  }),
  typed("009", "linear-equations-two", "hard", {
    stem: "The graph of 3x + 4y = 24 in the xy-plane is translated down 2 units. What is the x-coordinate of the x-intercept of the resulting graph?",
    acceptedAnswers: ["16/3", "5.333"],
    compute: "R(24 - 4 * 2, 3)",
    explanation:
      "Moving a graph down 2 units replaces y with y + 2, so the new equation is 3x + 4(y + 2) = 24, or 3x + 4y = 16. When y = 0, x = 16/3.",
  }),

  // ---------- One-variable data ----------
  choice("010", "one-variable-data", "medium", {
    stem: "The dot plot shows the number of hours that each of 11 students slept last night. If the value 9 is removed from the data set, how do the median and the range change?",
    figure: {
      type: "plot",
      alt: "Dot plot of hours slept: one dot at 3, three dots at 4, four dots at 5, two dots at 6, and one dot at 9.",
      x: { min: 2, max: 10, step: 1, label: "Hours slept" },
      y: { min: 0, max: 5, step: 1, label: "Number of students" },
      points: dots({ 3: 1, 4: 3, 5: 4, 6: 2, 9: 1 }),
    },
    options: [
      [
        "The median decreases, and the range stays the same.",
        "The value 9 is the maximum, so removing it must shrink the range.",
      ],
      ["The median stays the same at 5 hours, and the range decreases.", null],
      [
        "The median and the range both decrease.",
        "The middle values are still 5 after 9 is removed.",
      ],
      [
        "The median and the range both stay the same.",
        "The range falls from 9 − 3 = 6 to 6 − 3 = 3.",
      ],
    ],
    near: "C",
    explanation:
      "With 11 values, the median is the 6th, which is 5. With 10 values, the 5th and 6th are both 5, so the median is still 5. The range drops from 6 to 3.",
    verification: {
      kind: "predicate",
      variables: ["m", "r"],
      condition: "m === (5 + 5) / 2 - 5 && r === Math.sign((6 - 3) - (9 - 3))",
      choicePoints: { A: [-1, 0], B: [0, -1], C: [-1, -1], D: [0, 0] },
    },
  }),
  typed("011", "one-variable-data", "medium", {
    stem: "The mean of a list of 20 numbers is 14. One of the numbers was recorded as 6 but should have been recorded as 26. What is the mean of the list after this error is corrected?",
    acceptedAnswers: ["15"],
    compute: "(20 * 14 - 6 + 26) / 20",
    explanation:
      "Correcting the error adds 26 − 6 = 20 to the sum. Spread over 20 numbers, that raises the mean by 1, from 14 to 15.",
  }),
  choice("012", "one-variable-data", "medium", {
    stem: "The histogram summarizes the ages, in whole years, of 15 members of a chess club. Which of the following could be the median age of the members?",
    figure: {
      type: "bars",
      alt: "Histogram of ages: 3 members are 10 to 19, 4 members are 20 to 29, 5 members are 30 to 39, and 3 members are 40 to 49.",
      y: { min: 0, max: 6, step: 1, label: "Number of members" },
      categories: ["10–19", "20–29", "30–39", "40–49"],
      series: [{ name: "Members", values: [3, 4, 5, 3] }],
    },
    options: [
      ["33", null],
      ["29", "Only 7 members are 29 or younger, and the median is the 8th age."],
      ["24", "This is in the interval 20–29, which holds only the 4th through 7th ages."],
      ["41", "This is in the last interval, which holds the 13th through 15th ages."],
    ],
    near: "B",
    explanation:
      "The median of 15 ages is the 8th in order. The first two intervals hold 3 + 4 = 7 ages, so the 8th falls in the interval 30–39. Only 33 is in that interval.",
    verification: {
      kind: "predicate",
      variables: ["v"],
      condition: "3 + 4 < 8 && 3 + 4 + 5 >= 8 && v >= 30 && v <= 39",
      choicePoints: { A: [33], B: [29], C: [24], D: [41] },
    },
  }),
  choice("013", "one-variable-data", "medium", {
    stem: "Each of the 9 employees at a store is paid a different hourly wage. If every employee gets a raise of $2 per hour, how do the mean and the standard deviation of the hourly wages change?",
    options: [
      [
        "Both increase by $2.",
        "Every wage moves by the same amount, so the wages are no more spread out than before.",
      ],
      [
        "The mean stays the same, and the standard deviation increases.",
        "Adding $2 to every wage raises the average by $2.",
      ],
      [
        "Neither one changes.",
        "The sum of the wages rises by $18, so the mean must rise.",
      ],
      ["The mean increases, and the standard deviation stays the same.", null],
    ],
    near: "A",
    explanation:
      "Adding 2 to every value slides the entire data set up by 2. The center moves with it, but the distances from the mean do not change, so the standard deviation remains the same.",
    verification: {
      kind: "predicate",
      variables: ["m", "s"],
      condition: "m === 9 * 2 / 9 && s === 0",
      choicePoints: { A: [2, 2], B: [0, 1], C: [0, 0], D: [2, 0] },
    },
  }),

  // ---------- Two-variable data ----------
  choice("014", "two-variable-data", "easy", {
    stem: "The scatterplot shows the age, in years, and the price, in thousands of dollars, of 8 used cars of the same model. Which statement best describes the relationship between age and price?",
    figure: {
      type: "plot",
      alt: "Scatterplot of price against age. The points fall steadily from (1, 22) to (8, 7).",
      x: { min: 0, max: 10, step: 1, label: "Age (years)" },
      y: { min: 0, max: 24, step: 4, label: "Price (thousands of dollars)" },
      points: [
        [1, 22],
        [2, 20],
        [3, 17],
        [4, 16],
        [5, 13],
        [6, 12],
        [7, 9],
        [8, 7],
      ],
    },
    options: [
      [
        "As age increases, price tends to increase.",
        "The points go down from left to right, not up.",
      ],
      ["As the age of a car increases, its price tends to decrease.", null],
      [
        "Price is the same at every age.",
        "The prices run from about 22 to about 7 thousand dollars.",
      ],
      [
        "There is no clear relationship between age and price.",
        "The points lie close to a straight line, which is a clear pattern.",
      ],
    ],
    near: "A",
    explanation:
      "The points fall from left to right, so older cars in this group tend to have lower prices. That is a negative association.",
    verification: {
      kind: "predicate",
      variables: ["s"],
      condition: "s === Math.sign(7 - 22)",
      choicePoints: { A: [1], B: [-1], C: [0], D: [9] },
    },
  }),
  typed("015", "two-variable-data", "medium", {
    stem: "The scatterplot shows the number of weeks since a bird feeder was filled and the number of cups of seed left in it, along with a line of best fit. At 6 weeks, how many more cups of seed were in the feeder than the line of best fit predicts?",
    figure: {
      type: "plot",
      alt: "Scatterplot with a line of best fit from (0, 20) to (10, 0). The points are (1, 17), (2, 17), (3, 13), (4, 12), (6, 11), (7, 5), (8, 4), and (9, 1).",
      x: { min: 0, max: 10, step: 1, label: "Weeks" },
      y: { min: 0, max: 20, step: 1, label: "Cups of seed" },
      points: [
        [1, 17],
        [2, 17],
        [3, 13],
        [4, 12],
        [6, 11],
        [7, 5],
        [8, 4],
        [9, 1],
      ],
      lines: [
        {
          points: [
            [0, 20],
            [10, 0],
          ],
        },
      ],
    },
    acceptedAnswers: ["3"],
    compute: "11 - (20 - 2 * 6)",
    explanation:
      "At 6 weeks the point is at 11 and the line is at 20 − 2(6) = 8. The actual number is 11 − 8 = 3 more than the prediction.",
  }),
  choice("016", "two-variable-data", "medium", {
    stem: "A town has 5,000 residents. Which description of the town’s population would be best modeled by an exponential function rather than a linear function?",
    options: [
      [
        "It increases by 300 residents each year.",
        "A constant amount each year is linear growth.",
      ],
      [
        "It decreases by 45 residents each year.",
        "A constant amount lost each year is a linear decrease.",
      ],
      ["It increases by 3% each year.", null],
      [
        "It increases by 3% of 5,000 residents each year.",
        "Three percent of 5,000 is always 150, so this is a constant amount.",
      ],
    ],
    near: "D",
    explanation:
      "Growing by 3% of the current population multiplies it by 1.03 every year, and repeated multiplication is exponential. In the other descriptions, the same number is added or subtracted each year.",
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a !== b && Math.abs(a / 5000 - b / (5000 + a)) < 0.000001",
      choicePoints: { A: [300, 300], B: [-45, -45], C: [150, 154.5], D: [150, 150] },
    },
  }),
  choice("017", "two-variable-data", "hard", {
    stem: "The scatterplot shows the relationship between two variables, x and y. Which equation is the most appropriate linear model for the data?",
    figure: {
      type: "plot",
      alt: "Scatterplot of points that rise from (1, 3) to (9, 15).",
      x: { min: 0, max: 10, step: 1, label: "x" },
      y: { min: 0, max: 18, step: 2, label: "y" },
      points: [
        [1, 3],
        [2, 5.5],
        [3, 6],
        [4, 8.5],
        [5, 9],
        [6, 11.5],
        [7, 12],
        [8, 14.5],
        [9, 15],
      ],
    },
    options: [
      ["y = 1.5x + 2", null],
      ["y = 1.5x − 2", "This has the right steepness but passes well below every point."],
      ["y = 0.5x + 2", "This starts at a reasonable height but rises far too slowly."],
      ["y = −1.5x + 16", "This falls from left to right, but the points rise."],
    ],
    near: "B",
    explanation:
      "From (1, 3) to (9, 15) the points rise about 12 over 8 units, a slope of about 1.5. A line with that slope that passes among the points meets the y-axis near 2.",
    verification: {
      kind: "predicate",
      variables: ["m", "b"],
      condition: "Math.abs(m * 2 + b - 5.5) < 1 && Math.abs(m * 8 + b - 14.5) < 1",
      choicePoints: { A: [1.5, 2], B: [1.5, -2], C: [0.5, 2], D: [-1.5, 16] },
    },
  }),
  typed("018", "two-variable-data", "medium", {
    stem: "The graph shows the depth of water, in inches, in a tank x minutes after a valve is opened. What is the average rate of change in the depth, in inches per minute, from x = 2 to x = 8?",
    figure: {
      type: "plot",
      alt: "A curve that rises more and more steeply, passing through (0, 4), (2, 5), (4, 8), (6, 14), and (8, 23).",
      x: { min: 0, max: 10, step: 1, label: "Time (minutes)" },
      y: { min: 0, max: 26, step: 1, label: "Depth (inches)" },
      points: [
        [2, 5],
        [8, 23],
      ],
      lines: [
        {
          smooth: true,
          points: [
            [0, 4],
            [1, 4.3],
            [2, 5],
            [3, 6.2],
            [4, 8],
            [5, 10.6],
            [6, 14],
            [7, 18.1],
            [8, 23],
          ],
        },
      ],
      labels: [
        { at: [2, 6.6], text: "(2, 5)" },
        { at: [7, 23.6], text: "(8, 23)" },
      ],
    },
    acceptedAnswers: ["3"],
    compute: "(23 - 5) / (8 - 2)",
    explanation:
      "The average rate of change is the change in depth divided by the change in time: (23 − 5)/(8 − 2) = 18/6 = 3 inches per minute.",
  }),
  choice("019", "two-variable-data", "hard", {
    stem: "For a group of runners, the line of best fit y = −0.6x + 31 models a runner’s 5-kilometer time, y, in minutes, and the runner’s weekly training, x, in miles. What is the best interpretation of −0.6 in this context?",
    options: [
      [
        "A runner who does no weekly training has a predicted time of 0.6 minute.",
        "The predicted time at x = 0 is the constant 31, not the slope.",
      ],
      [
        "For each additional minute in 5-kilometer time, predicted weekly training falls by 0.6 mile.",
        "This switches the two variables, because x is miles and y is minutes.",
      ],
      [
        "For each additional mile of weekly training, the predicted time falls by 0.6%.",
        "A slope is a constant amount of change rather than a percent.",
      ],
      [
        "For each additional mile of weekly training, the predicted time falls by 0.6 minute.",
        null,
      ],
    ],
    near: "B",
    explanation:
      "Slope is the change in y for each increase of 1 in x. Here y is minutes and x is miles, so each additional weekly mile corresponds to a predicted time that is 0.6 minute less.",
    verification: {
      kind: "predicate",
      variables: ["x", "c", "p"],
      condition:
        "x === 1 && p === 0 && Math.abs(c - ((-0.6 * 11 + 31) - (-0.6 * 10 + 31))) < 0.0001",
      choicePoints: {
        A: [0, 0.6, 0],
        B: [2, -0.6, 0],
        C: [1, -0.006, 1],
        D: [1, -0.6, 0],
      },
    },
  }),
];
