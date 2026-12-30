// Ninth math set: mostly harder questions, like those in the second module of the digital
// test. Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s9");

export const items = [
  // ---------- Data and studies ----------
  choice("001", "statistical-claims", "medium", {
    stem: "A forest contains 9,000 pine trees. Researchers selected 150 of them at random and then randomly assigned 75 of these to be sprayed with a natural oil. After one year, the sprayed trees had significantly fewer beetles, on average, than the trees that were not sprayed. Which conclusion is best supported?",
    options: [
      [
        "The oil likely reduces beetles on pine trees in all forests.",
        "The sample came from one forest, so the result cannot be applied to others.",
      ],
      [
        "The oil is linked to fewer beetles, but the study cannot show a cause.",
        "The trees were randomly assigned to be sprayed or not, so a cause is supported.",
      ],
      [
        "The oil likely reduces beetles, on average, for pine trees in this forest.",
        null,
      ],
      [
        "Every pine tree in this forest would have fewer beetles if it were sprayed.",
        "The result concerns averages rather than each tree.",
      ],
    ],
    near: "A",
    explanation:
      "Random assignment supports a conclusion about cause. Random selection from the forest lets the result apply to all the pine trees there, but not to other forests.",
    verification: {
      kind: "study",
      design: { randomSample: true, randomAssignment: true },
      choiceClaims: {
        A: { cause: "yes", scope: "beyond" },
        B: { cause: "cannot", scope: "population" },
        C: { cause: "yes", scope: "population" },
        D: { cause: "yes", scope: "every-individual" },
      },
    },
  }),
  typed("002", "two-variable-data", "hard", {
    stem: "The scatterplot shows 8 data points and the line of best fit. For how many of the data points is the actual value of y greater than the value of y that the line predicts?",
    figure: {
      type: "plot",
      alt: "Scatterplot with a line from (0, 2) to (10, 12). The points are (1, 4), (2, 3), (3, 6), (4, 5), (5, 9), (7, 8), (8, 9), and (9, 12).",
      x: { min: 0, max: 10, step: 1, label: "x" },
      y: { min: 0, max: 14, step: 1, label: "y" },
      points: [
        [1, 4],
        [2, 3],
        [3, 6],
        [4, 5],
        [5, 9],
        [7, 8],
        [8, 9],
        [9, 12],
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
    acceptedAnswers: ["4"],
    compute: "4 * (4 > 1 + 2) * (6 > 3 + 2) * (9 > 5 + 2) * (12 > 9 + 2)",
    explanation:
      "The actual value is greater when the point is above the line. This is true of (1, 4), (3, 6), (5, 9), and (9, 12), so the answer is 4.",
  }),
  choice("003", "two-variable-data", "medium", {
    stem: "The scatterplot shows the number of hours that 7 workers spent packing and the number of boxes that each one packed, along with a line of best fit. Which is the best interpretation of the slope of the line?",
    figure: {
      type: "plot",
      alt: "Scatterplot of boxes packed against hours, with a line of best fit from (0, 5) to (8, 53). The points are close to the line.",
      x: { min: 0, max: 8, step: 1, label: "Hours" },
      y: { min: 0, max: 60, step: 5, label: "Boxes packed" },
      points: [
        [1, 12],
        [2, 16],
        [3, 24],
        [4, 28],
        [5, 36],
        [6, 40],
        [7, 48],
      ],
      lines: [
        {
          points: [
            [0, 5],
            [8, 53],
          ],
        },
      ],
    },
    options: [
      [
        "Each worker packed exactly 6 boxes in every hour.",
        "The line describes a trend, and single workers can be above or below it.",
      ],
      ["The line predicts 6 more boxes for each additional hour.", null],
      [
        "The line predicts 5 boxes for a worker who has not started.",
        "This describes the y-intercept of the line.",
      ],
      [
        "The line predicts 53 more boxes for each additional hour.",
        "The value 53 is the prediction for 8 hours in total.",
      ],
    ],
    near: "A",
    explanation:
      "The line passes through (0, 5) and (8, 53), so its slope is 48/8 = 6. This is the predicted change in the number of boxes for each additional hour.",
    verification: {
      kind: "predicate",
      variables: ["m", "p"],
      condition: "m === (53 - 5) / 8 && p === 1",
      choicePoints: { A: [6, 0], B: [6, 1], C: [5, 1], D: [53, 1] },
    },
  }),

  // ---------- Probability ----------
  typed("004", "probability", "hard", {
    stem: "Of the students in a school orchestra, 24 are in grade 11, and the rest are in grade 10 or grade 12. If one student in the orchestra is selected at random, the probability that the student is in grade 11 is 3/8. The orchestra has 4 times as many students in grade 12 as in grade 10. How many students in the orchestra are in grade 12?",
    acceptedAnswers: ["32"],
    compute: "(24 / (3 / 8) - 24) * (4 / 5)",
    explanation:
      "The orchestra has 24 ÷ (3/8) = 64 students, so 64 − 24 = 40 are in grade 10 or grade 12. If g are in grade 10, then g + 4g = 40, so g = 8, and 32 are in grade 12.",
  }),
  typed("005", "probability", "medium", {
    stem: "The figure shows a square with a shaded triangle inside it. If a point inside the square is selected at random, what is the probability that the point is in the triangle?",
    figure: {
      type: "shapes",
      alt: "A square with side length 10. Inside it is a triangle with a base of 8 on the bottom side of the square and a height of 5.",
      width: 10,
      height: 10,
      polygons: [
        {
          points: [
            [0, 0],
            [10, 0],
            [10, 10],
            [0, 10],
          ],
        },
        {
          points: [
            [1, 0],
            [9, 0],
            [6, 5],
          ],
        },
      ],
      segments: [{ from: [6, 5], to: [6, 0], dashed: true }],
      rightAngles: [
        {
          at: [6, 0],
          toward: [
            [9, 0],
            [6, 5],
          ],
        },
      ],
      labels: [
        { at: [5, 10.6], text: "10" },
        { at: [10.6, 5], text: "10" },
        { at: [5, -0.6], text: "8" },
        { at: [5.5, 2.1], text: "5" },
      ],
    },
    acceptedAnswers: ["0.2", ".2", "1/5"],
    compute: "R(8 * 5, 2 * 10 * 10)",
    explanation:
      "The probability is the area of the triangle divided by the area of the square. The triangle has area (1/2)(8)(5) = 20, and 20/100 = 1/5.",
  }),

  // ---------- Expressions ----------
  choice("006", "equivalent-expressions", "hard", {
    stem: "For x > 0, which expression is equivalent to (27x⁶)^(2/3)?",
    options: [
      [
        "18x⁴",
        "This multiplies 27 by 2/3, but the exponent 2/3 means the square of the cube root.",
      ],
      ["9x⁹", "The exponents 6 and 2/3 must be multiplied."],
      ["3x⁴", "The cube root of 27 is 3, but it must also be squared."],
      ["9x⁴", null],
    ],
    near: "A",
    explanation:
      "The cube root of 27 is 3, and 3² = 9. For the variable, 6 × (2/3) = 4. Therefore, the expression is 9x⁴.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "Math.cbrt(27 * x ** 6) ** 2",
      choiceExpressions: {
        A: "18 * x ** 4",
        B: "9 * x ** 9",
        C: "3 * x ** 4",
        D: "9 * x ** 4",
      },
    },
  }),
  choice("007", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to 2x² + 7x − 15?",
    options: [
      ["(2x − 3)(x + 5)", null],
      ["(2x + 3)(x − 5)", "This gives −7x in the middle."],
      ["(2x − 5)(x + 3)", "This gives x in the middle."],
      ["(2x − 1)(x + 15)", "This gives 29x in the middle."],
    ],
    near: "B",
    explanation: "(2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "2 * x * x + 7 * x - 15",
      choiceExpressions: {
        A: "(2 * x - 3) * (x + 5)",
        B: "(2 * x + 3) * (x - 5)",
        C: "(2 * x - 5) * (x + 3)",
        D: "(2 * x - 1) * (x + 15)",
      },
    },
  }),
  typed("008", "equivalent-expressions", "hard", {
    stem: "The expression (x + 3)(x² − ax + 9), where a is a constant, is equivalent to x³ + bx + 27, where b is a constant. What is the value of a?",
    acceptedAnswers: ["3"],
    compute: "3",
    explanation:
      "The x² terms of the product are −ax² and 3x². There is no x² term in x³ + bx + 27, so −a + 3 = 0 and a = 3.",
  }),

  // ---------- Functions ----------
  typed("009", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = (x − 3)(x − 11). What is the minimum value of f(x)?",
    acceptedAnswers: ["-16"],
    compute: "(7 - 3) * (7 - 11)",
    explanation:
      "The zeros are 3 and 11, so the minimum is halfway between them, at x = 7. f(7) = (4)(−4) = −16.",
  }),
  typed("010", "nonlinear-functions", "hard", {
    stem: "The exponential function f is defined by f(x) = a(b)ˣ, where a and b are positive constants. If f(1) = 6 and f(3) = 54, what is the value of f(0)?",
    acceptedAnswers: ["2"],
    compute: "6 / Math.sqrt(54 / 6)",
    explanation:
      "From x = 1 to x = 3, the value is multiplied by b², so b² = 54/6 = 9 and b = 3. Then f(0) = f(1)/b = 6/3 = 2.",
  }),
  typed("011", "nonlinear-equations", "hard", {
    stem: "One solution to the equation x² − 8x + 5 = 0 can be written as 4 + √k, where k is a constant. What is the value of k?",
    acceptedAnswers: ["11"],
    compute: "4 * 4 - 5",
    explanation:
      "Complete the square: x² − 8x + 16 = 16 − 5, so (x − 4)² = 11 and x = 4 ± √11. Therefore, k = 11.",
  }),

  // ---------- Linear ----------
  typed("012", "linear-inequalities", "hard", {
    stem: "How many integer values of x satisfy the inequality −3 < 2x + 5 ≤ 11?",
    acceptedAnswers: ["7"],
    compute: "3 - -4",
    explanation:
      "Subtract 5 from each part and divide by 2: −4 < x ≤ 3. The integers are −3, −2, −1, 0, 1, 2, and 3, so there are 7.",
  }),
  typed("013", "linear-equations-two", "hard", {
    stem: "Line p is defined by 2x + 5y = 10. Line q is perpendicular to line p and passes through the point (4, 1) in the xy-plane. What is the y-coordinate of the y-intercept of line q?",
    acceptedAnswers: ["-9"],
    compute: "1 - (5 / 2) * 4",
    explanation:
      "Line p has slope −2/5, so line q has slope 5/2. From (4, 1), going back 4 units changes y by −10, so the y-intercept is (0, −9).",
  }),
  typed("014", "linear-systems", "hard", {
    stem: "A chemist mixes a solution that is 20% salt by volume with a solution that is 50% salt by volume. She makes 12 liters of a solution that is 30% salt by volume. How many liters of the 20% solution does she use?",
    acceptedAnswers: ["8"],
    compute: "(50 * 12 - 30 * 12) / (50 - 20)",
    explanation:
      "Let x be the liters of the 20% solution. Then 0.20x + 0.50(12 − x) = 0.30(12), so 6 − 0.30x = 3.6 and x = 8.",
  }),
  typed("015", "percentages", "hard", {
    stem: "The number q is 25% less than the number r, and the number p is 40% greater than q. If r is positive, p is what percent of r? (Disregard the % sign when entering your answer.)",
    acceptedAnswers: ["105"],
    compute: "R(75, 100).mul(R(140, 100)).mul(R(100))",
    explanation:
      "q = 0.75r and p = 1.40q, so p = 1.40(0.75r) = 1.05r, which is 105% of r.",
  }),

  // ---------- Geometry ----------
  typed("016", "area-volume", "medium", {
    stem: "The volume of a right circular cone is 96π cubic inches, and its height is 8 inches. What is the radius, in inches, of its base? (The volume of a cone is V = (1/3)πr²h.)",
    acceptedAnswers: ["6"],
    compute: "Math.sqrt((3 * 96) / 8)",
    explanation: "96π = (1/3)πr²(8), so r² = 96(3)/8 = 36 and r = 6.",
  }),
  typed("017", "area-volume", "hard", {
    stem: "Two rectangular prisms are similar. The surface area of the larger one is 9/4 of the surface area of the smaller one. The volume of the smaller one is 40 cubic centimeters. What is the volume, in cubic centimeters, of the larger one?",
    acceptedAnswers: ["135"],
    compute: "40 * Math.sqrt(9 / 4) ** 3",
    explanation:
      "Areas grow with the square of the scale factor, so the scale factor is √(9/4) = 3/2. Volumes grow with its cube, so the volume is 40(27/8) = 135.",
  }),
  typed("018", "right-triangles-trig", "hard", {
    stem: "In triangle ABC, angle C is a right angle, and point D is on side AC so that AD = 7 and DC = 9. If BC = 12, what is the value of sin A · sin (angle BDC)?",
    acceptedAnswers: ["0.48", ".48", "12/25"],
    compute: "R(12, 20).mul(R(12, 15))",
    explanation:
      "AC = 16, so AB = √(16² + 12²) = 20 and sin A = 12/20. In triangle BDC, BD = √(9² + 12²) = 15, so sin (angle BDC) = 12/15. The product is (3/5)(4/5) = 12/25.",
  }),
];
