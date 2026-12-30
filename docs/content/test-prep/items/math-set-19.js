// Nineteenth math set. Two or three questions for every skill, mostly medium and hard.
// Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s19");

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
    stem: "If 4(2x − 3) − 3(x + 5) = 18, what is the value of 5x?",
    acceptedAnswers: ["45"],
    compute: "18 + 12 + 15",
    explanation:
      "The left side is 8x − 12 − 3x − 15 = 5x − 27. Therefore, 5x = 18 + 27 = 45. There is no need to find x.",
  }),
  choice("002", "linear-equations-one", "hard", {
    stem: "In the equation a(3x − 4) = 12x + b, a and b are constants. The equation has infinitely many solutions. What is the value of b?",
    options: [
      ["4", "This is the value of a."],
      ["−16", null],
      ["16", "The left side has −4a, so b must be negative."],
      ["−4", "This uses the −4 without multiplying it by a."],
    ],
    near: "C",
    values: ["-4 * (12 / 3)", ["4", "-16", "16", "-4"]],
    explanation:
      "Both sides must be the same expression. From 3a = 12, a = 4. Then b = −4a = −16.",
  }),
  typed("003", "linear-equations-two", "medium", {
    stem: "Line p passes through the points (−3, 11) and (5, −5). Line q is perpendicular to line p. What is the slope of line q?",
    acceptedAnswers: ["1/2", ".5", "0.5", "0.50", ".50", "0.500", ".500", ".5000"],
    compute: "R(5 + 3, 5 + 11)",
    explanation:
      "The slope of p is (−5 − 11)/(5 − (−3)) = −16/8 = −2. The slope of a perpendicular line is the negative reciprocal, 1/2.",
  }),
  choice("004", "linear-equations-two", "hard", {
    stem: "In the xy-plane, line k has the equation 5x − 2y = 30. Line m is line k moved up 4 units. What is the x-intercept of line m?",
    options: [
      ["(6, 0)", "This is the x-intercept of line k."],
      ["(10, 0)", "This moves the line 4 units to the right."],
      ["(22/5, 0)", null],
      ["(38/5, 0)", "This moves the line down 4 units rather than up."],
    ],
    near: "D",
    verification: {
      kind: "predicate",
      variables: ["x"],
      condition: "Math.abs(2.5 * x - 15 + 4) < 0.001",
      choicePoints: { A: [6], B: [10], C: [4.4], D: [7.6] },
    },
    explanation:
      "Line k is y = (5/2)x − 15. Moved up 4 units, it is y = (5/2)x − 11. When y = 0, x = 11(2/5) = 22/5.",
  }),
  choice("005", "linear-functions", "medium", {
    stem: "A candle is lit at noon. At 2 p.m., it is 21 centimeters tall, and at 5 p.m., it is 15 centimeters tall. If the candle burns at a constant rate, which function gives its height h(t), in centimeters, t hours after noon?",
    options: [
      ["h(t) = 21 − 2t", "21 centimeters is its height two hours after it was lit."],
      ["h(t) = 25 − 2t", null],
      ["h(t) = 25 − 6t", "It lost 6 centimeters in three hours rather than in one."],
      ["h(t) = 27 − 3t", "This fits the first height rather than the second."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a + 2 * b === 21 && a + 5 * b === 15",
      choicePoints: { A: [21, -2], B: [25, -2], C: [25, -6], D: [27, -3] },
    },
    explanation:
      "The rate is (15 − 21)/3 = −2 centimeters each hour. Two hours before 2 p.m., the candle was 21 + 4 = 25 centimeters tall.",
  }),
  typed("006", "linear-functions", "hard", {
    stem: "For the linear function f, f(4) = 9 and f(9) − f(6) = 12. What is the value of f(1)?",
    acceptedAnswers: ["-3"],
    compute: "9 - 3 * (12 / 3)",
    explanation:
      "From x = 6 to x = 9, f increases by 12, so the slope is 12/3 = 4. From x = 4 back to x = 1, f decreases by 3(4) = 12, so f(1) = 9 − 12 = −3.",
  }),
  choice("007", "linear-systems", "medium", {
    stem: "A theater sold 340 tickets for a play. Adult tickets cost $14, and student tickets cost $8. The theater took in $3,950. How many student tickets were sold?",
    options: [
      ["205", "This is the number of adult tickets."],
      ["170", "This assumes that half of the tickets were for students."],
      ["282", "This divides $3,950 by $14 and ignores the student price."],
      ["135", null],
    ],
    near: "A",
    values: ["(14 * 340 - 3950) / 6", ["205", "170", "282", "135"]],
    explanation:
      "If all 340 tickets were for adults, sales would be $4,760. That is $810 too much. Each student ticket lowers the total by $6, and 810/6 = 135.",
  }),
  typed("008", "linear-systems", "hard", {
    stem: "The system of equations 6x − 9y = 14 and kx + 15y = 7 has no solution, where k is a constant. What is the value of k?",
    acceptedAnswers: ["-10"],
    compute: "6 * 15 / -9",
    explanation:
      "The lines must be parallel, so k/6 = 15/(−9). This gives k = −10. The constants are not in the same ratio, so the lines do not coincide.",
  }),
  choice("009", "linear-inequalities", "medium", {
    stem: "A phone plan costs $25 a month plus $0.08 for each minute of calls. Another plan costs $40 a month with no charge for calls. For how many minutes of calls, m, does the first plan cost less than the second?",
    options: [
      ["m < 187.5", null],
      ["m > 187.5", "With more minutes, the first plan costs more."],
      ["m < 500", "This divides 40 by 0.08 and forgets the $25."],
      ["m < 312.5", "This divides 25 by 0.08."],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["m"],
      condition: "25 + 0.08 * m < 40",
      choicePoints: { A: [187], B: [188], C: [499], D: [312] },
    },
    explanation: "25 + 0.08m < 40 gives 0.08m < 15, so m < 187.5.",
  }),
  typed("010", "linear-inequalities", "hard", {
    stem: "The point (4, b) is a solution to both y ≥ 3x − 7 and 2x + y ≤ 21, where b is an integer. How many possible values of b are there?",
    acceptedAnswers: ["9"],
    compute: "(21 - 8) - (12 - 7) + 1",
    explanation:
      "When x = 4, the first inequality gives b ≥ 5, and the second gives b ≤ 13. The integers from 5 to 13 number 13 − 5 + 1 = 9.",
  }),

  // ---------- Advanced math ----------
  choice("011", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to 12x³y − 27xy³?",
    options: [
      ["3xy(2x − 3y)²", "Squaring would give a middle term, −36x²y²."],
      ["3xy(4x − 9y)", "This omits one x and one y in the parentheses."],
      ["3xy(2x + 3y)(2x − 3y)", null],
      ["(6xy − 9y)(2x² + 3y²)", "Multiplied out, this gives four terms."],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["a", "b", "c"],
      condition: "Math.abs(12 * a ** 3 * b - 27 * a * b ** 3 - c) < 0.001",
      choicePoints: {
        A: [2, 1, 6],
        B: [2, 1, -6],
        C: [2, 1, 42],
        D: [2, 1, 33],
      },
    },
    explanation:
      "Take out 3xy to obtain 3xy(4x² − 9y²). The part in parentheses is a difference of squares, (2x + 3y)(2x − 3y).",
  }),
  choice("012", "equivalent-expressions", "hard", {
    stem: "For x > 0, which expression is equivalent to ∛(x⁵) · √(x³)?",
    options: [
      ["x^(5/2)", "This multiplies the exponents 5/3 and 3/2."],
      ["x^(19/6)", null],
      ["x^(8/5)", "This adds the tops and adds the bottoms."],
      ["x^(21/10)", "This inverts each fraction before adding."],
    ],
    near: "A",
    values: ["5 / 3 + 3 / 2", ["5 / 2", "19 / 6", "8 / 5", "21 / 10"]],
    explanation:
      "∛(x⁵) = x^(5/3), and √(x³) = x^(3/2). To multiply, add the exponents: 5/3 + 3/2 = 10/6 + 9/6 = 19/6.",
  }),
  typed("013", "nonlinear-equations", "medium", {
    stem: "What is the positive solution to (x − 5)² = 2x + 25?",
    acceptedAnswers: ["12"],
    compute: "12",
    explanation:
      "x² − 10x + 25 = 2x + 25, so x² − 12x = 0 and x(x − 12) = 0. The solutions are 0 and 12.",
  }),
  typed("014", "nonlinear-equations", "hard", {
    stem: "In the equation 2x² − 12x + c = 0, c is a constant. One solution is 4 more than the other. What is the value of c?",
    acceptedAnswers: ["10"],
    compute: "2 * 1 * 5",
    explanation:
      "The solutions total 12/2 = 6. Two numbers that total 6 and differ by 4 are 1 and 5. Their product is c/2 = 5, so c = 10.",
  }),
  choice("015", "nonlinear-equations", "hard", {
    stem: "The graphs of y = x² − 4x + 9 and y = 2x + k meet at exactly one point, where k is a constant. What is the value of k?",
    options: [
      ["5", "This is the least value of x² − 4x + 9."],
      ["9", "This is where the parabola meets the y-axis."],
      ["18", "This adds 9 and 9 where it should subtract."],
      ["0", null],
    ],
    near: "A",
    values: ["9 - 36 / 4", ["5", "9", "18", "0"]],
    explanation:
      "Set them equal: x² − 6x + (9 − k) = 0. For one solution, the discriminant is 0: 36 − 4(9 − k) = 0, so 9 − k = 9 and k = 0.",
  }),
  choice("016", "nonlinear-functions", "medium", {
    stem: "The function h(t) = −16t² + 64t + 5 gives the height, in feet, of a ball t seconds after it is thrown. What does the 5 represent?",
    options: [
      [
        "The time, in seconds, that the ball is in the air",
        "This would be a value of t when h is 0.",
      ],
      [
        "The greatest height, in feet, of the ball",
        "The greatest height is h(2) = 69 feet.",
      ],
      ["The height, in feet, from which the ball is thrown", null],
      [
        "The speed, in feet per second, at which the ball is thrown",
        "This is 64, the number that multiplies t.",
      ],
    ],
    near: "D",
    verification: idea("C"),
    explanation:
      "When t = 0, h(0) = 5. Therefore, the ball leaves the hand at a height of 5 feet.",
  }),
  typed("017", "nonlinear-functions", "hard", {
    stem: "The function g is defined by g(x) = a · bˣ, where a and b are positive constants. If g(2) = 12 and g(5) = 324, what is the value of g(3)?",
    acceptedAnswers: ["36"],
    compute: "12 * Math.cbrt(324 / 12)",
    explanation:
      "From x = 2 to x = 5, g is multiplied by b³ = 324/12 = 27, so b = 3. Then g(3) = 12(3) = 36.",
  }),
  choice("018", "nonlinear-functions", "hard", {
    stem: "The function f(x) = 3(x − 2)² − 48 is graphed in the xy-plane. What is the sum of the x-coordinates of the points where the graph crosses the x-axis?",
    options: [
      ["−4", "The graph is centered on x = 2 rather than on x = −2."],
      ["8", "This is the distance between the two points."],
      ["2", "This is the average of the two x-coordinates."],
      ["4", null],
    ],
    near: "C",
    values: ["(2 + 4) + (2 - 4)", ["-4", "8", "2", "4"]],
    explanation:
      "3(x − 2)² = 48 gives (x − 2)² = 16, so x = 6 or x = −2. Their sum is 4, which is twice 2.",
  }),

  // ---------- Problem solving and data ----------
  choice("019", "ratios-rates", "medium", {
    stem: "A map has a scale on which 3 centimeters represent 8 kilometers. A park on the map is a rectangle that is 6 centimeters by 9 centimeters. What is the area of the real park, in square kilometers?",
    options: [
      ["144", "This multiplies the area on the map by 8/3 only once."],
      ["384", null],
      ["432", "This multiplies the area on the map by 8."],
      ["80", "This is the perimeter of the park, in kilometers."],
    ],
    near: "A",
    values: ["(6 * 8 / 3) * (9 * 8 / 3)", ["144", "384", "432", "80"]],
    explanation:
      "6 centimeters represent 16 kilometers, and 9 centimeters represent 24 kilometers. The area is 16 × 24 = 384 square kilometers.",
  }),
  typed("020", "ratios-rates", "hard", {
    stem: "A pump fills a tank at 18 liters per minute. How many cubic meters of water does it move in 2.5 hours? (1 cubic meter = 1,000 liters)",
    acceptedAnswers: ["2.7", "27/10"],
    compute: "R(18 * 150, 1000)",
    explanation:
      "2.5 hours is 150 minutes, and 18(150) = 2,700 liters. Divide by 1,000 to obtain 2.7 cubic meters.",
  }),
  choice("021", "percentages", "medium", {
    stem: "After a 15% discount, a jacket costs $76.50. What was the price before the discount?",
    options: [
      ["$87.98", "This adds 15% of the sale price."],
      ["$91.50", "This adds $15."],
      ["$90.00", null],
      ["$65.03", "This takes off another 15%."],
    ],
    near: "A",
    values: ["76.5 / 0.85", ["87.975", "91.5", "90", "65.025"]],
    explanation:
      "The sale price is 85% of the first price, so the first price is 76.50/0.85 = $90.",
  }),
  typed("022", "percentages", "hard", {
    stem: "The number of members in a club rose by 25% in one year and then fell by 40% the next year. At the end of the second year, it had 90 members. How many members did it have at the start?",
    acceptedAnswers: ["120"],
    compute: "R(90 * 100 * 100, 125 * 60)",
    explanation:
      "The start is multiplied by 1.25 and then by 0.60, which is 0.75 in all. Therefore, the start is 90/0.75 = 120.",
  }),
  choice("023", "one-variable-data", "medium", {
    stem: "The table shows the number of books read by 15 students last month. What is the median number of books?",
    table: {
      title: "Books read by 15 students",
      data: "illustrative",
      columns: ["Books", "Number of students"],
      rows: [
        ["0", "2"],
        ["1", "4"],
        ["2", "3"],
        ["3", "4"],
        ["6", "2"],
      ],
    },
    options: [
      ["2", null],
      ["2.4", "This is the average of 0, 1, 2, 3, and 6."],
      ["3", "This is the middle of the second column."],
      ["1", "This is one of the two most common values rather than the middle one."],
    ],
    near: "D",
    values: ["2", ["2", "2.4", "3", "1"]],
    explanation:
      "With 15 students, the median is the 8th value in order. The first 6 students read 0 or 1 book, and the 7th, 8th, and 9th read 2.",
  }),
  typed("024", "one-variable-data", "hard", {
    stem: "A class of 12 students has a mean score of 78, and a class of 18 students has a mean score of 83. What is the mean score of all 30 students?",
    acceptedAnswers: ["81"],
    compute: "(12 * 78 + 18 * 83) / 30",
    explanation:
      "The first class has 12(78) = 936 points, and the second has 18(83) = 1,494. The mean is 2,430/30 = 81. It is closer to 83 because that class is larger.",
  }),
  choice("025", "two-variable-data", "medium", {
    stem: "The line of best fit for a scatterplot is y = 3.4x + 12, where x is the number of weeks since a seedling was planted and y is its height in centimeters. One seedling was 30 centimeters tall after 5 weeks. How does its height compare with the height that the line predicts?",
    options: [
      [
        "It is 1 centimeter less than predicted.",
        "29 is the prediction, and 30 is greater than 29.",
      ],
      ["It is 1 centimeter greater than predicted.", null],
      ["It is 18 centimeters greater than predicted.", "This subtracts only the 12."],
      [
        "It is 13 centimeters greater than predicted.",
        "This subtracts only 3.4(5) = 17.",
      ],
    ],
    near: "A",
    values: ["30 - (3.4 * 5 + 12)", ["-1", "1", "18", "13"]],
    explanation:
      "The line predicts 3.4(5) + 12 = 29 centimeters. The seedling was 30 − 29 = 1 centimeter taller.",
  }),
  choice("026", "two-variable-data", "hard", {
    stem: "The table shows the value of a machine at the end of each year. Which kind of model fits the data best, and why?",
    table: {
      title: "Value of a machine",
      data: "illustrative",
      columns: ["Year", "Value"],
      rows: [
        ["0", "$40,000"],
        ["1", "$32,000"],
        ["2", "$25,600"],
        ["3", "$20,480"],
      ],
    },
    options: [
      [
        "Linear, because the value falls every year",
        "A value can fall every year without falling by the same amount.",
      ],
      [
        "Linear, because the value falls by $8,000 each year",
        "It falls by $8,000 only in the first year.",
      ],
      [
        "Exponential, because the value falls by $6,400 each year",
        "This is the drop in the second year only, and a constant drop would be linear.",
      ],
      ["Exponential, because the value falls by 20% each year", null],
    ],
    near: "B",
    verification: idea("D"),
    explanation:
      "32,000/40,000 = 0.8, and 25,600/32,000 = 0.8, and 20,480/25,600 = 0.8. Each value is 80% of the last one, so the model is exponential.",
  }),
  typed("027", "probability", "medium", {
    stem: "A box has 9 red pens, 6 blue pens, and some black pens. The probability of choosing a red pen at random is 3/8. How many black pens are in the box?",
    acceptedAnswers: ["9"],
    compute: "9 * 8 / 3 - 9 - 6",
    explanation:
      "If 9 pens are 3/8 of the total, the total is 24. Therefore, there are 24 − 9 − 6 = 9 black pens.",
  }),
  choice("028", "probability", "hard", {
    stem: "The table shows the results of a survey of 180 people about pets. If a person who has a dog is chosen at random, what is the probability that the person does not have a cat?",
    table: {
      title: "Pets of 180 people",
      data: "illustrative",
      columns: ["Group", "Has a dog", "No dog", "Total"],
      rows: [
        ["Has a cat", "24", "36", "60"],
        ["No cat", "48", "72", "120"],
        ["Total", "72", "108", "180"],
      ],
    },
    options: [
      ["48/180", "This divides by all of the people and not only by those with a dog."],
      ["48/120", "This divides by the people with no cat."],
      ["48/72", null],
      ["24/72", "This is the probability that the person has a cat."],
    ],
    near: "B",
    values: ["R(48, 72)", ["R(48, 180)", "R(48, 120)", "R(48, 72)", "R(24, 72)"]],
    explanation:
      "Only the 72 people with a dog count. Of these, 48 have no cat, so the probability is 48/72.",
  }),
  typed("029", "inference", "medium", {
    stem: "A biologist caught 60 fish at random in a lake, and 9 of them were trout. The lake has about 3,400 fish. Based on the sample, about how many trout are in the lake?",
    acceptedAnswers: ["510"],
    compute: "3400 * 9 / 60",
    explanation: "9/60 = 0.15 of the sample were trout. 15% of 3,400 is 510.",
  }),
  choice("030", "inference", "hard", {
    stem: "Two groups each took a random sample from the same city to estimate the mean commute. Group 1 found a mean of 27 minutes with a margin of error of 5 minutes. Group 2 found a mean of 29 minutes with a margin of error of 2 minutes. Which is the most likely reason for the smaller margin of error?",
    options: [
      [
        "Group 2’s sample had a longer mean commute.",
        "The size of the mean does not set the margin of error.",
      ],
      ["Group 2’s sample was larger.", null],
      [
        "Group 2’s sample was not chosen at random.",
        "Both samples were random, and a poor method would not make an estimate more precise.",
      ],
      [
        "Group 2’s sample came from a larger city.",
        "Both samples came from the same city.",
      ],
    ],
    near: "A",
    verification: idea("B"),
    explanation:
      "Other things being equal, a larger random sample gives a smaller margin of error.",
  }),
  choice("031", "statistical-claims", "medium", {
    stem: "A company wants to know whether its workers like a new schedule. It has 2,000 workers in four offices. Which sample would best represent all of the workers?",
    options: [
      [
        "The first 100 workers who answer an email",
        "People with strong opinions are more likely to answer quickly.",
      ],
      [
        "All of the workers in the largest office",
        "Workers in the other three offices may feel differently.",
      ],
      [
        "100 workers chosen by the managers",
        "Managers might choose people who agree with them.",
      ],
      ["100 workers chosen at random from a list of all workers", null],
    ],
    near: "B",
    verification: idea("D"),
    explanation:
      "With a random choice from the entire list, every worker has the same chance of being asked.",
  }),
  choice("032", "statistical-claims", "hard", {
    stem: "Researchers asked for volunteers at one hospital and assigned 200 of them at random to take a new medicine or a pill with no medicine. After a month, those who took the medicine slept longer, on average, and the difference was too large to be explained by chance. Which conclusion is best supported?",
    options: [
      ["The medicine caused longer sleep in people like the volunteers.", null],
      [
        "The medicine will cause longer sleep in all adults.",
        "The volunteers were not a random sample of all adults.",
      ],
      [
        "The medicine is linked to longer sleep, but nothing can be said about cause.",
        "People were assigned at random, so a claim about cause is reasonable.",
      ],
      [
        "Everyone who took the medicine slept longer than everyone who did not.",
        "The result concerns averages.",
      ],
    ],
    near: "B",
    verification: idea("A"),
    explanation:
      "Random assignment supports a claim about cause. Because the people were volunteers at one hospital, the claim holds only for people like them.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("033", "area-volume", "medium", {
    stem: "A rectangular box has a volume of 540 cubic inches. Its length is 15 inches, and its width is 9 inches. What is the total surface area of the box, in square inches?",
    acceptedAnswers: ["462"],
    compute: "2 * (15 * 9 + 15 * 4 + 9 * 4)",
    explanation:
      "The height is 540/(15 × 9) = 4 inches. The surface area is 2(135 + 60 + 36) = 462 square inches.",
  }),
  choice("034", "area-volume", "hard", {
    stem: "A cylinder has a radius of r and a height of h. If the radius is doubled and the height is cut in half, how does the volume of the new cylinder compare with the volume of the first one?",
    options: [
      [
        "It is the same.",
        "The radius is squared, so doubling it does more than the smaller height undoes.",
      ],
      [
        "It is half as large.",
        "This counts the change in the height but not the change in the radius.",
      ],
      ["It is twice as large.", null],
      [
        "It is four times as large.",
        "This counts the change in the radius but not the change in the height.",
      ],
    ],
    near: "A",
    values: ["2 ** 2 / 2", ["1", "0.5", "2", "4"]],
    explanation:
      "The new volume is π(2r)²(h/2) = π(4r²)(h/2) = 2πr²h, which is twice the first one.",
  }),
  typed("035", "circles", "medium", {
    stem: "The equation of a circle in the xy-plane is x² + y² − 10x + 6y = 15. What is the radius of the circle?",
    acceptedAnswers: ["7"],
    compute: "Math.sqrt(15 + 25 + 9)",
    explanation:
      "Complete the squares: (x − 5)² + (y + 3)² = 15 + 25 + 9 = 49. The radius is √49 = 7.",
  }),
  choice("036", "circles", "hard", {
    stem: "In a circle with center O, minor arc AB has a length of 6π, and the measure of angle AOB is 75°. What is the area of the circle?",
    options: [
      ["28.8π", "This is the circumference rather than the area."],
      ["207.36π", null],
      ["829.44π", "This squares the diameter rather than the radius."],
      ["43.2π", "This is the area of the sector rather than of the entire circle."],
    ],
    near: "C",
    values: ["(6 * 360 / 75 / 2) ** 2", ["28.8", "207.36", "829.44", "43.2"]],
    explanation:
      "The arc is 75/360 of the circumference, so the circumference is 6π(360/75) = 28.8π. The radius is 14.4, and the area is π(14.4)² = 207.36π.",
  }),
  typed("037", "lines-angles-triangles", "medium", {
    stem: "The measures of the angles of a triangle are in the ratio 2 : 3 : 7. What is the difference, in degrees, between the largest angle and the smallest angle?",
    acceptedAnswers: ["75"],
    compute: "180 / 12 * 5",
    explanation:
      "The parts total 12, so one part is 180/12 = 15°. The difference is 7 − 2 = 5 parts, or 75°.",
  }),
  choice("038", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, point D is on side AB, and point E is on side AC, so that DE is parallel to BC. AD = 8, DB = 12, and the area of triangle ADE is 28. What is the area of triangle ABC?",
    options: [
      ["70", "This multiplies the area by the scale, 5/2, and does not square it."],
      ["63", "This uses 12/8 as the scale, but DB is not a side of triangle ABC."],
      ["42", "This multiplies by 12/8 only once."],
      ["175", null],
    ],
    near: "A",
    values: ["28 * (20 / 8) ** 2", ["70", "63", "42", "175"]],
    explanation:
      "Triangle ADE is similar to triangle ABC, with a scale of AB/AD = 20/8 = 5/2. Areas grow by the square of the scale: 28(25/4) = 175.",
  }),
  typed("039", "right-triangles-trig", "medium", {
    stem: "A ladder that is 25 feet long leans against a wall. Its foot is 7 feet from the wall. How high up the wall, in feet, does the ladder reach?",
    acceptedAnswers: ["24"],
    compute: "Math.sqrt(25 ** 2 - 7 ** 2)",
    explanation:
      "The ladder is the hypotenuse, so the height is √(25² − 7²) = √576 = 24 feet.",
  }),
  choice("040", "right-triangles-trig", "hard", {
    stem: "In right triangle XYZ, angle Z is the right angle, and cos X = 8/17. The length of side XY is 51. What is the length of side YZ?",
    options: [
      ["24", "This is the length of side XZ, next to angle X."],
      ["27", "This is 51 − 24."],
      ["45", null],
      ["15", "This is the matching side of a triangle with a hypotenuse of 17."],
    ],
    near: "A",
    values: ["Math.sqrt(51 ** 2 - 24 ** 2)", ["24", "27", "45", "15"]],
    explanation:
      "XZ = 51(8/17) = 24. Then YZ = √(51² − 24²) = √2,025 = 45. This is an 8-15-17 triangle made 3 times as large.",
  }),
  choice("041", "nonlinear-functions", "hard", {
    stem: "A bank account earns 6% interest a year, added once a year. An amount of $2,000 is placed in the account, and nothing else is added or taken out. Which function gives the amount A(m), in dollars, after m months, where m is a multiple of 12?",
    options: [
      ["A(m) = 2,000(1.06)^(12m)", "This would add interest 12 times each month."],
      ["A(m) = 2,000(1.06)^(m/12)", null],
      [
        "A(m) = 2,000(1.005)^(m/12)",
        "This uses the rate for one month but the number of years.",
      ],
      [
        "A(m) = 2,000 + 120(m/12)",
        "This adds $120 each year and does not pay interest on interest.",
      ],
    ],
    near: "D",
    verification: {
      kind: "predicate",
      variables: ["v"],
      condition: "Math.abs(v - 2000 * 1.06 ** 2) < 0.01",
      choicePoints: { A: [2e12], B: [2247.2], C: [2020.05], D: [2240] },
    },
    explanation:
      "There are m/12 years in m months. Each year multiplies the amount by 1.06.",
  }),
  typed("042", "equivalent-expressions", "hard", {
    stem: "The expression (3x − 5)(x + a) can be written as 3x² + 7x − b, where a and b are constants. What is the value of b?",
    acceptedAnswers: ["20"],
    compute: "5 * (7 + 5) / 3",
    explanation:
      "The x terms give 3a − 5 = 7, so a = 4. The constant term is −5(4) = −20, so b = 20.",
  }),
  typed("043", "statistical-claims", "hard", {
    stem: "In a random sample of 800 adults in a state, 44% said that they exercise each day. The margin of error is 3.5 percentage points. The state has 5,000,000 adults. Based on the result, what is the smallest number of adults in the state, in thousands, that is likely to exercise each day?",
    acceptedAnswers: ["2025"],
    compute: "R(5000 * (440 - 35), 1000)",
    explanation:
      "The likely range is from 40.5% to 47.5%. 40.5% of 5,000,000 is 2,025,000, or 2,025 thousand.",
  }),
  choice("044", "circles", "medium", {
    stem: "Points (−2, 5) and (6, −1) are the ends of a diameter of a circle in the xy-plane. What is the equation of the circle?",
    options: [
      [
        "(x − 2)² + (y − 2)² = 100",
        "10 is the length of the diameter, and the radius is 5.",
      ],
      ["(x + 2)² + (y + 2)² = 25", "The center is (2, 2), so the signs should be minus."],
      ["(x − 4)² + (y − 4)² = 25", "This adds the coordinates and does not divide by 2."],
      ["(x − 2)² + (y − 2)² = 25", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["a", "b", "r"],
      condition:
        "(-2 - a) ** 2 + (5 - b) ** 2 === r && (6 - a) ** 2 + (-1 - b) ** 2 === r",
      choicePoints: { A: [2, 2, 100], B: [-2, -2, 25], C: [4, 4, 25], D: [2, 2, 25] },
    },
    explanation:
      "The center is the midpoint, (2, 2). The distance from (2, 2) to (6, −1) is √(16 + 9) = 5, so r² = 25.",
  }),
];
