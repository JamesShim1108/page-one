// Sixth math set, written for the skills with the fewest questions: probability,
// inference, study conclusions, equivalent expressions, lines, and right triangles.
// Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s6");

const lunch = {
  title: "Lunch choices of 120 students",
  columns: ["Grade", "Brings lunch", "Buys lunch", "Total"],
  rows: [
    ["9", "28", "22", "50"],
    ["10", "20", "50", "70"],
    ["Total", "48", "72", "120"],
  ],
  data: "illustrative",
};

export const items = [
  // ---------- Probability ----------
  choice("001", "probability", "medium", {
    stem: "The table shows the lunch choices of 120 students. If one of the students who buy lunch is selected at random, what is the probability that the student is in grade 10?",
    table: lunch,
    options: [
      [
        "50/120",
        "This divides by all of the students, but the selection is only from those who buy lunch.",
      ],
      ["50/72", null],
      [
        "50/70",
        "This divides by the number of students in grade 10, which answers a different question.",
      ],
      ["22/72", "This is the probability that the student is in grade 9."],
    ],
    near: "C",
    values: ["50 / 72", ["50 / 120", "50 / 72", "50 / 70", "22 / 72"]],
    explanation:
      "There are 72 students who buy lunch, and 50 of them are in grade 10. The probability is 50/72.",
  }),
  typed("002", "probability", "hard", {
    stem: "A bag contains red, blue, and green tiles. The probability of selecting a red tile at random is 0.35, and the probability of selecting a blue tile at random is 0.4. If there are 15 green tiles in the bag, how many tiles are in the bag?",
    acceptedAnswers: ["60"],
    compute: "R(15, 1).div(R(1, 1).sub(R(35, 100)).sub(R(40, 100)))",
    explanation:
      "The probability of green is 1 − 0.35 − 0.4 = 0.25. If 25% of the tiles is 15, the total is 15/0.25 = 60.",
  }),
  choice("003", "probability", "easy", {
    stem: "Each side of a fair 20-sided die shows a different whole number from 1 to 20. What is the probability of rolling a number greater than 14?",
    options: [
      ["3/10", null],
      ["7/20", "This counts 14 as well, but 14 is not greater than 14."],
      ["7/10", "This is the probability of rolling 14 or less."],
      [
        "1/6",
        "This is one out of the six numbers greater than 14, but the die has 20 sides.",
      ],
    ],
    near: "B",
    values: ["(20 - 14) / 20", ["3 / 10", "7 / 20", "7 / 10", "1 / 6"]],
    explanation:
      "The numbers from 15 to 20 are greater than 14. There are 6 of them, so the probability is 6/20 = 3/10.",
  }),

  // ---------- Inference and margin of error ----------
  choice("004", "inference", "medium", {
    stem: "A random sample of 250 of the 6,000 light bulbs made in one day at a factory includes 5 that are defective. Based on the sample, which is the best estimate of the number of defective bulbs made that day?",
    options: [
      [
        "5",
        "This is the number in the sample rather than in the entire day’s production.",
      ],
      ["24", "This is how many times as large the day’s production is as the sample."],
      ["300", "This uses 5% where the sample shows 5 out of 250, or 2%."],
      ["120", null],
    ],
    near: "C",
    values: ["5 / 250 * 6000", ["5", "24", "300", "120"]],
    explanation: "In the sample, 5/250 = 2% are defective. Two percent of 6,000 is 120.",
  }),
  choice("005", "inference", "hard", {
    stem: "Two researchers each used a random sample to estimate the mean height of trees in the same forest. Researcher A used 50 trees and found a margin of error of 1.2 meters. Researcher B found a margin of error of 0.6 meter. If both used the same method and the same level of confidence, what is the most likely reason for the difference?",
    options: [
      [
        "Researcher B measured fewer trees than Researcher A did.",
        "A smaller sample usually leads to a larger margin of error.",
      ],
      [
        "The trees that Researcher B measured were half as tall.",
        "The margin of error depends on variation and sample size rather than on the mean itself.",
      ],
      ["Researcher B measured more trees than Researcher A did.", null],
      [
        "Researcher A made mistakes when measuring the trees.",
        "Margin of error comes from sampling rather than from mistakes in measuring.",
      ],
    ],
    near: "A",
    explanation:
      "With the same method and population, a larger random sample gives a smaller margin of error.",
    // Points: is the sample larger, and does the reason concern sample size?
    verification: {
      kind: "predicate",
      variables: ["m", "s"],
      condition: "m === 1 && s === 1",
      choicePoints: { A: [0, 1], B: [0, 0], C: [1, 1], D: [0, 0] },
    },
  }),

  // ---------- Evaluating statistical claims ----------
  choice("006", "statistical-claims", "hard", {
    stem: "A swim coach had 60 volunteers from her club. She assigned 30 of them at random to do a new warm-up and 30 to do the usual one. After two months, the new warm-up group had improved significantly more. Which conclusion is best supported?",
    options: [
      [
        "The new warm-up will cause any swimmer in the country to improve more.",
        "The volunteers came from one club, so the result cannot be extended to all swimmers.",
      ],
      [
        "The new warm-up caused greater improvement among these volunteers, on average.",
        null,
      ],
      [
        "The new warm-up is linked to improvement, but nothing can be said about cause.",
        "The volunteers were assigned at random, which does allow a conclusion about cause.",
      ],
      [
        "The new warm-up caused every volunteer in the group to improve.",
        "The result describes an average rather than each swimmer.",
      ],
    ],
    near: "C",
    explanation:
      "Random assignment supports a conclusion about cause. Because the swimmers were volunteers rather than a random sample, the conclusion applies to swimmers like them.",
    verification: {
      kind: "study",
      design: { randomSample: false, randomAssignment: true },
      choiceClaims: {
        A: { cause: "yes", scope: "beyond" },
        B: { cause: "yes", scope: "sample" },
        C: { cause: "cannot", scope: "sample" },
        D: { cause: "yes", scope: "every-individual" },
      },
    },
  }),

  // ---------- Equivalent expressions ----------
  choice("007", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to (3x − 2)(x + 5) − 4x?",
    options: [
      ["3x² + 9x − 10", null],
      ["3x² + 13x − 10", "This expands the product but does not subtract 4x."],
      ["3x² + 17x − 10", "This adds 4x, but the expression subtracts it."],
      ["3x² − 4x − 10", "This omits the two middle terms of the product, 15x and −2x."],
    ],
    near: "B",
    explanation:
      "Expand: 3x² + 15x − 2x − 10 = 3x² + 13x − 10. Subtracting 4x gives 3x² + 9x − 10.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "(3 * x - 2) * (x + 5) - 4 * x",
      choiceExpressions: {
        A: "3 * x * x + 9 * x - 10",
        B: "3 * x * x + 13 * x - 10",
        C: "3 * x * x + 17 * x - 10",
        D: "3 * x * x - 4 * x - 10",
      },
    },
  }),
  typed("008", "equivalent-expressions", "hard", {
    stem: "The expression 4x² + bx + 25 is equivalent to (2x + c)², where b and c are positive constants. What is the value of b?",
    acceptedAnswers: ["20"],
    compute: "2 * 2 * Math.sqrt(25)",
    explanation:
      "(2x + c)² = 4x² + 4cx + c². Since c² = 25 and c is positive, c = 5. Then b = 4c = 20.",
  }),

  // ---------- Linear equations in two variables ----------
  choice("009", "linear-equations-two", "medium", {
    stem: "Line k is defined by 2x − 5y = 20. Line m is perpendicular to line k in the xy-plane. What is the slope of line m?",
    options: [
      ["2/5", "This is the slope of line k, so it would belong to a parallel line."],
      ["5/2", "Perpendicular slopes are opposite in sign as well as reciprocals."],
      ["−2/5", "This changes the sign but does not take the reciprocal."],
      ["−5/2", null],
    ],
    near: "B",
    values: ["-1 / (2 / 5)", ["2 / 5", "5 / 2", "-2 / 5", "-5 / 2"]],
    explanation:
      "Solving for y gives y = (2/5)x − 4, so line k has slope 2/5. The slope of a perpendicular line is the negative reciprocal, −5/2.",
  }),
  choice("010", "linear-equations-two", "hard", {
    stem: "A gardener spends exactly $180 on roses that cost $12 each and tulips that cost $4 each. The equation 12r + 4t = 180 represents this situation. If the gardener buys 3 more roses, how must the number of tulips change so that the total stays the same?",
    options: [
      [
        "It must decrease by 3.",
        "This would keep the number of plants the same, but the plants have different prices.",
      ],
      [
        "It must decrease by 1.",
        "This reverses the ratio of the prices: one rose costs as much as three tulips.",
      ],
      ["It must decrease by 9.", null],
      ["It must increase by 9.", "Buying more roses leaves less money for tulips."],
    ],
    near: "A",
    values: ["-(3 * 12) / 4", ["-3", "-1", "-9", "9"]],
    explanation:
      "Three more roses cost 3 × $12 = $36. To compensate for it, the gardener must buy 36/4 = 9 fewer tulips.",
  }),

  // ---------- Right triangles and trigonometry ----------
  choice("011", "right-triangles-trig", "medium", {
    stem: "In right triangle PQR, angle Q is the right angle, PQ = 8, and QR = 15. What is the value of cos R?",
    options: [
      ["8/17", "This is sin R, the side opposite angle R over the hypotenuse."],
      ["15/17", null],
      ["8/15", "This is tan R, the opposite side over the adjacent side."],
      ["15/8", "This is tan P."],
    ],
    near: "A",
    values: [
      "15 / Math.sqrt(8 * 8 + 15 * 15)",
      ["8 / 17", "15 / 17", "8 / 15", "15 / 8"],
    ],
    explanation:
      "The hypotenuse is √(8² + 15²) = 17. The side adjacent to angle R is QR = 15, so cos R = 15/17.",
  }),
  typed("012", "right-triangles-trig", "hard", {
    stem: "In triangle ABC, angle C is a right angle and sin A = 0.28. What is the value of cos B?",
    acceptedAnswers: ["0.28", ".28", "7/25"],
    compute: "R(28, 100)",
    explanation:
      "Angles A and B add to 90°, so the cosine of one equals the sine of the other. cos B = sin A = 0.28.",
  }),
];
