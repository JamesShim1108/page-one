// Fifteenth math set, mostly medium and hard. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s15");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Algebra ----------
  typed("001", "linear-equations-one", "medium", {
    stem: "(2x + 1)/3 − x/4 = 2\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["4"],
    compute: "(24 - 4) / (8 - 3)",
    explanation:
      "Multiply every term by 12: 4(2x + 1) − 3x = 24. Then 5x + 4 = 24, so x = 4.",
  }),
  typed("002", "linear-equations-one", "hard", {
    stem: "a(3x − 4) + 2 = 12x + b\n\nIn the given equation, a and b are constants. The equation has infinitely many solutions. What is the value of a − b?",
    acceptedAnswers: ["18"],
    compute: "12 / 3 - (2 - 4 * 12 / 3)",
    explanation:
      "The left side is 3ax − 4a + 2. Matching the x-terms gives 3a = 12, so a = 4. Matching the constants gives b = −16 + 2 = −14. Therefore, a − b = 4 − (−14) = 18.",
  }),
  typed("003", "linear-equations-two", "easy", {
    stem: "What is the x-coordinate of the x-intercept of the graph of 4x − 3y = 24 in the xy-plane?",
    acceptedAnswers: ["6"],
    compute: "24 / 4",
    explanation: "On the x-axis, y = 0. Then 4x = 24, and x = 6.",
  }),
  typed("004", "linear-equations-two", "hard", {
    stem: "In the xy-plane, the line with equation 3x + 4y = 24 forms a triangle with the x-axis and the y-axis. What is the area of the triangle?",
    acceptedAnswers: ["24"],
    compute: "(24 / 3) * (24 / 4) / 2",
    explanation:
      "The line meets the x-axis at (8, 0) and the y-axis at (0, 6). These are the lengths of the two legs, so the area is (1/2)(8)(6) = 24.",
  }),
  typed("005", "linear-functions", "medium", {
    stem: "The table shows three values of x and two of the corresponding values of f(x), where f is a linear function and k is a constant. What is the value of f(k + 9)?",
    table: {
      title: "Values of the function f",
      columns: ["x", "f(x)"],
      rows: [
        ["k", "20"],
        ["k + 3", "14"],
        ["k + 9", "?"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["2"],
    compute: "20 + 9 * (14 - 20) / 3",
    explanation:
      "When x rises by 3, f(x) falls by 6, so the slope is −2. From k to k + 9, f(x) falls by 18, from 20 to 2. The value of k is not needed.",
  }),
  choice("006", "linear-functions", "hard", {
    stem: "The function h(d) = 15 + 0.6(d − 10) gives the predicted height, in centimeters, of a bean plant d days after it is planted, where d ≥ 10. What is the best interpretation of 15 in this context?",
    options: [
      [
        "The plant’s predicted height, in centimeters, on the day that it is planted",
        "The function starts at d = 10 rather than at d = 0.",
      ],
      ["The plant’s predicted height, in centimeters, 10 days after it is planted", null],
      [
        "The number of centimeters that the plant is predicted to grow each day",
        "This is 0.6.",
      ],
      [
        "The number of days that it takes for the plant to begin to grow",
        "The 15 is a height rather than a number of days.",
      ],
    ],
    near: "A",
    // The day, and the height that the function gives on it.
    verification: {
      kind: "predicate",
      variables: ["d", "h"],
      condition: "h === 15 + 0.6 * (d - 10) && h === 15",
      choicePoints: { A: [0, 15], B: [10, 15], C: [1, 0.6], D: [15, 0] },
    },
    explanation: "When d = 10, the term 0.6(d − 10) equals 0, so h(10) = 15.",
  }),
  typed("007", "linear-systems", "medium", {
    stem: "x/3 + y/2 = 7\nx/3 − y/2 = 1\n\nThe solution to the given system of equations is (x, y). What is the value of x + y?",
    acceptedAnswers: ["18"],
    compute: "3 * (7 + 1) / 2 + (7 - 1)",
    explanation:
      "Adding the equations gives 2x/3 = 8, so x = 12. Subtracting them gives y = 6. The sum is 18.",
  }),
  typed("008", "linear-systems", "medium", {
    stem: "A chemist mixes a solution that is 40% acid by volume with a solution that is 10% acid by volume. The result is 60 milliliters of a solution that is 20% acid by volume. How many milliliters of the 40% solution did the chemist use?",
    acceptedAnswers: ["20"],
    compute: "(60 * (20 - 10)) / (40 - 10)",
    explanation:
      "Let s be the volume of the 40% solution. Then 0.4s + 0.1(60 − s) = 0.2(60), so 0.3s = 6 and s = 20.",
  }),
  typed("009", "linear-inequalities", "hard", {
    stem: "A truck can carry at most 2,000 pounds. It will carry boxes that weigh 40 pounds each and crates that weigh 90 pounds each. It must carry at least 30 items in all. What is the greatest number of crates that the truck can carry?",
    acceptedAnswers: ["16"],
    compute: "(2000 - 30 * 40) / (90 - 40)",
    explanation:
      "To leave room for crates, carry exactly 30 items. With c crates and 30 − c boxes, 90c + 40(30 − c) ≤ 2,000. Then 50c ≤ 800, and c ≤ 16.",
  }),
  choice("010", "linear-inequalities", "easy", {
    stem: "A machine fills at least 18 bottles and at most 22 bottles each minute. Which inequality represents the possible numbers of bottles, n, that it fills in 15 minutes?",
    options: [
      ["33 ≤ n ≤ 37", "This adds 15 and does not multiply by it."],
      ["18 ≤ n ≤ 22", "This is for one minute."],
      ["18 ≤ n ≤ 330", "Only the greater number was multiplied by 15."],
      ["270 ≤ n ≤ 330", null],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 18 * 15 && b === 22 * 15",
      choicePoints: { A: [33, 37], B: [18, 22], C: [18, 330], D: [270, 330] },
    },
    explanation: "Multiply both limits by 15: 18(15) = 270 and 22(15) = 330.",
  }),

  // ---------- Data and proportion ----------
  typed("011", "ratios-rates", "medium", {
    stem: "A rug has an area of 6.5 square yards. What is the area of the rug, in square feet? (1 yard = 3 feet)",
    acceptedAnswers: ["58.5", "117/2"],
    compute: "R(65 * 9, 10)",
    explanation:
      "A square yard is 3 feet by 3 feet, or 9 square feet. Therefore, the area is 6.5(9) = 58.5 square feet.",
  }),
  typed("012", "ratios-rates", "hard", {
    stem: "On a map, 1 centimeter represents 4 kilometers. A lake covers an area of 6 square centimeters on the map. What is the actual area of the lake, in square kilometers?",
    acceptedAnswers: ["96"],
    compute: "6 * 4 ** 2",
    explanation:
      "Each square centimeter on the map represents 4(4) = 16 square kilometers. The lake covers 6(16) = 96 square kilometers.",
  }),
  typed("013", "percentages", "hard", {
    stem: "The price of a stamp rose by p% in May and then by p% again in June. After the two increases, the price was 44% greater than it was before May. What is the value of p?",
    acceptedAnswers: ["20"],
    compute: "Math.sqrt(144 * 100) - 100",
    explanation:
      "Each increase multiplies the price by 1 + p/100. The square of this number is 1.44, so the number is 1.2, and p = 20.",
  }),
  typed("014", "percentages", "medium", {
    stem: "A farmer planted 640 seeds, and 75% of them sprouted. Then 15% of the sprouted plants died. How many of the sprouted plants were still alive?",
    acceptedAnswers: ["408"],
    compute: "640 * 0.75 * 0.85",
    explanation:
      "Of the 640 seeds, 0.75(640) = 480 sprouted. The share that lived is 85%, and 0.85(480) = 408.",
  }),
  choice("015", "one-variable-data", "hard", {
    stem: "The table shows the number of times that each value appears in data set A and in data set B. Which statement best compares the two data sets?",
    table: {
      title: "How often each value appears",
      columns: ["Value", "Data set A", "Data set B"],
      rows: [
        ["1", "6", "1"],
        ["2", "2", "3"],
        ["3", "1", "9"],
        ["4", "2", "3"],
        ["5", "6", "1"],
      ],
      data: "illustrative",
    },
    options: [
      ["The means are equal, and the standard deviation of A is greater.", null],
      [
        "The means are equal, and the standard deviation of B is greater.",
        "The values in B are bunched near 3, so its standard deviation is smaller.",
      ],
      [
        "The mean of A is greater, and the standard deviations are equal.",
        "Both data sets are balanced around 3, so the means are equal.",
      ],
      [
        "The mean of B is greater, and the standard deviation of A is greater.",
        "Both data sets are balanced around 3, so the means are equal.",
      ],
    ],
    near: "B",
    // m and s: the sign of A minus B for the mean and for the standard deviation.
    verification: {
      kind: "predicate",
      variables: ["m", "s"],
      condition:
        "m === Math.sign((6 + 4 + 3 + 8 + 30) - (1 + 6 + 27 + 12 + 5)) && s === Math.sign((6 * 4 + 2 + 2 + 6 * 4) - (4 + 3 + 3 + 4))",
      choicePoints: { A: [0, 1], B: [0, -1], C: [1, 0], D: [-1, 1] },
    },
    explanation:
      "Both data sets are symmetric around 3, so each mean is 3. Most values in A are far from 3, and most in B are 3, so A is more spread out.",
  }),
  typed("016", "one-variable-data", "medium", {
    stem: "A data set of 6 numbers has a mean of 15 and a median of 14. The greatest number in the data set is increased by 12. For the new data set, how much greater is the mean than the median?",
    acceptedAnswers: ["3"],
    compute: "15 + 12 / 6 - 14",
    explanation:
      "The sum rises by 12, so the mean rises by 12/6 = 2, to 17. The median depends on the two middle numbers, which did not change, so it is still 14. The difference is 3.",
  }),
  typed("017", "two-variable-data", "medium", {
    stem: "The scatterplot shows the number of days since a sale began and the number of coats left in a store on each of 6 days, along with a line of best fit. On which of the 6 days shown is the actual number of coats farthest from the number that the line predicts? (Enter the number of days since the sale began.)",
    figure: {
      type: "plot",
      alt: "Scatterplot of coats left against days, with a line of best fit that passes through (0, 60) and (12, 0). The points are (1, 58), (3, 42), (5, 38), (6, 20), (8, 23), and (10, 8).",
      x: axis(0, 12, 1, "Days"),
      y: axis(0, 70, 10, "Coats left"),
      points: [
        [1, 58],
        [3, 42],
        [5, 38],
        [6, 20],
        [8, 23],
        [10, 8],
      ],
      lines: [
        {
          points: [
            [0, 60],
            [12, 0],
          ],
        },
      ],
    },
    acceptedAnswers: ["6"],
    compute:
      "Math.abs(20 - 30) > Math.max(58 - 55, 45 - 42, 38 - 35, 23 - 20, 10 - 8) ? 6 : 0",
    explanation:
      "Look for the greatest vertical distance from a point to the line. On day 6 the line predicts 30 coats, and there were about 20. Every other point is closer to the line.",
  }),
  typed("018", "two-variable-data", "hard", {
    stem: "A line of best fit for a set of data passes through the points (2, 19) and (10, 7). For what value of x does the line predict a y-value of 1?",
    acceptedAnswers: ["14"],
    compute: "10 + (1 - 7) / ((7 - 19) / (10 - 2))",
    explanation:
      "The slope is (7 − 19)/(10 − 2) = −1.5. From (10, 7), y must fall by 6 more, which takes 6/1.5 = 4 more units of x. Therefore, x = 14.",
  }),
  typed("019", "probability", "hard", {
    stem: "A jar holds only red marbles and blue marbles. If one marble is selected at random, the probability that it is red is 3/8. After 6 red marbles are added, the probability of selecting a red marble at random is 1/2. How many marbles were in the jar before the 6 were added?",
    acceptedAnswers: ["24"],
    compute: "(8 * 6) / (5 - 3)",
    explanation:
      "Let there be 3k red and 5k blue marbles at first. After the change, the numbers are equal: 3k + 6 = 5k, so k = 3. The jar held 8(3) = 24 marbles.",
  }),
  typed("020", "probability", "medium", {
    stem: "The table shows how 120 students in two grades get to school. If one of the students who do not take the bus is selected at random, what is the probability that the student is in grade 9?",
    table: {
      title: "How students get to school",
      columns: ["Grade", "Bus", "Walk", "Car"],
      rows: [
        ["9", "30", "18", "12"],
        ["10", "42", "10", "8"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["5/8", ".625", "0.625"],
    compute: "R(18 + 12, 18 + 12 + 10 + 8)",
    explanation:
      "The students who do not take the bus are those who walk or come by car: 18 + 12 + 10 + 8 = 48. Of these, 30 are in grade 9, and 30/48 = 5/8.",
  }),
  typed("021", "inference", "hard", {
    stem: "Researchers caught 48 squirrels in a park, put a tag on each one, and let them go. A week later, they took a random sample of 150 squirrels in the park and found that 30 of them had tags. Based on the sample, what is the best estimate of the total number of squirrels in the park?",
    acceptedAnswers: ["240"],
    compute: "(48 * 150) / 30",
    explanation:
      "In the sample, 30/150 = 20% of the squirrels had tags. If 48 tagged squirrels are about 20% of the total, the total is about 48/0.2 = 240.",
  }),
  typed("022", "inference", "medium", {
    stem: "Based on a random sample, researchers report that the percentage of all adults in a state who own a kayak is plausibly between 6.5% and 11.5%. The lower and upper values were found by subtracting the margin of error from an estimate and adding it to the same estimate. What is the margin of error, in percentage points?",
    acceptedAnswers: ["2.5", "5/2"],
    compute: "R(115 - 65, 20)",
    explanation:
      "The range is 5 percentage points wide, and the margin of error is counted twice, once on each side. Half of 5 is 2.5.",
  }),
  typed("023", "inference", "hard", {
    stem: "A town has 2,000 households in its north district and 6,000 in its south district. In a random sample of 80 north households, 20 support a new road. In a random sample of 120 south households, 90 support it. Based on the two samples, what is the best estimate of the number of households in the town that support the road?",
    acceptedAnswers: ["5000"],
    compute: "2000 * 20 / 80 + 6000 * 90 / 120",
    explanation:
      "Estimate each district by itself: 20/80 of 2,000 is 500, and 90/120 of 6,000 is 4,500. The total is 5,000. Adding the samples first would be wrong, because the districts were not sampled at the same rate.",
  }),
  choice("024", "statistical-claims", "medium", {
    stem: "At a concert attended by 4,000 people, a researcher selected 300 of those attending at random. Of the 300, 62% said that the tickets cost too much. Which is the largest group to which this result can be applied?",
    options: [
      [
        "The 300 people who were selected",
        "The sample was random, so the result can be applied to a larger group.",
      ],
      ["All 4,000 people who attended the concert", null],
      [
        "All people who go to concerts",
        "People at other concerts had no chance to be selected.",
      ],
      [
        "All people who live in the city where the concert took place",
        "Most of them did not attend and had no chance to be selected.",
      ],
    ],
    near: "C",
    // r: everyone in the group could have been selected. g: the size order of the group.
    verification: {
      kind: "predicate",
      variables: ["r", "g"],
      condition: "r === 1 && g === 2",
      choicePoints: { A: [1, 1], B: [1, 2], C: [0, 3], D: [0, 4] },
    },
    explanation:
      "The sample was chosen at random from the people at this concert, so the result applies to all of them and to no one else.",
  }),
  choice("025", "statistical-claims", "hard", {
    stem: "In a random sample of 800 of a city’s cyclists, those who wore bright jackets reported fewer accidents than those who did not. Which change to the study would best allow researchers to determine whether bright jackets cause cyclists to have fewer accidents?",
    options: [
      [
        "Selecting 1,600 cyclists at random in place of 800",
        "A larger sample is more precise, but cyclists would still choose their own jackets.",
      ],
      [
        "Selecting cyclists at random from several cities",
        "This widens the group that the result applies to, but it does not show a cause.",
      ],
      ["Assigning the cyclists at random to wear bright jackets or not", null],
      [
        "Asking only cyclists who have had an accident",
        "This removes the comparison that the study needs.",
      ],
    ],
    near: "A",
    // a: random assignment to the two groups.
    verification: {
      kind: "predicate",
      variables: ["a"],
      condition: "a === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "Cyclists who choose bright jackets may also be more careful. Random assignment makes the two groups alike in other ways, so a difference can be linked to the jackets.",
  }),

  // ---------- Advanced math ----------
  typed("026", "equivalent-expressions", "medium", {
    stem: "For x > 0, the expression √x / ∛x is equivalent to ⁿ√x, where n is a constant. What is the value of n?",
    acceptedAnswers: ["6"],
    compute: "6 / (3 - 2)",
    explanation:
      "A square root is a power of 1/2, and a cube root is a power of 1/3. To divide, subtract the exponents: 1/2 − 1/3 = 1/6. Therefore, the expression is the sixth root of x, and n = 6.",
  }),
  typed("027", "equivalent-expressions", "hard", {
    stem: "The expression 2x + 5 is a factor of 6x² + kx − 10, where k is a constant. What is the value of k?",
    acceptedAnswers: ["11"],
    compute: "2 * (-10 / 5) + 5 * (6 / 2)",
    explanation:
      "The other factor must start with 3x and end with −2, because 2x(3x) = 6x² and 5(−2) = −10. The product (2x + 5)(3x − 2) is 6x² + 11x − 10.",
  }),
  choice("028", "equivalent-expressions", "medium", {
    stem: "Which of the following is a factor of 2x² − 7x − 15?",
    options: [
      ["x + 5", "The factor is x − 5."],
      ["2x − 3", "The factor is 2x + 3."],
      ["x − 3", "When x = 3, the expression is 18 − 21 − 15, which is not 0."],
      ["2x + 3", null],
    ],
    near: "B",
    // r is the value of x that makes the choice equal 0.
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "2 * r * r - 7 * r - 15 === 0",
      choicePoints: { A: [-5], B: [1.5], C: [3], D: [-1.5] },
    },
    explanation: "The expression factors as (2x + 3)(x − 5): 2x² − 10x + 3x − 15.",
  }),
  typed("029", "nonlinear-equations", "medium", {
    stem: "What is the least value of x that satisfies the equation |3x − 12| + 5 = 26?",
    acceptedAnswers: ["-3"],
    compute: "(12 - (26 - 5)) / 3",
    explanation:
      "Subtract 5 first: |3x − 12| = 21. Then 3x − 12 is 21 or −21, so x is 11 or −3. The lesser value is −3.",
  }),
  typed("030", "nonlinear-equations", "hard", {
    stem: "x²/(x − 4) = 16/(x − 4)\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["-4"],
    compute: "-Math.sqrt(16)",
    explanation:
      "Multiplying by x − 4 gives x² = 16, so x is 4 or −4. However, x = 4 makes the denominators 0, so the only solution is −4.",
  }),
  typed("031", "nonlinear-equations", "medium", {
    stem: "y = x² + 2\ny = 6x − 6\n\nThe graphs of the equations in the given system intersect at two points in the xy-plane. What is the greater of the y-coordinates of the two points?",
    acceptedAnswers: ["18"],
    compute: "6 * 4 - 6",
    explanation:
      "Set the right sides equal: x² − 6x + 8 = 0, so x = 2 or x = 4. The y-coordinates are 6 and 18.",
  }),
  typed("032", "nonlinear-functions", "hard", {
    stem: "The function f is defined by f(x) = 3x² + bx + c, where b and c are constants. If f(−2) = f(8), what is the value of b?",
    acceptedAnswers: ["-18"],
    compute: "-2 * 3 * (-2 + 8) / 2",
    explanation:
      "Two points of a parabola with the same height are equally far from its axis, so the axis is at x = (−2 + 8)/2 = 3. It is also at x = −b/6. Therefore, b = −18.",
  }),
  typed("033", "nonlinear-functions", "medium", {
    stem: "The function f is defined by f(x) = 2ˣ. If f(a) = 5, where a is a constant, what is the value of f(a + 3)?",
    acceptedAnswers: ["40"],
    compute: "5 * 2 ** 3",
    explanation:
      "Adding 3 to the exponent multiplies the value by 2³ = 8. Therefore, f(a + 3) = 8 · f(a) = 40.",
  }),
  choice("034", "nonlinear-functions", "medium", {
    stem: "The graph of the exponential function f is shown. Which equation defines f?",
    figure: {
      type: "plot",
      alt: "An exponential curve that falls from left to right and passes through (−1, 6), (0, 3), and (1, 1.5). The point (0, 3) is marked.",
      x: axis(-2, 6, 1, "x"),
      y: axis(0, 8, 1, "y"),
      curves: [{ expression: "3 * 0.5 ** x", from: -1.4, to: 6 }],
      points: [
        [0, 3],
        [-1, 6],
      ],
    },
    options: [
      ["f(x) = 3(1/2)ˣ", null],
      ["f(x) = 3(2)ˣ", "This graph would rise from left to right."],
      ["f(x) = (1/2)(3)ˣ", "This graph would cross the y-axis at 1/2 and would rise."],
      ["f(x) = 6(1/2)ˣ", "This graph would cross the y-axis at 6."],
    ],
    near: "B",
    // The values at x = 0 and at x = −1.
    verification: {
      kind: "predicate",
      variables: ["p", "q"],
      condition: "p === 3 && q === 6",
      choicePoints: { A: [3, 6], B: [3, 1.5], C: [0.5, 1 / 6], D: [6, 12] },
    },
    explanation:
      "The graph crosses the y-axis at 3, so f(0) = 3. From x = −1 to x = 0, the value falls from 6 to 3, so each step to the right multiplies it by 1/2.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("035", "area-volume", "hard", {
    stem: "A rectangle has a perimeter of 46 inches, and each of its diagonals has a length of 17 inches. What is the area of the rectangle, in square inches?",
    acceptedAnswers: ["120"],
    compute: "((46 / 2) ** 2 - 17 ** 2) / 2",
    explanation:
      "Let the sides be a and b. Then a + b = 23 and a² + b² = 289. Since (a + b)² = a² + b² + 2ab, 529 = 289 + 2ab, so ab = 120.",
  }),
  typed("036", "area-volume", "medium", {
    stem: "A sphere and a right circular cylinder have the same volume. Each has a radius of 3 centimeters. What is the height of the cylinder, in centimeters?",
    acceptedAnswers: ["4"],
    compute: "4 * 3 / 3",
    explanation:
      "The sphere’s volume is (4/3)π(3)³ = 36π. The cylinder’s is π(3)²h = 9πh. Setting them equal gives h = 4.",
  }),
  typed("037", "lines-angles-triangles", "medium", {
    stem: "In quadrilateral ABCD, side AB is parallel to side DC. The measure of angle A is (5x)°, and the measure of angle D is (4x)°. What is the value of x?",
    figure: {
      type: "shapes",
      alt: "Quadrilateral ABCD with A at the lower left, B at the lower right, C at the upper right, and D at the upper left. Sides AB and DC are parallel. The angle at A is labeled (5x)°, and the angle at D is labeled (4x)°.",
      width: 12,
      height: 7,
      polygons: [
        {
          points: [
            [2.6, 1],
            [11, 1],
            [9.4, 6],
            [1.7, 6],
          ],
        },
      ],
      labels: [
        { at: [2.2, 0.5], text: "A" },
        { at: [11.4, 0.5], text: "B" },
        { at: [9.8, 6.5], text: "C" },
        { at: [1.3, 6.5], text: "D" },
        { at: [3.8, 1.7], text: "(5x)°" },
        { at: [3, 5.3], text: "(4x)°" },
      ],
    },
    acceptedAnswers: ["20"],
    compute: "180 / (5 + 4)",
    explanation:
      "Side AD crosses two parallel sides, so angles A and D are same-side interior angles and add to 180°. Then 9x = 180, and x = 20.",
  }),
  typed("038", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, point D lies on side AB, and point E lies on side AC. The measure of angle ADE is equal to the measure of angle C. If AD = 6, AE = 8, and AC = 15, what is the length of side AB?",
    figure: {
      type: "shapes",
      alt: "Triangle ABC with A at the top, B at the lower left, and C at the lower right. Point D is on side AB, and point E is on side AC. Segment DE joins them and is not parallel to BC. Angle ADE and angle C have the same mark.",
      width: 15,
      height: 10,
      polygons: [
        {
          points: [
            [10, 9],
            [1.06, 1],
            [14.1, 1],
          ],
        },
      ],
      segments: [{ from: [7.32, 6.6], to: [12.2, 4.73] }],
      labels: [
        { at: [10, 9.5], text: "A" },
        { at: [0.6, 0.5], text: "B" },
        { at: [14.5, 0.5], text: "C" },
        { at: [6.8, 7], text: "D" },
        { at: [12.8, 5], text: "E" },
        { at: [8.3, 8.2], text: "6" },
        { at: [11.7, 7.2], text: "8" },
      ],
    },
    acceptedAnswers: ["20"],
    compute: "8 * 15 / 6",
    explanation:
      "Triangles ADE and ACB share angle A, and angle ADE equals angle C, so they are similar. Side AD matches AC, and AE matches AB. Therefore, 6/15 = 8/AB, and AB = 20.",
  }),
  typed("039", "right-triangles-trig", "hard", {
    stem: "In right triangle ABC, angle C is the right angle, the length of AB is 26, and sin A = 5/13. What is the area of triangle ABC?",
    acceptedAnswers: ["120"],
    compute: "(26 * 5 / 13) * Math.sqrt(26 ** 2 - (26 * 5 / 13) ** 2) / 2",
    explanation:
      "The side across from A is BC = 26(5/13) = 10. Then AC = √(26² − 10²) = 24. The area is (1/2)(10)(24) = 120.",
  }),
  choice("040", "right-triangles-trig", "medium", {
    stem: "Triangle PQR is shown in the xy-plane. What is the value of sin P?",
    figure: {
      type: "plot",
      alt: "Right triangle PQR in the xy-plane, with P at (1, 2), Q at (9, 2), and R at (9, 8). The right angle is at Q.",
      x: axis(0, 10, 1, "x"),
      y: axis(0, 9, 1, "y"),
      points: [
        [1, 2],
        [9, 2],
        [9, 8],
      ],
      labels: [
        { at: [0.5, 1.6], text: "P" },
        { at: [9.4, 1.6], text: "Q" },
        { at: [9.4, 8.3], text: "R" },
      ],
      lines: [
        {
          points: [
            [1, 2],
            [9, 2],
            [9, 8],
            [1, 2],
          ],
        },
      ],
    },
    options: [
      ["3/4", "This is tan P, 6/8."],
      ["4/5", "This is cos P, 8/10."],
      ["3/5", null],
      ["5/3", "This is inverted, and a sine is never greater than 1."],
    ],
    near: "B",
    values: ["R(6, 10)", ["R(3, 4)", "R(4, 5)", "R(3, 5)", "R(5, 3)"]],
    explanation:
      "PQ = 9 − 1 = 8, QR = 8 − 2 = 6, and PR = √(64 + 36) = 10. The side across from P is QR, so sin P = 6/10 = 3/5.",
  }),
  typed("041", "circles", "medium", {
    stem: "A chord of a circle has a length of 24. The radius of the circle is 13. What is the shortest distance from the center of the circle to the chord?",
    acceptedAnswers: ["5"],
    compute: "Math.sqrt(13 ** 2 - (24 / 2) ** 2)",
    explanation:
      "The shortest segment from the center meets the chord at a right angle and cuts it in half. This makes a right triangle with a leg of 12 and a hypotenuse of 13, so the other leg is 5.",
  }),
  typed("042", "circles", "hard", {
    stem: "x² + y² − 12x + 4y + c = 0\n\nIn the given equation, c is a constant. The graph of the equation in the xy-plane is a circle with a radius of 5. What is the value of c?",
    acceptedAnswers: ["15"],
    compute: "6 ** 2 + 2 ** 2 - 5 ** 2",
    explanation:
      "Completing the squares gives (x − 6)² + (y + 2)² = 36 + 4 − c. This must equal 25, so c = 40 − 25 = 15.",
  }),
];
