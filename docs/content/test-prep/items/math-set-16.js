// Sixteenth math set. It is weighted to data analysis. Every question is original.
import { mathKit } from "../math-kit.js";

const { choice, typed } = mathKit("tp-math-s16");

const axis = (min, max, step, label) => ({ min, max, step, label });

export const items = [
  // ---------- Statistical claims ----------
  choice("001", "statistical-claims", "easy", {
    stem: "A dentist wants to estimate the percentage of all adults in her town who floss every day. Which group would be the best sample?",
    options: [
      [
        "The first 200 adults who visit her office",
        "People who go to a dentist may take better care of their teeth than others.",
      ],
      [
        "200 adults who reply to an ad about dental floss",
        "People who choose to reply to such an ad are likely to be interested in floss.",
      ],
      ["200 adults chosen at random from a list of the town’s adults", null],
      [
        "All of the adults in her family and among her friends",
        "They know a dentist well, so they may floss more than others.",
      ],
    ],
    near: "A",
    // r: every adult in the town has the same chance to be chosen.
    verification: {
      kind: "predicate",
      variables: ["r"],
      condition: "r === 1",
      choicePoints: { A: [0], B: [0], C: [1], D: [0] },
    },
    explanation:
      "A random sample from the entire group gives each adult the same chance to be chosen, so it is the most likely to be like the group.",
  }),
  choice("002", "statistical-claims", "medium", {
    stem: "From the 1,900 dogs in a city’s registry, a veterinarian selected 160 at random. She assigned 80 of these dogs at random to eat food A for six months and the other 80 to eat food B. The dogs that ate food A had significantly healthier coats. Which is the most appropriate conclusion?",
    options: [
      [
        "Food A leads to healthier coats than food B does for the dogs in the registry.",
        null,
      ],
      [
        "Food A leads to healthier coats than food B does, but only for the 160 dogs.",
        "The 160 dogs were chosen at random from the registry, so the result reaches further.",
      ],
      [
        "Food A leads to healthier coats than food B does for all dogs in every city and country.",
        "Dogs outside of the registry had no chance to be selected.",
      ],
      [
        "Food A is linked to healthier coats, but no conclusion about cause is possible.",
        "The dogs were assigned to the foods at random, so a conclusion about cause is possible.",
      ],
    ],
    near: "B",
    // c: cause may be concluded. g: group size order (1 sample, 2 registry, 3 all dogs).
    verification: {
      kind: "predicate",
      variables: ["c", "g"],
      condition: "c === 1 && g === 2",
      choicePoints: { A: [1, 2], B: [1, 1], C: [1, 3], D: [0, 2] },
    },
    explanation:
      "Random selection lets the result apply to the entire registry. Random assignment lets it be about cause.",
  }),
  choice("003", "statistical-claims", "medium", {
    stem: "A study found that towns with more ice cream shops tend to have more swimming accidents. The towns were not assigned a number of shops. Which statement is the best explanation of why this does not show that ice cream shops cause accidents?",
    options: [
      [
        "A study must include every town in a country before it can show a relationship.",
        "A good sample is enough to show a relationship.",
      ],
      ["Another factor, such as warm weather, could raise both numbers.", null],
      [
        "The number of accidents was not measured in the same units as the number of shops.",
        "Two related quantities may have different units.",
      ],
      [
        "The relationship is positive, and only a negative relationship can show a cause.",
        "The direction of a relationship does not decide whether it shows a cause.",
      ],
    ],
    near: "A",
    // f: names a third factor that nothing in the study rules out.
    verification: {
      kind: "predicate",
      variables: ["f"],
      condition: "f === 1",
      choicePoints: { A: [0], B: [1], C: [0], D: [0] },
    },
    explanation:
      "Without random assignment, a third factor may explain both. Warm towns may have more ice cream shops and also more swimmers.",
  }),
  choice("004", "statistical-claims", "hard", {
    stem: "Two researchers studied whether a phone app helps adults to walk more.\n\nStudy 1: 90 adults who had already chosen to use the app were compared with 90 adults, chosen at random, who had not.\nStudy 2: 90 volunteers were assigned at random either to use the app or not to use it.\n\nIn each study, the adults who used the app walked more. Which statement is true?",
    options: [
      [
        "Study 1 supports a conclusion about cause, and Study 2 does not.",
        "In Study 1, the adults decided for themselves whether to use the app.",
      ],
      ["Study 2 supports a conclusion about cause, and Study 1 does not.", null],
      [
        "Both studies support a conclusion about cause, since both found the same result.",
        "The same result can come from people who already walk more choosing the app.",
      ],
      [
        "Neither study supports a conclusion about cause, since neither one included all adults.",
        "A conclusion about cause needs random assignment and does not need all adults.",
      ],
    ],
    near: "C",
    // a, b: random assignment in Study 1 and in Study 2, as the choice treats it.
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 0 && b === 1",
      choicePoints: { A: [1, 0], B: [0, 1], C: [1, 1], D: [0, 0] },
    },
    explanation:
      "Only Study 2 used random assignment. In Study 1, people who like to walk may have been more likely to choose the app.",
  }),
  choice("005", "statistical-claims", "hard", {
    stem: "A state has 3,200 school buses. An inspector chose 200 of them at random and found that buses with an engine heater used less fuel, on average, than buses without one. He concluded that adding heaters to all of the state’s buses would cut fuel use. Which is the best evaluation of his conclusion?",
    options: [
      [
        "It is not justified, because 200 buses are too few to say anything about 3,200.",
        "A random sample of 200 can represent the 3,200 buses.",
      ],
      [
        "It is justified, because the buses were chosen at random.",
        "Random selection lets a result apply to the group, but it does not show a cause.",
      ],
      [
        "It is justified, because the difference in fuel use was found in both kinds of buses.",
        "A difference between two types of buses may have a cause other than the heaters.",
      ],
      [
        "It is not justified, because the buses were not assigned at random to have a heater.",
        null,
      ],
    ],
    near: "B",
    // j: the choice says that the conclusion is justified. r: the reason is about assignment.
    verification: {
      kind: "predicate",
      variables: ["j", "r"],
      condition: "j === 0 && r === 1",
      choicePoints: { A: [0, 0], B: [1, 0], C: [1, 0], D: [0, 1] },
    },
    explanation:
      "Buses with heaters may be newer or drive shorter routes. Without random assignment, the study shows a link rather than a cause.",
  }),

  // ---------- One-variable data ----------
  typed("006", "one-variable-data", "medium", {
    stem: "The bar graph shows the number of eggs that a hen laid in each of 12 weeks. What is the mean number of eggs per week?",
    figure: {
      type: "bars",
      alt: "Bar graph of the number of weeks for each number of eggs. 3 eggs: 2 weeks. 4 eggs: 3 weeks. 5 eggs: 4 weeks. 6 eggs: 1 week. 7 eggs: 2 weeks.",
      y: axis(0, 5, 1, "Number of weeks"),
      categories: ["3 eggs", "4", "5", "6", "7"],
      series: [{ name: "Weeks", values: [2, 3, 4, 1, 2] }],
    },
    acceptedAnswers: ["29/6", "4.833"],
    compute: "R(3 * 2 + 4 * 3 + 5 * 4 + 6 * 1 + 7 * 2, 12)",
    explanation:
      "The total number of eggs is 3(2) + 4(3) + 5(4) + 6(1) + 7(2) = 58. The mean is 58/12 = 29/6, or about 4.83.",
  }),
  choice("007", "one-variable-data", "medium", {
    stem: "The table shows the prices of 7 houses on a street. A mansion that costs $4,000,000 is then built on the street. Which statement best describes how the mean and the median price change?",
    table: {
      title: "Prices of houses",
      columns: ["Price", "Number of houses"],
      rows: [
        ["$210,000", "1"],
        ["$230,000", "2"],
        ["$240,000", "3"],
        ["$260,000", "1"],
      ],
      data: "illustrative",
    },
    options: [
      [
        "Both increase, and the median increases more.",
        "The two middle prices are $240,000 with or without the mansion.",
      ],
      [
        "The median increases, and the mean stays the same.",
        "The mean uses every price, so it must rise.",
      ],
      ["Neither of them changes.", "The mean rises, because $4,000,000 is far above it."],
      ["The mean increases, and the median stays the same.", null],
    ],
    near: "A",
    // m and d: the change in the mean and in the median (1 up, 0 none).
    verification: {
      kind: "predicate",
      variables: ["m", "d"],
      condition: "m === 1 && d === Math.sign((240 + 240) / 2 - 240)",
      choicePoints: { A: [1, 1], B: [0, 1], C: [0, 0], D: [1, 0] },
    },
    explanation:
      "The median of the 7 prices is $240,000. With 8 prices, the two in the middle are both $240,000, so the median does not change. The mean is pulled far up by one very large value.",
  }),
  typed("008", "one-variable-data", "hard", {
    stem: "The mean of a data set of 10 numbers is 24. After two of the numbers are removed, the mean of the remaining 8 numbers is 21. What is the mean of the two numbers that were removed?",
    acceptedAnswers: ["36"],
    compute: "(10 * 24 - 8 * 21) / 2",
    explanation:
      "The sum of all 10 numbers is 240, and the sum of the remaining 8 is 168. The two numbers that were removed have a sum of 72, so their mean is 36.",
  }),
  choice("009", "one-variable-data", "hard", {
    stem: "Data set F has 15 positive numbers with a mean of 40 and a standard deviation of 6. Data set G is made by adding 10 to each number in data set F. Which statement about the two data sets is true?",
    options: [
      [
        "The mean of G is 50, and its standard deviation is 16.",
        "Adding the same number to each value does not spread the values out.",
      ],
      ["The mean of G is 50, and its standard deviation is 6.", null],
      [
        "The mean of G is 40, and its standard deviation is 16.",
        "Each value rises by 10, so the mean rises by 10 as well.",
      ],
      [
        "The mean of G is 40, and its standard deviation is 6.",
        "Each value rises by 10, so the mean rises by 10 as well.",
      ],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["m", "s"],
      condition: "m === 40 + 10 && s === 6",
      choicePoints: { A: [50, 16], B: [50, 6], C: [40, 16], D: [40, 6] },
    },
    explanation:
      "Every number moves up by 10, so the mean does as well. The distances between the numbers remain the same, so the standard deviation remains 6.",
  }),
  typed("010", "one-variable-data", "hard", {
    stem: "The five numbers in a data set are 7, 11, 12, 18, and n, where n is an integer. The mean of the data set is equal to its median. What is the greatest possible value of n?",
    acceptedAnswers: ["12"],
    compute: "5 * 12 - (7 + 11 + 12 + 18)",
    explanation:
      "If n is 12 or more, the median is 12, and the mean is 12 when the sum is 60: n = 60 − 48 = 12. This works, and no greater n gives a mean of 12.",
  }),

  // ---------- Probability ----------
  typed("011", "probability", "easy", {
    stem: "A class of 28 students has 12 students who play a sport. If one student is chosen at random, what is the probability that the student does not play a sport?",
    acceptedAnswers: ["4/7", ".5714", "0.571"],
    compute: "R(28 - 12, 28)",
    explanation:
      "There are 28 − 12 = 16 students who do not play a sport, and 16/28 = 4/7.",
  }),
  typed("012", "probability", "medium", {
    stem: "The table shows the results of a hearing test for 250 workers at an airport. If one of the workers who wear ear protection is selected at random, what is the probability that the worker has hearing loss?",
    table: {
      title: "Hearing tests",
      columns: ["Ear protection", "Hearing loss", "No hearing loss"],
      rows: [
        ["Worn", "12", "148"],
        ["Not worn", "27", "63"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["3/40", ".075", "0.075"],
    compute: "R(12, 12 + 148)",
    explanation:
      "Look only at the workers who wear protection: 12 + 148 = 160. Of these, 12 have hearing loss, and 12/160 = 3/40.",
  }),
  typed("013", "probability", "hard", {
    stem: "The table shows the numbers of red and white flowers of two sizes in a garden, where n is a constant. If one of the red flowers is selected at random, the probability that it is large is 2/5. If one of all the flowers in the garden is selected at random, what is the probability that it is both red and large?",
    table: {
      title: "Flowers in a garden",
      columns: ["Color", "Large", "Small"],
      rows: [
        ["Red", "n", "36"],
        ["White", "14", "46"],
      ],
      data: "illustrative",
    },
    acceptedAnswers: ["1/5", ".2", "0.2"],
    compute: "R(24, 24 + 36 + 14 + 46)",
    explanation:
      "Three-fifths of the red flowers are small, so there are 36 ÷ (3/5) = 60 red flowers, and n = 24. The garden has 60 + 60 = 120 flowers, and 24/120 = 1/5.",
  }),
  choice("014", "probability", "hard", {
    stem: "In a group of 400 people, 2% have a certain condition. A test finds the condition in every person who has it. It also gives a positive result, by mistake, for 5% of the people who do not have it. If a person with a positive result is chosen at random, which is closest to the probability that the person has the condition?",
    options: [
      [
        "0.95",
        "This is the share of the people without the condition who receive a correct result.",
      ],
      ["0.29", null],
      ["0.05", "This is the rate of mistakes among people without the condition."],
      ["0.02", "This is the share of the entire group that has the condition."],
    ],
    near: "A",
    // p: the probability times 100, rounded.
    verification: {
      kind: "predicate",
      variables: ["p"],
      condition: "p === Math.round((100 * 8) / (8 + 392 / 20))",
      choicePoints: { A: [95], B: [29], C: [5], D: [2] },
    },
    explanation:
      "Of the 400 people, 8 have the condition, and all 8 test positive. Of the other 392, 5% is about 20, and these also test positive. Therefore, about 8 of 28 positive results are correct, and 8/28 is about 0.29.",
  }),
  typed("015", "probability", "hard", {
    stem: "At a school, 60% of the students are juniors and the rest are seniors. Of the juniors, 25% have a job. Of the seniors, 45% have a job. If one of the students who have a job is selected at random, what is the probability that the student is a senior?",
    acceptedAnswers: ["6/11", ".5454", ".5455", "0.545"],
    compute: "R(40 * 45, 40 * 45 + 60 * 25)",
    explanation:
      "Imagine 100 students. Of 60 juniors, 15 have a job. Of 40 seniors, 18 have a job. Therefore, 18 of the 33 students with a job are seniors, and 18/33 = 6/11.",
  }),

  // ---------- Inference ----------
  typed("016", "inference", "easy", {
    stem: "A baker checked 40 rolls chosen at random from one day’s 1,200 rolls. She found that 3 of them were burnt. Based on the sample, how many of the day’s rolls would be expected to be burnt?",
    acceptedAnswers: ["90"],
    compute: "1200 * 3 / 40",
    explanation: "The share in the sample is 3/40, and (3/40)(1,200) = 90.",
  }),
  choice("017", "inference", "medium", {
    stem: "Based on a random sample, a biologist estimates that the mean length of all of the fish in a pond is 21.5 centimeters, with a margin of error of 0.8 centimeters. Which statement is the best interpretation of the margin of error?",
    options: [
      [
        "It is plausible that the mean length of all of the fish is between 20.7 and 22.3 centimeters.",
        null,
      ],
      [
        "It is certain that every one of the fish in the pond is between 20.7 and 22.3 centimeters long.",
        "The margin of error concerns the mean rather than single fish.",
      ],
      [
        "The biologist measured each fish with an error of 0.8 centimeters.",
        "The margin comes from using a sample rather than from mistakes in measuring.",
      ],
      [
        "The lengths of the fish in the sample differ by at most 0.8 centimeters.",
        "This would be about the range of the sample.",
      ],
    ],
    near: "B",
    // l and h: the ends of the interval. m: the statement is about the mean of all fish.
    verification: {
      kind: "predicate",
      variables: ["l", "h", "m"],
      condition: "l === 215 - 8 && h === 215 + 8 && m === 1",
      choicePoints: {
        A: [207, 223, 1],
        B: [207, 223, 0],
        C: [0, 8, 0],
        D: [0, 8, 0],
      },
    },
    explanation:
      "Subtract and add the margin of error: 21.5 − 0.8 = 20.7 and 21.5 + 0.8 = 22.3. The interval gives plausible values for the mean of the entire pond.",
  }),
  typed("018", "inference", "medium", {
    stem: "In a random sample of 250 of a city’s households, 38% have a pet. The margin of error is 6 percentage points. The city has 45,000 households. Based on the sample, what is the greatest number of the city’s households that could plausibly have a pet?",
    acceptedAnswers: ["19800"],
    compute: "45000 * (38 + 6) / 100",
    explanation:
      "The greatest plausible percentage is 38% + 6% = 44%, and 0.44(45,000) = 19,800.",
  }),
  choice("019", "inference", "hard", {
    stem: "In a random sample of a town’s voters, 47% said that they will vote for Ito and 53% said that they will vote for Reed. The margin of error for each percentage is 4 percentage points. A reporter writes, “Reed will win.” Which is the best evaluation of the claim, based on the poll?",
    options: [
      [
        "The claim is supported, because 53% is greater than 47%.",
        "These are results from a sample, and the percentages for all voters may differ.",
      ],
      [
        "The claim is supported, because the difference of 6 points is greater than 4 points.",
        "Each percentage can be off by 4 points, so a difference of 6 can disappear.",
      ],
      [
        "The claim is not supported, because it is plausible that fewer than half of all voters support Reed.",
        null,
      ],
      [
        "The claim is not supported, because it is plausible that every voter in the sample changed sides after the poll was taken.",
        "The margin of error concerns sampling rather than changes of mind.",
      ],
    ],
    near: "B",
    // s: the choice calls the claim supported. l: the low end for Reed that it uses.
    verification: {
      kind: "predicate",
      variables: ["s", "l"],
      condition: "s === (53 - 4 > 50 ? 1 : 0) && l === 53 - 4",
      choicePoints: { A: [1, 53], B: [1, 53], C: [0, 49], D: [0, 0] },
    },
    explanation:
      "The plausible values for Reed go from 49% to 57%. Since 49% is less than half, Reed’s win is likely but not sure.",
  }),
  choice("020", "inference", "hard", {
    stem: "A researcher takes a random sample of 100 students at a university and estimates the mean number of hours that all students sleep. The margin of error is 0.6 hours. Which change to the sample is most likely to give a smaller margin of error?",
    options: [
      [
        "A random sample of 100 students at a university with more students",
        "With a large population, the size of the sample matters, not the size of the university.",
      ],
      [
        "A random sample of 50 students at the same university",
        "With half as many students, the estimate would be less precise.",
      ],
      [
        "The first 400 students who arrive at the library on a Monday morning",
        "This sample is not random, so its margin of error would have little meaning.",
      ],
      ["A random sample of 400 students at the same university", null],
    ],
    near: "C",
    // n: size of the sample. r: chosen at random.
    verification: {
      kind: "predicate",
      variables: ["n", "r"],
      condition: "n > 100 && r === 1",
      choicePoints: { A: [100, 1], B: [50, 1], C: [400, 0], D: [400, 1] },
    },
    explanation:
      "A larger random sample gives a more precise estimate, as long as the spread of the data is about the same.",
  }),

  // ---------- Two-variable data ----------
  typed("021", "two-variable-data", "medium", {
    stem: "The scatterplot shows the number of customers and the number of cups of lemonade sold at a stand on each of 7 days, along with a line of best fit. Based on the line, what is the predicted increase in cups sold for each increase of 10 customers?",
    figure: {
      type: "plot",
      alt: "Scatterplot of cups sold against customers, with a line of best fit through (0, 5) and (50, 45). The points are (8, 14), (15, 15), (20, 24), (28, 25), (34, 35), (40, 34), and (46, 43).",
      x: axis(0, 50, 5, "Customers"),
      y: axis(0, 50, 5, "Cups sold"),
      points: [
        [8, 14],
        [15, 15],
        [20, 24],
        [28, 25],
        [34, 35],
        [40, 34],
        [46, 43],
      ],
      lines: [
        {
          points: [
            [0, 5],
            [50, 45],
          ],
        },
      ],
    },
    acceptedAnswers: ["8"],
    compute: "10 * (45 - 5) / (50 - 0)",
    explanation:
      "The line passes through (0, 5) and (50, 45), so its slope is 40/50 = 0.8 cups for each customer. For 10 customers, this is 8 cups.",
  }),
  choice("022", "two-variable-data", "hard", {
    stem: "The table shows the mass of a radioactive sample at several times. Which equation best models the mass y, in grams, after x hours?",
    table: {
      title: "Mass of the sample",
      columns: ["Time (hours)", "Mass (grams)"],
      rows: [
        ["0", "800"],
        ["3", "401"],
        ["6", "199"],
        ["9", "101"],
      ],
      data: "illustrative",
    },
    options: [
      ["y = 800(1/2)ˣ", "This is cut in half every hour and not every 3 hours."],
      ["y = 800 − 133x", "This would be close to 0 after 6 hours."],
      ["y = 800(1/2)^(x/3)", null],
      ["y = 800(1/2)^(3x)", "This is cut in half three times every hour."],
    ],
    near: "A",
    // h: the number of hours in which the model is cut in half (0 if it is linear).
    verification: {
      kind: "predicate",
      variables: ["h"],
      condition: "Math.round(800 * 2 ** (-6 / h)) === 200",
      choicePoints: { A: [1], B: [-1], C: [3], D: [0.3333] },
    },
    explanation:
      "The mass is cut in half about every 3 hours: 800, 400, 200, 100. The exponent must increase by 1 for every 3 hours, so it is x/3.",
  }),
  typed("023", "two-variable-data", "hard", {
    stem: "The line of best fit for the relationship between the age x, in years, of 20 trees and their trunk width y, in inches, is y = 0.45x + 1.8. One of the trees has a trunk that is 1.2 inches wider than the line predicts. Its trunk is 21 inches wide. What is the age of the tree, in years?",
    acceptedAnswers: ["40"],
    compute: "(210 - 12 - 18) * 10 / 45",
    explanation:
      "The line predicts 21 − 1.2 = 19.8 inches for this tree. Then 0.45x + 1.8 = 19.8, so 0.45x = 18 and x = 40.",
  }),

  // ---------- Algebra ----------
  typed("024", "linear-equations-one", "hard", {
    stem: "A cyclist rides from home to a lake at 18 miles per hour and comes back on the same road at 12 miles per hour. The whole trip takes 2.5 hours. How many miles is it from her home to the lake?",
    acceptedAnswers: ["18"],
    compute: "(2.5 * 36) / (2 + 3)",
    explanation:
      "Let d be the distance. Then d/18 + d/12 = 2.5. Multiply by 36: 2d + 3d = 90, so d = 18.",
  }),
  choice("025", "linear-equations-two", "medium", {
    stem: "A company pays for a delivery with 3-ton trucks and 5-ton trucks. The equation 3a + 5b = 60 represents the trucks needed to carry 60 tons if every truck is full. If the company uses 5 more of the 3-ton trucks, how many fewer 5-ton trucks does it need?",
    options: [
      ["2", "This is the difference between 5 tons and 3 tons."],
      ["5", "The trucks do not carry the same load, so the numbers differ."],
      ["15", "This is the number of tons that the five extra trucks carry."],
      ["3", null],
    ],
    near: "B",
    values: ["5 * 3 / 5", ["2", "5", "15", "3"]],
    explanation:
      "Five more 3-ton trucks carry 15 more tons. This replaces 15/5 = 3 of the 5-ton trucks.",
  }),
  typed("026", "linear-functions", "hard", {
    stem: "The function f is linear, and f(x) = mx + b, where m and b are constants. For every value of x, f(x + 2) − f(x) = 7. If f(4) = 9, what is the value of b?",
    acceptedAnswers: ["-5"],
    compute: "9 - 4 * 7 / 2",
    explanation:
      "When x rises by 2, f(x) rises by 7, so m = 3.5. Then 9 = 3.5(4) + b, and b = −5.",
  }),
  typed("027", "linear-systems", "hard", {
    stem: "kx − 6y = 8\n10x − 15y = 20\n\nIn the given system of equations, k is a constant. The system has infinitely many solutions. What is the value of k?",
    acceptedAnswers: ["4"],
    compute: "10 * 6 / 15",
    explanation:
      "One equation must be a multiple of the other. Since −6 = (2/5)(−15) and 8 = (2/5)(20), k = (2/5)(10) = 4.",
  }),
  choice("028", "linear-inequalities", "medium", {
    stem: "A phone company offers two plans. Plan P costs $20 a month plus $4 for each gigabyte of data. Plan Q costs $38 a month plus $1 for each gigabyte. For which numbers of gigabytes, g, is plan Q less expensive than plan P?",
    options: [
      ["g > 18", "This is the difference between the two monthly fees."],
      ["g > 6", null],
      ["g < 6", "With little data, the lower fee of plan P makes it less expensive."],
      ["g > 11.6", "This adds the fees and does not subtract them."],
    ],
    near: "C",
    // The choice is right if it agrees with the costs at g = 5, 7, and 15.
    verification: {
      kind: "predicate",
      variables: ["a", "b", "c"],
      condition:
        "a === (38 + 5 < 20 + 20 ? 1 : 0) && b === (38 + 7 < 20 + 28 ? 1 : 0) && c === (38 + 15 < 20 + 60 ? 1 : 0)",
      choicePoints: { A: [0, 0, 0], B: [0, 1, 1], C: [1, 0, 0], D: [0, 0, 1] },
    },
    explanation: "Solve 38 + g < 20 + 4g. Then 18 < 3g, so g > 6.",
  }),

  // ---------- Proportion ----------
  typed("029", "ratios-rates", "hard", {
    stem: "A pump moves 3 gallons of water every 8 seconds. At this rate, how many minutes does it take the pump to move 900 gallons?",
    acceptedAnswers: ["40"],
    compute: "900 / 3 * 8 / 60",
    explanation:
      "There are 900/3 = 300 groups of 3 gallons, and each takes 8 seconds. That is 2,400 seconds, or 40 minutes.",
  }),
  typed("030", "percentages", "hard", {
    stem: "The number a is 60% less than the positive number b. The number b is 25% greater than the positive number c. The number a is what percent of c? (Disregard the percent symbol when you enter your answer.)",
    acceptedAnswers: ["50"],
    compute: "40 * 125 / 100",
    explanation:
      "Since a is 60% less than b, a = 0.4b. Since b = 1.25c, a = 0.4(1.25c) = 0.5c, which is 50% of c.",
  }),

  // ---------- Advanced math ----------
  choice("031", "equivalent-expressions", "hard", {
    stem: "Which expression is equivalent to (x² − 4x − 12)/(x² − 36), where x > 6?",
    options: [
      ["(4x + 12)/36", "Terms such as x² cannot be canceled one by one."],
      ["(x − 2)/(x + 6)", "The numerator has the factor x + 2 rather than x − 2."],
      ["(x + 2)/(x + 6)", null],
      ["(x + 2)/(x − 6)", "The factor x − 6 is the one that cancels."],
    ],
    near: "B",
    // The value at x = 10 is 48/64.
    values: [
      "R(100 - 40 - 12, 100 - 36)",
      ["R(52, 36)", "R(8, 16)", "R(12, 16)", "R(12, 4)"],
    ],
    explanation:
      "The numerator is (x − 6)(x + 2), and the denominator is (x − 6)(x + 6). Dividing both by x − 6 leaves (x + 2)/(x + 6).",
  }),
  typed("032", "nonlinear-equations", "medium", {
    stem: "√(3x + 4) = x − 2\n\nWhat value of x is the solution to the given equation?",
    acceptedAnswers: ["7"],
    compute: "4 + 3",
    explanation:
      "Square both sides: 3x + 4 = x² − 4x + 4, so x² − 7x = 0 and x is 0 or 7. For x = 0, the left side is 2 and the right side is −2, so 0 is not a solution. The solution is 7.",
  }),
  typed("033", "nonlinear-equations", "hard", {
    stem: "y = x² − 6x + 14\ny = 2x + c\n\nIn the given system of equations, c is a constant. The graphs of the equations in the xy-plane intersect at exactly one point. What is the value of c?",
    acceptedAnswers: ["-2"],
    compute: "14 - (6 + 2) ** 2 / 4",
    explanation:
      "Setting the two equal gives x² − 8x + (14 − c) = 0. One solution means that the discriminant is 0: 64 − 4(14 − c) = 0. Then 14 − c = 16, and c = −2.",
  }),
  choice("034", "nonlinear-functions", "medium", {
    stem: "The graph of y = f(x), a quadratic function, is shown. Which equation defines f?",
    figure: {
      type: "plot",
      alt: "A parabola in the xy-plane that opens downward. It crosses the x-axis at −1 and 5, and its highest point is (2, 9). It crosses the y-axis at 5.",
      x: axis(-3, 7, 1, "x"),
      y: axis(-4, 10, 2, "y"),
      curves: [{ expression: "9 - (x - 2) ** 2", from: -1.6, to: 5.6 }],
    },
    options: [
      ["f(x) = −(x − 2)² + 9", null],
      ["f(x) = −(x + 2)² + 9", "The highest point of this graph is at x = −2."],
      ["f(x) = (x − 2)² + 9", "This parabola opens upward."],
      ["f(x) = −(x + 1)(x + 5)", "This one crosses the x-axis at −1 and −5."],
    ],
    near: "B",
    // The graph passes through (0, 5) and (5, 0).
    verification: {
      kind: "predicate",
      variables: ["a", "b"],
      condition: "a === 5 && b === 0",
      choicePoints: { A: [5, 0], B: [5, -40], C: [13, 18], D: [-5, -60] },
    },
    explanation:
      "The vertex is (2, 9), and the graph opens downward, so f(x) = −(x − 2)² + 9. As a check, f(0) = −4 + 9 = 5.",
  }),
  typed("035", "nonlinear-functions", "hard", {
    stem: "The function P(t) = 1,200(1.21)^(t/2) models the number of members of a club t years after it opened. The number of members increases by p% each year. What is the value of p?",
    acceptedAnswers: ["10"],
    compute: "Math.sqrt(121 * 100) - 100",
    explanation:
      "Rewrite the function: (1.21)^(t/2) = (√1.21)ᵗ = (1.1)ᵗ. Therefore, the number is multiplied by 1.1 each year, an increase of 10%.",
  }),
  choice("036", "nonlinear-functions", "hard", {
    stem: "The function h(t) = −16t² + 64t + 5 gives the height, in feet, of a ball t seconds after it is thrown. Which equivalent form shows the greatest height of the ball as a constant or coefficient?",
    options: [
      ["h(t) = −16t(t − 4) + 5", "This form shows when the ball is back at 5 feet."],
      ["h(t) = 5 − 16(t² − 4t)", "This form shows the starting height, 5."],
      ["h(t) = 69 − 16(t − 2)²", null],
      [
        "h(t) = 53 − 16(t − 1)(t − 3)",
        "This is equivalent, but 53 is the height at 1 and at 3 seconds.",
      ],
    ],
    near: "D",
    // m: the constant that each form shows. The greatest height is h(2).
    verification: {
      kind: "predicate",
      variables: ["m"],
      condition: "m === -16 * 4 + 64 * 2 + 5",
      choicePoints: { A: [5], B: [5], C: [69], D: [53] },
    },
    explanation:
      "In vertex form, the squared part is never less than 0, so h(t) is at most 69. The ball reaches 69 feet at t = 2.",
  }),

  // ---------- Geometry ----------
  typed("037", "area-volume", "hard", {
    stem: "A tank in the shape of a rectangular prism is 50 centimeters long and 30 centimeters wide. It holds water to a depth of 20 centimeters. A stone is placed in the tank and is completely covered by the water, which rises to a depth of 22.4 centimeters. What is the volume of the stone, in cubic centimeters?",
    acceptedAnswers: ["3600"],
    compute: "50 * 30 * (224 - 200) / 10",
    explanation:
      "The water rises by 2.4 centimeters. The stone takes up the same volume as this layer: 50(30)(2.4) = 3,600 cubic centimeters.",
  }),
  typed("038", "area-volume", "medium", {
    stem: "The figure shows a parallelogram in the xy-plane. What is its area, in square units?",
    figure: {
      type: "plot",
      alt: "Parallelogram ABCD in the xy-plane with A at (1, 1), B at (8, 1), C at (10, 6), and D at (3, 6).",
      x: axis(0, 11, 1, "x"),
      y: axis(0, 7, 1, "y"),
      lines: [
        {
          points: [
            [1, 1],
            [8, 1],
            [10, 6],
            [3, 6],
            [1, 1],
          ],
        },
      ],
      points: [
        [1, 1],
        [8, 1],
        [10, 6],
        [3, 6],
      ],
      labels: [
        { at: [0.6, 0.6], text: "A" },
        { at: [8.4, 0.6], text: "B" },
        { at: [10.4, 6.3], text: "C" },
        { at: [2.6, 6.3], text: "D" },
      ],
    },
    acceptedAnswers: ["35"],
    compute: "(8 - 1) * (6 - 1)",
    explanation:
      "The base AB is 8 − 1 = 7 units long. The height is the vertical distance between the parallel sides, 6 − 1 = 5. The area is 7(5) = 35.",
  }),
  choice("039", "lines-angles-triangles", "hard", {
    stem: "In triangle ABC, the measure of angle A is 40°, and the measure of angle B is greater than the measure of angle C. Which is a possible measure of angle B?",
    options: [
      ["70°", "Then angle C is also 70°, and the two are equal."],
      ["62°", "Then angle C is 78°, which is greater."],
      ["140°", "Then nothing is left for angle C."],
      ["96°", null],
    ],
    near: "A",
    verification: {
      kind: "predicate",
      variables: ["b"],
      condition: "b > 140 - b && b < 140",
      choicePoints: { A: [70], B: [62], C: [140], D: [96] },
    },
    explanation:
      "Angles B and C have a sum of 140°. For B to be greater than C, it must be more than 70° and less than 140°.",
  }),
  typed("040", "right-triangles-trig", "medium", {
    stem: "A ladder leans against a wall and makes an angle of 60° with the ground. The foot of the ladder is 7 feet from the wall. What is the length of the ladder, in feet?",
    acceptedAnswers: ["14"],
    compute: "7 * 2",
    explanation:
      "The wall, the ground, and the ladder form a 30°-60°-90° triangle. The side on the ground is the short leg, and the hypotenuse is twice as long: 14 feet.",
  }),
  choice("041", "right-triangles-trig", "hard", {
    stem: "In triangle ABC, angle C is a right angle, and cos A = 0.6. Triangle DEF is similar to triangle ABC, where A, B, and C correspond to D, E, and F. Each side of triangle DEF is 3 times as long as the corresponding side of triangle ABC. What is the value of cos E?",
    options: [
      ["0.2", "Ratios of sides do not change with the size of the triangle."],
      ["0.6", "This is cos D, since D corresponds to A."],
      ["1.8", "A cosine is never greater than 1."],
      ["0.8", null],
    ],
    near: "B",
    values: ["R(8, 10)", ["R(2, 10)", "R(6, 10)", "R(18, 10)", "R(8, 10)"]],
    explanation:
      "Angle E is equal to angle B. Since cos A = 6/10, the sides are in the ratio 6 to 8 to 10, and cos B is the other leg over the hypotenuse, 8/10.",
  }),
  typed("042", "circles", "hard", {
    stem: "In the xy-plane, a circle has its center at (2, 5) and touches the line y = −3 at exactly one point. The equation of the circle is (x − 2)² + (y − 5)² = k, where k is a constant. What is the value of k?",
    acceptedAnswers: ["64"],
    compute: "(5 + 3) ** 2",
    explanation:
      "The circle is tangent to the line, so its radius is the distance from the center to the line: 5 − (−3) = 8. Then k = 8² = 64.",
  }),
];
