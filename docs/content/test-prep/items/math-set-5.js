// Fifth math set, written for the skills with the fewest questions: linear functions,
// systems, one-variable equations, percentages, rates, triangles, and solids.
// Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s5");

export const items = [
  // ---------- Linear functions ----------
  typed("001", "linear-functions", "medium", {
    stem: "The table shows the depth of water in a pool at several times after a drain was opened. The relationship between time and depth is linear. What was the depth, in inches, when the drain was opened?",
    table: {
      title: "Depth of water in a pool",
      columns: ["Time (hours)", "Depth (inches)"],
      rows: [
        ["1", "52"],
        ["3", "40"],
        ["6", "22"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["58"],
    compute: "52 - (40 - 52) / (3 - 1)",
    explanation:
      "From 1 hour to 3 hours the depth falls 12 inches, or 6 inches per hour. One hour before the first reading, the depth was 52 + 6 = 58 inches.",
  }),
  choice("002", "linear-functions", "hard", {
    stem: "The function g(t) = 900 − 7.5t gives the number of gallons of water in a tank t minutes after a valve is opened. What is the best interpretation of the t-intercept of the graph of y = g(t) in the ty-plane?",
    options: [
      [
        "The tank holds 900 gallons when the valve is opened.",
        "This is the y-intercept, where t = 0.",
      ],
      ["The tank is empty 120 minutes after the valve is opened.", null],
      [
        "The tank loses 120 gallons of water each minute.",
        "The tank loses 7.5 gallons each minute, and the t-intercept is a time.",
      ],
      [
        "The tank holds 120 gallons 900 minutes after the valve is opened.",
        "At the t-intercept the amount of water is 0 gallons.",
      ],
    ],
    near: "A",
    explanation:
      "At the t-intercept, g(t) = 0. Solving 900 − 7.5t = 0 gives t = 120, so the tank is empty after 120 minutes.",
    verification: {
      kind: "predicate",
      variables: ["t", "y"],
      condition: "y === 0 && 900 - 7.5 * t === y",
      choicePoints: { A: [0, 900], B: [120, 0], C: [1, -120], D: [900, 120] },
    },
  }),
  choice("003", "linear-functions", "hard", {
    stem: "The graph of y = f(x) + 5 in the xy-plane is a line that passes through the points (0, 2) and (4, 10). Which equation defines the function f?",
    options: [
      [
        "f(x) = 2x + 2",
        "This is the line that is described, which equals f(x) + 5 rather than f(x).",
      ],
      ["f(x) = 2x + 7", "This adds 5 to the line, but f(x) is 5 less than the line."],
      ["f(x) = 2x − 3", null],
      ["f(x) = 2x − 5", "This subtracts 5 but omits the y-intercept, 2."],
    ],
    near: "A",
    explanation:
      "The line has slope (10 − 2)/(4 − 0) = 2 and y-intercept 2, so f(x) + 5 = 2x + 2. Subtracting 5 gives f(x) = 2x − 3.",
    verification: {
      kind: "expression",
      variables: ["x"],
      compute: "(10 - 2) / 4 * x + 2 - 5",
      choiceExpressions: {
        A: "2 * x + 2",
        B: "2 * x + 7",
        C: "2 * x - 3",
        D: "2 * x - 5",
      },
    },
  }),
  choice("004", "linear-functions", "easy", {
    stem: "The function f is defined by f(x) = 7x − 12. For what value of x does f(x) = 30?",
    options: [
      ["6", null],
      ["18/7", "This subtracts 12 from 30, but undoing the subtraction means adding 12."],
      ["42", "This is 30 + 12, which still has to be divided by 7."],
      ["198", "This is f(30), which puts 30 in for x."],
    ],
    near: "D",
    values: ["(30 + 12) / 7", ["6", "18 / 7", "42", "198"]],
    explanation: "Set 7x − 12 equal to 30. Then 7x = 42, so x = 6.",
  }),

  // ---------- Systems of linear equations ----------
  choice("005", "linear-systems", "medium", {
    stem: "y = 4x\n\n3x + 2y = 44\n\nThe solution to the given system of equations is (x, y). What is the value of y?",
    options: [
      ["4", "This is the value of x, but the question asks for y."],
      ["8", "This treats 2y as 2x and solves 3x + 2x = 40."],
      ["11", "This divides 44 by 4 and omits the 3x term."],
      ["16", null],
    ],
    near: "A",
    values: ["4 * (44 / (3 + 2 * 4))", ["4", "8", "11", "16"]],
    explanation:
      "Substitute 4x for y: 3x + 8x = 44, so 11x = 44 and x = 4. Then y = 4(4) = 16.",
  }),
  typed("006", "linear-systems", "hard", {
    stem: "7x + 5y = 59\n\n5x + 7y = 61\n\nThe solution to the given system of equations is (x, y). What is the value of x + y?",
    acceptedAnswers: ["10"],
    compute: "(59 + 61) / (7 + 5)",
    explanation:
      "Add the equations: 12x + 12y = 120. Dividing by 12 gives x + y = 10, with no need to find x or y alone.",
  }),
  choice("007", "linear-systems", "medium", {
    stem: "A caterer prepared 26 trays of food for a total of 285 people. Each small tray serves 8 people, and each large tray serves 15 people. Which system of equations represents this situation, where s is the number of small trays and l is the number of large trays?",
    options: [
      [
        "s + l = 285; 8s + 15l = 26",
        "The totals are switched, because there are 26 trays and 285 people.",
      ],
      ["s + l = 26; 8s + 15l = 285", null],
      ["s + l = 26; 15s + 8l = 285", "Small trays serve 8 people, so 8 multiplies s."],
      [
        "8s + 15l = 26; s + l = 23",
        "The number of people served by all the trays is 285, and 23 is only 8 + 15.",
      ],
    ],
    near: "C",
    explanation:
      "The number of trays is s + l = 26. The number of people served is 8 for each small tray and 15 for each large tray, so 8s + 15l = 285.",
    // Points: trays, people from one small tray, people from one large tray.
    verification: {
      kind: "predicate",
      variables: ["t", "a", "b"],
      condition: "t === 26 && a === 8 && b === 15",
      choicePoints: { A: [285, 8, 15], B: [26, 8, 15], C: [26, 15, 8], D: [23, 8, 15] },
    },
  }),
  choice("008", "linear-systems", "hard", {
    stem: "ax + 4y = 12\n\n3x − 2y = 5\n\nIn the given system of equations, a is a constant. The system has exactly one solution for every value of a except one. What is that value?",
    options: [
      ["−6", null],
      [
        "6",
        "Multiplying the second equation by −2 makes 3x into −6x, so the sign matters.",
      ],
      [
        "−3/2",
        "The y-coefficients differ by a factor of −2, so multiply 3 by −2 and do not divide by it.",
      ],
      [
        "0",
        "With a = 0, the first equation gives y = 3, and then x = 11/3, which is one solution.",
      ],
    ],
    near: "B",
    values: ["3 * (4 / -2)", ["-6", "6", "-3 / 2", "0"]],
    explanation:
      "A system fails to have exactly one solution when the lines have equal slopes. Multiplying 3x − 2y = 5 by −2 gives −6x + 4y = −10. The slopes match when a = −6.",
  }),

  // ---------- Linear equations in one variable ----------
  typed("009", "linear-equations-one", "easy", {
    stem: "5x − 8 = 2x + 22\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["10"],
    compute: "(22 + 8) / (5 - 2)",
    explanation:
      "Subtract 2x from both sides and add 8 to both sides: 3x = 30, so x = 10.",
  }),
  choice("010", "linear-equations-one", "medium", {
    stem: "If 4(x − 3) = 22, what is the value of 2x − 6?",
    options: [
      ["5.5", "This is x − 3, and the expression 2x − 6 is twice as large."],
      ["8.5", "This is the value of x."],
      ["11", null],
      ["17", "This is 2x, and the 6 still has to be subtracted."],
    ],
    near: "B",
    values: ["22 / 2", ["5.5", "8.5", "11", "17"]],
    explanation:
      "2x − 6 = 2(x − 3), which is half of 4(x − 3). Therefore, its value is half of 22, or 11.",
  }),
  choice("011", "linear-equations-one", "medium", {
    stem: "Tank A holds 480 liters of water and drains at 12 liters per minute. Tank B holds 90 liters of water and fills at 18 liters per minute. If both changes begin at the same time, after how many minutes will the tanks hold the same amount of water?",
    options: [
      ["5", "Tank B gains 90 liters in 5 minutes, but tank A still holds much more."],
      ["13", null],
      [
        "19",
        "This adds 480 and 90, but the starting difference between the tanks is 390 liters.",
      ],
      [
        "65",
        "This divides by 18 − 12, but the gap closes from both sides, so the rates add.",
      ],
    ],
    near: "D",
    values: ["(480 - 90) / (12 + 18)", ["5", "13", "19", "65"]],
    explanation:
      "Set the amounts equal: 480 − 12t = 90 + 18t. Then 390 = 30t, so t = 13.",
  }),
  typed("012", "linear-equations-one", "hard", {
    stem: "(2/3)x − 1/2 = (1/6)x + 4\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["9"],
    compute: "R(9, 2).div(R(2, 3).sub(R(1, 6)))",
    explanation:
      "Multiply both sides by 6 to clear the fractions: 4x − 3 = x + 24. Then 3x = 27, so x = 9.",
  }),

  // ---------- Inference and margin of error ----------
  choice("013", "inference", "hard", {
    stem: "Two polls used random samples from the same city to estimate the percentage of all residents who own a bicycle. The first estimate is 48% with a margin of error of 4 percentage points. The second is 53% with a margin of error of 2 percentage points. Which percentage is plausible according to both polls?",
    options: [
      [
        "47%",
        "This is plausible for the first poll, but it is below 51%, the low end of the second.",
      ],
      ["50.5%", "This is halfway between the estimates, but it is below 51%."],
      [
        "54%",
        "This is plausible for the second poll, but it is above 52%, the high end of the first.",
      ],
      ["51.5%", null],
    ],
    near: "B",
    explanation:
      "The first poll makes 44% to 52% plausible, and the second makes 51% to 55% plausible. Only values from 51% to 52% are in both ranges.",
    verification: {
      kind: "predicate",
      variables: ["p"],
      condition: "Math.abs(p - 48) <= 4 && Math.abs(p - 53) <= 2",
      choicePoints: { A: [47], B: [50.5], C: [54], D: [51.5] },
    },
  }),
  choice("014", "inference", "medium", {
    stem: "A school has 1,400 juniors. A random sample of 90 of the juniors was asked how many hours they sleep on school nights. What is the largest group to which the results can be applied?",
    options: [
      [
        "The 90 juniors in the sample",
        "A random sample lets the results reach beyond the people who were asked.",
      ],
      ["All juniors at the school", null],
      [
        "All students at the school",
        "No sophomores, seniors, or other students could have been chosen.",
      ],
      [
        "All juniors in the country",
        "Only juniors at this school could have been chosen.",
      ],
    ],
    near: "C",
    explanation:
      "Results from a random sample apply to the group from which the sample was drawn. Here that group is all juniors at the school.",
    // Points: could everyone in the group have been chosen, and is it the largest such group?
    verification: {
      kind: "predicate",
      variables: ["c", "l"],
      condition: "c === 1 && l === 1",
      choicePoints: { A: [1, 0], B: [1, 1], C: [0, 1], D: [0, 1] },
    },
  }),

  // ---------- Evaluating statistical claims ----------
  choice("015", "statistical-claims", "easy", {
    stem: "The manager of a grocery store wants to estimate the average time that customers wait in line during a typical week. She records the wait times of all customers in line from noon to 1 p.m. on a Monday. Why might her estimate be unreliable?",
    options: [
      [
        "Wait times from noon to 1 p.m. on a Monday may not represent wait times for the whole week.",
        null,
      ],
      [
        "She did not randomly assign customers to different lines.",
        "Random assignment matters for claims about cause, and her goal is to estimate an average.",
      ],
      [
        "Wait times are numbers, so they cannot be used to estimate an average.",
        "Averages are computed from numbers.",
      ],
      [
        "She recorded every customer in that hour when she should have recorded only a few.",
        "More data from the hour is not a problem, but the choice of hour is.",
      ],
    ],
    near: "B",
    explanation:
      "To estimate a weekly average, the sample should come from the entire week. One lunch hour could be much busier or quieter than usual.",
    // Points: does the choice name a sampling problem, and is it true of this study?
    verification: {
      kind: "predicate",
      variables: ["s", "t"],
      condition: "s === 1 && t === 1",
      choicePoints: { A: [1, 1], B: [0, 1], C: [0, 0], D: [1, 0] },
    },
  }),
  choice("016", "statistical-claims", "hard", {
    stem: "A company chose 240 of its employees at random and recorded how each one usually travels to work. Those who bike reported less stress, on average, than those who drive. A manager concludes that biking to work reduces employees’ stress. Which statement best evaluates the conclusion?",
    options: [
      [
        "It is supported, because the employees were chosen at random.",
        "Random selection lets a result apply to all employees, but it does not show cause.",
      ],
      [
        "It is supported, because the averages for the two groups were different.",
        "A difference in averages can come from other differences between the groups.",
      ],
      [
        "It is not supported, because 240 employees are too few to study.",
        "A random sample of 240 can support conclusions, and the problem is how the groups were formed.",
      ],
      [
        "It is not supported, because employees were not randomly assigned to bike or drive.",
        null,
      ],
    ],
    near: "A",
    explanation:
      "The employees chose how to travel, so those who bike may differ in other ways, such as living closer. Without random assignment, the study shows a link rather than a cause.",
    // Points: is the claim judged supported, and does the reason concern assignment?
    verification: {
      kind: "predicate",
      variables: ["s", "r"],
      condition: "s === 0 && r === 1",
      choicePoints: { A: [1, 0], B: [1, 0], C: [0, 0], D: [0, 1] },
    },
  }),

  // ---------- Lines, angles, and triangles ----------
  typed("017", "lines-angles-triangles", "hard", {
    stem: "In right triangle ABC, angle B is the right angle. Point D lies on side AC, and segment BD is perpendicular to side AC. If AD = 4 and DC = 9, what is the length of segment BD?",
    acceptedAnswers: ["6"],
    compute: "Math.sqrt(4 * 9)",
    explanation:
      "Triangles ADB and BDC are similar, so AD/BD = BD/DC. Then BD² = 4 · 9 = 36, and BD = 6.",
  }),
  choice("018", "lines-angles-triangles", "medium", {
    stem: "In triangle ABC, point D lies on side AB and point E lies on side AC. Segment DE is parallel to side BC. The measure of angle A is 50°, and the measure of angle ADE is 62°. What is the measure of angle C?",
    options: [
      ["50°", "This is the measure of angle A."],
      ["62°", "This is the measure of angle B, which corresponds to angle ADE."],
      ["68°", null],
      [
        "112°",
        "This is the sum of the two given angles, which must be subtracted from 180°.",
      ],
    ],
    near: "B",
    values: ["180 - 50 - 62", ["50", "62", "68", "112"]],
    explanation:
      "Because DE is parallel to BC, angle B equals angle ADE, which is 62°. The angles of triangle ABC add to 180°, so angle C is 180° − 50° − 62° = 68°.",
  }),
  choice("019", "lines-angles-triangles", "easy", {
    stem: "In triangle XYZ, XY = XZ and the measure of angle Y is 35°. What is the measure of angle X?",
    options: [
      [
        "35°",
        "Angles Y and Z are the equal pair, because they are opposite the equal sides.",
      ],
      ["72.5°", "This treats 35° as the angle between the equal sides."],
      ["145°", "This subtracts only one of the two 35° angles."],
      ["110°", null],
    ],
    near: "B",
    values: ["180 - 2 * 35", ["35", "72.5", "145", "110"]],
    explanation:
      "Angles opposite equal sides are equal, so angle Z is also 35°. Angle X is 180° − 35° − 35° = 110°.",
  }),

  // ---------- Area and volume ----------
  choice("020", "area-volume", "easy", {
    stem: "A triangle has a base of 14 inches and a height of 9 inches. What is the area, in square inches, of the triangle?",
    options: [
      ["23", "This adds the base and the height."],
      ["63", null],
      [
        "126",
        "This is the area of a rectangle with the same base and height, and a triangle has half of it.",
      ],
      ["252", "This doubles the product when it should be halved."],
    ],
    near: "C",
    values: ["14 * 9 / 2", ["23", "63", "126", "252"]],
    explanation: "The area is (1/2)(14)(9) = 63 square inches.",
  }),
  choice("021", "area-volume", "medium", {
    stem: "A right circular cone has a base with a diameter of 12 centimeters and a height of 10 centimeters. What is the volume, in cubic centimeters, of the cone?",
    options: [
      ["40π", "This uses the radius, 6, twice as 2 · 6 when it should be squared."],
      ["360π", "This is the volume of a cylinder, and a cone has one-third of it."],
      ["120π", null],
      ["480π", "This uses the diameter, 12, in place of the radius, 6."],
    ],
    near: "B",
    values: ["6 * 6 * 10 / 3", ["40", "360", "120", "480"]],
    explanation:
      "The radius is 6. The volume is (1/3)π(6)²(10) = 120π cubic centimeters.",
  }),
  choice("022", "area-volume", "hard", {
    stem: "A right rectangular prism has a square base. The height of the prism is 12 inches, and its volume is 300 cubic inches. What is the surface area, in square inches, of the prism?",
    options: [
      ["290", null],
      ["265", "This counts only one of the two square bases."],
      ["240", "This is the area of the four sides without the bases."],
      ["110", "This counts one of the four rectangular sides along with both bases."],
    ],
    near: "B",
    values: ["2 * 25 + 4 * 5 * 12", ["290", "265", "240", "110"]],
    explanation:
      "The base area is 300/12 = 25, so each side of the base is 5. The surface area is 2(25) + 4(5)(12) = 50 + 240 = 290 square inches.",
  }),
  choice("023", "area-volume", "medium", {
    stem: "A window is made of a square with sides 8 feet long and a semicircle on top. The diameter of the semicircle is the top side of the square. What is the area, in square feet, of the window?",
    options: [
      [
        "64 + 4π",
        "This is half the circumference of the circle rather than half its area.",
      ],
      ["64 + 16π", "This adds the area of a whole circle."],
      ["64 + 32π", "This uses the diameter, 8, as the radius."],
      ["64 + 8π", null],
    ],
    near: "B",
    values: [
      "64 + Math.PI * 16 / 2",
      ["64 + 4 * Math.PI", "64 + 16 * Math.PI", "64 + 32 * Math.PI", "64 + 8 * Math.PI"],
    ],
    explanation:
      "The square has area 64. The semicircle has radius 4, so its area is (1/2)π(4)² = 8π. The total is 64 + 8π.",
  }),

  // ---------- Percentages ----------
  typed("024", "percentages", "easy", {
    stem: "The number 35 is what percent of 140? (Disregard the percent sign when entering your answer.)",
    acceptedAnswers: ["25"],
    compute: "35 / 140 * 100",
    explanation: "35/140 = 0.25, which is 25%.",
  }),
  choice("025", "percentages", "medium", {
    stem: "A chemist has 300 milliliters of a solution that is 12% salt by volume. How many milliliters of water should be added to make a solution that is 9% salt by volume?",
    options: [
      ["9", "This is 3% of 300, but the added water also changes the total volume."],
      ["100", null],
      ["36", "This is the amount of salt in the solution."],
      [
        "400",
        "This is the new total volume, and the original 300 milliliters must be subtracted from it.",
      ],
    ],
    near: "D",
    values: ["0.12 * 300 / 0.09 - 300", ["9", "100", "36", "400"]],
    explanation:
      "The salt remains at 0.12(300) = 36 milliliters. For that to be 9%, the total must be 36/0.09 = 400 milliliters, so 100 milliliters of water should be added.",
  }),
  choice("026", "percentages", "hard", {
    stem: "The length of a rectangle is increased by 10%, and its width is decreased by 10%. Which statement describes the change in the area of the rectangle?",
    options: [
      [
        "The area does not change.",
        "The 10% decrease is taken from an area that is already larger.",
      ],
      [
        "The area increases by 1%.",
        "The factor 1.1 × 0.9 is 0.99, which is less than 1.",
      ],
      ["The area decreases by 1%.", null],
      [
        "The area decreases by 20%.",
        "This adds the two percents, but one is an increase and the other is a decrease.",
      ],
    ],
    near: "A",
    values: ["(1.1 * 0.9 - 1) * 100", ["0", "1", "-1", "-20"]],
    explanation:
      "The new area is (1.1)(0.9) = 0.99 of the original area, a decrease of 1%.",
  }),

  // ---------- Ratios, rates, and units ----------
  choice("027", "ratios-rates", "easy", {
    stem: "At a store, 5 notebooks cost $8.75. At this rate, what is the cost of 12 notebooks?",
    options: [
      ["$15.75", "This adds 7, one dollar for each additional notebook."],
      ["$17.50", "This is the cost of 10 notebooks."],
      ["$19.25", "This is the cost of 11 notebooks."],
      ["$21.00", null],
    ],
    near: "B",
    values: ["8.75 / 5 * 12", ["15.75", "17.5", "19.25", "21"]],
    explanation:
      "Each notebook costs $8.75/5 = $1.75, so 12 notebooks cost 12 × $1.75 = $21.00.",
  }),
  typed("028", "ratios-rates", "medium", {
    stem: "A cyclist rides at a constant speed of 18 kilometers per hour. What is this speed in meters per minute? (1 kilometer = 1,000 meters)",
    acceptedAnswers: ["300"],
    compute: "18 * 1000 / 60",
    explanation:
      "18 kilometers is 18,000 meters, and one hour is 60 minutes. 18,000/60 = 300 meters per minute.",
  }),
  choice("029", "ratios-rates", "hard", {
    stem: "A county has an area of 1,250 square miles and a population density of 84 people per square mile. If the population of the county increases by 21,000 and its area does not change, what is the new population density, in people per square mile?",
    options: [
      ["100.8", null],
      ["16.8", "This is the increase in density, which must be added to 84."],
      [
        "67.2",
        "This subtracts the increase, but the population increases, so the density does as well.",
      ],
      ["105", "This is the original population in thousands rather than a density."],
    ],
    near: "B",
    values: ["(84 * 1250 + 21000) / 1250", ["100.8", "16.8", "67.2", "105"]],
    explanation:
      "The density rises by 21,000/1,250 = 16.8 people per square mile. The new density is 84 + 16.8 = 100.8.",
  }),
];
