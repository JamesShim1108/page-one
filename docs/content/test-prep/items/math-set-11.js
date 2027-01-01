// Eleventh math set: mostly data questions, with graphs where the real test would use
// them. Every question, number, and context is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s11");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Statistical claims ----------
  choice("001", "statistical-claims", "easy", {
    stem: "A librarian chose 80 of a library’s 2,600 cardholders at random and asked each one how many books they had borrowed in the past month. To which group can the results best be applied?",
    options: [
      [
        "All residents of the library’s town",
        "Residents without a card had no chance of being chosen.",
      ],
      ["All 2,600 of the library’s cardholders", null],
      [
        "Only the 80 cardholders who were asked",
        "A random sample lets the results reach beyond the sample.",
      ],
      [
        "All people who have a card at any library",
        "People with cards at other libraries were not in the group sampled.",
      ],
    ],
    near: "A",
    // The group that was sampled from is the group the results apply to.
    verification: {
      kind: "predicate",
      variables: ["g"],
      condition: "g === 2600",
      choicePoints: { A: [20000], B: [2600], C: [80], D: [1000000] },
    },
    explanation:
      "The sample was chosen at random from the 2,600 cardholders, so that is the group that it represents.",
  }),
  choice("002", "statistical-claims", "medium", {
    stem: "A farmer divided a field into 48 equal plots. She chose 24 of the plots at random and covered their soil with straw, and she left the other 24 bare. All of the plots were watered in the same way. At harvest, the plots with straw produced significantly more beans. Which conclusion is best supported?",
    options: [
      [
        "Straw will increase the bean harvest on any farm in the world.",
        "Other farms may differ in soil and weather, and they were not sampled.",
      ],
      [
        "The plots with straw had better soil before the study began.",
        "Random assignment makes such a difference unlikely.",
      ],
      ["Straw caused an increase in the bean harvest in this field.", null],
      [
        "Straw and a larger harvest are related, but nothing can be said about cause.",
        "The plots were assigned at random, so a conclusion about cause is allowed.",
      ],
    ],
    near: "D",
    // c: claims cause. w: reaches beyond the field that was used.
    verification: {
      kind: "predicate",
      variables: ["c", "w"],
      condition: "c === 1 && w === 0",
      choicePoints: { A: [1, 1], B: [0, 0], C: [1, 0], D: [0, 0] },
    },
    explanation:
      "Random assignment supports a claim about cause, and it holds for the plots that were studied.",
  }),
  choice("003", "statistical-claims", "medium", {
    stem: "A school wants to estimate the mean number of hours that its 1,200 students spend on homework each week. Which method is most likely to give a sample that represents all of the students?",
    options: [
      [
        "Ask the 60 students who come to the library after school on Monday.",
        "Students who stay to study may do more homework than most.",
      ],
      [
        "Send a survey to all students and use the first 60 that are returned.",
        "Students who answer quickly may differ from those who do not.",
      ],
      [
        "Ask 60 students chosen at random from those in advanced classes.",
        "This is random, but only within one group of students.",
      ],
      ["Ask 60 students chosen at random from a list of all students.", null],
    ],
    near: "C",
    // r: chosen at random. a: every student could be chosen.
    verification: {
      kind: "predicate",
      variables: ["r", "a"],
      condition: "r === 1 && a === 1",
      choicePoints: { A: [0, 0], B: [0, 1], C: [1, 0], D: [1, 1] },
    },
    explanation:
      "Every student has the same chance of being chosen, so no type of student is favored.",
  }),
  choice("004", "statistical-claims", "hard", {
    stem: "In a study, 1,500 adults were chosen at random from all adults in a country. Each was asked whether they own a dog and how many minutes they walk on a typical day. Dog owners walked 22 more minutes, on average, than the others did. Which change to the study would be needed in order to conclude that owning a dog causes people to walk more?",
    options: [
      ["Randomly assigning the adults to own a dog or not to own one", null],
      [
        "Choosing a larger random sample of adults in the country",
        "A larger sample gives a better estimate, but it is still not an experiment.",
      ],
      [
        "Choosing the adults at random from more than one country",
        "This widens the group and still does not deal with cause.",
      ],
      [
        "Measuring the minutes walked with a device and not a survey",
        "Better measurement does not remove other differences between the groups.",
      ],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "r === 1",
      choicePoints: { A: [1], B: [0], C: [0], D: [0] },
    },
    explanation:
      "People who choose to own a dog may already like to walk, and only random assignment would rule this out.",
  }),
  choice("005", "statistical-claims", "hard", {
    stem: "To test an online typing course, a company advertised for volunteers, and 90 people signed up. The company randomly assigned 45 of them to take the course and 45 to receive no training. After a month, the first group typed significantly faster, on average. Which statement is best supported?",
    options: [
      ["The course caused faster typing for people like these volunteers.", null],
      [
        "The course would cause faster typing for all adults.",
        "The volunteers were not a random sample of all adults.",
      ],
      [
        "The course has no effect, because the people were volunteers.",
        "Volunteers limit who the result applies to, not whether there was an effect.",
      ],
      [
        "The first group typed faster than the second before the course.",
        "Random assignment makes the groups similar at the start.",
      ],
    ],
    near: "B",
    // c: claims cause. g: claims it for everyone.
    verification: {
      kind: "predicate",
      variables: ["c", "g"],
      condition: "c === 1 && g === 0",
      choicePoints: { A: [1, 0], B: [1, 1], C: [0, 1], D: [0, 0] },
    },
    explanation:
      "Random assignment supports cause, but volunteers do not represent all adults.",
  }),

  // ---------- Inference ----------
  typed("006", "inference", "easy", {
    stem: "In a random sample of 120 trees in a park, 18 have a certain disease. The park has 3,000 trees. Based on the sample, how many trees in the park would be expected to have the disease?",
    acceptedAnswers: ["450"],
    compute: "3000 * 18 / 120",
    explanation:
      "In the sample, 18/120 = 0.15 of the trees have the disease, and 0.15(3,000) = 450.",
  }),
  choice("007", "inference", "medium", {
    stem: "From a random sample of a company’s 6,000 employees, the mean one-way trip to work is estimated to be 28 minutes, with a margin of error of 3 minutes. Which is the most appropriate conclusion?",
    options: [
      [
        "Every employee’s trip takes between 25 and 31 minutes.",
        "The margin of error concerns the mean rather than each person.",
      ],
      [
        "It is plausible that the mean trip for all employees is between 25 and 31 minutes.",
        null,
      ],
      [
        "The mean trip for all employees is exactly 28 minutes.",
        "An estimate from a sample is not exact.",
      ],
      [
        "The mean trip for all employees cannot be more than 28 minutes.",
        "Values up to 31 are plausible.",
      ],
    ],
    near: "A",
    // m: about the mean. l, h: the interval stated.
    verification: {
      kind: "predicate",
      variables: ["m", "l", "h"],
      condition: "m === 1 && l === 28 - 3 && h === 28 + 3",
      choicePoints: { A: [0, 25, 31], B: [1, 25, 31], C: [1, 28, 28], D: [1, 0, 28] },
    },
    explanation:
      "The margin of error gives a range of plausible values for the mean of the entire group: 28 − 3 to 28 + 3.",
  }),
  typed("008", "inference", "medium", {
    stem: "A random sample of 160 of the 2,400 seats in a stadium was inspected. Of those inspected, 7.5% needed repair. Based on the sample, what is the best estimate of the number of seats in the stadium that do not need repair?",
    acceptedAnswers: ["2220"],
    compute: "2400 * (1 - 75 / 1000)",
    explanation: "If 7.5% need repair, then 92.5% do not, and 0.925(2,400) = 2,220.",
  }),
  choice("009", "inference", "hard", {
    stem: "A pollster used a random sample of 625 voters to estimate the percentage of a city’s voters who support a plan. The margin of error was 4 percentage points. She wants a smaller margin of error for her next estimate. Which change is most likely to produce one?",
    options: [
      [
        "Using a random sample of 300 voters from the same city",
        "A smaller sample gives a larger margin of error.",
      ],
      [
        "Using 2,500 voters who volunteer on a website",
        "Volunteers are not a random sample, so the margin of error would not be meaningful.",
      ],
      ["Using a random sample of 2,500 voters from the same city", null],
      [
        "Using a random sample of 625 voters from a smaller city",
        "The size of the sample matters, and it has not changed.",
      ],
    ],
    near: "B",
    verification: {
      kind: "predicate",
      variables: ["n", "r"],
      condition: "n > 625 && r === 1",
      choicePoints: { A: [300, 1], B: [2500, 0], C: [2500, 1], D: [625, 1] },
    },
    explanation:
      "A larger random sample gives a more precise estimate, so its margin of error is smaller.",
  }),

  // ---------- One-variable data ----------
  choice("010", "one-variable-data", "medium", {
    stem: "The bar graph shows the number of goals that a hockey team scored in each of 20 games. What is the median number of goals per game?",
    figure: {
      type: "bars",
      alt: "Bar graph of the number of games by goals scored: 0 goals, 2 games; 1 goal, 5 games; 2 goals, 4 games; 3 goals, 6 games; 4 goals, 3 games.",
      y: axis(0, 8, 1, "Number of games"),
      categories: ["0 goals", "1", "2", "3", "4"],
      series: [{ name: "Games", values: [2, 5, 4, 6, 3] }],
    },
    options: [
      [
        "1",
        "Only 7 of the 20 games had 1 goal or fewer, so the middle games come later.",
      ],
      ["2", null],
      ["2.15", "This is the mean."],
      ["3", "This is the mode, the number of goals that occurs most often."],
    ],
    near: "C",
    values: ["(2 + 2) / 2", ["1", "2", "R(43, 20)", "3"]],
    explanation:
      "The median is the mean of the 10th and 11th values. The first 2 + 5 = 7 values are 0 or 1, and values 8 through 11 are all 2.",
  }),
  typed("011", "one-variable-data", "medium", {
    stem: "Data set P has 8 numbers with a mean of 15. Data set Q has 12 numbers with a mean of 20. What is the mean of all 20 numbers?",
    acceptedAnswers: ["18"],
    compute: "(8 * 15 + 12 * 20) / 20",
    explanation: "The sums are 8(15) = 120 and 12(20) = 240, so the mean is 360/20 = 18.",
  }),
  choice("012", "one-variable-data", "hard", {
    stem: "A list of 25 different positive integers has a greatest value of 90. The greatest value is replaced by 190. Which of the following must be the same for the new list as for the original list?",
    options: [
      ["The mean", "The sum rises by 100, so the mean rises by 4."],
      [
        "The range",
        "The greatest value rises and the least value does not, so the range rises.",
      ],
      [
        "The standard deviation",
        "One value is now much farther from the rest, so the spread is greater.",
      ],
      ["The median", null],
    ],
    near: "A",
    verification: {
      kind: "value",
      compute: "0",
      choiceValues: { A: "100 / 25", B: "190 - 90", C: "20", D: "0" },
    },
    explanation:
      "The median is the 13th value in order, and changing the 25th value to a greater one does not move it.",
  }),
  choice("013", "one-variable-data", "easy", {
    stem: "The table shows the low temperature, in degrees Fahrenheit, on each of 6 nights. What is the range of the temperatures?",
    table: {
      title: "Low temperatures",
      data: "illustrative",
      columns: ["Night", "Low (°F)"],
      rows: [
        ["1", "31"],
        ["2", "28"],
        ["3", "40"],
        ["4", "35"],
        ["5", "26"],
        ["6", "33"],
      ],
    },
    options: [
      ["2", "This subtracts the first value from the last one."],
      ["14", null],
      ["32", "This is the median."],
      ["40", "This is the greatest value, and the least has not been subtracted."],
    ],
    near: "D",
    values: ["40 - 26", ["2", "14", "32", "40"]],
    explanation: "The range is the greatest value minus the least: 40 − 26 = 14.",
  }),
  typed("014", "one-variable-data", "hard", {
    stem: "The mean of 4 consecutive even integers is 31. What is the greatest of the integers?",
    acceptedAnswers: ["34"],
    compute: "31 + 3",
    explanation:
      "The integers are spaced evenly around the mean: 28, 30, 32, 34. Their sum is 124, and 124/4 = 31.",
  }),

  // ---------- Two-variable data ----------
  choice("015", "two-variable-data", "easy", {
    stem: "The scatterplot shows the number of pages and the weight, in ounces, of 7 paperback books, along with a line of best fit. Which is closest to the weight, in ounces, that the line predicts for a book with 400 pages?",
    figure: {
      type: "plot",
      alt: "Scatterplot of weight against pages, with a line of best fit from (0, 2) to (500, 17). The points are (100, 5.5), (150, 6), (200, 8.5), (250, 9), (300, 11.5), (350, 12), and (450, 16).",
      x: axis(0, 500, 100, "Pages"),
      y: axis(0, 18, 2, "Weight (ounces)"),
      points: [
        [100, 5.5],
        [150, 6],
        [200, 8.5],
        [250, 9],
        [300, 11.5],
        [350, 12],
        [450, 16],
      ],
      lines: [
        {
          points: [
            [0, 2],
            [500, 17],
          ],
        },
      ],
    },
    options: [
      ["11", "This is close to the prediction for 300 pages."],
      ["12", "This is the weight of the book with 350 pages."],
      ["14", null],
      ["16", "This is the weight of the book with 450 pages."],
    ],
    near: "D",
    values: ["2 + 400 * (17 - 2) / 500", ["11", "12", "14", "16"]],
    explanation: "At 400 on the horizontal axis, the line is at a height of 14.",
  }),
  choice("016", "two-variable-data", "medium", {
    stem: "The value of a machine is $20,000 when it is new. At the end of each year, its value is 15% less than it was at the end of the year before. Which type of function best models the value of the machine as a function of the number of years since it was new?",
    options: [
      ["Decreasing exponential", null],
      [
        "Decreasing linear",
        "The dollars lost each year would have to be the same, and here they become smaller.",
      ],
      ["Increasing exponential", "The value falls each year."],
      ["Increasing linear", "The value falls each year, and by different amounts."],
    ],
    near: "B",
    // First two yearly changes: equal for a line, and here in the ratio 0.85.
    verification: {
      kind: "predicate",
      variables: ["d", "e"],
      condition: "d === -3000 && e === -2550",
      choicePoints: {
        A: [-3000, -2550],
        B: [-3000, -3000],
        C: [3000, 3450],
        D: [3000, 3000],
      },
    },
    explanation:
      "The value is multiplied by the same number, 0.85, each year, which is exponential, and 0.85 is less than 1.",
  }),
  typed("017", "two-variable-data", "hard", {
    stem: "A line of best fit for the relationship between the age of a tree, x, in years, and its height, y, in feet, passes through (4, 13) and (12, 31). A certain tree is 10 years old, and its height is 3 feet less than the height that the line predicts. What is the height, in feet, of this tree?",
    acceptedAnswers: ["23.5", "47/2"],
    compute: "R(13).add(R(31 - 13, 12 - 4).mul(R(6))).sub(R(3))",
    explanation:
      "The slope is 18/8 = 2.25. At x = 10, the line predicts 13 + 2.25(6) = 26.5, and 26.5 − 3 = 23.5.",
  }),

  // ---------- Percentages, ratios, and probability ----------
  typed("018", "percentages", "easy", {
    stem: "A bakery sold 240 rolls on Friday. On Saturday, it sold 35% more rolls than on Friday. How many rolls did it sell on Saturday?",
    acceptedAnswers: ["324"],
    compute: "240 * 135 / 100",
    explanation: "Selling 35% more means 1.35 times as many, and 1.35(240) = 324.",
  }),
  choice("019", "percentages", "medium", {
    stem: "The positive number a is 180% of the number b. Which equation gives b in terms of a?",
    options: [
      ["b = 1.80a", "This gives a in terms of b with the letters switched."],
      ["b = 0.20a", "This treats 180% as 80% less."],
      ["b = a/0.80", "This divides by 0.80 rather than by 1.80."],
      ["b = a/1.80", null],
    ],
    near: "A",
    verification: {
      kind: "expression",
      variables: ["a"],
      compute: "a / 1.8",
      choiceExpressions: { A: "1.8 * a", B: "0.2 * a", C: "a / 0.8", D: "a / 1.8" },
    },
    explanation: "a = 1.80b, so dividing both sides by 1.80 gives b = a/1.80.",
  }),
  typed("020", "percentages", "hard", {
    stem: "In a group of students, 60% play a sport, and 45% of those who play a sport also play an instrument. If 81 students in the group play both, how many students are in the group?",
    acceptedAnswers: ["300"],
    compute: "R(81).div(R(60, 100).mul(R(45, 100)))",
    explanation:
      "The share who do both is 0.60(0.45) = 0.27 of the group. If 0.27n = 81, then n = 300.",
  }),
  choice("021", "ratios-rates", "easy", {
    stem: "A printer prints 45 pages in 3 minutes. At this rate, how many pages does it print in 8 minutes?",
    options: [
      ["15", "This is the number of pages in 1 minute."],
      ["50", "This adds 5 to 45, as if each extra minute gave 1 page."],
      ["120", null],
      ["360", "This multiplies 45 by 8 without dividing by 3."],
    ],
    near: "A",
    values: ["45 / 3 * 8", ["15", "50", "120", "360"]],
    explanation: "The rate is 45/3 = 15 pages per minute, and 15(8) = 120.",
  }),
  typed("022", "ratios-rates", "medium", {
    stem: "A tank already holds 140 liters of water. One hose adds 12 liters per minute, and a second hose adds 8 liters per minute. If both hoses are opened at the same time, how many minutes will it take for the tank to hold 500 liters?",
    acceptedAnswers: ["18"],
    compute: "(500 - 140) / (12 + 8)",
    explanation:
      "The tank needs 500 − 140 = 360 more liters. Together, the hoses add 20 liters per minute, and 360/20 = 18.",
  }),
  typed("023", "ratios-rates", "hard", {
    stem: "The density of a type of wood is 0.6 gram per cubic centimeter. A block of this wood is a rectangular prism that is 20 centimeters long and 5 centimeters wide, and its mass is 0.9 kilogram. What is the height, in centimeters, of the block? (1 kilogram = 1,000 grams)",
    acceptedAnswers: ["15"],
    compute: "R(900).div(R(6, 10)).div(R(20 * 5))",
    explanation:
      "The mass is 900 grams, so the volume is 900/0.6 = 1,500 cubic centimeters. The height is 1,500/(20 × 5) = 15.",
  }),
  choice("024", "probability", "medium", {
    stem: "The table shows the results of a survey of 200 people about how they usually travel to work. If one of the people who live in the city is chosen at random, what is the probability that this person takes the bus?",
    table: {
      title: "Travel to work",
      data: "illustrative",
      columns: ["Home", "Bus", "Car", "Total"],
      rows: [
        ["City", "72", "48", "120"],
        ["Suburb", "18", "62", "80"],
        ["Total", "90", "110", "200"],
      ],
    },
    options: [
      [
        "0.36",
        "This divides 72 by all 200 people, but only the 120 in the city could be chosen.",
      ],
      ["0.45", "This is the share of all people who take the bus."],
      ["0.60", null],
      ["0.80", "This divides 72 by the 90 people who take the bus."],
    ],
    near: "D",
    values: ["72 / 120", ["0.36", "0.45", "0.6", "0.8"]],
    explanation:
      "The person is chosen from the 120 who live in the city, and 72 of them take the bus: 72/120 = 0.60.",
  }),
  typed("025", "probability", "hard", {
    stem: "A greenhouse has 50 ferns and some other plants. If one of the ferns is chosen at random, the probability that it has spots is 0.3. If one of the plants with spots is chosen at random, the probability that it is a fern is 0.6. How many plants with spots are not ferns?",
    acceptedAnswers: ["10"],
    compute: "R(50).mul(R(3, 10)).div(R(6, 10)).sub(R(50).mul(R(3, 10)))",
    explanation:
      "There are 0.3(50) = 15 ferns with spots. They are 0.6 of all the plants with spots, so there are 15/0.6 = 25 of those, and 25 − 15 = 10 are not ferns.",
  }),

  // ---------- Algebra ----------
  choice("026", "linear-inequalities", "medium", {
    stem: "A truck can carry at most 1,800 pounds. It will carry x crates of apples that weigh 40 pounds each and y crates of melons that weigh 65 pounds each. There must be at least 10 crates of melons. Which system of inequalities represents this situation?",
    options: [
      ["40x + 65y ≤ 1,800 and y ≥ 10", null],
      [
        "40x + 65y ≥ 1,800 and y ≥ 10",
        "“At most” means that the weight is less than or equal to 1,800.",
      ],
      ["40x + 65y ≤ 1,800 and y ≤ 10", "“At least 10” means 10 or more."],
      [
        "65x + 40y ≤ 1,800 and x ≥ 10",
        "This switches the weights of the two types of crates.",
      ],
    ],
    near: "C",
    // Weights of an apple crate and a melon crate, whether the total is a maximum,
    // and whether 10 is a minimum for melons.
    verification: {
      kind: "predicate",
      variables: ["a", "m", "x", "n"],
      condition: "a === 40 && m === 65 && x === 1 && n === 1",
      choicePoints: {
        A: [40, 65, 1, 1],
        B: [40, 65, 0, 1],
        C: [40, 65, 1, 0],
        D: [65, 40, 1, 0],
      },
    },
    explanation:
      "The total weight is 40x + 65y, and it can be no more than 1,800. “At least 10” melon crates means y ≥ 10.",
  }),
  typed("027", "linear-inequalities", "hard", {
    stem: "Ana has scored 82, 91, 77, and 88 on four tests. What is the least whole-number score that she can earn on the fifth test so that the mean of all five scores is at least 85?",
    acceptedAnswers: ["87"],
    compute: "85 * 5 - (82 + 91 + 77 + 88)",
    explanation:
      "The five scores must add to at least 5(85) = 425. The first four add to 338, and 425 − 338 = 87.",
  }),
  typed("028", "linear-equations-one", "medium", {
    stem: "If (3/4)x − 5 = (1/2)x + 4, what is the value of x?",
    acceptedAnswers: ["36"],
    compute: "(4 + 5) / (3 / 4 - 1 / 2)",
    explanation: "Subtract (1/2)x from both sides and add 5: (1/4)x = 9, so x = 36.",
  }),
  choice("029", "linear-equations-one", "hard", {
    stem: "The equation a(x − 6) = 3x + b is true for every value of x, where a and b are constants. What is the value of b?",
    options: [
      ["−18", null],
      ["−6", "This omits the multiplication by a."],
      ["3", "This is the value of a."],
      ["18", "Distributing a to −6 gives a negative number."],
    ],
    near: "D",
    values: ["3 * -6", ["-18", "-6", "3", "18"]],
    explanation:
      "The left side is ax − 6a. To match 3x + b for every x, a must be 3, and b must be −6(3) = −18.",
  }),
  choice("030", "linear-equations-two", "medium", {
    stem: "The table shows three values of x and the corresponding values of y, where k is a constant. There is a linear relationship between x and y. What is the value of k?",
    table: {
      title: "Values of x and y",
      data: "illustrative",
      columns: ["x", "y"],
      rows: [
        ["−2", "19"],
        ["1", "10"],
        ["6", "k"],
      ],
    },
    options: [
      ["−8", "This uses 6 steps of −3 from x = 1, and there are only 5."],
      ["−5", null],
      ["1", "This subtracts 9 again, although x rises by 5 rather than by 3."],
      ["7", "This moves only one step of −3 from 10."],
    ],
    near: "C",
    values: ["10 + (6 - 1) * (10 - 19) / (1 - -2)", ["-8", "-5", "1", "7"]],
    explanation:
      "From x = −2 to x = 1, y falls by 9, so the slope is −3. From x = 1 to x = 6, y falls by 15, to −5.",
  }),
  choice("031", "linear-functions", "medium", {
    stem: "The function C(n) = 85 + 12.50n gives the cost, in dollars, of renting a hall for n hours, including a cleaning fee. Which is the best interpretation of C(4) = 135 in this context?",
    options: [
      [
        "The cost rises by $135 for every 4 hours.",
        "The 135 includes the fee, and the cost rises by only $50 for every 4 hours.",
      ],
      [
        "Renting the hall for 135 hours costs $4.",
        "This switches the input and the output.",
      ],
      [
        "The cleaning fee for a rental of 4 hours is $135.",
        "The fee is the part that does not depend on n, which is $85.",
      ],
      ["Renting the hall for 4 hours costs $135 in all.", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["h", "t"],
      condition: "h === 4 && t === 85 + 12.5 * 4",
      choicePoints: { A: [4, 50], B: [135, 4], C: [4, 85], D: [4, 135] },
    },
    explanation:
      "The input 4 is the number of hours, and the output 135 is the total cost in dollars.",
  }),
  typed("032", "linear-functions", "hard", {
    stem: "For the linear function g, g(3) = 14 and g(x + 4) = g(x) + 10 for every value of x. What is the value of g(9)?",
    acceptedAnswers: ["29"],
    compute: "14 + (9 - 3) * 10 / 4",
    explanation:
      "When x rises by 4, the value rises by 10, so the slope is 2.5. Then g(9) = 14 + 6(2.5) = 29.",
  }),
  typed("033", "linear-systems", "medium", {
    stem: "At a school fair, 3 hot dogs and 2 drinks cost $17, and 5 hot dogs and 2 drinks cost $25. All hot dogs have the same price, and so do all drinks. What is the price, in dollars, of one drink?",
    acceptedAnswers: ["2.5", "2.50", "5/2"],
    compute: "R(17).sub(R(3).mul(R(25 - 17, 2))).div(R(2))",
    explanation:
      "Subtracting the first total from the second gives 2 hot dogs for $8, so each costs $4. Then 2 drinks cost 17 − 12 = $5, or $2.50 each.",
  }),

  // ---------- Advanced math ----------
  typed("034", "nonlinear-equations", "medium", {
    stem: "The product of two consecutive positive odd integers is 195. What is the greater of the two integers?",
    acceptedAnswers: ["15"],
    compute: "Math.sqrt(195 + 1) + 1",
    explanation:
      "If n is the lesser integer, then n(n + 2) = 195, so n² + 2n − 195 = 0 and (n − 13)(n + 15) = 0. The positive solution is 13, so the greater integer is 15.",
  }),
  typed("035", "nonlinear-equations", "hard", {
    stem: "y = x² − 6x + 14\ny = 2x + k\n\nIn the given system of equations, k is a constant. The graphs of the equations meet at exactly one point in the xy-plane. What is the value of k?",
    acceptedAnswers: ["-2"],
    compute: "14 - 8 * 8 / 4",
    explanation:
      "Setting the expressions equal gives x² − 8x + (14 − k) = 0. There is one solution when 64 − 4(14 − k) = 0, so 14 − k = 16 and k = −2.",
  }),
  choice("036", "nonlinear-functions", "medium", {
    stem: "The graph of y = f(x) is a parabola with its vertex at the marked point. What is the vertex of the graph of y = f(x + 3) − 1?",
    figure: {
      type: "plot",
      alt: "A parabola that opens downward, with its vertex marked at (2, 6). It passes through (0, 2) and (4, 2).",
      x: { min: -4, max: 7, step: 1, label: "x" },
      y: { min: -4, max: 8, step: 1, label: "y" },
      curves: [{ expression: "6 - (x - 2) ** 2", from: -1.1, to: 5.1 }],
      points: [[2, 6]],
    },
    options: [
      [
        "(5, 5)",
        "Replacing x with x + 3 moves a graph to the left rather than to the right.",
      ],
      ["(−1, 7)", "Subtracting 1 moves the graph down rather than up."],
      ["(5, 7)", "Both moves are in the wrong direction."],
      ["(−1, 5)", null],
    ],
    near: "A",
    // (p, q) is the vertex when f(p + 3) − 1 = q and p + 3 = 2.
    verification: {
      kind: "predicate",
      variables: ["p", "q"],
      condition: "p + 3 === 2 && 6 - (p + 3 - 2) ** 2 - 1 === q",
      choicePoints: { A: [5, 5], B: [-1, 7], C: [5, 7], D: [-1, 5] },
    },
    explanation:
      "The vertex of the given graph is (2, 6), and the change moves every point 3 units left and 1 unit down.",
  }),
  choice("037", "equivalent-expressions", "medium", {
    stem: "Which expression is equivalent to (x² − 9)/(x² + 5x + 6), where x > 0?",
    options: [
      ["(x + 3)/(x + 2)", "The factor x + 3 cancels, and x − 3 is what stays."],
      ["(x − 3)/(x + 2)", null],
      [
        "−9/(5x + 6)",
        "The x² terms are not factors of the entire numerator and denominator, so they do not cancel.",
      ],
      ["(x − 3)/(x + 3)", "This cancels x + 3 on top and x + 2 on the bottom."],
    ],
    near: "A",
    // x is replaced by x² + 1 so that every tested value is positive.
    verification: {
      kind: "expression",
      variables: ["x"],
      compute:
        "((x ** 2 + 1) * (x ** 2 + 1) - 9) / ((x ** 2 + 1) * (x ** 2 + 1) + 5 * (x ** 2 + 1) + 6)",
      choiceExpressions: {
        A: "((x ** 2 + 1) + 3) / ((x ** 2 + 1) + 2)",
        B: "((x ** 2 + 1) - 3) / ((x ** 2 + 1) + 2)",
        C: "-9 / (5 * (x ** 2 + 1) + 6)",
        D: "((x ** 2 + 1) - 3) / ((x ** 2 + 1) + 3)",
      },
    },
    explanation:
      "The numerator is (x − 3)(x + 3), and the denominator is (x + 2)(x + 3). The factor x + 3 cancels.",
  }),
  typed("038", "equivalent-expressions", "easy", {
    stem: "The expression 5(2x + 3) − 4x is equivalent to ax + 15, where a is a constant. What is the value of a?",
    acceptedAnswers: ["6"],
    compute: "5 * 2 - 4",
    explanation: "5(2x + 3) − 4x = 10x + 15 − 4x = 6x + 15, so a = 6.",
  }),

  // ---------- Geometry and trigonometry ----------
  typed("039", "lines-angles-triangles", "medium", {
    stem: "The measures of the angles of a triangle are in the ratio 2 to 3 to 7. What is the measure, in degrees, of the greatest angle?",
    acceptedAnswers: ["105"],
    compute: "180 * 7 / (2 + 3 + 7)",
    explanation:
      "The parts add to 12, so each part is 180°/12 = 15°, and the greatest angle is 7(15°) = 105°.",
  }),
  typed("040", "lines-angles-triangles", "hard", {
    stem: "Triangle ABC is similar to triangle DEF, where A, B, and C correspond to D, E, and F. In triangle ABC, AB = 8, BC = 12, and AC = 10. The perimeter of triangle DEF is 75. What is the length of side EF?",
    acceptedAnswers: ["30"],
    compute: "12 * 75 / (8 + 12 + 10)",
    explanation:
      "The perimeter of ABC is 30, so the scale factor is 75/30 = 2.5. EF corresponds to BC, and 12(2.5) = 30.",
  }),
  choice("041", "right-triangles-trig", "medium", {
    stem: "In right triangle JKL, angle L is a right angle, JL = 9, and JK = 15. What is the value of tan J?",
    options: [
      ["3/5", "This is cos J, the side next to J over the hypotenuse."],
      ["3/4", "This is tan K, because the two legs are switched."],
      ["4/5", "This is sin J, the side opposite J over the hypotenuse."],
      ["4/3", null],
    ],
    near: "B",
    values: ["Math.sqrt(15 * 15 - 9 * 9) / 9", ["3 / 5", "3 / 4", "4 / 5", "4 / 3"]],
    explanation:
      "The other leg is KL = √(15² − 9²) = 12. It is opposite J, and JL is next to J, so tan J = 12/9 = 4/3.",
  }),
  typed("042", "circles", "hard", {
    stem: "In a circle with center O, arc AB has a length of 6π, and angle AOB has a measure of 120°. What is the area of the circle divided by π?",
    acceptedAnswers: ["81"],
    compute: "(6 * 360 / 120 / 2) ** 2",
    explanation:
      "The arc is 120/360 = 1/3 of the circle, so the circumference is 18π and the radius is 9. The area is 81π, and 81π/π = 81.",
  }),
  choice("043", "area-volume", "medium", {
    stem: "A cylinder has a radius of r and a height of h. A second cylinder has twice the radius and half the height. The volume of the second cylinder is how many times the volume of the first?",
    options: [
      ["1", "The doubling would cancel the halving only if the radius were not squared."],
      ["4", "This omits the change in height."],
      ["2", null],
      ["8", "This cubes the 2, and only the radius is doubled."],
    ],
    near: "A",
    values: ["2 ** 2 / 2", ["1", "4", "2", "8"]],
    explanation: "V = πr²h, so the new volume is π(2r)²(h/2) = 2πr²h.",
  }),
  typed("044", "area-volume", "easy", {
    stem: "A square has the same perimeter as a rectangle that is 5 feet wide and 13 feet long. What is the area, in square feet, of the square?",
    acceptedAnswers: ["81"],
    compute: "(2 * (5 + 13) / 4) ** 2",
    explanation:
      "The perimeter is 2(5 + 13) = 36, so each side of the square is 9 feet long, and its area is 81.",
  }),
];
