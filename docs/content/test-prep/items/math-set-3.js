// Third math set, written for the skills with the fewest questions: study
// conclusions, margin of error, circles, probability, right triangles, and rates.
// Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s3");

export const items = [
  // ---------- Evaluating statistical claims ----------
  choice("001", "statistical-claims", "medium", {
    stem: "Researchers selected 300 seniors at random from all seniors in a school district. Seniors who played in a school band had higher attendance, on average, than seniors who did not. Which conclusion is best supported?",
    options: [
      [
        "Playing in a band raises attendance for seniors in the district.",
        "Nobody was assigned to play in a band, so the study cannot show cause.",
      ],
      [
        "Playing in a band is linked to higher attendance among the district’s seniors.",
        null,
      ],
      [
        "Playing in a band is linked to higher attendance among all high school students in the state.",
        "The sample came only from seniors in one district.",
      ],
      [
        "Each senior in a band had higher attendance than each senior who was not.",
        "An average describes a group rather than each person in it.",
      ],
    ],
    near: "A",
    explanation:
      "The random sample lets the result apply to all seniors in the district. Without random assignment, the result is a link, not a cause.",
    verification: {
      kind: "study",
      design: { randomSample: true, randomAssignment: false },
      choiceClaims: {
        A: { cause: "yes", scope: "population" },
        B: { cause: "association", scope: "population" },
        C: { cause: "association", scope: "beyond" },
        D: { cause: "association", scope: "every-individual" },
      },
    },
  }),
  choice("002", "statistical-claims", "hard", {
    stem: "A dental clinic chose 200 of its patients at random. It then randomly assigned 100 of them to get a reminder text before each visit and 100 to get no reminder. Those who got reminders missed significantly fewer visits. Which conclusion is best supported?",
    options: [
      [
        "Reminder texts are linked to fewer missed visits, but the study cannot show cause.",
        "Random assignment is exactly what allows a conclusion about cause.",
      ],
      [
        "Reminder texts cause patients at every dental clinic to miss fewer visits.",
        "The sample came from one clinic, so the result cannot be extended to every clinic.",
      ],
      [
        "Reminder texts guarantee that any patient of this clinic will miss fewer visits.",
        "The result concerns averages and guarantees nothing for one patient.",
      ],
      [
        "Reminder texts cause this clinic’s patients, on average, to miss fewer of their visits.",
        null,
      ],
    ],
    near: "A",
    explanation:
      "Random assignment supports a claim about cause. Random selection from the clinic’s patients lets that claim apply to all of them, but not to other clinics.",
    verification: {
      kind: "study",
      design: { randomSample: true, randomAssignment: true },
      choiceClaims: {
        A: { cause: "cannot", scope: "population" },
        B: { cause: "yes", scope: "beyond" },
        C: { cause: "yes", scope: "every-individual" },
        D: { cause: "yes", scope: "population" },
      },
    },
  }),
  choice("003", "statistical-claims", "hard", {
    stem: "A health website invited visitors to take a survey, and 2,000 visitors chose to respond. Respondents who drank tea daily tended to report better sleep. Which conclusion is best supported?",
    options: [
      ["Among the respondents, daily tea drinkers tended to report better sleep.", null],
      [
        "Among the respondents, drinking tea every day caused better sleep.",
        "The survey did not assign anyone to drink tea, so it cannot show cause.",
      ],
      [
        "Among all adults, those who drink tea every day tend to report better sleep than those who do not.",
        "People chose whether to respond, so they may not represent all adults.",
      ],
      [
        "Among all visitors to the site, those who drink tea tend to report better sleep.",
        "Visitors who responded may differ from visitors who did not.",
      ],
    ],
    near: "D",
    explanation:
      "The respondents were not a random sample and nobody was assigned to drink tea. The survey supports only a link, and only among the people who responded.",
    verification: {
      kind: "study",
      design: { randomSample: false, randomAssignment: false },
      choiceClaims: {
        A: { cause: "association", scope: "sample" },
        B: { cause: "yes", scope: "sample" },
        C: { cause: "association", scope: "beyond" },
        D: { cause: "association", scope: "population" },
      },
    },
  }),
  choice("004", "statistical-claims", "medium", {
    stem: "A scientist wants to find out whether a vitamin causes mice to run farther. She has 60 mice. Which plan would best allow a conclusion about cause?",
    options: [
      [
        "Give the vitamin to the 30 mice that already run the farthest",
        "The groups would differ before the study began.",
      ],
      [
        "Give the vitamin to all 60 mice and measure how far they run",
        "With no comparison group, there is nothing to compare the result with.",
      ],
      [
        "Give the vitamin to 30 mice chosen at random, and compare how far they run with the other 30 mice",
        null,
      ],
      [
        "Record which mice choose food that contains the vitamin, and compare the two groups",
        "Mice that choose the food may differ in other ways from those that do not.",
      ],
    ],
    near: "D",
    explanation:
      "Random assignment makes the two groups alike on average, so a difference in distance can be credited to the vitamin.",
    verification: {
      kind: "predicate",
      variables: ["r", "c"],
      condition: "r === 1 && c === 1",
      choicePoints: { A: [0, 1], B: [0, 0], C: [1, 1], D: [0, 1] },
    },
  }),

  // ---------- Inference and margin of error ----------
  typed("005", "inference", "medium", {
    stem: "In a random sample of 500 households in a town, 125 have a vegetable garden. The town has 8,400 households. Based on the sample, how many households in the town would be expected to have a vegetable garden?",
    acceptedAnswers: ["2100"],
    compute: "8400 * 125 / 500",
    explanation:
      "In the sample, 125/500 = 25% have a garden. The estimate for the town is 25% of 8,400, which is 2,100.",
  }),
  choice("006", "inference", "medium", {
    stem: "Based on a random sample of a city’s residents, 54% of all residents are estimated to support a new park, with a margin of error of 4 percentage points. Which conclusion is most appropriate?",
    options: [
      [
        "Exactly 54% of all residents support the park.",
        "A sample gives an estimate, not an exact value for the city.",
      ],
      [
        "At least 58% of all residents support the park.",
        "The value 58% is the upper end of the plausible range, not a minimum.",
      ],
      [
        "Between 50% and 58% of the residents in the sample support the park.",
        "The share of the sample is known exactly, so the range describes the city.",
      ],
      [
        "It is plausible that between 50% and 58% of all residents support the park.",
        null,
      ],
    ],
    near: "C",
    explanation:
      "Subtract and add the margin of error: 54 − 4 = 50 and 54 + 4 = 58. The range is a set of plausible values for the entire city, not for the sample.",
    verification: {
      kind: "predicate",
      variables: ["a", "b", "p"],
      condition: "a === 54 - 4 && b === 54 + 4 && p === 1",
      choicePoints: { A: [54, 54, 1], B: [58, 100, 1], C: [50, 58, 0], D: [50, 58, 1] },
    },
  }),
  choice("007", "inference", "hard", {
    stem: "A random sample of voters estimates that 51% of all voters favor a proposal, with a margin of error of 3 percentage points. A reporter writes that a majority of voters favor the proposal. Is the reporter’s statement justified by the sample?",
    options: [
      [
        "Yes, because the estimate is greater than 50%.",
        "This ignores the margin of error, which reaches below 50%.",
      ],
      ["No, because plausible values include percentages below 50%.", null],
      [
        "Yes, because the sample was selected at random.",
        "Random selection makes the estimate fair, but the range still includes values below 50%.",
      ],
      [
        "No, because a margin of error shows that the sample was not random.",
        "Every random sample has a margin of error.",
      ],
    ],
    near: "A",
    explanation:
      "The plausible values run from 48% to 54%. Since some of them are below 50%, the sample does not show that a majority favor the proposal.",
    verification: {
      kind: "predicate",
      variables: ["j", "v"],
      condition: "j === 0 && v === 51 - 3 && v < 50",
      choicePoints: { A: [1, 51], B: [0, 48], C: [1, 0], D: [0, 0] },
    },
  }),
  typed("008", "inference", "easy", {
    stem: "Based on a random sample, the mean time that students at a college spend commuting each day is estimated to be 68 minutes, with a margin of error of 5 minutes. What is the greatest plausible value, in minutes, for the mean commuting time of all students at the college?",
    acceptedAnswers: ["73"],
    compute: "68 + 5",
    explanation:
      "Plausible values run from 68 − 5 = 63 to 68 + 5 = 73, so the greatest is 73 minutes.",
  }),

  // ---------- Circles ----------
  typed("009", "circles", "medium", {
    stem: "In the xy-plane, the graph of x² + y² + 8x − 6y = 11 is a circle. What is the radius of the circle?",
    acceptedAnswers: ["6"],
    compute: "Math.sqrt(11 + 16 + 9)",
    explanation:
      "Complete both squares by adding 16 and 9 to each side: (x + 4)² + (y − 3)² = 36. The radius is √36 = 6.",
  }),
  choice("010", "circles", "medium", {
    stem: "In the xy-plane, the graph of x² + y² − 10x + 4y + 20 = 0 is a circle. What are the coordinates of the center of the circle?",
    options: [
      ["(−5, 2)", "This reverses the signs of both coordinates."],
      ["(10, −4)", "This does not divide the coefficients of x and y by 2."],
      ["(5, −2)", null],
      ["(−10, 4)", "This copies the coefficients instead of completing the square."],
    ],
    near: "A",
    explanation:
      "Completing the squares gives (x − 5)² + (y + 2)² = −20 + 25 + 4 = 9, so the center is (5, −2).",
    verification: {
      kind: "predicate",
      variables: ["h", "k"],
      condition: "-2 * h === -10 && -2 * k === 4",
      choicePoints: { A: [-5, 2], B: [10, -4], C: [5, -2], D: [-10, 4] },
    },
  }),
  typed("011", "circles", "hard", {
    stem: "The circle (x − 2)² + (y + 1)² = 25 is graphed in the xy-plane. The line x = k, where k is a positive constant, intersects the circle at exactly one point. What is the value of k?",
    acceptedAnswers: ["7"],
    compute: "2 + Math.sqrt(25)",
    explanation:
      "A vertical line that touches the circle once passes through its leftmost or rightmost point. Those are 5 units from the center’s x-coordinate, at x = −3 and x = 7. Only 7 is positive.",
  }),
  typed("012", "circles", "medium", {
    stem: "In a circle with a radius of 9, an arc has a length of 6π. What is the measure, in degrees, of the central angle that forms the arc?",
    acceptedAnswers: ["120"],
    compute: "360 * 6 / (2 * 9)",
    explanation:
      "The circumference is 18π, so the arc is 6π/18π = 1/3 of the circle. One third of 360° is 120°.",
  }),
  choice("013", "circles", "hard", {
    stem: "In the xy-plane, the points (−2, 1) and (6, 7) are the endpoints of a diameter of a circle. Which equation represents the circle?",
    options: [
      ["(x − 2)² + (y − 4)² = 25", null],
      [
        "(x − 2)² + (y − 4)² = 100",
        "This uses the length of the diameter, 10, as the radius.",
      ],
      [
        "(x + 2)² + (y + 4)² = 25",
        "This has center (−2, −4), because the signs are reversed.",
      ],
      [
        "(x − 4)² + (y − 3)² = 25",
        "This uses half the differences, 4 and 3, as the center.",
      ],
    ],
    near: "B",
    explanation:
      "The center is the midpoint, ((−2 + 6)/2, (1 + 7)/2) = (2, 4). The radius squared is (6 − 2)² + (7 − 4)² = 25.",
    verification: {
      kind: "predicate",
      variables: ["h", "k", "r"],
      condition:
        "h === (-2 + 6) / 2 && k === (1 + 7) / 2 && (6 - h) * (6 - h) + (7 - k) * (7 - k) === r",
      choicePoints: { A: [2, 4, 25], B: [2, 4, 100], C: [-2, -4, 25], D: [4, 3, 25] },
    },
  }),
  choice("014", "circles", "easy", {
    stem: "The graph of (x − 4)² + (y + 9)² = 49 in the xy-plane is a circle. What is the diameter of the circle?",
    options: [
      ["7", "This is the radius, √49."],
      ["14", null],
      ["24.5", "This divides 49 by 2 instead of taking the square root."],
      ["49", "This is the square of the radius."],
    ],
    near: "A",
    values: ["2 * Math.sqrt(49)", ["7", "14", "24.5", "49"]],
    explanation:
      "The right side is the radius squared, so the radius is 7 and the diameter is 2(7) = 14.",
  }),

  // ---------- Probability ----------
  choice("015", "probability", "medium", {
    stem: "The table shows the 150 books on a library cart. If one of the paperback books is selected at random, what is the probability of selecting a mystery?",
    table: {
      title: "Books on the cart",
      columns: ["Type", "Hardcover", "Paperback", "Total"],
      rows: [
        ["Mystery", "12", "48", "60"],
        ["Science", "18", "32", "50"],
        ["History", "30", "10", "40"],
        ["Total", "60", "90", "150"],
      ],
      data: "illustrative",
    },
    options: [
      ["8/25", "This is 48/150, which uses every book instead of only the paperbacks."],
      ["2/5", "This is 60/150, the probability that any book is a mystery."],
      ["4/5", "This is 48/60, the probability that a mystery is a paperback."],
      ["8/15", null],
    ],
    near: "C",
    values: ["48 / 90", ["8 / 25", "2 / 5", "4 / 5", "8 / 15"]],
    explanation:
      "Only the 90 paperbacks count. Of those, 48 are mysteries, and 48/90 = 8/15.",
  }),
  typed("016", "probability", "easy", {
    stem: "A box holds 240 raffle tickets. If one ticket is selected at random, the probability that it is red is 0.35. How many of the tickets in the box are not red?",
    acceptedAnswers: ["156"],
    compute: "240 * (100 - 35) / 100",
    explanation:
      "The probability that a ticket is not red is 1 − 0.35 = 0.65, and 0.65(240) = 156.",
  }),
  typed("017", "probability", "hard", {
    stem: "A bag holds 12 green marbles and 18 white marbles. How many green marbles must be added to the bag so that the probability of selecting a green marble at random becomes 3/5?",
    acceptedAnswers: ["15"],
    compute: "(3 * 30 - 5 * 12) / (5 - 3)",
    explanation:
      "Adding g green marbles changes both the green count and the total: (12 + g)/(30 + g) = 3/5. Then 60 + 5g = 90 + 3g, so g = 15.",
  }),
  choice("018", "probability", "hard", {
    stem: "Of the 90 students in a club, 54 take Spanish, 30 take art, and 12 take both. If one student is selected at random, what is the probability that the student takes neither Spanish nor art?",
    options: [
      ["1/15", "This is 6/90, which subtracts the 12 students in both classes twice."],
      ["2/15", "This is 12/90, the probability that a student takes both."],
      ["1/5", null],
      ["4/5", "This is the probability that a student takes at least one of the two."],
    ],
    near: "A",
    values: ["(90 - (54 + 30 - 12)) / 90", ["1 / 15", "2 / 15", "1 / 5", "4 / 5"]],
    explanation:
      "The number who take at least one is 54 + 30 − 12 = 72, because the 12 in both would be counted twice. That leaves 18, and 18/90 = 1/5.",
  }),

  // ---------- Right triangles and trigonometry ----------
  choice("019", "right-triangles-trig", "medium", {
    stem: "Triangle ABC is similar to triangle DEF, where angle A corresponds to angle D and angles C and F are right angles. If sin A = 5/13, what is the value of cos D?",
    options: [
      ["5/13", "This is sin D, which equals sin A."],
      ["5/12", "This is tan D, the opposite side over the adjacent side."],
      ["13/12", "This is the hypotenuse over the adjacent side, which is inverted."],
      ["12/13", null],
    ],
    near: "A",
    values: [
      "Math.sqrt(13 * 13 - 5 * 5) / 13",
      ["5 / 13", "5 / 12", "13 / 12", "12 / 13"],
    ],
    explanation:
      "Matching angles of similar triangles are equal, so sin D = 5/13. The other leg is √(13² − 5²) = 12, which gives cos D = 12/13.",
  }),
  typed("020", "right-triangles-trig", "hard", {
    stem: "The angles (2x + 10)° and (3x + 15)° are both acute, and sin((2x + 10)°) = cos((3x + 15)°). What is the value of x?",
    acceptedAnswers: ["13"],
    compute: "(90 - 10 - 15) / (2 + 3)",
    explanation:
      "When the sine of one acute angle equals the cosine of another, the angles add to 90°. Therefore, 5x + 25 = 90, and x = 13.",
  }),
  typed("021", "right-triangles-trig", "easy", {
    stem: "The two legs of a right triangle have lengths of 20 and 21. What is the length of the hypotenuse?",
    acceptedAnswers: ["29"],
    compute: "Math.sqrt(20 * 20 + 21 * 21)",
    explanation:
      "By the Pythagorean theorem, the hypotenuse is √(400 + 441) = √841 = 29.",
  }),
  choice("022", "right-triangles-trig", "hard", {
    stem: "An isosceles right triangle has a hypotenuse of length 10. What is the perimeter of the triangle?",
    options: [
      ["10 + 5√2", "This adds only one of the two legs."],
      ["10 + 10√2", null],
      ["20 + 10√2", "This uses 10 as the length of each leg."],
      ["30", "This treats all three sides as equal."],
    ],
    near: "C",
    values: [
      "10 + 2 * (10 / Math.sqrt(2))",
      ["10 + 5 * Math.sqrt(2)", "10 + 10 * Math.sqrt(2)", "20 + 10 * Math.sqrt(2)", "30"],
    ],
    explanation: "Each leg is 10/√2 = 5√2. The perimeter is 10 + 5√2 + 5√2 = 10 + 10√2.",
  }),
  typed("023", "right-triangles-trig", "medium", {
    stem: "From a point on level ground 48 feet from the base of a flagpole, the angle of elevation to the top of the pole is x°, where tan(x°) = 0.75. What is the height, in feet, of the flagpole?",
    acceptedAnswers: ["36"],
    compute: "48 * 3 / 4",
    explanation:
      "Tangent is the opposite side over the adjacent side, so height/48 = 0.75 and the height is 48(0.75) = 36 feet.",
  }),

  // ---------- Ratios, rates, and percentages ----------
  typed("024", "ratios-rates", "medium", {
    stem: "A car travels at a constant speed of 45 miles per hour. What is the speed of the car in feet per second? (1 mile = 5,280 feet)",
    acceptedAnswers: ["66"],
    compute: "45 * 5280 / 3600",
    explanation:
      "In one hour the car goes 45(5,280) = 237,600 feet. An hour has 3,600 seconds, and 237,600/3,600 = 66.",
  }),
  typed("025", "ratios-rates", "hard", {
    stem: "Three identical pumps working together fill a tank in 8 hours. At the same rate, how many hours would 4 of these pumps take to fill the tank?",
    acceptedAnswers: ["6"],
    compute: "3 * 8 / 4",
    explanation:
      "The job takes 3(8) = 24 pump-hours. With 4 pumps, that is 24/4 = 6 hours. More pumps take less time, so a direct proportion would give the wrong answer.",
  }),
  choice("026", "ratios-rates", "hard", {
    stem: "On a map, 1 centimeter represents 5 kilometers. A park covers 12 square centimeters on the map. What is the actual area, in square kilometers, of the park?",
    options: [
      ["60", "This multiplies by 5 once, but area needs the scale factor twice."],
      ["120", "This multiplies by 2 times 5 instead of by 5 squared."],
      ["300", null],
      ["1,500", "This multiplies by 5 three times, as for a volume."],
    ],
    near: "A",
    values: ["12 * 5 * 5", ["60", "120", "300", "1500"]],
    explanation:
      "One square centimeter on the map represents 5 × 5 = 25 square kilometers, and 12(25) = 300.",
  }),
  typed("027", "ratios-rates", "medium", {
    stem: "A shade of green paint is made by mixing blue paint and yellow paint in a ratio of 5 to 3. How many more quarts of blue paint than yellow paint are needed to make 40 quarts of this shade?",
    acceptedAnswers: ["10"],
    compute: "40 * (5 - 3) / (5 + 3)",
    explanation:
      "The mixture has 8 parts, so each part is 40/8 = 5 quarts. Blue uses 25 quarts and yellow uses 15, a difference of 10.",
  }),
  typed("028", "percentages", "hard", {
    stem: "The price of a jacket is reduced by 20%. A sales tax of 5% is then added to the reduced price, and the total is $63. What was the price of the jacket, in dollars, before the reduction and the tax?",
    acceptedAnswers: ["75"],
    compute: "63 * 100 * 100 / (80 * 105)",
    explanation:
      "The total is p(0.80)(1.05) = 0.84p. Since 0.84p = 63, the original price is 63/0.84 = 75.",
  }),
  choice("029", "percentages", "medium", {
    stem: "A town’s population increased by 40% over one decade and then decreased by 40% over the next decade. Compared with the population at the start, the population at the end was",
    options: [
      [
        "the same",
        "The decrease is 40% of a larger number, so the changes do not cancel.",
      ],
      [
        "16% greater",
        "The product 1.4(0.6) = 0.84 is less than 1, so the population fell.",
      ],
      ["84% less", "The final population is 84% of the original, not 84% less than it."],
      ["16% less", null],
    ],
    near: "A",
    values: ["100 * (1.4 * 0.6 - 1)", ["0", "16", "-84", "-16"]],
    explanation:
      "Multiply the two changes: 1.40(0.60) = 0.84. The final population is 84% of the original, which is 16% less.",
  }),
  typed("030", "percentages", "hard", {
    stem: "The number a is 160% of the number b, and b is 35% of the positive number c. The number a is what percent of c? (Disregard the percent sign when entering your answer.)",
    acceptedAnswers: ["56"],
    compute: "160 * 35 / 100",
    explanation: "a = 1.6b and b = 0.35c, so a = 1.6(0.35)c = 0.56c, which is 56% of c.",
  }),

  // ---------- Area and volume ----------
  choice("031", "area-volume", "hard", {
    stem: "A closed cylindrical can has a height of 8 centimeters and a volume of 72π cubic centimeters. What is the total surface area, in square centimeters, of the can?",
    options: [
      ["66π", null],
      ["57π", "This includes only one of the two circular ends."],
      ["48π", "This is the area of the side and omits both circular ends."],
      ["33π", "This uses πrh for the side and includes only one end."],
    ],
    near: "C",
    values: [
      "2 * Math.PI * (72 / 8) + 2 * Math.PI * Math.sqrt(72 / 8) * 8",
      ["66 * Math.PI", "57 * Math.PI", "48 * Math.PI", "33 * Math.PI"],
    ],
    explanation:
      "From πr²(8) = 72π, r² = 9 and r = 3. The two ends total 18π and the side is 2π(3)(8) = 48π, for a total of 66π.",
  }),
  typed("032", "area-volume", "medium", {
    stem: "A cube has a volume of 8 cubic inches. A second cube has edges 3 times as long as the edges of the first. What is the volume, in cubic inches, of the second cube?",
    acceptedAnswers: ["216"],
    compute: "8 * 3 * 3 * 3",
    explanation:
      "The first cube has edges of 2 inches, so the second has edges of 6 inches and a volume of 6³ = 216. Tripling each edge multiplies the volume by 27.",
  }),
];
