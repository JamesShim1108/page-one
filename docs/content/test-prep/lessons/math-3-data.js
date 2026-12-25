// Lessons for Problem-Solving and Data Analysis. Every example, study, and number is
// original, and all data is made up for practice.
import { axis, check, example, lesson, order, part, plot, sort, table } from "./kit.js";

export const lessons = [
  lesson("math-ratios-rates", {
    minutes: 7,
    lead: "Rates and unit changes look easy, and that is the danger. Write the units, let them cancel, and the arithmetic takes care of itself.",
    parts: [
      part(
        "Set up one clean proportion.",
        [
          "A ratio compares two amounts. If it stays the same as things scale up, write two equal fractions with the same unit on top in both.",
          example(
            "Paint",
            "3 cups of blue go with 5 cups of white. How much blue goes with 40 cups of white?",
            [
              ["Put the same thing on top.", "blue/white = 3/5 = b/40"],
              ["Find the factor.", "5 became 40, so everything is 8 times as large."],
              ["Scale the other part.", "b = 3 · 8 = 24 cups"],
            ],
          ),
          [
            "Part or whole?",
            "In a 3 to 5 mix, blue is 3/8 of the total, not 3/5. If the question gives the total, use 8 parts.",
          ],
        ],
        check(
          "The ratio of cats to dogs at a shelter is 2 to 7. There are 36 animals in all. How many are cats?",
          [
            ["8", null],
            ["28", "That is the number of dogs."],
            ["10.3", "This uses 2/7 of the total, but there are 9 parts in all."],
          ],
          "2 of every 9 animals are cats, and 36 ÷ 9 = 4 groups.",
          () => (2 / 9) * 36,
        ),
      ),
      part(
        "Cancel the units.",
        [
          "To change units, multiply by a fraction that equals 1, such as 60 minutes over 1 hour. Put the unit you want to lose where it will cancel.",
          example(
            "Two changes at once",
            "A cheetah runs 90 feet per second. How many miles per hour is that? (1 mile = 5,280 feet)",
            [
              ["Start with what you have.", "90 feet / 1 second"],
              ["Lose the seconds.", "× 3,600 seconds / 1 hour = 324,000 feet per hour"],
              ["Lose the feet.", "× 1 mile / 5,280 feet = about 61.4 miles per hour"],
              [
                "Ask if it makes sense.",
                "It is a little slower than highway traffic. That fits a cheetah.",
              ],
            ],
          ),
        ],
        check(
          "A pump moves 15 liters each minute. How many liters does it move in 2.5 hours?",
          [
            ["37.5", "Change the hours to minutes first."],
            ["900", "That is one hour."],
            ["2,250", null],
          ],
          "2.5 hours is 150 minutes, and 15 · 150 = 2,250.",
          () => 15 * 2.5 * 60,
        ),
      ),
      part(
        "Square and cubic units.",
        [
          "1 yard is 3 feet, but 1 square yard is a square that is 3 feet on each side. It holds 3 × 3 = 9 square feet. A cubic yard holds 3 × 3 × 3 = 27 cubic feet.",
          table(
            "Use the factor once for each dimension",
            ["Measure", "1 meter = 100 cm, so…"],
            [
              ["Length", "1 m = 100 cm"],
              ["Area", "1 m² = 100² = 10,000 cm²"],
              ["Volume", "1 m³ = 100³ = 1,000,000 cm³"],
            ],
          ),
        ],
        check(
          "A garden bed covers 6 square feet. How many square inches is that? (1 foot = 12 inches)",
          [
            ["72", "Use the 12 twice, because area has two dimensions."],
            ["864", null],
            ["5,184", "Square the 12, but not the 6."],
          ],
          "1 square foot is 12 × 12 = 144 square inches, and 6 · 144 = 864.",
          () => 6 * 144,
        ),
      ),
    ],
    recap: [
      "Same unit on top in both fractions.",
      "Write the units and let them cancel.",
      "Square the factor for area. Cube it for volume.",
    ],
  }),

  lesson("math-percentages", {
    minutes: 8,
    lead: "Every percent question gets easier when you turn the change into one number to multiply by.",
    parts: [
      part(
        "Percent of what?",
        [
          "A percent is always of something. Find the whole first. Then “is” means equals, “of” means times, and the percent becomes a decimal.",
          table(
            "Three questions, one sentence",
            ["Question", "Equation", "Answer"],
            [
              ["What is 30% of 80?", "x = 0.30 · 80", "24"],
              ["24 is what percent of 80?", "24 = p · 80", "p = 0.30, or 30%"],
              ["24 is 30% of what?", "24 = 0.30 · w", "80"],
            ],
          ),
        ],
        check(
          "45 students are 18% of a school. How many students are in the school?",
          [
            ["8.1", "That is 18% of 45. Here, 45 is the part and not the whole."],
            ["250", null],
            ["225", "Divide 45 by 0.18, not by 0.20."],
          ],
          "45 = 0.18w, so w = 45 ÷ 0.18.",
          () => Math.round(45 / 0.18),
        ),
      ),
      part(
        "One factor for each change.",
        [
          "Going up 8% means you have 108% of what you had, so multiply by 1.08. Going down 8% leaves 92%, so multiply by 0.92.",
          sort(
            "Which factor?",
            "Choose what to multiply by.",
            ["1.05", "1.5", "0.95", "0.5"],
            [
              ["Up 5%", 0, "100% + 5% = 105%."],
              ["Up 50%", 1, "100% + 50% = 150%."],
              ["Down 5%", 2, "100% − 5% = 95%."],
              ["Half off", 3, "50% is left."],
              ["5% sales tax added", 0, "You pay 105% of the price."],
              ["Loses 5% of its value", 2, "95% of the value is left."],
            ],
          ),
          "For several changes in a row, multiply the factors. Up 20% and then down 20% is 1.20 × 0.80 = 0.96. You end 4% below where you began, because the second 20% is taken from a larger amount.",
        ],
        check(
          "A price rises 10% and then rises 10% again. What is the total increase?",
          [
            ["20%", "The second 10% is taken from a price that is already higher."],
            ["100%", "That would double the price."],
            ["21%", null],
          ],
          "1.10 × 1.10 = 1.21, so the price is 21% higher.",
          () => Math.round((1.1 * 1.1 - 1) * 100),
        ),
      ),
      part(
        "Go backward, and measure a change.",
        [
          "To undo a change, divide by its factor. To find the percent change, divide the difference by the old value. The old value is the one that came first in time.",
          example(
            "Before the discount",
            "A jacket costs $68 after a 15% discount. What was the original price?",
            [
              ["Find the factor.", "15% off leaves 85%, so the factor is 0.85."],
              ["Write the story.", "0.85 · original = 68"],
              ["Divide.", "original = 68 ÷ 0.85 = $80"],
              [
                "See why adding 15% fails.",
                "68 · 1.15 = 78.20, because that takes 15% of the wrong amount.",
              ],
            ],
          ),
        ],
        check(
          "A town grew from 4,000 people to 4,600. What was the percent increase?",
          [
            ["15%", null],
            ["13%", "This divides by the new number. Divide by the old one."],
            ["115%", "That is the new number as a percent of the old one."],
          ],
          "The increase is 600, and 600/4,000 = 0.15.",
          () => (600 / 4000) * 100,
        ),
      ),
    ],
    recap: [
      "Ask “percent of what?” before anything else.",
      "Turn each change into a factor, and multiply.",
      "Divide by the factor to go back. Divide by the old value to find a percent change.",
    ],
  }),

  lesson("math-one-variable-data", {
    minutes: 8,
    lead: "Mean, median, range, and standard deviation each describe a list of numbers in one way. The questions test what each one notices and what it ignores.",
    parts: [
      part(
        "Mean and median.",
        [
          "The mean is the total divided by the count, so it uses every number. The median is the middle number when the list is in order. With an even count, it is halfway between the two in the middle.",
          example(
            "A missing value",
            "Six quiz scores have a mean of 14. Five of them add up to 66. What is the sixth?",
            [
              ["Turn the mean into a total.", "6 · 14 = 84"],
              ["Subtract what you know.", "84 − 66 = 18"],
              ["Notice the shortcut.", "You never needed the five separate scores."],
            ],
          ),
        ],
        check(
          "What is the median of 12, 5, 9, 20, 5, 11?",
          [
            ["9", "With six numbers, the median is between the third and the fourth."],
            ["10", null],
            ["14.5", "Put the numbers in order first."],
          ],
          "In order: 5, 5, 9, 11, 12, 20. Halfway between 9 and 11 is 10.",
          () => (9 + 11) / 2,
        ),
      ),
      part(
        "What an outlier does.",
        [
          "One very large value pulls the mean toward it, but it hardly moves the median. So when a few values are far to the right, the mean is greater than the median.",
          table(
            "One change: the 12 becomes 92",
            ["Measure", "8, 9, 10, 11, 12", "8, 9, 10, 11, 92"],
            [
              ["Mean", "10", "26"],
              ["Median", "10", "10"],
              ["Range", "4", "84"],
            ],
          ),
          sort(
            "Which would change?",
            "In a list of 9 different numbers, the largest is made 100 larger. What happens to each measure?",
            ["Increases", "Stays the same"],
            [
              ["The mean", 0, "The total went up, and the count did not."],
              ["The median", 1, "The fifth number is still the fifth number."],
              ["The range", 0, "The largest moved away from the smallest."],
              ["The minimum", 1, "Only the largest number was changed."],
              ["The standard deviation", 0, "The values are now more spread out."],
            ],
          ),
        ],
        check(
          "Nine houses on a street sell for about $300,000 each, and a tenth sells for $4 million. Which is true?",
          [
            ["The mean is greater than the median", null],
            [
              "The median is greater than the mean",
              "The one high price pulls the mean up, not the median.",
            ],
            ["They are about equal", "The $4 million price adds a lot to the total."],
          ],
          "The median stays near $300,000, but the high price lifts the mean to about $670,000.",
        ),
      ),
      part(
        "Spread, without a formula.",
        [
          "Standard deviation tells you how far the values usually are from the mean. The test never asks you to calculate it. It asks which data set has more, and you can see that.",
          table(
            "Same mean, different spread",
            ["Value", "Class A (students)", "Class B (students)"],
            [
              ["7", "1", "6"],
              ["8", "8", "3"],
              ["9", "8", "3"],
              ["10", "1", "6"],
            ],
          ),
          "Class A has most values in the middle, close to its mean. Class B has most values at the ends, so its standard deviation is larger. The range is 3 for both.",
        ],
        check(
          "Every number in a list is increased by 10. What happens to the standard deviation?",
          [
            ["It increases by 10", "Every value moved, but so did the mean."],
            ["It is multiplied by 10", "The distances between the values did not grow."],
            ["It does not change", null],
          ],
          "Each value is still the same distance from the mean, because the mean moved by 10 too.",
        ),
      ),
      part(
        "Frequency tables and box plots.",
        [
          "In a frequency table, each row stands for many values. To find the median, count the values, not the rows.",
          example("Count to the middle", "Pets: 0, 1, 2, 3\nFamilies: 7, 5, 6, 3", [
            ["Find how many values there are.", "7 + 5 + 6 + 3 = 21 families"],
            ["Find the middle position.", "With 21 values, the median is the 11th."],
            [
              "Count down the table.",
              "Positions 1 to 7 are 0. Positions 8 to 12 are 1. The 11th is 1.",
            ],
          ]),
          "In a box plot, the line in the box is the median. The box holds the middle half of the data, and the ends show the minimum and maximum. A box plot does not show the mean.",
        ],
        check(
          "Scores: 4, 5, 6. Number of students: 10, 3, 2. What is the median score?",
          [
            ["5", "That is the middle row. Count the students."],
            ["4", null],
            ["4.5", "With 15 students, the median is one student’s score."],
          ],
          "There are 15 students, and the 8th one is among the 10 who scored 4.",
          () => 4,
        ),
      ),
    ],
    recap: [
      "Mean × count = total. Use it when a value is missing.",
      "Outliers pull the mean and leave the median alone.",
      "More values far from the mean, larger standard deviation.",
    ],
  }),

  lesson("math-two-variable-data", {
    minutes: 7,
    lead: "Scatterplots, lines of best fit, and choosing a model. Most of these are won by reading the axes before the question.",
    parts: [
      part(
        "The dots are real. The line is a guess.",
        [
          "Each dot is one thing that was measured. The line of best fit is a prediction. A dot above the line did better than predicted, and a dot below it did worse.",
          plot(
            "Scatterplot of hours practiced and free throws made out of 50. The line of best fit goes from (0, 10) to (8, 42). The dots are near the line. One is at (5, 38), and another is at (6, 30).",
            axis(0, 9, 1, "Hours practiced"),
            axis(0, 50, 10, "Free throws made"),
            {
              lines: [
                {
                  points: [
                    [0, 10],
                    [8.5, 44],
                  ],
                },
              ],
              points: [
                [1, 12],
                [2, 21],
                [3, 19],
                [4, 27],
                [5, 38],
                [6, 30],
                [7, 40],
              ],
            },
          ),
          "At 5 hours, the player really made 38. The line predicts 10 + 4(5) = 30. So this player made 8 more than predicted.",
        ],
        check(
          "On this plot, the player with 6 hours made 30. How many fewer is that than the line predicts?",
          [
            ["4", null],
            ["34", "That is the prediction. The question asks for the difference."],
            ["30", "That is the actual number."],
          ],
          "The line gives 10 + 4(6) = 34, and 34 − 30 = 4.",
          () => 10 + 4 * 6 - 30,
        ),
      ),
      part(
        "Say what the slope means.",
        [
          "In y = 10 + 4x, the 4 is the predicted change in y for one more x. Here, that is 4 more free throws for each hour of practice. The 10 is the prediction for no practice at all.",
          sort(
            "What does this line say?",
            "A line of best fit is C = 95 − 0.8t, where C is a coffee’s temperature in °C after t minutes. Decide if each statement fits.",
            ["Fits", "Does not fit"],
            [
              [
                "It is predicted to cool about 0.8°C each minute",
                0,
                "The slope is −0.8.",
              ],
              ["It is predicted to start at 95°C", 0, "At t = 0, C = 95."],
              ["It cools 95°C each minute", 1, "95 is the start, not the rate."],
              ["After 10 minutes, it is predicted to be 87°C", 0, "95 − 0.8(10) = 87."],
              ["It is predicted to warm up", 1, "The slope is negative."],
            ],
          ),
        ],
        check(
          "A line of best fit is y = 3.2x + 14, where x is a tree’s age in years and y is its height in feet. What does 3.2 mean?",
          [
            ["The height of a new tree", "That is 14, the value when x is 0."],
            ["The age of a tree that is 1 foot tall", "The slope is feet for each year."],
            ["The predicted growth in feet for each year", null],
          ],
          "The slope is the change in height for one more year of age.",
        ),
      ),
      part(
        "Choose the model.",
        [
          "Look at equal steps in x. If y changes by about the same amount, use a line. If y changes by about the same factor, use an exponential curve. If it rises and then falls, use a parabola.",
          table(
            "Same x values, three patterns",
            ["x", "Linear", "Exponential", "Quadratic"],
            [
              ["0", "5", "5", "5"],
              ["1", "15", "15", "17"],
              ["2", "25", "45", "21"],
              ["3", "35", "135", "17"],
            ],
          ),
          "Linear adds 10 each time. Exponential multiplies by 3. The quadratic one goes up, reaches a top, and comes back down.",
        ],
        check(
          "x: 0, 1, 2, 3. y: 80, 40, 20, 10. Which model fits?",
          [
            ["Decreasing linear", "The drops are 40, 20, and 10. They are not equal."],
            ["Decreasing exponential", null],
            ["Quadratic", "It never turns around."],
          ],
          "Each y is half of the one before it, so it changes by a constant factor.",
        ),
      ),
    ],
    recap: [
      "Actual means the dot. Predicted means the line.",
      "Slope: the predicted change in y for one more x, with units.",
      "Same difference is linear. Same factor is exponential.",
    ],
  }),

  lesson("math-probability", {
    minutes: 6,
    lead: "Probability here is almost always a table and one question: which group are we choosing from?",
    parts: [
      part(
        "Find the group first.",
        [
          "Probability is the number you want divided by the number you could choose. The second number is where most mistakes happen, because a question can shrink the group with a few words.",
          table(
            "How 200 students get to school (made up for practice)",
            ["Grade", "Bus", "Walk", "Car", "Total"],
            [
              ["9", "48", "12", "40", "100"],
              ["10", "30", "18", "52", "100"],
              ["Total", "78", "30", "92", "200"],
            ],
          ),
          example("Two questions, two groups", "Use the table.", [
            [
              "“A student is chosen at random. What is the probability of a grade 9 bus rider?”",
              "The group is everyone: 48/200 = 0.24.",
            ],
            [
              "“A grade 9 student is chosen. What is the probability that the student rides the bus?”",
              "The group is grade 9 only: 48/100 = 0.48.",
            ],
            [
              "“A bus rider is chosen. What is the probability of grade 9?”",
              "The group is bus riders only: 48/78, which is about 0.62.",
            ],
          ]),
        ],
        check(
          "In the table, a student who walks is chosen at random. What is the probability that the student is in grade 10?",
          [
            ["18/100", "That chooses from grade 10. Here, you choose from walkers."],
            ["18/30", null],
            ["18/200", "That chooses from everyone."],
          ],
          "30 students walk, and 18 of them are in grade 10.",
          () => 18 / 30,
        ),
      ),
      part(
        "Words that shrink the group.",
        [
          sort(
            "Everyone, or a smaller group?",
            "Decide which total goes on the bottom.",
            ["Everyone", "A smaller group"],
            [
              [
                "What fraction of the students are ninth graders who walk?",
                0,
                "“Of the students” means all of them.",
              ],
              [
                "Of the ninth graders, what fraction walk?",
                1,
                "Only ninth graders are being counted.",
              ],
              [
                "Given that a student walks, what is the probability…",
                1,
                "“Given” limits the group to walkers.",
              ],
              [
                "If one of the walkers is chosen…",
                1,
                "The choice is made among walkers.",
              ],
              [
                "If a student is selected at random from all 200…",
                0,
                "The group is all 200.",
              ],
            ],
          ),
          [
            "Not",
            "The chance that something does not happen is 1 minus the chance that it does. If 0.24 of students are grade 9 bus riders, then 0.76 are not.",
          ],
        ],
        check(
          "A bag has 5 red, 8 blue, and 7 green tiles. What is the probability of choosing a tile that is not blue?",
          [
            ["8/20", "That is the probability of blue."],
            ["12/8", "A probability is never more than 1. Divide by all the tiles."],
            ["3/5", null],
          ],
          "12 of the 20 tiles are not blue, and 12/20 = 3/5.",
          () => 12 / 20,
        ),
      ),
      part(
        "Work backward from a probability.",
        [
          "Sometimes the probability is given and a count is missing. Write the same fraction, and solve for the letter.",
          example(
            "How many are missing?",
            "A box has 12 pens that work and x that do not. The probability of choosing one that works is 0.75. What is x?",
            [
              ["Write the fraction.", "12/(12 + x) = 0.75. The bottom is all the pens."],
              ["Solve.", "12 = 0.75(12 + x), so 12 + x = 16."],
              ["Answer.", "x = 4. Check: 12/16 = 0.75 ✓"],
            ],
          ),
        ],
        check(
          "In a group of 60, the probability of choosing someone who is left-handed is 3/20. How many people are left-handed?",
          [
            ["9", null],
            ["3", "The fraction is simplified. Scale it up to 60."],
            ["51", "That is how many are not left-handed."],
          ],
          "3/20 of 60 is 9.",
          () => (3 / 20) * 60,
        ),
      ),
    ],
    recap: [
      "Bottom number: the group you choose from.",
      "“Of the,” “given,” and “if one of the” make the group smaller.",
      "Not happening = 1 − happening.",
    ],
  }),

  lesson("math-inference", {
    minutes: 6,
    lead: "You cannot ask everyone, so you ask a random few. This lesson is about what those few can tell you, and how sure you can be.",
    parts: [
      part(
        "From the sample to everyone.",
        [
          "If a sample was chosen at random, its share is a good estimate for the whole group. Multiply the share by the size of the group.",
          example(
            "Estimate a total",
            "In a random sample of 80 of a lake’s fish, 12 had tags. The lake has about 5,000 fish. About how many have tags?",
            [
              ["Find the share.", "12/80 = 0.15"],
              ["Use it on the whole group.", "0.15 · 5,000 = 750 fish"],
              [
                "Keep the word “about.”",
                "Another sample would give a slightly different number.",
              ],
            ],
          ),
        ],
        check(
          "In a random sample of 250 of a city’s 40,000 homes, 35 have solar panels. About how many homes in the city have them?",
          [
            ["1,400", "Check the share: 35/250 is 0.14, not 0.035."],
            ["5,600", null],
            ["8,750", "Multiply the share, 35/250, by the number of homes."],
          ],
          "35/250 = 0.14, and 0.14 · 40,000 = 5,600.",
          () => Math.round((35 / 250) * 40000),
        ),
      ),
      part(
        "Margin of error.",
        [
          "An estimate comes with a range. If 52% of a sample agree and the margin of error is 3%, then it is plausible that between 49% and 55% of the whole group agree. The range says nothing about any one person.",
          sort(
            "Fair to say?",
            "A random sample of a school’s students slept 7.1 hours on average, with a margin of error of 0.4 hours.",
            ["Fair", "Too strong or wrong"],
            [
              [
                "The school’s average is plausibly between 6.7 and 7.5 hours",
                0,
                "That is the estimate plus and minus the margin.",
              ],
              [
                "Every student sleeps between 6.7 and 7.5 hours",
                1,
                "The range is about the average, not each student.",
              ],
              [
                "The school’s average is exactly 7.1 hours",
                1,
                "The sample gives an estimate, not the true value.",
              ],
              [
                "An average of 6.2 hours for the school is not likely",
                0,
                "6.2 is well outside the range.",
              ],
              [
                "Students in the whole country average about 7.1 hours",
                1,
                "Only this school was sampled.",
              ],
            ],
          ),
        ],
        check(
          "A random sample of voters gives a candidate 48%, with a margin of error of 4%. Which conclusion fits?",
          [
            ["The candidate will lose", "Values above 50% are inside the range."],
            ["The candidate has exactly 48% of all voters", "48% is an estimate."],
            ["The candidate’s support is plausibly between 44% and 52%", null],
          ],
          "Subtract and add the margin: 48 − 4 and 48 + 4.",
        ),
      ),
      part(
        "What makes the range smaller?",
        [
          "A larger random sample gives a smaller margin of error. The size of the whole group hardly matters. A biased sample does not get better by being larger.",
          table(
            "Same question, different samples",
            ["Sample", "Margin of error", "Trust it?"],
            [
              ["100 chosen at random", "About 10%", "Yes, with a wide range"],
              ["1,000 chosen at random", "About 3%", "Yes, with a narrow range"],
              [
                "10,000 people who chose to answer online",
                "Cannot be used",
                "No. They are not a random sample",
              ],
            ],
          ),
        ],
        check(
          "How can a researcher make the margin of error smaller?",
          [
            ["Choose a larger random sample", null],
            [
              "Choose a smaller random sample",
              "Fewer people means less information and a wider range.",
            ],
            ["Ask only people who are interested", "That makes the sample biased."],
          ],
          "More randomly chosen people give a more precise estimate.",
        ),
      ),
    ],
    recap: [
      "Share of the sample × size of the group.",
      "Estimate ± margin is a range for the whole group, not for each person.",
      "Larger random sample, smaller margin.",
    ],
  }),

  lesson("math-statistical-claims", {
    minutes: 6,
    lead: "These questions have almost no math. Two yes-or-no questions about how a study was done tell you exactly what it can claim.",
    parts: [
      part(
        "Question 1: Who does it describe?",
        [
          "A random sample speaks for the group it was drawn from, and for no one else. If researchers choose at random from the students at one college, the result describes that college. It does not describe all college students.",
          sort(
            "Who can the result describe?",
            "Match each sample to the largest group it can speak for.",
            [
              "All adults in the city",
              "Members of one gym",
              "Only the people who took part",
            ],
            [
              [
                "500 names drawn at random from all of the city’s adults",
                0,
                "Every adult had a chance to be chosen.",
              ],
              [
                "60 names drawn at random from one gym’s members",
                1,
                "Only gym members could be chosen.",
              ],
              [
                "80 people who answered an ad",
                2,
                "They chose themselves, so this is not a random sample.",
              ],
              [
                "The first 40 people to walk into a store",
                2,
                "They were easy to reach, and not chosen at random.",
              ],
            ],
          ),
        ],
        check(
          "A researcher randomly selects 200 members of a county’s teachers’ association and asks about homework. To whom can the results apply?",
          [
            [
              "All teachers in the county",
              "Teachers who are not in the association could not be chosen.",
            ],
            ["The association’s members in that county", null],
            [
              "All teachers in the state",
              "The sample was drawn from one county’s association.",
            ],
          ],
          "The result applies to the group that the random sample was drawn from.",
        ),
      ),
      part(
        "Question 2: Can it say “caused”?",
        [
          "Only an experiment that assigns people to treatments at random can show cause. Random assignment makes the groups alike at the start, so a difference at the end comes from the treatment.",
          example(
            "Why watching is not enough",
            "People who carry umbrellas in the morning are more likely to get wet that day.",
            [
              ["Notice the link.", "Umbrellas and getting wet go together."],
              [
                "Look for a third thing.",
                "Rain is forecast. It makes people carry umbrellas, and it makes them wet.",
              ],
              [
                "Decide.",
                "No one was assigned an umbrella. The two are associated, but one does not cause the other.",
              ],
            ],
          ),
        ],
        check(
          "Which study could show that a stretching routine reduces injuries?",
          [
            [
              "Ask 1,000 randomly chosen runners if they stretch and if they were injured",
              "A random sample is not random assignment. The runners chose whether to stretch.",
            ],
            [
              "Compare a team that likes to stretch with one that does not",
              "The teams may differ in other ways.",
            ],
            ["Assign 200 runners at random to stretch or not, and count injuries", null],
          ],
          "Random assignment makes the two groups alike except for the stretching.",
        ),
      ),
      part(
        "Put the two answers together.",
        [
          table(
            "What a study can claim",
            ["Study", "Random assignment", "No random assignment"],
            [
              [
                "Random sample",
                "Cause, for the whole group",
                "A link, for the whole group",
              ],
              [
                "Not a random sample",
                "Cause, for people like those in the study",
                "A link, for those in the study",
              ],
            ],
          ),
          order(
            "Read any study question",
            "Put the steps in the order that keeps you out of trouble.",
            [
              "Find how the people were chosen",
              "Decide which group the result can describe",
              "Find how the treatments were given",
              "Decide between “caused” and “is linked to”",
              "Match both decisions to one choice",
            ],
            "Each decision rules out about half of the choices, so by the last step only one is left.",
          ),
        ],
        check(
          "100 volunteers were randomly assigned to drink green tea or water for a month. The tea group slept better. What can be concluded?",
          [
            ["Tea likely caused better sleep for people like these volunteers", null],
            [
              "Tea causes better sleep for all adults",
              "Volunteers are not a random sample of all adults.",
            ],
            [
              "Tea and sleep are linked, but no cause can be claimed",
              "The treatments were assigned at random, so cause can be claimed.",
            ],
          ],
          "Random assignment allows “caused.” Without a random sample, it stops at people like those in the study.",
        ),
      ),
    ],
    recap: [
      "Random sample: the result describes the group it was drawn from.",
      "Random assignment: you may say “caused.”",
      "Answer both questions separately, and then match.",
    ],
  }),
];
