// Twentieth math set. About two questions for every skill, medium and hard. Every
// question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s20");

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
    stem: "If (2/3)(x − 6) = 10, what is the value of x + 4?",
    acceptedAnswers: ["25"],
    compute: "10 * 3 / 2 + 6 + 4",
    explanation: "Multiply both sides by 3/2: x − 6 = 15, so x = 21, and x + 4 = 25.",
  }),
  choice("002", "linear-equations-one", "hard", {
    stem: "For which value of the constant k does the equation 2(kx + 5) = 6x + 11 have no solution?",
    options: [
      ["6", "This would make the x terms 12x and 6x, which gives one solution."],
      ["11/2", "The constants decide whether there are no solutions or infinitely many."],
      ["3", null],
      ["0", "This leaves 10 = 6x + 11, which has one solution."],
    ],
    near: "A",
    values: ["6 / 2", ["6", "R(11, 2)", "3", "0"]],
    explanation:
      "The left side is 2kx + 10. When 2k = 6, the x terms cancel and leave 10 = 11, which is never true. Therefore, k = 3.",
  }),
  typed("003", "linear-equations-two", "medium", {
    stem: "A line in the xy-plane passes through the points (2, 7) and (6, −1). What is the y-coordinate of its y-intercept?",
    acceptedAnswers: ["11"],
    compute: "7 + 2 * (8 / 4)",
    explanation:
      "The slope is (−1 − 7)/(6 − 2) = −2. From x = 2 back to x = 0, y increases by 4, from 7 to 11.",
  }),
  choice("004", "linear-equations-two", "hard", {
    stem: "The line that passes through (3, k) and (k, 12) has a slope of 2, where k is a constant. What is the value of k?",
    options: [
      ["6", null],
      ["18", "This is 3k rather than k."],
      ["2", "This is the slope."],
      ["9", "This is the difference between 12 and 3."],
    ],
    near: "B",
    values: ["(12 + 2 * 3) / 3", ["6", "18", "2", "9"]],
    explanation:
      "(12 − k)/(k − 3) = 2 gives 12 − k = 2k − 6. Therefore, 3k = 18, and k = 6.",
  }),
  choice("005", "linear-functions", "medium", {
    stem: "A tank holds 480 liters of water and is drained at a constant rate. After 6 minutes, 390 liters are left. How many minutes does it take to empty the full tank?",
    options: [
      ["26", "This is the time that is left after the first 6 minutes."],
      ["80", "This divides 480 by 6, which is not the rate."],
      ["32", null],
      ["90", "This is the number of liters that drain in 6 minutes."],
    ],
    near: "A",
    values: ["480 / ((480 - 390) / 6)", ["26", "80", "32", "90"]],
    explanation:
      "The tank loses 90 liters in 6 minutes, or 15 liters a minute. 480/15 = 32.",
  }),
  typed("006", "linear-functions", "hard", {
    stem: "For the linear function f, f(2) = 5 and f(f(2)) = 17. What is the value of f(10)?",
    acceptedAnswers: ["37"],
    compute: "5 + (17 - 5) / (5 - 2) * 8",
    explanation:
      "f(f(2)) is f(5), so f(5) = 17. The slope is (17 − 5)/(5 − 2) = 4. From x = 2 to x = 10, f increases by 8(4) = 32, so f(10) = 37.",
  }),
  choice("007", "linear-systems", "medium", {
    stem: "Three coffees and two muffins cost $17.50. Two coffees and three muffins cost $16.25. What is the total cost of one coffee and one muffin?",
    options: [
      ["$4.00", "This is the cost of one coffee."],
      ["$6.75", null],
      ["$1.25", "This is how much more a coffee costs than a muffin."],
      ["$8.44", "This divides $33.75 by 4 rather than by 5."],
    ],
    near: "A",
    values: ["(17.5 + 16.25) / 5", ["4", "6.75", "1.25", "8.44"]],
    explanation:
      "Add the two equations: five coffees and five muffins cost $33.75. Divide by 5 to get $6.75. You do not need either price.",
  }),
  typed("008", "linear-systems", "hard", {
    stem: "The system of equations 4x − 6y = 10 and ax − 15y = b has infinitely many solutions, where a and b are constants. What is the value of a + b?",
    acceptedAnswers: ["35"],
    compute: "4 * 15 / 6 + 10 * 15 / 6",
    explanation:
      "The second equation must be the first one times 15/6 = 2.5. Therefore, a = 10 and b = 25, and a + b = 35.",
  }),
  choice("009", "linear-inequalities", "medium", {
    stem: "An elevator can carry at most 1,200 pounds. Three workers with a total weight of 540 pounds want to take up boxes that weigh 45 pounds each. What is the greatest number of boxes that they can take in one trip?",
    options: [
      ["15", "Fifteen boxes weigh 675 pounds, and only 660 are left."],
      ["26", "This omits the weight of the workers."],
      ["12", "This divides the weight of the workers by 45."],
      ["14", null],
    ],
    near: "A",
    values: ["Math.floor((1200 - 540) / 45)", ["15", "26", "12", "14"]],
    explanation:
      "540 + 45b ≤ 1,200 gives 45b ≤ 660, so b ≤ 14.67. The number of boxes is a whole number, so the greatest is 14.",
  }),
  typed("010", "linear-inequalities", "hard", {
    stem: "The point (x, y) is a solution to both y < −2x + 11 and y > x − 4, and x and y are integers. What is the greatest possible value of x?",
    acceptedAnswers: ["4"],
    compute: "(11 + 4) / 3 - 1",
    explanation:
      "A value of y exists only if x − 4 < −2x + 11, or x < 5. When x = 4, y must be between 0 and 3, and y = 1 works. Therefore, the greatest x is 4.",
  }),

  // ---------- Advanced math ----------
  choice("011", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to (x² − 4x − 12)/(x² − 36), for x > 6?",
    options: [
      ["1/3", "You cannot cancel x² or divide single terms of a sum."],
      ["(x + 2)/(x + 6)", null],
      [
        "(x − 2)/(x − 6)",
        "The top factors as (x − 6)(x + 2) rather than as (x + 6)(x − 2).",
      ],
      ["(4x + 12)/36", "This cancels x² from the top and the bottom."],
    ],
    near: "C",
    values: [
      "R(100 - 40 - 12, 100 - 36)",
      ["R(1, 3)", "R(12, 16)", "R(8, 4)", "R(52, 36)"],
    ],
    explanation:
      "The top is (x − 6)(x + 2), and the bottom is (x − 6)(x + 6). Cancel x − 6. You can check with x = 10: 48/64 = 12/16.",
  }),
  typed("012", "equivalent-expressions", "hard", {
    stem: "For x > 0, the expression ∛(x⁵) · √x is equivalent to x^(n/6), where n is a constant. What is the value of n?",
    acceptedAnswers: ["13"],
    compute: "5 * 6 / 3 + 6 / 2",
    explanation:
      "∛(x⁵) = x^(5/3) and √x = x^(1/2). Add the exponents: 10/6 + 3/6 = 13/6.",
  }),
  choice("013", "nonlinear-equations", "medium", {
    stem: "What is the sum of the solutions to the equation (x − 3)² = 25?",
    options: [
      ["8", "This is only the larger solution."],
      ["10", "This is the difference between the solutions."],
      ["−16", "This is the product of the solutions."],
      ["6", null],
    ],
    near: "A",
    values: ["(3 + 5) + (3 - 5)", ["8", "10", "-16", "6"]],
    explanation: "x − 3 is 5 or −5, so x is 8 or −2. Their sum is 6.",
  }),
  typed("014", "nonlinear-equations", "hard", {
    stem: "The equation 3x² − 12x + c = 0 has exactly one real solution, where c is a constant. What is the value of c?",
    acceptedAnswers: ["12"],
    compute: "12 ** 2 / (4 * 3)",
    explanation: "The discriminant must be 0: 144 − 4(3)(c) = 0, so c = 12.",
  }),
  choice("015", "nonlinear-equations", "hard", {
    stem: "The line y = 2x + k meets the parabola y = x² − 4x + 5 at exactly one point, where k is a constant. What is the value of k?",
    options: [
      ["4", "Check the sign: 5 − k must be 9."],
      ["−4", null],
      ["14", "This adds 9 to 5 where it should be subtracted."],
      ["1", "This is the smallest value of y on the parabola."],
    ],
    near: "A",
    values: ["5 - 9", ["4", "-4", "14", "1"]],
    explanation:
      "Set them equal: x² − 6x + (5 − k) = 0. For one solution, 36 − 4(5 − k) = 0, so 5 − k = 9, and k = −4.",
  }),
  typed("016", "nonlinear-equations", "medium", {
    stem: "What is the solution to the equation √(x + 11) = x − 1?",
    acceptedAnswers: ["5"],
    compute: "(3 + Math.sqrt(9 + 40)) / 2",
    explanation:
      "Square both sides: x + 11 = x² − 2x + 1, so x² − 3x − 10 = 0, and x is 5 or −2. Only 5 works, because √9 = 3 is not equal to −2 − 1.",
  }),
  choice("017", "nonlinear-functions", "medium", {
    stem: "The function P(t) = 800(1.06)^(t/4) gives the population of a town t years after 2020. What does the function say about the population?",
    options: [
      [
        "It grows by 6% each year.",
        "The exponent is t/4, so one factor of 1.06 takes 4 years.",
      ],
      ["It grows by 6% every 4 years.", null],
      ["It grows by 24% each year.", "Multiplying 6% by 4 does not describe one year."],
      ["It grows by 1.5% every 4 years.", "The base, 1.06, gives a growth of 6%."],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "When t increases by 4, the exponent increases by 1, and the population is multiplied by 1.06.",
  }),
  typed("018", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = (x − 3)(x + 9). What is the minimum value of f?",
    acceptedAnswers: ["-36"],
    compute: "(-3 - 3) * (-3 + 9)",
    explanation:
      "The zeros are 3 and −9, so the vertex is halfway between them, at x = −3. f(−3) = (−6)(6) = −36.",
  }),
  choice("019", "nonlinear-functions", "hard", {
    stem: "The graph of the quadratic function f passes through (2, 0) and (10, 0), and its minimum value is −32. What is the value of f(0)?",
    options: [
      ["20", "This omits the leading coefficient, 2."],
      ["−40", "The parabola opens upward, so it is above the x-axis at x = 0."],
      ["32", "The vertex is at x = 6, so f(0) does not match it."],
      ["40", null],
    ],
    near: "A",
    values: ["32 / (4 * 4) * 2 * 10", ["20", "-40", "32", "40"]],
    explanation:
      "f(x) = a(x − 2)(x − 10). At the vertex, x = 6, and a(4)(−4) = −32, so a = 2. Then f(0) = 2(−2)(−10) = 40.",
  }),
  typed("020", "nonlinear-functions", "medium", {
    stem: "If f(x) = x² − 1 and g(x) = f(x − 2) + 5, what is the value of g(6)?",
    acceptedAnswers: ["20"],
    compute: "(6 - 2) ** 2 - 1 + 5",
    explanation: "g(6) = f(4) + 5 = (16 − 1) + 5 = 20.",
  }),

  // ---------- Problem solving and data ----------
  choice("021", "ratios-rates", "medium", {
    stem: "A cyclist rides at 18 meters per second down a hill. What is this speed in kilometers per hour? (1 kilometer = 1,000 meters)",
    options: [
      ["64.8", null],
      ["1.08", "This is kilometers per minute."],
      ["5", "This divides by 3.6 where it should multiply."],
      ["1,080", "This is meters per minute."],
    ],
    near: "C",
    values: ["18 * 3600 / 1000", ["64.8", "1.08", "5", "1080"]],
    explanation:
      "18 meters per second is 18(3,600) = 64,800 meters per hour, or 64.8 kilometers per hour.",
  }),
  typed("022", "ratios-rates", "hard", {
    stem: "A solid metal block is 12 centimeters long, 5 centimeters wide, and 4 centimeters high. It has a mass of 1,896 grams. What is the mass, in grams, of a piece of the same metal with a volume of 30 cubic centimeters?",
    acceptedAnswers: ["237"],
    compute: "1896 * 30 / (12 * 5 * 4)",
    explanation:
      "The volume of the block is 240 cubic centimeters. 30 is one eighth of 240, so the mass is 1,896/8 = 237 grams.",
  }),
  choice("023", "percentages", "medium", {
    stem: "After a discount of 15%, a jacket costs $51. What was its original price?",
    options: [
      ["$58.65", "This adds 15% of $51, but the discount was 15% of the original price."],
      ["$66.00", "This adds 15 dollars rather than 15%."],
      ["$60.00", null],
      ["$43.35", "This takes another 15% off."],
    ],
    near: "A",
    values: ["51 * 100 / 85", ["58.65", "66", "60", "43.35"]],
    explanation:
      "$51 is 85% of the original price, so the original price is 51/0.85 = $60.",
  }),
  typed("024", "percentages", "hard", {
    stem: "The price of a ticket goes up by 20% and then down by p%. The final price is 4% less than the original price. What is the value of p?",
    acceptedAnswers: ["20"],
    compute: "100 - 9600 / 120",
    explanation: "1.20(1 − p/100) = 0.96, so 1 − p/100 = 0.80, and p = 20.",
  }),
  choice("025", "one-variable-data", "medium", {
    stem: "The mean of eight numbers is 14. When one of the numbers is removed, the mean of the other seven is 12. Which number was removed?",
    options: [
      ["2", "This is the difference between the means."],
      ["16", "This adds the difference to the first mean."],
      ["26", "This adds the two means."],
      ["28", null],
    ],
    near: "C",
    values: ["8 * 14 - 7 * 12", ["2", "16", "26", "28"]],
    explanation:
      "The eight numbers total 112, and the seven total 84. The difference is 28.",
  }),
  choice("026", "one-variable-data", "hard", {
    stem: "A teacher adds 5 points to every score on a quiz. How do the mean and the standard deviation of the scores change?",
    options: [
      [
        "Both go up by 5.",
        "Every score moves by the same amount, so the spread does not change.",
      ],
      ["The mean goes up by 5, and the standard deviation stays the same.", null],
      [
        "The mean stays the same, and the standard deviation goes up by 5.",
        "This turns the two around.",
      ],
      ["Neither one changes.", "The center of the scores moves up."],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "The entire set slides up by 5. Its center moves, but the distances between the scores remain the same.",
  }),
  choice("027", "two-variable-data", "medium", {
    stem: "The line of best fit for a set of data is y = 1.8x + 12. One of the data points is (15, 36). Which statement about this point is true?",
    options: [
      ["The actual value of y is 3 less than the line predicts.", null],
      [
        "The actual value of y is 3 more than the line predicts.",
        "The line predicts 39, which is more than 36.",
      ],
      [
        "The actual value of y is 24 more than the line predicts.",
        "This subtracts only the 12.",
      ],
      ["The point is on the line.", "At x = 15, the line is at 39 rather than at 36."],
    ],
    near: "B",
    verification: idea("A"),
    explanation:
      "The line predicts 1.8(15) + 12 = 39. The actual value is 36, which is 3 less.",
  }),
  typed("028", "two-variable-data", "hard", {
    stem: "A culture starts with 250 bacteria, and the number doubles every 40 minutes. How many bacteria are there after 4 hours?",
    acceptedAnswers: ["16000"],
    compute: "250 * 2 ** (240 / 40)",
    explanation: "4 hours is 240 minutes, or 6 doublings. 250(2⁶) = 250(64) = 16,000.",
  }),
  choice("029", "probability", "medium", {
    stem: "The table shows 150 members of a gym by age and plan. If a member who is 40 or older is chosen at random, what is the probability that the member has the full plan?",
    table: {
      title: "Gym members by age and plan",
      data: "illustrative",
      columns: ["Plan", "Under 40", "40 or older", "Total"],
      rows: [
        ["Basic", "45", "30", "75"],
        ["Full", "25", "50", "75"],
        ["Total", "70", "80", "150"],
      ],
    },
    options: [
      ["50/150", "This divides by all of the members."],
      ["50/75", "This divides by everyone with the full plan."],
      ["50/80", null],
      ["80/150", "This is the probability that a member is 40 or older."],
    ],
    near: "B",
    values: ["R(50, 80)", ["R(50, 150)", "R(50, 75)", "R(50, 80)", "R(80, 150)"]],
    explanation:
      "Only the 80 members who are 40 or older count. Of these, 50 have the full plan.",
  }),
  typed("030", "probability", "hard", {
    stem: "A bag holds only red, blue, and green marbles. The probability of drawing a red marble at random is 1/4, and the probability of drawing a blue one is 2/5. There are 14 green marbles. How many marbles are in the bag?",
    acceptedAnswers: ["40"],
    compute: "14 * 20 / (20 - 5 - 8)",
    explanation:
      "The probability of green is 1 − 5/20 − 8/20 = 7/20. If 7/20 of the marbles are 14, there are 40.",
  }),
  choice("031", "inference", "medium", {
    stem: "In a random sample of voters in a city, 38% support a plan, with a margin of error of 4%. Which conclusion is best supported?",
    options: [
      [
        "Exactly 38% of all voters in the city support the plan.",
        "A sample gives an estimate rather than an exact value.",
      ],
      [
        "It is plausible that from 34% to 42% of all voters in the city support the plan.",
        null,
      ],
      [
        "At least 42% of all voters in the city support the plan.",
        "42% is the top of the range.",
      ],
      [
        "4% of the voters in the sample gave a wrong answer.",
        "The margin of error is not about mistakes in the answers.",
      ],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "Subtract and add the margin of error: 38% − 4% = 34%, and 38% + 4% = 42%.",
  }),
  choice("032", "inference", "hard", {
    stem: "A company says that at least half of its customers use its app. In a random sample of customers, 43% use it, with a margin of error of 3%. What does the sample suggest about the claim?",
    options: [
      ["The claim is proved to be true.", "The entire range, 40% to 46%, is below half."],
      ["The claim is doubtful, though it has not been proved false.", null],
      [
        "The claim is proved to be false.",
        "A sample can cast doubt, but it cannot prove.",
      ],
      [
        "The sample says nothing about the claim.",
        "A random sample does give evidence about all of the customers.",
      ],
    ],
    near: "C",
    verification: idea("B"),
    explanation:
      "The plausible values are from 40% to 46%. Half is outside this range, so the claim is doubtful, but a sample is not a proof.",
  }),
  choice("033", "statistical-claims", "medium", {
    stem: "Researchers let 200 volunteers choose whether to drink green tea each day for a year. Those who drank it slept better on average. Which conclusion is supported?",
    options: [
      [
        "Green tea causes better sleep.",
        "The volunteers chose for themselves, so other differences may explain it.",
      ],
      [
        "Green tea causes better sleep, but only for volunteers.",
        "No cause can be shown without random assignment.",
      ],
      [
        "Among these volunteers, drinking green tea is associated with better sleep.",
        null,
      ],
      [
        "Better sleep causes people to drink green tea.",
        "This is a claim about a cause as well.",
      ],
    ],
    near: "A",
    verification: idea("C"),
    explanation:
      "The groups were not assigned at random, so the study can show an association but not a cause.",
  }),
  choice("034", "statistical-claims", "hard", {
    stem: "From a random sample of 300 tomato plants on a large farm, half were assigned at random to a new fertilizer. These plants grew taller on average, and the difference was too large to be due to chance. To which plants does the conclusion that the fertilizer causes more growth apply?",
    options: [
      [
        "Only the 150 plants that got the fertilizer",
        "A random sample allows you to say something about more plants than these.",
      ],
      ["All tomato plants everywhere", "The sample came from only one farm."],
      [
        "No plants, because it was only a sample",
        "Random selection and assignment support a wider conclusion.",
      ],
      ["All of the tomato plants on this farm, treated or not", null],
    ],
    near: "B",
    verification: idea("D"),
    explanation:
      "Random assignment supports a claim about a cause. Random selection from the farm lets the claim reach all of the farm’s tomato plants.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("035", "area-volume", "medium", {
    stem: "A cylinder has a volume of 540 cubic inches. A cone has the same base as the cylinder and twice its height. What is the volume of the cone, in cubic inches?",
    acceptedAnswers: ["360"],
    compute: "540 * 2 / 3",
    explanation:
      "A cone with the same base and height has 1/3 of the volume, 180. With twice the height, it has 360.",
  }),
  choice("036", "area-volume", "hard", {
    stem: "Two similar solids have surface areas of 36 and 100 square centimeters. The volume of the smaller one is 54 cubic centimeters. What is the volume of the larger one, in cubic centimeters?",
    options: [
      ["150", "This multiplies by the ratio of the areas, 25/9."],
      ["90", "This multiplies by the ratio of the lengths, 5/3."],
      ["118", "This adds the difference between the areas."],
      ["250", null],
    ],
    near: "A",
    values: ["54 * 125 / 27", ["150", "90", "118", "250"]],
    explanation:
      "The ratio of the areas is 100/36 = 25/9, so the ratio of the lengths is 5/3. The ratio of the volumes is 125/27, and 54(125/27) = 250.",
  }),
  typed("037", "lines-angles-triangles", "medium", {
    stem: "The angles of a triangle measure (2x + 10)°, (3x − 5)°, and 55°. What is the measure, in degrees, of the largest angle?",
    acceptedAnswers: ["67"],
    compute: "3 * ((180 - 60) / 5) - 5",
    explanation: "5x + 60 = 180, so x = 24. The angles are 58°, 67°, and 55°.",
  }),
  choice("038", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, point D is on side AB and point E is on side AC, and segment DE is parallel to segment BC. AD = 6, DB = 9, and DE = 8. What is the length of BC?",
    options: [
      ["20", null],
      ["12", "This uses the ratio 9/6, but the entire side, AB, is 15."],
      ["17", "This adds DB to DE."],
      ["16", "This doubles DE, but D is not the midpoint."],
    ],
    near: "B",
    values: ["8 * (6 + 9) / 6", ["20", "12", "17", "16"]],
    explanation:
      "Triangles ADE and ABC are similar, and AB/AD = 15/6. Therefore, BC = 8(15/6) = 20.",
  }),
  choice("039", "right-triangles-trig", "medium", {
    stem: "In a right triangle, angle A is acute and sin A = 8/17. What is the value of tan A?",
    options: [
      ["15/17", "This is cos A."],
      ["15/8", "This is 1/(tan A)."],
      ["8/15", null],
      ["17/8", "This is 1/(sin A)."],
    ],
    near: "B",
    values: ["R(8, 15)", ["R(15, 17)", "R(15, 8)", "R(8, 15)", "R(17, 8)"]],
    explanation:
      "The side opposite A is 8, and the hypotenuse is 17. The third side is √(17² − 8²) = 15, so tan A = 8/15.",
  }),
  typed("040", "right-triangles-trig", "hard", {
    stem: "The height of an equilateral triangle is 9√3. What is its perimeter?",
    acceptedAnswers: ["54"],
    compute: "9 * 2 * 3",
    explanation:
      "The height splits the triangle into two 30°-60°-90° triangles. The side across from 60° is 9√3, so half of the base is 9, and each side is 18. The perimeter is 54.",
  }),
  choice("041", "circles", "medium", {
    stem: "What is the radius of the circle in the xy-plane with the equation x² + y² + 6x − 10y = 2?",
    options: [
      ["36", "This is r² rather than r."],
      ["6", null],
      ["√2", "Complete the squares before you read the radius."],
      ["12", "This is the diameter."],
    ],
    near: "A",
    values: ["Math.sqrt(2 + 9 + 25)", ["36", "6", "Math.sqrt(2)", "12"]],
    explanation:
      "Add 9 and 25 to both sides: (x + 3)² + (y − 5)² = 36. The radius is √36 = 6.",
  }),
  typed("042", "circles", "hard", {
    stem: "A sector of a circle has a central angle of 72° and an area of 45π. The length of its arc is kπ, where k is a constant. What is the value of k?",
    acceptedAnswers: ["6"],
    compute: "2 * Math.sqrt(45 * 360 / 72) * 72 / 360",
    explanation:
      "72° is 1/5 of the circle, so the entire area is 225π, and the radius is 15. The arc is 1/5 of 30π, which is 6π.",
  }),
];
