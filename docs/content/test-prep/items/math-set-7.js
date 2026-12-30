// Seventh math set: one-variable data, study conclusions, circles, and hard questions in
// algebra. Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s7");

export const items = [
  // ---------- One-variable data ----------
  typed("001", "one-variable-data", "medium", {
    stem: "The mean of 5 numbers is 10. When a sixth number is added to the list, the mean becomes 12. What is the sixth number?",
    acceptedAnswers: ["22"],
    compute: "6 * 12 - 5 * 10",
    explanation:
      "The first five numbers add to 5 × 10 = 50. The six numbers add to 6 × 12 = 72. The sixth number is 72 − 50 = 22.",
  }),
  choice("002", "one-variable-data", "hard", {
    stem: "Data set X has a mean of 8 and a standard deviation of 2. Each value in data set X is multiplied by 3 to create data set Y. What are the mean and the standard deviation of data set Y?",
    options: [
      [
        "Mean 24, standard deviation 2",
        "The values are three times as far from their mean, so the spread also changes.",
      ],
      [
        "Mean 8, standard deviation 6",
        "Every value is tripled, so the mean is tripled as well.",
      ],
      ["Mean 24, standard deviation 6", null],
      ["Mean 11, standard deviation 5", "This adds 3 and does not multiply by it."],
    ],
    near: "A",
    explanation:
      "Multiplying every value by 3 multiplies both the mean and the distances from the mean by 3. The mean is 24, and the standard deviation is 6.",
    verification: {
      kind: "predicate",
      variables: ["m", "s"],
      condition: "m === 3 * 8 && s === 3 * 2",
      choicePoints: { A: [24, 2], B: [8, 6], C: [24, 6], D: [11, 5] },
    },
  }),
  typed("003", "one-variable-data", "easy", {
    stem: "The list shows the number of minutes that 7 students waited for a bus: 14, 9, 22, 17, 9, 30, 11. What is the range of the waiting times, in minutes?",
    acceptedAnswers: ["21"],
    compute: "Math.max(14, 9, 22, 17, 9, 30, 11) - Math.min(14, 9, 22, 17, 9, 30, 11)",
    explanation: "The range is the greatest value minus the least value: 30 − 9 = 21.",
  }),

  // ---------- Studies and inference ----------
  choice("004", "statistical-claims", "medium", {
    stem: "A gym selected 400 of its 5,000 members at random. Among those selected, members who exercised in the morning visited the gym more often, on average, than members who exercised in the evening. Which conclusion is best supported?",
    options: [
      [
        "Exercising in the morning causes people to visit a gym more often.",
        "Members chose when to exercise, so the study cannot show a cause.",
      ],
      ["Among all members of the gym, morning exercise is linked to more visits.", null],
      [
        "Among all adults in the city, morning exercise is linked to more visits.",
        "The sample came only from members of this gym.",
      ],
      [
        "Every member who exercises in the morning visits more often than every member who does not.",
        "The result compares averages rather than single members.",
      ],
    ],
    near: "C",
    explanation:
      "The sample was random, so the link applies to all members of the gym. Nobody was assigned a time, so the study does not show a cause.",
    verification: {
      kind: "study",
      design: { randomSample: true, randomAssignment: false },
      choiceClaims: {
        A: { cause: "yes", scope: "population" },
        B: { cause: "cannot", scope: "population" },
        C: { cause: "cannot", scope: "beyond" },
        D: { cause: "cannot", scope: "every-individual" },
      },
    },
  }),
  choice("005", "inference", "medium", {
    stem: "Based on a random sample of voters in a town, 54% support a new park, with a margin of error of 3 percentage points. Which of these is NOT a plausible percent of all voters in the town who support the park?",
    options: [
      ["51.5%", "This is between 51% and 57%."],
      ["54%", "This is the estimate itself."],
      ["56%", "This is between 51% and 57%."],
      ["58.5%", null],
    ],
    near: "A",
    explanation:
      "The plausible values run from 54% − 3% = 51% to 54% + 3% = 57%. The value 58.5% is outside this interval.",
    verification: {
      kind: "predicate",
      variables: ["p"],
      condition: "Math.abs(p - 54) > 3",
      choicePoints: { A: [51.5], B: [54], C: [56], D: [58.5] },
    },
  }),
  typed("006", "inference", "easy", {
    stem: "In a random sample of 80 students at a school, 12 ride a bicycle to school. The school has 2,400 students. Based on the sample, what is the best estimate of the number of students at the school who ride a bicycle to school?",
    acceptedAnswers: ["360"],
    compute: "(12 / 80) * 2400",
    explanation:
      "In the sample, 12/80 = 15% ride a bicycle. Fifteen percent of 2,400 is 360.",
  }),

  // ---------- Circles ----------
  choice("007", "circles", "easy", {
    stem: "An angle measures 150°. What is its measure in radians?",
    options: [
      ["5π/6", null],
      ["6π/5", "This inverts the fraction 150/180."],
      ["5π/3", "This divides 150 by 90, but 180° equals π radians."],
      ["150π", "The number of degrees must also be divided by 180."],
    ],
    near: "B",
    explanation: "Multiply by π/180: 150π/180 = 5π/6.",
    values: [
      "(150 * Math.PI) / 180",
      ["5 * Math.PI / 6", "6 * Math.PI / 5", "5 * Math.PI / 3", "150 * Math.PI"],
    ],
  }),
  choice("008", "circles", "medium", {
    stem: "The circumference of a circle is 24π. What is the area of a sector of this circle with a central angle of 60°?",
    options: [
      ["4π", "This is the length of the arc rather than the area of the sector."],
      ["144π", "This is the area of the entire circle."],
      ["48π", "A 60° angle is one-sixth of a circle and not one-third."],
      ["24π", null],
    ],
    near: "A",
    explanation:
      "The radius is 24π/(2π) = 12, so the area of the circle is 144π. The sector is 60/360 = 1/6 of it, or 24π.",
    values: [
      "(60 / 360) * Math.PI * 12 * 12",
      ["4 * Math.PI", "144 * Math.PI", "48 * Math.PI", "24 * Math.PI"],
    ],
  }),
  choice("009", "circles", "hard", {
    stem: "In the xy-plane, a circle has its center at the origin and passes through the point (3, 4). Line t is tangent to the circle at (3, 4). What is the slope of line t?",
    options: [
      ["4/3", "This is the slope of the radius to (3, 4)."],
      ["3/4", "The slopes of perpendicular lines also have opposite signs."],
      ["−3/4", null],
      [
        "−4/3",
        "This changes the sign of the radius’s slope but does not take the reciprocal.",
      ],
    ],
    near: "D",
    explanation:
      "The radius to (3, 4) has slope 4/3. A tangent line is perpendicular to the radius at that point, so its slope is −3/4.",
    values: ["-1 / (4 / 3)", ["4 / 3", "3 / 4", "-3 / 4", "-4 / 3"]],
  }),

  // ---------- Algebra ----------
  typed("010", "linear-equations-one", "hard", {
    stem: "In the equation 4(kx − 3) = 20x − 12, k is a constant. If the equation has infinitely many solutions, what is the value of k?",
    acceptedAnswers: ["5"],
    compute: "20 / 4",
    explanation:
      "The left side is 4kx − 12. For the two sides to be equal for every x, 4k must equal 20, so k = 5.",
  }),
  typed("011", "linear-equations-one", "medium", {
    stem: "A phone plan costs $28 per month plus $0.06 for each minute of calls to other countries. One month, the bill was $41.20. How many minutes of calls to other countries were on the bill?",
    acceptedAnswers: ["220"],
    compute: "R(4120, 100).sub(R(28)).div(R(6, 100))",
    explanation: "28 + 0.06m = 41.20, so 0.06m = 13.20 and m = 220.",
  }),
  choice("012", "linear-inequalities", "hard", {
    stem: "Which ordered pair (x, y) is a solution to the system y > 2x − 1 and y ≤ −x + 8?",
    options: [
      ["(4, 5)", "This fails the first inequality, because 5 is not greater than 7."],
      ["(1, 5)", null],
      ["(3, 6)", "This fails the second inequality, because 6 is greater than 5."],
      [
        "(0, −1)",
        "This point is on the line y = 2x − 1, and the inequality does not include the line.",
      ],
    ],
    near: "D",
    explanation: "For (1, 5), 5 > 2(1) − 1 = 1 is true, and 5 ≤ −1 + 8 = 7 is true.",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y > 2 * x - 1 && y <= -x + 8",
      choicePoints: { A: [4, 5], B: [1, 5], C: [3, 6], D: [0, -1] },
    },
  }),
  typed("013", "linear-functions", "medium", {
    stem: "The function f is linear. The table shows some values of x and f(x). What is the value of f(20)?",
    table: {
      title: "Values of f",
      columns: ["x", "f(x)"],
      rows: [
        ["2", "7"],
        ["5", "16"],
        ["11", "34"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["61"],
    compute: "7 + ((16 - 7) / (5 - 2)) * (20 - 2)",
    explanation:
      "The slope is (16 − 7)/(5 − 2) = 3. From x = 2 to x = 20 is 18 more, so f(20) = 7 + 3(18) = 61.",
  }),
  typed("014", "linear-systems", "hard", {
    stem: "In the system of equations 2x − 3y = 7 and kx + 9y = 4, k is a constant. If the system has no solution, what is the value of k?",
    acceptedAnswers: ["-6"],
    compute: "2 * (9 / -3)",
    explanation:
      "The lines must be parallel, so the coefficients must be in the same ratio. Since 9 = −3 × (−3), k = −3 × 2 = −6. The constants 7 and 4 are not in that ratio, so the lines are different.",
  }),

  // ---------- Advanced math ----------
  choice("015", "nonlinear-functions", "medium", {
    stem: "The function N(t) = 500(3)^(t/4) models the number of bacteria in a dish t hours after an experiment begins. What does the 4 represent?",
    options: [
      [
        "The number of bacteria is multiplied by 4 every hour.",
        "The number that multiplies is 3, the base.",
      ],
      [
        "The number of bacteria increases by 4 every 3 hours.",
        "The model multiplies by a factor and does not add a fixed amount.",
      ],
      [
        "The experiment lasts for 4 hours.",
        "The function does not say when the experiment ends.",
      ],
      ["The number of bacteria is multiplied by 3 every 4 hours.", null],
    ],
    near: "A",
    explanation:
      "When t increases by 4, the exponent t/4 increases by 1, so N is multiplied by 3 one more time.",
    verification: {
      kind: "predicate",
      variables: ["f", "h"],
      condition:
        "Math.abs(500 * 3 ** ((8 + h) / 4) - f * 500 * 3 ** (8 / 4)) < 1e-6 && h > 0",
      choicePoints: { A: [4, 1], B: [4, 3], C: [1, 4], D: [3, 4] },
    },
  }),
  typed("016", "nonlinear-equations", "hard", {
    stem: "In the equation 2x² − 12x + k = 0, k is a constant. If the equation has exactly one real solution, what is the value of k?",
    acceptedAnswers: ["18"],
    compute: "(12 * 12) / (4 * 2)",
    explanation:
      "There is exactly one real solution when b² − 4ac = 0. Therefore, 144 − 4(2)k = 0, and k = 18.",
  }),

  // ---------- Percentages and rates ----------
  choice("017", "percentages", "hard", {
    stem: "A store raises the price of a jacket by 25%. By what percent must the new price be decreased to return to the original price?",
    options: [
      [
        "25%",
        "The decrease is taken from a larger price, so 25% of it would be too much.",
      ],
      [
        "75%",
        "This is far too large, since it would leave only a quarter of the new price.",
      ],
      ["20%", null],
      ["12.5%", "This takes half of 25%, and nothing in the question calls for that."],
    ],
    near: "A",
    explanation:
      "If the original price is 100, the new price is 125. The decrease is 25 out of 125, which is 20%.",
    values: ["((125 - 100) / 125) * 100", ["25", "75", "20", "12.5"]],
  }),
  typed("018", "ratios-rates", "medium", {
    stem: "A cyclist rides at a constant speed of 18 miles per hour. What is this speed in feet per second? (1 mile = 5,280 feet)",
    acceptedAnswers: ["26.4", "132/5"],
    compute: "R(18).mul(R(5280)).div(R(3600))",
    explanation:
      "18 miles is 18 × 5,280 = 95,040 feet, and 1 hour is 3,600 seconds. 95,040/3,600 = 26.4 feet per second.",
  }),

  // ---------- Geometry ----------
  choice("019", "area-volume", "hard", {
    stem: "The radius of a right circular cylinder is doubled, and its height is cut in half. How does the volume of the new cylinder compare with the volume of the original?",
    options: [
      [
        "It is the same.",
        "The radius is squared in the formula, so doubling it does more than halving the height.",
      ],
      ["It is 2 times as large.", null],
      ["It is 4 times as large.", "This omits the change in height."],
      ["It is half as large.", "This omits the change in radius."],
    ],
    near: "A",
    explanation:
      "V = πr²h. The new volume is π(2r)²(h/2) = 2πr²h, which is 2 times the original.",
    values: ["2 * 2 * (1 / 2)", ["1", "2", "4", "1 / 2"]],
  }),
  typed("020", "lines-angles-triangles", "medium", {
    stem: "In triangle ABC, AB = AC, and angle BAC measures 44°. Side BC is extended past C to point D. What is the measure of angle ACD, in degrees?",
    acceptedAnswers: ["112"],
    compute: "180 - (180 - 44) / 2",
    explanation:
      "The angles at B and C are equal, so each is (180 − 44)/2 = 68°. Angle ACD forms a straight line with angle ACB, so it measures 180 − 68 = 112°.",
  }),
  typed("021", "right-triangles-trig", "hard", {
    stem: "In triangle ABC, angle C is a right angle, tan A = 5/12, and the length of the hypotenuse is 39. What is the length of side BC?",
    acceptedAnswers: ["15"],
    compute: "39 * (5 / Math.sqrt(5 * 5 + 12 * 12))",
    explanation:
      "Since tan A = 5/12, the sides are in the ratio 5 to 12 to 13. The hypotenuse is 39 = 3 × 13, and BC is opposite angle A, so BC = 3 × 5 = 15.",
  }),
];
