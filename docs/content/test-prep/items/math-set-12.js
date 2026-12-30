// Twelfth math set: algebra and data skills that had the fewest questions, with short
// answers where the real test would ask for them. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s12");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Linear equations in one variable ----------
  typed("001", "linear-equations-one", "easy", {
    stem: "When 4 times a number is decreased by 9, the result is 35. What is the number?",
    acceptedAnswers: ["11"],
    compute: "(35 + 9) / 4",
    explanation: "The equation is 4n − 9 = 35. Then 4n = 44, and n = 11.",
  }),
  typed("002", "linear-equations-one", "medium", {
    stem: "The perimeter of an isosceles triangle is 61 centimeters. Each of the two equal sides is 5 centimeters longer than the third side. What is the length, in centimeters, of the third side?",
    acceptedAnswers: ["17"],
    compute: "(61 - 2 * 5) / 3",
    explanation:
      "If the third side is x, then x + 2(x + 5) = 61. This gives 3x + 10 = 61, so x = 17.",
  }),
  choice("003", "linear-equations-one", "hard", {
    stem: "5(2x − 3) − 2(x + 4) = 8x − 23\n\nHow many solutions does the given equation have?",
    options: [
      ["Zero", "The constants match, so the two sides never disagree."],
      [
        "Exactly one",
        "The x-terms are equal on both sides, so no single value is picked out.",
      ],
      ["Exactly two", "A linear equation cannot have exactly two solutions."],
      ["Infinitely many", null],
    ],
    near: "A",
    // d: difference of the x-coefficients. c: difference of the constants.
    verification: {
      kind: "predicate",
      variables: ["n"],
      condition: "(5 * 2 - 2 - 8 === 0 && -15 - 8 + 23 === 0) === (n === 99)",
      choicePoints: { A: [0], B: [1], C: [2], D: [99] },
    },
    explanation:
      "The left side is 10x − 15 − 2x − 8 = 8x − 23, the same as the right side. Every value of x is a solution.",
  }),

  // ---------- Linear equations in two variables ----------
  typed("004", "linear-equations-two", "easy", {
    stem: "The point (3, c) lies on the line y = 6x − 5 in the xy-plane. What is the value of c?",
    acceptedAnswers: ["13"],
    compute: "6 * 3 - 5",
    explanation: "Put 3 in for x: c = 6(3) − 5 = 13.",
  }),
  choice("005", "linear-equations-two", "medium", {
    stem: "Line j is parallel to the graph of 4x − 2y = 9 in the xy-plane and passes through the point (0, −6). Which equation defines line j?",
    options: [
      ["y = 2x − 6", null],
      [
        "y = −2x − 6",
        "The slope has the wrong sign, since −2y = −4x + 9 gives a slope of 2.",
      ],
      [
        "y = 4x − 6",
        "The number 4 is the coefficient of x before the equation is solved for y.",
      ],
      ["y = −(1/2)x − 6", "This line is perpendicular to the given one."],
    ],
    near: "B",
    // (m, b): slope and y-intercept.
    verification: {
      kind: "predicate",
      variables: ["m", "b"],
      condition: "4 - 2 * m === 0 && b === -6",
      choicePoints: { A: [2, -6], B: [-2, -6], C: [4, -6], D: [-0.5, -6] },
    },
    explanation:
      "Solving for y gives y = 2x − 9/2, so the slope is 2. Line j has the same slope and a y-intercept of −6.",
  }),
  typed("006", "linear-equations-two", "hard", {
    stem: "In the xy-plane, the graph of 3x + 5y = 45 and the two axes form a triangle. What is the area of the triangle?",
    acceptedAnswers: ["67.5", "135/2"],
    compute: "R(45 * 45, 3 * 5 * 2)",
    explanation:
      "The line meets the axes at (15, 0) and (0, 9). The legs of the right triangle are 15 and 9, so its area is (1/2)(15)(9) = 67.5.",
  }),

  // ---------- Linear functions ----------
  typed("007", "linear-functions", "medium", {
    stem: "On a certain day, the function T(h) = 22 − 6.5h gives the air temperature, in degrees Celsius, at a height of h kilometers above sea level. At what height, in kilometers, is the temperature −10.5 degrees Celsius?",
    acceptedAnswers: ["5"],
    compute: "(22 + 105 / 10) / (65 / 10)",
    explanation: "Set 22 − 6.5h equal to −10.5. Then 6.5h = 32.5, and h = 5.",
  }),
  typed("008", "linear-functions", "hard", {
    stem: "The function f is defined by f(x) = 3x + c, where c is a constant. If f(5k) − f(k) = 60, what is the value of k?",
    acceptedAnswers: ["5"],
    compute: "60 / (3 * (5 - 1))",
    explanation:
      "f(5k) − f(k) = (15k + c) − (3k + c) = 12k. The constant c drops out, so 12k = 60 and k = 5.",
  }),
  choice("009", "linear-functions", "medium", {
    stem: "The graph shows the amount of money, in dollars, that remains on a transit card after x rides. Which is the best interpretation of the slope of the graph?",
    figure: {
      type: "plot",
      alt: "A line that starts at (0, 30) and falls to (12, 0). It passes through (4, 20) and (8, 10).",
      x: axis(0, 12, 2, "Rides"),
      y: axis(0, 35, 5, "Money left (dollars)"),
      lines: [
        {
          points: [
            [0, 30],
            [12, 0],
          ],
        },
      ],
    },
    options: [
      [
        "The card held $2.50 before the first ride.",
        "The card held $30, which is the y-intercept.",
      ],
      ["Each ride costs $2.50.", null],
      ["Each ride costs $30.", "This is the amount on the card at the start."],
      ["The card pays for 2.5 rides.", "The graph reaches 0 at 12 rides."],
    ],
    near: "C",
    // (s, u): size of the number, and whether it is a cost per ride.
    verification: {
      kind: "predicate",
      variables: ["s", "u"],
      condition: "s === 30 / 12 && u === 1",
      choicePoints: { A: [2.5, 0], B: [2.5, 1], C: [30, 1], D: [2.5, 0] },
    },
    explanation:
      "The line falls 30 dollars over 12 rides, so its slope is −2.5. The amount on the card drops by $2.50 with each ride.",
  }),

  // ---------- Systems ----------
  typed("010", "linear-systems", "easy", {
    stem: "x = 2y\nx + 3y = 35\n\nThe solution to the given system of equations is (x, y). What is the value of y?",
    acceptedAnswers: ["7"],
    compute: "35 / (2 + 3)",
    explanation: "Put 2y in for x: 2y + 3y = 35, so 5y = 35 and y = 7.",
  }),
  typed("011", "linear-systems", "medium", {
    stem: "A boat travels 24 miles down a river in 2 hours. The return trip against the current takes 3 hours. The speed of the boat in still water and the speed of the current do not change. What is the speed of the current, in miles per hour?",
    acceptedAnswers: ["2"],
    compute: "(24 / 2 - 24 / 3) / 2",
    explanation:
      "If b is the boat’s speed and c is the current’s, then b + c = 12 and b − c = 8. Subtracting gives 2c = 4, so c = 2.",
  }),
  typed("012", "linear-systems", "hard", {
    stem: "px + 2y = 16\nx + qy = 11\n\nIn the given system of equations, p and q are constants. The solution to the system is (2, 3). What is the value of p + q?",
    acceptedAnswers: ["8"],
    compute: "(16 - 2 * 3) / 2 + (11 - 2) / 3",
    explanation:
      "Put in x = 2 and y = 3. The first equation gives 2p + 6 = 16, so p = 5. The second gives 2 + 3q = 11, so q = 3. The sum is 8.",
  }),

  // ---------- Inequalities ----------
  choice("013", "linear-inequalities", "easy", {
    stem: "A pass to a swimming pool costs $54 for the summer. Without a pass, each visit costs $4.50. Which inequality gives the numbers of visits, v, for which the pass costs less than paying for each visit?",
    options: [
      ["4.50v < 54", "For these values of v, paying for each visit costs less."],
      ["54v > 4.50", "The price of the pass does not depend on the number of visits."],
      ["4.50v > 54", null],
      [
        "v + 4.50 > 54",
        "The cost of v visits is 4.50 times v rather than 4.50 more than v.",
      ],
    ],
    near: "A",
    // Tested with 20 visits and with 5 visits: true for 20 and false for 5.
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 1 && b === 0",
      choicePoints: { A: [0, 1], B: [1, 1], C: [1, 0], D: [0, 0] },
    },
    explanation:
      "Paying for each visit costs 4.50v dollars. The pass costs less when 4.50v is greater than 54.",
  }),
  typed("014", "linear-inequalities", "medium", {
    stem: "In the xy-plane, the point (k, 2k) is a solution to the inequality 5x − y ≥ 24. What is the least possible value of k?",
    acceptedAnswers: ["8"],
    compute: "24 / (5 - 2)",
    explanation: "Put in x = k and y = 2k: 5k − 2k ≥ 24, so 3k ≥ 24 and k ≥ 8.",
  }),
  typed("015", "linear-inequalities", "hard", {
    stem: "Machine A makes 40 parts per hour, and machine B makes 25 parts per hour. Only one of the machines can run at a time. In a 12-hour shift, at least 395 parts must be made. What is the least whole number of hours that machine A must run?",
    acceptedAnswers: ["7"],
    compute: "Math.ceil((395 - 25 * 12) / (40 - 25))",
    explanation:
      "If machine A runs for a hours, then 40a + 25(12 − a) ≥ 395. This gives 15a ≥ 95, so a is at least about 6.33. The least whole number is 7.",
  }),

  // ---------- Probability ----------
  typed("016", "probability", "easy", {
    stem: "One student will be chosen at random from a class of 32 students. The probability that the student chosen walks to school is 3/8. How many of the students in the class do not walk to school?",
    acceptedAnswers: ["20"],
    compute: "32 * (1 - 3 / 8)",
    explanation:
      "The probability that a student does not walk is 5/8, and (5/8)(32) = 20.",
  }),
  choice("017", "probability", "medium", {
    stem: "The table shows the results of checking 200 light bulbs from two factories. If one of the bulbs that did not work is selected at random, what is the probability that it came from factory B?",
    table: {
      title: "Bulbs checked",
      columns: ["Factory", "Worked", "Did not work", "Total"],
      rows: [
        ["A", "114", "6", "120"],
        ["B", "71", "9", "80"],
        ["Total", "185", "15", "200"],
      ],
      data: "illustrative",
    },
    options: [
      [
        "9/200",
        "This is the probability that a bulb chosen from all 200 is from B and did not work.",
      ],
      ["9/80", "This is the probability that a bulb from factory B did not work."],
      ["2/5", "This is the share of all 200 bulbs that came from factory B."],
      ["3/5", null],
    ],
    near: "B",
    values: ["9 / 15", ["9 / 200", "9 / 80", "2 / 5", "3 / 5"]],
    explanation:
      "Of the 15 bulbs that did not work, 9 came from factory B, and 9/15 = 3/5.",
  }),
  typed("018", "probability", "hard", {
    stem: "A box holds only red pens and blue pens. If one pen is selected at random, the probability that it is red is 2/5. After 6 red pens are taken out, the probability of selecting a red pen is 1/4. How many blue pens are in the box?",
    acceptedAnswers: ["18"],
    compute: "3 * (4 * 6 - 6) / (4 * 2 - 5)",
    explanation:
      "Let there be 2k red pens and 3k blue pens. Then (2k − 6)/(5k − 6) = 1/4, so 8k − 24 = 5k − 6 and k = 6. There are 3(6) = 18 blue pens.",
  }),

  // ---------- Lines, angles, and triangles ----------
  typed("019", "lines-angles-triangles", "easy", {
    stem: "Two angles together form a straight line. The measure of one angle is 4 times the measure of the other. What is the measure, in degrees, of the smaller angle?",
    acceptedAnswers: ["36"],
    compute: "180 / 5",
    explanation: "The measures add to 180°, so x + 4x = 180 and x = 36.",
  }),
  typed("020", "lines-angles-triangles", "medium", {
    stem: "A person who is 6 feet tall stands next to a tree on level ground. At the same moment, the person’s shadow is 4 feet long, and the tree’s shadow is 22 feet long. How tall, in feet, is the tree?",
    figure: {
      type: "shapes",
      alt: "Two right triangles on level ground. The small one has a height of 6 and a base of 4. The large one has a height of h and a base of 22. The sun’s rays make the same angle in both.",
      width: 33,
      height: 36,
      polygons: [
        {
          points: [
            [2, 2],
            [6, 2],
            [2, 8],
          ],
        },
        {
          points: [
            [10, 2],
            [32, 2],
            [10, 35],
          ],
        },
      ],
      labels: [
        { at: [4, 0.6], text: "4" },
        { at: [0.6, 5], text: "6" },
        { at: [21, 0.6], text: "22" },
        { at: [8.7, 18], text: "h", italic: true },
      ],
    },
    acceptedAnswers: ["33"],
    compute: "6 * 22 / 4",
    explanation:
      "The triangles are similar, because the sun’s rays meet the ground at the same angle. Therefore, h/22 = 6/4, and h = 33.",
  }),
  choice("021", "lines-angles-triangles", "hard", {
    stem: "In triangles ABC and DEF, angle A is congruent to angle D, and AB = DE. Which additional piece of information is NOT enough to prove that the triangles are congruent?",
    options: [
      ["AC = DF", "Two sides and the angle between them are enough."],
      [
        "Angle B is congruent to angle E.",
        "Two angles and the side between them are enough.",
      ],
      ["Angle C is congruent to angle F.", "Two angles and a side are enough."],
      ["BC = EF", null],
    ],
    near: "C",
    // g: number of angles given. s: number of sides given. i: the angle lies between them.
    verification: {
      kind: "predicate",
      variables: ["g", "s", "i"],
      condition: "g === 1 && s === 2 && i === 0",
      choicePoints: { A: [1, 2, 1], B: [2, 1, 1], C: [2, 1, 0], D: [1, 2, 0] },
    },
    explanation:
      "Side BC is opposite angle A, so BC = EF gives two sides and an angle that is not between them. Two triangles of different shapes can share those measures.",
  }),

  // ---------- Two-variable data ----------
  typed("022", "two-variable-data", "easy", {
    stem: "The equation y = 1.5x + 20 is a line of best fit for a data set. By how much does the predicted value of y increase when x increases by 4?",
    acceptedAnswers: ["6"],
    compute: "15 / 10 * 4",
    explanation:
      "The slope is 1.5, so each increase of 1 in x adds 1.5 to y, and 1.5(4) = 6.",
  }),
  typed("023", "two-variable-data", "medium", {
    stem: "The scatterplot shows the high temperature and the number of visitors to an ice rink on each of 7 days, along with a line of best fit. On the day with a high temperature of 30 degrees, how many more visitors came than the line of best fit predicts?",
    figure: {
      type: "plot",
      alt: "Scatterplot of visitors against high temperature, with a line of best fit from (0, 200) to (50, 100). The points are (5, 180), (10, 190), (15, 160), (20, 165), (30, 160), (35, 120), and (45, 100).",
      x: axis(0, 50, 10, "High temperature (°F)"),
      y: axis(0, 220, 20, "Visitors"),
      points: [
        [5, 180],
        [10, 190],
        [15, 160],
        [20, 165],
        [30, 160],
        [35, 120],
        [45, 100],
      ],
      lines: [
        {
          points: [
            [0, 200],
            [50, 100],
          ],
        },
      ],
    },
    acceptedAnswers: ["20"],
    compute: "160 - (200 - 2 * 30)",
    explanation:
      "At 30 degrees, the point is at 160 visitors and the line is at 140, so 20 more visitors came than predicted.",
  }),
  choice("024", "two-variable-data", "medium", {
    stem: "The line of best fit y = 0.4x + 6 models the height y, in centimeters, of a seedling that has been watered for x days. The model was made from data for 5 to 30 days. Which statement gives the best reason not to use it to predict the height after 400 days?",
    options: [
      [
        "The slope of the line is less than 1.",
        "A line with any slope can make good predictions within its data.",
      ],
      ["The number 400 is far outside the range of days in the data.", null],
      ["The y-intercept of the line is not 0.", "A seedling can have a height on day 0."],
      [
        "The model gives a height that is not a whole number.",
        "It gives 166, and heights need not be whole numbers.",
      ],
    ],
    near: "C",
    // o: the reason is about going beyond the data.
    verification: {
      kind: "predicate",
      variables: ["o"],
      condition: "(400 > 30) === (o === 1)",
      choicePoints: { A: [0], B: [1], C: [0], D: [0] },
    },
    explanation:
      "The data stop at 30 days. Nothing shows that the seedling keeps growing at the same rate for more than a year.",
  }),

  // ---------- Ratios and rates ----------
  typed("025", "ratios-rates", "easy", {
    stem: "At an animal shelter, the ratio of cats to dogs is 5 to 7. There are 35 dogs at the shelter. How many cats are there?",
    acceptedAnswers: ["25"],
    compute: "35 / 7 * 5",
    explanation:
      "There are 35/7 = 5 groups of 7 dogs, so there are 5 groups of 5 cats, or 25.",
  }),
  typed("026", "ratios-rates", "medium", {
    stem: "A type of carpet costs $2.25 per square foot. What is the cost, in dollars, of 1 square yard of the carpet? (1 yard = 3 feet)",
    acceptedAnswers: ["20.25", "81/4"],
    compute: "R(225 * 9, 100)",
    explanation:
      "A square yard is 3 feet by 3 feet, or 9 square feet, and 9(2.25) = 20.25.",
  }),
  typed("027", "ratios-rates", "hard", {
    stem: "A metal is made of copper and zinc in a ratio of 7 to 3 by mass. A piece of the metal has 84 more grams of copper than of zinc. What is the total mass, in grams, of the piece?",
    acceptedAnswers: ["210"],
    compute: "84 / (7 - 3) * (7 + 3)",
    explanation:
      "The difference of 84 grams is 7 − 3 = 4 parts, so each part is 21 grams. The piece has 10 parts, or 210 grams.",
  }),

  // ---------- Inference and claims ----------
  choice("028", "inference", "hard", {
    stem: "A random sample of adults in a town was asked about a plan for a new library. From the sample, it is estimated that 62% of all adults in the town support the plan, with a margin of error of 3 percentage points. The town has 8,400 adults. Based on the estimate and the margin of error, which is a plausible number of adults in the town who support the plan?",
    options: [
      ["4,700", "This is about 56% of the adults, which is below 59%."],
      ["5,300", null],
      ["5,700", "This is about 68% of the adults, which is above 65%."],
      [
        "8,148",
        "This is 97% of the adults, which comes from taking 3% away from the total.",
      ],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["n"],
      condition: "n >= 8400 * 0.59 && n <= 8400 * 0.65",
      choicePoints: { A: [4700], B: [5300], C: [5700], D: [8148] },
    },
    explanation:
      "Plausible values run from 59% to 65% of 8,400, which is from 4,956 to 5,460. Only 5,300 is between them.",
  }),
  choice("029", "statistical-claims", "easy", {
    stem: "The editor of a school newspaper wants to know what share of all the school’s students read the paper. She asks the first 50 people who pick up a copy one morning. What is the main problem with her method?",
    options: [
      [
        "She asked too many people for this purpose.",
        "Larger samples generally give better estimates.",
      ],
      [
        "She should have asked them on a different morning.",
        "Any morning would have the same problem.",
      ],
      ["The people she asked are more likely than others to read the paper.", null],
      [
        "She did not assign the students at random to two groups.",
        "Random assignment is for finding a cause, and she wants to estimate a share.",
      ],
    ],
    near: "D",
    // b: the statement says that the sample is not like the group she wants to describe.
    verification: {
      kind: "predicate",
      variables: ["b"],
      condition: "b === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "People who pick up the paper are not a random sample of the school. Her estimate will probably be too high.",
  }),

  // ---------- One more for other skills ----------
  typed("030", "percentages", "hard", {
    stem: "The price of a bicycle was increased by p%. A month later, the new price was decreased by p%. The final price was 96% of the original price. What is the value of p?",
    acceptedAnswers: ["20"],
    compute: "Math.sqrt((100 - 96) * 100)",
    explanation:
      "The final price is (1 + p/100)(1 − p/100) = 1 − (p/100)² of the original. This is 0.96 when (p/100)² = 0.04, so p/100 = 0.2 and p = 20.",
  }),
  typed("031", "percentages", "easy", {
    stem: "If 30% of a number is 72, what is the number?",
    acceptedAnswers: ["240"],
    compute: "72 / (30 / 100)",
    explanation: "The equation is 0.30n = 72, so n = 72/0.30 = 240.",
  }),
  typed("032", "nonlinear-equations", "hard", {
    stem: "In the equation x² − 15x + c = 0, c is a constant. One solution to the equation is twice the other. What is the value of c?",
    acceptedAnswers: ["50"],
    compute: "(15 / 3) * (2 * 15 / 3)",
    explanation:
      "The solutions are r and 2r, and they add to 15, so r = 5. Their product is c, and 5(10) = 50.",
  }),
  typed("033", "nonlinear-equations", "easy", {
    stem: "If (x − 4)² = 49 and x > 0, what is the value of x?",
    acceptedAnswers: ["11"],
    compute: "4 + Math.sqrt(49)",
    explanation: "x − 4 is 7 or −7, so x is 11 or −3. Only 11 is greater than 0.",
  }),
  typed("034", "equivalent-expressions", "hard", {
    stem: "The expression (ax + 3)(5x − b) is equivalent to 15x² + cx − 21, where a, b, and c are constants. What is the value of c?",
    acceptedAnswers: ["-6"],
    compute: "3 * 5 - (15 / 5) * (21 / 3)",
    explanation:
      "From the x²-terms, 5a = 15 and a = 3. From the constants, 3b = 21 and b = 7. The x-terms are −abx + 15x = −21x + 15x, so c = −6.",
  }),
  typed("035", "circles", "medium", {
    stem: "In the xy-plane, a circle has its center at (3, −1) and a radius of 13. The point (8, b) lies on the circle, and b is positive. What is the value of b?",
    acceptedAnswers: ["11"],
    compute: "Math.sqrt(13 ** 2 - (8 - 3) ** 2) - 1",
    explanation:
      "The equation is (x − 3)² + (y + 1)² = 169. With x = 8, 25 + (b + 1)² = 169, so (b + 1)² = 144. Because b is positive, b + 1 = 12 and b = 11.",
  }),
  typed("036", "one-variable-data", "hard", {
    stem: "The mean of 5 numbers is 14. When one of the numbers is removed, the mean of the remaining 4 numbers is 12. What number was removed?",
    acceptedAnswers: ["22"],
    compute: "5 * 14 - 4 * 12",
    explanation:
      "The 5 numbers add to 70, and the 4 that remain add to 48. The number removed was 22.",
  }),
  typed("037", "nonlinear-functions", "medium", {
    stem: "The exponential function f is defined by f(x) = a(b)ˣ, where a and b are positive constants. If f(0) = 6 and f(2) = 54, what is the value of f(3)?",
    acceptedAnswers: ["162"],
    compute: "6 * Math.sqrt(54 / 6) ** 3",
    explanation:
      "f(0) = a = 6. Then 6b² = 54, so b² = 9 and b = 3. Therefore, f(3) = 6(27) = 162.",
  }),
  choice("038", "area-volume", "easy", {
    stem: "A rectangular garden is 12 feet long and 9 feet wide. A path that is 2 feet wide goes all the way around the outside of the garden. What is the area, in square feet, of the garden and the path together?",
    options: [
      ["108", "This is the area of the garden alone."],
      ["154", "This adds the width of the path to only one side in each direction."],
      ["208", null],
      ["432", "This multiplies the area of the garden by 4."],
    ],
    near: "B",
    values: ["(12 + 4) * (9 + 4)", ["108", "14 * 11", "208", "432"]],
    explanation:
      "The path adds 2 feet at each end, so the entire region is 16 feet by 13 feet, and 16(13) = 208.",
  }),
  typed("039", "right-triangles-trig", "medium", {
    stem: "In triangle ABC, angle B is a right angle, AB = 20, and tan A = 0.75. What is the length of AC?",
    acceptedAnswers: ["25"],
    compute: "Math.sqrt(20 ** 2 + (20 * 75 / 100) ** 2)",
    explanation:
      "tan A = BC/AB, so BC = 0.75(20) = 15. Then AC = √(20² + 15²) = √625 = 25.",
  }),
  choice("040", "right-triangles-trig", "easy", {
    stem: "In right triangle ABC, angle C is the right angle, and sin A = 5/13. What is the value of cos B?",
    options: [
      ["5/13", null],
      ["12/13", "This is cos A."],
      ["5/12", "This is tan A, the side opposite A divided by the other leg."],
      ["13/5", "A cosine cannot be greater than 1."],
    ],
    near: "B",
    values: ["5 / 13", ["5 / 13", "12 / 13", "5 / 12", "13 / 5"]],
    explanation:
      "Angles A and B add to 90°, so the sine of one is the cosine of the other. The side opposite A is the side next to B.",
  }),
];
