// Tenth math set: easier questions, so that every skill has a gentle place to begin. Every
// question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s10");

export const items = [
  // ---------- Algebra ----------
  choice("001", "linear-equations-one", "easy", {
    stem: "If 4(x + 1) = 36, what is the value of x + 1?",
    options: [
      ["8", "This is the value of x, and the question asks for x + 1."],
      ["9", null],
      ["32", "This subtracts 4 from 36 instead of dividing by 4."],
      ["144", "This multiplies 36 by 4 instead of dividing."],
    ],
    near: "A",
    values: ["36 / 4", ["8", "9", "32", "144"]],
    explanation: "Divide both sides by 4 to get x + 1 = 9, with no need to find x.",
  }),
  typed("002", "linear-equations-one", "easy", {
    stem: "A streaming service charges $6 to join and $4 for each month after that. Noor has paid $50 in all. For how many months has she paid?",
    acceptedAnswers: ["11"],
    compute: "(50 - 6) / 4",
    explanation:
      "If m is the number of months, then 6 + 4m = 50. Subtracting 6 gives 4m = 44, so m = 11.",
  }),
  choice("003", "linear-equations-two", "easy", {
    stem: "What is the slope of the line with equation y = 8 − 3x in the xy-plane?",
    options: [
      ["8", "This is the y-intercept."],
      ["3", "The sign of the coefficient of x is negative."],
      ["−3", null],
      ["−8", "This is the opposite of the y-intercept."],
    ],
    near: "B",
    values: ["(8 - 3 * 2) - (8 - 3 * 1)", ["8", "3", "-3", "-8"]],
    explanation:
      "In the form y = mx + b, the equation is y = −3x + 8, so the slope is −3.",
  }),
  typed("004", "linear-equations-two", "easy", {
    stem: "In the xy-plane, the graph of 5x + 2y = 30 crosses the y-axis at the point (0, b). What is the value of b?",
    acceptedAnswers: ["15"],
    compute: "(30 - 5 * 0) / 2",
    explanation: "On the y-axis, x is 0. Then 2y = 30, so y = 15.",
  }),
  choice("005", "linear-functions", "easy", {
    stem: "The function h(t) = 12 + 5t gives the height, in centimeters, of a stack of trays, where t is the number of trays added to a cart that already holds some. What is the best interpretation of 5 in this context?",
    options: [
      ["Each additional tray raises the height of the stack by 5 centimeters.", null],
      [
        "The stack is 5 centimeters high before any trays are added.",
        "The height before any trays are added is h(0), which is 12.",
      ],
      ["The cart can hold at most 5 trays.", "The function says nothing about a limit."],
      [
        "Every 5 added trays raise the height by 1 centimeter.",
        "This reverses the rate, because 5 trays add 25 centimeters.",
      ],
    ],
    near: "B",
    verification: {
      kind: "value",
      compute: "(12 + 5 * 4) - (12 + 5 * 3)",
      choiceValues: { A: "5", B: "12", C: "0", D: "1/5" },
    },
    explanation:
      "The 5 multiplies t, so it is the change in height for each additional tray.",
  }),
  typed("006", "linear-functions", "easy", {
    stem: "The table shows three values of x and the corresponding values of f(x) for the linear function f. What is the value of f(5)?",
    table: {
      title: "Values of f",
      data: "illustrative",
      columns: ["x", "f(x)"],
      rows: [
        ["1", "10"],
        ["2", "17"],
        ["3", "24"],
      ],
    },
    acceptedAnswers: ["38"],
    compute: "24 + 2 * (24 - 17)",
    explanation: "Each increase of 1 in x adds 7 to f(x), so f(4) = 31 and f(5) = 38.",
  }),
  choice("007", "linear-systems", "easy", {
    stem: "y = 3x\nx + y = 20\n\nWhat is the solution (x, y) to the given system of equations?",
    options: [
      ["(15, 5)", "This switches the values of x and y."],
      ["(4, 16)", "The values add to 20, but 16 is not 3 times 4."],
      ["(5, 15)", null],
      ["(6, 18)", "The y-value is 3 times the x-value, but they add to 24."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "y === 3 * x && x + y === 20",
      choicePoints: { A: [15, 5], B: [4, 16], C: [5, 15], D: [6, 18] },
    },
    explanation: "Substituting 3x for y gives 4x = 20, so x = 5 and y = 15.",
  }),
  typed("008", "linear-systems", "easy", {
    stem: "2x + y = 17\n2x − y = 7\n\nIf (x, y) is the solution to the given system of equations, what is the value of x?",
    acceptedAnswers: ["6"],
    compute: "(17 + 7) / 4",
    explanation: "Adding the equations gives 4x = 24, so x = 6.",
  }),
  choice("009", "linear-inequalities", "easy", {
    stem: "Which value of x is a solution to the inequality 3x + 5 < 20?",
    options: [
      ["7", "This gives 26, which is not less than 20."],
      ["5", "This gives exactly 20, and 20 is not less than 20."],
      ["6", "This gives 23, which is not less than 20."],
      ["4", null],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["x"],
      condition: "3 * x + 5 < 20",
      choicePoints: { A: [7], B: [5], C: [6], D: [4] },
    },
    explanation:
      "Subtracting 5 and dividing by 3 gives x < 5, and only 4 is less than 5.",
  }),
  typed("010", "linear-inequalities", "easy", {
    stem: "Mateo has $60 to spend on seed packets that cost $7 each, including tax. What is the greatest number of packets that he can buy?",
    acceptedAnswers: ["8"],
    compute: "(60 - 4) / 7",
    explanation:
      "If p is the number of packets, then 7p ≤ 60, so p is at most about 8.57. He can buy 8 whole packets for $56.",
  }),
  // ---------- Advanced Math ----------
  choice("011", "equivalent-expressions", "easy", {
    stem: "Which expression is equivalent to (7x² + 3x) − (2x² − 5x)?",
    options: [
      ["5x² − 2x", "The minus sign changes −5x to +5x."],
      ["9x² + 8x", "The squared terms should be subtracted."],
      ["5x² + 8x", null],
      ["9x² − 2x", "This adds the two expressions instead of subtracting."],
    ],
    near: "A",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "(7 * x ** 2 + 3 * x) - (2 * x ** 2 - 5 * x)",
      choiceExpressions: {
        A: "5 * x ** 2 - 2 * x",
        B: "9 * x ** 2 + 8 * x",
        C: "5 * x ** 2 + 8 * x",
        D: "9 * x ** 2 - 2 * x",
      },
    },
    explanation:
      "Distributing the minus sign gives 7x² + 3x − 2x² + 5x, which combines to 5x² + 8x.",
  }),
  choice("012", "equivalent-expressions", "easy", {
    stem: "Which expression is equivalent to 6x³ + 18x?",
    options: [
      ["6x(x² + 3)", null],
      ["6x(x² + 18)", "Distributing this gives 6x³ + 108x."],
      ["6x³(1 + 3x)", "Distributing this gives 6x³ + 18x⁴."],
      ["24x⁴", "The two terms have different powers of x, so they cannot be combined."],
    ],
    near: "B",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "6 * x ** 3 + 18 * x",
      choiceExpressions: {
        A: "6 * x * (x ** 2 + 3)",
        B: "6 * x * (x ** 2 + 18)",
        C: "6 * x ** 3 * (1 + 3 * x)",
        D: "24 * x ** 4",
      },
    },
    explanation:
      "Both terms have the factor 6x, and dividing each term by 6x leaves x² + 3.",
  }),
  typed("013", "nonlinear-equations", "easy", {
    stem: "x² − 81 = 0\n\nWhat is the positive solution to the given equation?",
    acceptedAnswers: ["9"],
    compute: "81 / 9",
    explanation: "Adding 81 gives x² = 81, so x is 9 or −9. The positive one is 9.",
  }),
  choice("014", "nonlinear-equations", "easy", {
    stem: "What are the solutions to (x − 3)(x + 8) = 0?",
    options: [
      [
        "−3 and 8",
        "Each solution makes its factor equal to 0, so the signs are reversed.",
      ],
      ["3 and −8", null],
      ["3 and 8", "The factor x + 8 is 0 when x is negative 8."],
      ["−24 and 0", "The number −24 is the product of −3 and 8, not a solution."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["x", "y"],
      condition: "(x - 3) * (x + 8) === 0 && (y - 3) * (y + 8) === 0 && x !== y",
      choicePoints: { A: [-3, 8], B: [3, -8], C: [3, 8], D: [-24, 0] },
    },
    explanation:
      "A product is 0 when one of its factors is 0. That happens when x = 3 and when x = −8.",
  }),
  typed("015", "nonlinear-functions", "easy", {
    stem: "The function g is defined by g(x) = x² − 4x + 10. What is the value of g(6)?",
    acceptedAnswers: ["22"],
    compute: "6 ** 2 - 4 * 6 + 10",
    explanation: "Substituting 6 for x gives 36 − 24 + 10 = 22.",
  }),
  choice("016", "nonlinear-functions", "easy", {
    stem: "The function N(t) = 40(3)ᵗ models the number of bacteria in a dish t hours after an experiment began. How many bacteria were in the dish when the experiment began?",
    options: [
      ["3", "This is the factor by which the number grows each hour."],
      ["120", "This is the number after 1 hour."],
      ["0", "The model gives 40 when t is 0."],
      ["40", null],
    ],
    near: "B",
    values: ["40 * 3 ** 0", ["3", "120", "0", "40"]],
    explanation: "When the experiment began, t was 0, and N(0) = 40 · 1 = 40.",
  }),
  // ---------- Problem-Solving and Data Analysis ----------
  typed("017", "ratios-rates", "easy", {
    stem: "A recipe uses 2 cups of rice for every 3 cups of water. How many cups of water are needed for 10 cups of rice?",
    acceptedAnswers: ["15"],
    compute: "10 * 3 / 2",
    explanation:
      "There are 5 times as many cups of rice, so 5 times as many cups of water are needed: 5 · 3 = 15.",
  }),
  choice("018", "ratios-rates", "easy", {
    stem: "A trail is 4.5 kilometers long. How long is the trail in meters? (1 kilometer = 1,000 meters)",
    options: [
      ["45", "This multiplies by 10 instead of 1,000."],
      ["450", "This multiplies by 100 instead of 1,000."],
      ["4,500", null],
      ["45,000", "This multiplies by 10,000 instead of 1,000."],
    ],
    near: "B",
    values: ["4500", ["45", "450", "4500", "45000"]],
    explanation: "Each kilometer is 1,000 meters, and 4.5 · 1,000 = 4,500.",
  }),
  choice("019", "percentages", "easy", {
    stem: "A theater has 250 seats, and 70% of them are filled. How many seats are filled?",
    options: [
      ["175", null],
      ["180", "This subtracts 70 from 250 instead of finding 70% of it."],
      ["75", "This is the number of empty seats."],
      ["70", "This is the percent and not the number of seats."],
    ],
    near: "C",
    values: ["250 * 7 / 10", ["175", "180", "75", "70"]],
    explanation: "70% of 250 is 0.70 · 250 = 175.",
  }),
  typed("020", "one-variable-data", "easy", {
    stem: "The list shows the number of books that 5 students read over the summer: 3, 8, 4, 6, 9. What is the mean number of books?",
    acceptedAnswers: ["6"],
    compute: "(3 + 8 + 4 + 6 + 9) / 5",
    explanation: "The numbers add up to 30, and 30 ÷ 5 = 6.",
  }),
  choice("021", "statistical-claims", "easy", {
    stem: "A researcher wants to know if a new kind of soil makes tomato plants grow taller. She has 60 similar plants. Which plan would best let her decide if the soil causes a difference in height?",
    options: [
      [
        "Plant all 60 in the new soil and measure them after a month.",
        "With no plants in the usual soil, there is nothing to compare.",
      ],
      [
        "Randomly assign 30 of the plants to the new soil and the other 30 to the usual soil.",
        null,
      ],
      [
        "Put the 30 tallest plants in the new soil and the other 30 in the usual soil.",
        "The groups would differ in height from the start.",
      ],
      [
        "Ask 60 gardeners which soil they like best.",
        "Opinions about soil do not measure how tall the plants grow.",
      ],
    ],
    near: "C",
    explanation:
      "Random assignment makes the two groups alike at the start, so a later difference can be credited to the soil.",
    // r: plants are assigned at random. c: both soils are used, so they can be compared.
    verification: {
      kind: "predicate",
      variables: ["r", "c"],
      condition: "r === 1 && c === 1",
      choicePoints: { A: [0, 0], B: [1, 1], C: [0, 1], D: [0, 0] },
    },
  }),
  typed("022", "inference", "easy", {
    stem: "In a random sample of 50 light bulbs from a shipment, 2 did not work. The shipment has 1,500 bulbs. Based on the sample, what is the best estimate of the number of bulbs in the shipment that do not work?",
    acceptedAnswers: ["60"],
    compute: "1500 * 2 / 50",
    explanation:
      "In the sample, 2/50, or 4%, of the bulbs did not work, and 4% of 1,500 is 60.",
  }),
  choice("023", "two-variable-data", "easy", {
    stem: "A line of best fit for a set of data is y = 4x + 9. What value of y does the line predict when x = 5?",
    options: [
      ["18", "This adds 4, 5, and 9."],
      ["20", "This is 4x, without the 9."],
      ["45", "This is 5 · 9."],
      ["29", null],
    ],
    near: "B",
    values: ["4 * 5 + 9", ["18", "20", "45", "29"]],
    explanation: "Substituting 5 for x gives 4(5) + 9 = 29.",
  }),
  // ---------- Geometry and Trigonometry ----------
  typed("024", "area-volume", "easy", {
    stem: "A rectangular box is 8 inches long, 5 inches wide, and 3 inches tall. What is the volume, in cubic inches, of the box?",
    acceptedAnswers: ["120"],
    compute: "8 * 5 * 3",
    explanation:
      "The volume of a box is length times width times height: 8 · 5 · 3 = 120.",
  }),
  choice("025", "right-triangles-trig", "easy", {
    stem: "In right triangle ABC, angle C is a right angle, AB = 25, and BC = 7. What is the value of sin A?",
    options: [
      ["24/25", "This is cos A, because AC = 24 is adjacent to angle A."],
      ["7/24", "This is tan A."],
      ["7/25", null],
      ["25/7", "This is the hypotenuse over the opposite side, which is upside down."],
    ],
    near: "A",
    values: ["7 / 25", ["24/25", "7/24", "7/25", "25/7"]],
    explanation:
      "Side BC is opposite angle A, and AB is the hypotenuse, so sin A = 7/25.",
  }),
  typed("026", "circles", "easy", {
    stem: "The graph of (x − 2)² + (y + 6)² = 64 in the xy-plane is a circle. What is the radius of the circle?",
    acceptedAnswers: ["8"],
    compute: "64 / 8",
    explanation: "The number on the right is the radius squared, and √64 = 8.",
  }),
];
