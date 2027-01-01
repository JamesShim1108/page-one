// Eighteenth math set. It adds to the skills with the fewest questions, mostly at
// medium and hard levels. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s18");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Geometry and trigonometry ----------
  choice("001", "lines-angles-triangles", "medium", {
    stem: "Two parallel lines are crossed by a third line. Two angles between the parallel lines, on the same side of the third line, measure (3x + 14)° and (2x + 26)°. What is the value of x?",
    options: [
      ["12", "This sets the two angles equal, but they total 180°."],
      ["28", null],
      ["98", "This is the measure of the first angle rather than x."],
      ["36", "This omits the 14 and the 26."],
    ],
    near: "A",
    values: ["(180 - 14 - 26) / 5", ["12", "28", "98", "36"]],
    explanation:
      "Two angles between parallel lines, on the same side of the third line, total 180°. Therefore, 5x + 40 = 180, and x = 28.",
  }),
  typed("002", "lines-angles-triangles", "medium", {
    stem: "In triangle ABC, the measure of angle A is 47°. Side BC is extended past C to point D, and angle ACD measures 121°. What is the measure, in degrees, of angle B?",
    acceptedAnswers: ["74"],
    compute: "121 - 47",
    explanation:
      "An exterior angle of a triangle equals the sum of the two angles that are not next to it. Therefore, 121 = 47 + B, and B = 74.",
  }),
  choice("003", "lines-angles-triangles", "hard", {
    stem: "Triangle PQR is similar to triangle STU, where P, Q, and R correspond to S, T, and U. PQ = 9, QR = 15, and TU = 40. If the perimeter of triangle PQR is 36, what is the perimeter of triangle STU?",
    options: [
      [
        "61",
        "This adds the difference between 40 and 15, but similar figures are related by multiplying.",
      ],
      ["160", "This uses 40 ÷ 9 as the scale, but TU corresponds to QR."],
      ["96", null],
      ["256", "This multiplies by the square of the scale, which is for areas."],
    ],
    near: "B",
    values: ["36 * 40 / 15", ["61", "160", "96", "256"]],
    explanation:
      "TU corresponds to QR, so the scale is 40/15 = 8/3. Every length grows by this scale, and so does the perimeter: 36(8/3) = 96.",
  }),
  typed("004", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, AB = AC. Point D is on side AC, and BD = BC. If angle A measures 40°, what is the measure, in degrees, of angle ABD?",
    acceptedAnswers: ["30"],
    compute: "70 - (180 - 2 * 70)",
    explanation:
      "Since AB = AC, angles B and C are equal: (180 − 40)/2 = 70. In triangle BCD, BD = BC, so angle BDC is also 70, and angle DBC is 40. Then angle ABD = 70 − 40 = 30.",
  }),
  choice("005", "right-triangles-trig", "medium", {
    stem: "In right triangle JKL, angle K is the right angle, JK = 20, and JL = 29. What is the value of tan J?",
    options: [
      ["20/21", "This is the side next to angle J over the side across from it."],
      ["21/29", "This is sin J."],
      ["20/29", "This is cos J."],
      ["21/20", null],
    ],
    near: "A",
    values: ["R(21, 20)", ["R(20, 21)", "R(21, 29)", "R(20, 29)", "R(21, 20)"]],
    explanation:
      "JL is the hypotenuse, so KL = √(29² − 20²) = √441 = 21. The tangent of J is the side across from J over the side next to it: 21/20.",
  }),
  typed("006", "right-triangles-trig", "medium", {
    stem: "If sin(4x + 10)° = cos(3x + 17)°, where both angles are acute, what is the value of x?",
    acceptedAnswers: ["9"],
    compute: "(90 - 27) / 7",
    explanation:
      "The sine of an angle equals the cosine of the angle that completes it to 90°. Therefore, 4x + 10 + 3x + 17 = 90, 7x = 63, and x = 9.",
  }),
  choice("007", "right-triangles-trig", "hard", {
    stem: "An equilateral triangle has a height of 12√3 inches. What is the perimeter, in inches, of the triangle?",
    options: [
      ["36", "This uses 12, which is half of a side, as the side."],
      ["36√3", "This multiplies the height by 3."],
      ["24", "This is the length of one side."],
      ["72", null],
    ],
    near: "C",
    values: ["3 * 24", ["36", "36 * ((3) ** 0.5)", "24", "72"]],
    explanation:
      "The height cuts the triangle into two 30-60-90 triangles. The height is √3 times half of a side, so half of a side is 12, and a side is 24. The perimeter is 72.",
  }),
  typed("008", "right-triangles-trig", "hard", {
    stem: "A 26-foot ladder leans against a wall with its foot 10 feet from the wall. The foot is then pulled out until it is 24 feet from the wall. How many feet does the top of the ladder move down the wall?",
    acceptedAnswers: ["14"],
    compute: "24 - 10",
    explanation:
      "At first, the top is √(26² − 10²) = 24 feet up. Later, it is √(26² − 24²) = 10 feet up. It has moved down 24 − 10 = 14 feet.",
  }),
  choice("009", "circles", "medium", {
    stem: "Which equation represents a circle in the xy-plane with its center at (−3, 5) and a radius of 7?",
    options: [
      ["(x + 3)² + (y − 5)² = 49", null],
      ["(x − 3)² + (y + 5)² = 49", "This circle has its center at (3, −5)."],
      ["(x + 3)² + (y − 5)² = 7", "The number on the right is the square of the radius."],
      ["(x + 3)² + (y − 5)² = 14", "This doubles the radius instead of squaring it."],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["h", "k", "s"],
      condition: "h === -3 && k === 5 && s === 49",
      choicePoints: { A: [-3, 5, 49], B: [3, -5, 49], C: [-3, 5, 7], D: [-3, 5, 14] },
    },
    explanation:
      "The equation is (x − h)² + (y − k)² = r². With h = −3, k = 5, and r = 7, it is (x + 3)² + (y − 5)² = 49.",
  }),
  typed("010", "circles", "hard", {
    stem: "The equation x² + y² − 10x + 6y = 47 represents a circle in the xy-plane. What is the radius of the circle?",
    acceptedAnswers: ["9"],
    compute: "((47 + 25 + 9) ** 0.5)",
    explanation:
      "Complete the square: (x² − 10x + 25) + (y² + 6y + 9) = 47 + 25 + 9, so (x − 5)² + (y + 3)² = 81. The radius is √81 = 9.",
  }),
  choice("011", "circles", "hard", {
    stem: "A sector of a circle has a central angle of 2π/3 radians and an area of 27π square centimeters. What is the radius, in centimeters, of the circle?",
    options: [
      ["81", "This is the square of the radius."],
      ["9√2", "This treats the sector as one sixth of the circle."],
      ["9", null],
      ["18", "This is the diameter."],
    ],
    near: "D",
    values: ["((27 * 3) ** 0.5)", ["81", "9 * ((2) ** 0.5)", "9", "18"]],
    explanation:
      "2π/3 is one third of 2π, so the sector is one third of the circle. The entire area is 81π = πr², and r = 9.",
  }),
  typed("012", "area-volume", "medium", {
    stem: "A rectangular box has a square base with sides of 8 inches and a volume of 1,472 cubic inches. What is the height, in inches, of the box?",
    acceptedAnswers: ["23"],
    compute: "1472 / 64",
    explanation:
      "The area of the base is 8² = 64 square inches. The height is 1,472/64 = 23 inches.",
  }),
  choice("013", "area-volume", "hard", {
    stem: "The radius of a cylinder is increased by 20%, and its height is decreased by 20%. What is the percent change in the volume of the cylinder?",
    options: [
      ["It does not change.", "The radius is squared, so the two changes do not cancel."],
      [
        "It decreases by 4%.",
        "This multiplies 1.2 by 0.8 and does not square the radius.",
      ],
      ["It increases by 44%.", "This counts only the change in the radius."],
      ["It increases by 15.2%.", null],
    ],
    near: "B",
    values: ["(1.2 * 1.2 * 0.8 - 1) * 100", ["0", "-4", "44", "15.2"]],
    explanation:
      "The volume is πr²h. The new volume is (1.2)²(0.8) = 1.152 times the old one, which is an increase of 15.2%.",
  }),
  typed("014", "area-volume", "hard", {
    stem: "Two similar cones have heights of 6 centimeters and 15 centimeters. The volume of the smaller cone is 32 cubic centimeters. What is the volume, in cubic centimeters, of the larger cone?",
    acceptedAnswers: ["500"],
    compute: "32 * (15 / 6) ** 3",
    explanation:
      "The scale from small to large is 15/6 = 5/2. Volumes grow by the cube of the scale: (5/2)³ = 125/8. Therefore, the volume is 32(125/8) = 500.",
  }),

  // ---------- Problem solving and data analysis ----------
  choice("015", "percentages", "medium", {
    stem: "The number of members in a club rose by 25% in the first year and then fell by 20% in the second year. How does the number of members after two years compare with the number at the start?",
    options: [
      [
        "It is 5% higher.",
        "The two percentages are taken from different numbers, so they cannot be added.",
      ],
      ["It is the same.", null],
      ["It is 5% lower.", "This subtracts 25 from 20."],
      ["It is 45% higher.", "This adds both changes as if both were increases."],
    ],
    near: "A",
    values: ["(1.25 * 0.8 - 1) * 100", ["5", "0", "-5", "45"]],
    explanation:
      "Multiply the two factors: 1.25 × 0.80 = 1.00. The number is back where it started.",
  }),
  typed("016", "percentages", "hard", {
    stem: "The number a is 60% greater than the number b. The number b is 75% less than the number c. If c = 340, what is the value of a?",
    acceptedAnswers: ["136"],
    compute: "340 * 0.25 * 1.6",
    explanation:
      "Being 75% less than 340 leaves 25% of it: b = 85. Being 60% greater than 85 gives 1.6(85) = 136.",
  }),
  choice("017", "percentages", "hard", {
    stem: "A solution of 40 liters is 15% salt by volume. How many liters of water must evaporate for the solution to be 24% salt?",
    options: [
      ["9", "This is the difference between the two percentages."],
      ["25", "This is the volume that is left."],
      ["15", null],
      ["3.6", "This is 9% of 40."],
    ],
    near: "B",
    values: ["40 - 40 * 0.15 / 0.24", ["9", "25", "15", "3.6"]],
    explanation:
      "The salt remains at 0.15(40) = 6 liters. If this is 24% of the new volume, the new volume is 6/0.24 = 25 liters. Therefore, 40 − 25 = 15 liters evaporate.",
  }),
  typed("018", "ratios-rates", "medium", {
    stem: "The ratio of red tiles to blue tiles in a floor is 4 to 7. There are 81 more blue tiles than red tiles. How many red tiles are there?",
    acceptedAnswers: ["108"],
    compute: "81 / 3 * 4",
    explanation:
      "The difference is 7 − 4 = 3 parts, and 3 parts make 81 tiles. Therefore, one part is 27 tiles, and the red tiles number 4(27) = 108.",
  }),
  choice("019", "ratios-rates", "hard", {
    stem: "Pump A fills a tank in 6 hours. Pump B fills the same tank in 10 hours. How long, in hours, does it take both pumps working together to fill the tank?",
    options: [
      [
        "8",
        "This is the mean of the two times, but two pumps are faster than either one.",
      ],
      ["16", "This adds the two times."],
      ["4", "This is the difference between the two times."],
      ["3.75", null],
    ],
    near: "C",
    values: ["1 / (1 / 6 + 1 / 10)", ["8", "16", "4", "3.75"]],
    explanation:
      "In one hour, the pumps fill 1/6 + 1/10 = 16/60 = 4/15 of the tank. The entire tank takes 15/4 = 3.75 hours.",
  }),
  typed("020", "ratios-rates", "hard", {
    stem: "On a map, 3 centimeters represent 45 kilometers. A park on the map has an area of 4 square centimeters. What is the actual area, in square kilometers, of the park?",
    acceptedAnswers: ["900"],
    compute: "4 * 15 * 15",
    explanation:
      "One centimeter stands for 15 kilometers, so one square centimeter stands for 15 × 15 = 225 square kilometers. The park has an area of 4(225) = 900.",
  }),
  choice("021", "two-variable-data", "medium", {
    stem: "The line of best fit for data on the age x, in years, and the value y, in dollars, of a kind of tractor is y = −2,400x + 38,000. What is the best interpretation of −2,400 in this context?",
    options: [
      ["A new tractor is worth $2,400.", "The value at age 0 is 38,000."],
      ["The value falls by about $2,400 each year.", null],
      [
        "A tractor loses all of its value after 2,400 years.",
        "This treats the slope as a time.",
      ],
      [
        "The value falls by about $2,400 over the life of a tractor.",
        "The slope is the change for each year rather than for the entire life.",
      ],
    ],
    near: "D",
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [0], B: [1], C: [0], D: [0] },
    },
    explanation:
      "The slope is the change in y when x increases by 1. Here, it is the change in the value, in dollars, for each additional year.",
  }),
  typed("022", "two-variable-data", "medium", {
    stem: "The line of best fit for a scatterplot is ŷ = 4.5x + 12. One of the data points is (8, 53). How much greater is the actual y-value of this point than the y-value that the line predicts?",
    acceptedAnswers: ["5"],
    compute: "53 - (4.5 * 8 + 12)",
    explanation:
      "The line predicts 4.5(8) + 12 = 48. The actual value is 53, which is 5 greater.",
  }),
  choice("023", "two-variable-data", "hard", {
    stem: "The table shows the mass, in grams, of a sample at four times.\n\nWhich type of model best fits the data?",
    table: {
      title: "Mass of a sample",
      data: "illustrative",
      columns: ["Time (hours)", "Mass (grams)"],
      rows: [
        ["0", "800"],
        ["1", "600"],
        ["2", "450"],
        ["3", "337.5"],
      ],
    },
    options: [
      [
        "Linear, because the mass falls by the same amount each hour",
        "It falls by 200, then 150, and then 112.5.",
      ],
      [
        "Exponential growth, because the changes are getting smaller",
        "The mass is falling rather than growing.",
      ],
      ["Exponential decay, because each mass is 75% of the one before", null],
      [
        "Linear, because the mass falls every hour",
        "A linear model needs equal changes rather than just changes in one direction.",
      ],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "Math.abs(r - 0.75) < 0.001",
      choicePoints: { A: [0], B: [1.25], C: [0.75], D: [0] },
    },
    explanation:
      "600/800, 450/600, and 337.5/450 are all 0.75. When each value is the one before times the same factor, and the factor is less than 1, the model is exponential decay.",
  }),
  typed("024", "one-variable-data", "medium", {
    stem: "The mean of five numbers is 18. When a sixth number is added, the mean becomes 20. What is the sixth number?",
    acceptedAnswers: ["30"],
    compute: "6 * 20 - 5 * 18",
    explanation:
      "The five numbers total 5(18) = 90. The six numbers total 6(20) = 120. The sixth number is 120 − 90 = 30.",
  }),
  choice("025", "one-variable-data", "hard", {
    stem: "Data set X has 25 values, all from 40 to 60. Data set Y has the same 25 values and one more value, 210. Which statement about the two data sets must be true?",
    options: [
      ["The mean and the range of Y are both greater than those of X.", null],
      [
        "The median of Y is more than twice the median of X.",
        "The median moves by at most half of the distance to the next value, so it remains from 40 to 60.",
      ],
      [
        "The range of Y is less than 150.",
        "The largest value is 210 and the smallest is at most 60, so the range is at least 150.",
      ],
      [
        "The mean of Y is the same as the mean of X.",
        "A value far above all of the others pulls the mean up.",
      ],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [1], B: [0], C: [0], D: [0] },
    },
    explanation:
      "210 is far above every other value, so it raises the mean. The range of X is at most 20, and the range of Y is at least 150.",
  }),
  typed("026", "probability", "medium", {
    stem: "The table shows how 200 students get to school, by grade.\n\nIf one of the students who take the bus is chosen at random, what is the probability that the student is in grade 11?",
    table: {
      title: "How 200 students get to school",
      data: "illustrative",
      columns: ["Grade", "Bus", "Car", "Walk", "Total"],
      rows: [
        ["11", "48", "32", "20", "100"],
        ["12", "32", "56", "12", "100"],
        ["Total", "80", "88", "32", "200"],
      ],
    },
    acceptedAnswers: ["3/5", ".6", "0.6"],
    compute: "R(48, 80)",
    explanation:
      "Only the 80 students who take the bus count. Of these, 48 are in grade 11, so the probability is 48/80 = 3/5.",
  }),
  choice("027", "probability", "hard", {
    stem: "A bag holds only green, white, and black marbles. The probability of choosing a green marble at random is 2/5, and the probability of choosing a white one is 1/4. There are 21 black marbles. How many marbles are in the bag?",
    options: [
      ["35", "This is the percent of the marbles that are black."],
      ["60", null],
      ["24", "This is the number of green marbles."],
      ["84", "This treats the black marbles as one quarter of the total."],
    ],
    near: "D",
    values: ["21 / (1 - 0.4 - 0.25)", ["35", "60", "24", "84"]],
    explanation:
      "The probability of black is 1 − 2/5 − 1/4 = 7/20. If 7/20 of the total is 21, the total is 21(20/7) = 60.",
  }),
  typed("028", "inference", "medium", {
    stem: "In a random sample of 250 voters in a town, 95 said that they would vote for a new library. The town has 12,000 voters. Based on the sample, how many of the voters in the town would be expected to vote for the library?",
    acceptedAnswers: ["4560"],
    compute: "12000 * 95 / 250",
    explanation:
      "In the sample, 95/250 = 0.38 would vote for the library. 38% of 12,000 is 4,560.",
  }),
  choice("029", "inference", "medium", {
    stem: "A random sample of 400 light bulbs from a factory had a mean life of 1,210 hours, with a margin of error of 35 hours. Which is the best interpretation?",
    options: [
      [
        "Every bulb from the factory lasts from 1,175 to 1,245 hours.",
        "The margin of error concerns the mean rather than each bulb.",
      ],
      [
        "The 400 bulbs in the sample lasted from 1,175 to 1,245 hours.",
        "Single bulbs in the sample may have lasted for much less or much more.",
      ],
      [
        "The mean life of all of the factory’s bulbs is probably from 1,175 to 1,245 hours.",
        null,
      ],
      [
        "The mean life of all of the factory’s bulbs is exactly 1,210 hours.",
        "This is an estimate from a sample.",
      ],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "A margin of error gives a likely range for the mean of the entire population: 1,210 − 35 to 1,210 + 35.",
  }),
  choice("030", "statistical-claims", "hard", {
    stem: "A researcher asked 500 adults, chosen at random from one state, how many cups of tea they drink and how many hours they sleep. Those who drank more tea slept more, on average. Which conclusion is best supported?",
    options: [
      [
        "Drinking tea causes adults in the state to sleep longer.",
        "Nobody was assigned to drink tea, so the study cannot show a cause.",
      ],
      [
        "Sleeping longer causes adults to drink more tea.",
        "The study cannot show a cause in either direction.",
      ],
      [
        "Adults in every state who drink more tea sleep more.",
        "The sample came from only one state.",
      ],
      ["In this state, drinking more tea is associated with sleeping more.", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [0], B: [0], C: [0], D: [1] },
    },
    explanation:
      "The random sample lets the researcher speak about adults in the state. Without random assignment, the study can show only that two things go together.",
  }),
  choice("031", "statistical-claims", "medium", {
    stem: "A gym wants to know what share of its 2,000 members would use a pool. Which method is most likely to give a good estimate?",
    options: [
      ["Ask 100 members chosen at random from the full list", null],
      [
        "Ask the first 100 members who arrive on a Monday morning",
        "Members who come at that time may not be like the others.",
      ],
      [
        "Ask 100 members of a swimming club that meets at the gym",
        "They are more likely than others to want a pool.",
      ],
      [
        "Put a survey on the wall and count the 100 people who fill it in",
        "People who choose to answer may feel more strongly than the rest.",
      ],
    ],
    near: "D",
    verification: {
      kind: "predicate",
      variables: ["t"],
      condition: "t === 1",
      choicePoints: { A: [1], B: [0], C: [0], D: [0] },
    },
    explanation:
      "When each member has the same chance of being chosen, the sample is likely to look like the entire membership.",
  }),

  // ---------- Algebra ----------
  typed("032", "linear-equations-two", "medium", {
    stem: "Line m passes through the points (−2, 11) and (4, −7). What is the y-coordinate of the point on line m where x = 10?",
    acceptedAnswers: ["-25"],
    compute: "-7 + (-7 - 11) / 6 * 6",
    explanation:
      "The slope is (−7 − 11)/(4 − (−2)) = −3. From x = 4 to x = 10 is 6 steps, so y changes by −18: −7 − 18 = −25.",
  }),
  choice("033", "linear-equations-two", "hard", {
    stem: "In the xy-plane, the graph of ax + 4y = 24, where a is a constant, passes through the point (6, −3). What is the x-intercept of the graph?",
    options: [
      ["(6, 0)", "This is the value of a rather than the x-intercept."],
      ["(0, 6)", "This is the y-intercept."],
      ["(4, 0)", null],
      ["(−3, 0)", "This uses the y-coordinate of the given point."],
    ],
    near: "A",
    values: ["24 / 6", ["6", "0", "4", "-3"]],
    explanation:
      "Put in (6, −3): 6a − 12 = 24, so a = 6. The equation is 6x + 4y = 24. When y = 0, x = 4.",
  }),
  choice("034", "linear-inequalities", "medium", {
    stem: "A truck can carry at most 3,000 pounds. The driver weighs 180 pounds, and each crate weighs 65 pounds. Which inequality gives the possible numbers of crates, c, that the truck can carry with the driver?",
    options: [
      ["65c + 180 ≥ 3,000", "This says that the load is at least 3,000 pounds."],
      ["65c + 180 ≤ 3,000", null],
      [
        "65c ≤ 3,000 + 180",
        "The driver takes up some of the limit and does not add to it.",
      ],
      ["(65 + 180)c ≤ 3,000", "This counts the driver again for every crate."],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 1 && b === 0",
      choicePoints: { A: [0, 1], B: [1, 0], C: [1, 1], D: [0, 0] },
    },
    explanation:
      "The crates weigh 65c pounds, and the driver adds 180. The total can be 3,000 or less.",
  }),
  typed("035", "linear-inequalities", "hard", {
    stem: "What is the greatest integer x that satisfies both 5 − 2x > −17 and 3x + 4 ≤ 40?",
    acceptedAnswers: ["10"],
    compute: "10",
    explanation:
      "The first inequality gives −2x > −22, so x < 11. The second gives 3x ≤ 36, so x ≤ 12. Both are true only when x < 11, and the greatest such integer is 10.",
  }),
  choice("036", "linear-inequalities", "hard", {
    stem: "The point (4, k) is a solution of the system y > 2x − 5 and y ≤ −x + 12. Which list gives all of the possible integer values of k?",
    options: [
      ["3, 4, 5, 6, 7", "3 does not work, because y must be greater than 3."],
      ["4, 5, 6, 7", "8 also works, because y can be equal to 8."],
      [
        "3, 4, 5, 6, 7, 8",
        "3 does not work, because the first inequality does not allow equality.",
      ],
      ["4, 5, 6, 7, 8", null],
    ],
    near: "C",
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 4 && b === 8",
      choicePoints: { A: [3, 7], B: [4, 7], C: [3, 8], D: [4, 8] },
    },
    explanation:
      "When x = 4, the first inequality gives k > 3, and the second gives k ≤ 8. The integers are 4, 5, 6, 7, and 8.",
  }),
  typed("037", "linear-systems", "medium", {
    stem: "3x + 2y = 44\nx − 2y = 4\n\nThe solution to the given system of equations is (x, y). What is the value of y?",
    acceptedAnswers: ["4"],
    compute: "(48 / 4 - 4) / 2",
    explanation:
      "Add the two equations: 4x = 48, so x = 12. Then 12 − 2y = 4, and y = 4.",
  }),
  choice("038", "linear-systems", "hard", {
    stem: "6x − 9y = 21\nkx + 6y = −14\n\nIn the given system of equations, k is a constant. If the system has infinitely many solutions, what is the value of k?",
    options: [
      [
        "4",
        "This omits the sign, since the first equation is multiplied by a negative number.",
      ],
      ["−9", "This divides where it should multiply."],
      ["−6", "The coefficients of x are not simply opposites."],
      ["−4", null],
    ],
    near: "A",
    values: ["6 * (-2 / 3)", ["4", "-9", "-6", "-4"]],
    explanation:
      "The second equation must be a multiple of the first. −9 times −2/3 is 6, and 21 times −2/3 is −14. Therefore, k = 6(−2/3) = −4.",
  }),
  typed("039", "linear-systems", "hard", {
    stem: "A theater sold 420 tickets for a total of $5,040. Adult tickets cost $15, and student tickets cost $9. How many adult tickets were sold?",
    acceptedAnswers: ["210"],
    compute: "(5040 - 9 * 420) / 6",
    explanation:
      "If every ticket had been a student ticket, the total would be 9(420) = $3,780. The other $1,260 comes from adult tickets at $6 more each: 1,260/6 = 210.",
  }),
  typed("040", "linear-equations-one", "hard", {
    stem: "If (2x + 7)/3 − (x − 4)/2 = 6, what is the value of x?",
    acceptedAnswers: ["10"],
    compute: "36 - 14 - 12",
    explanation:
      "Multiply everything by 6: 2(2x + 7) − 3(x − 4) = 36. Then 4x + 14 − 3x + 12 = 36, so x + 26 = 36 and x = 10.",
  }),
];
