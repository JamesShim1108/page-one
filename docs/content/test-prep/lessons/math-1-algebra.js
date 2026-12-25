// Lessons for the Algebra domain. Every example and number is original.
import { axis, check, example, lesson, part, plot, sort, table } from "./kit.js";

export const lessons = [
  lesson("math-linear-equations-one", {
    minutes: 8,
    lead: "One letter, one equation. These questions come early in the module, so quick and careful work here buys time for later.",
    parts: [
      part(
        "An equation is a balance.",
        [
          "Whatever you do to one side, do to the other. Your goal is to get the letter alone, so you undo what was done to it, starting with the part farthest from the letter.",
          example("Undo one step at a time", "4(x − 3) + 5 = 21", [
            [
              "Subtract 5 from both sides.",
              "4(x − 3) = 16. The 5 was added last, so it leaves first.",
            ],
            [
              "Divide both sides by 4.",
              "x − 3 = 4. This is faster than distributing, because 16 divides evenly by 4.",
            ],
            ["Add 3 to both sides.", "x = 7"],
            ["Check it.", "4(7 − 3) + 5 = 16 + 5 = 21 ✓"],
          ]),
          [
            "Fractions?",
            "Multiply every term by the common denominator first. In x/3 + x/4 = 14, multiplying by 12 gives 4x + 3x = 168, and the fractions are gone.",
          ],
        ],
        check(
          "If 3(x + 2) − 4 = 20, what is the value of x?",
          [
            ["14/3", "This comes from adding 2 where you needed to subtract it."],
            ["6", null],
            ["8", "That is the value of x + 2. One step is left."],
          ],
          "Add 4 to get 3(x + 2) = 24, divide by 3 to get x + 2 = 8, and subtract 2.",
          () => (20 + 4) / 3 - 2,
        ),
      ),
      part(
        "Answer what was asked.",
        [
          "Many questions do not want x. They want 2x, or x + 5, or 6x − 1. Often you can get there without ever finding x.",
          example(
            "Jump straight to the answer",
            "If 2x + 7 = 15, what is the value of 6x + 21?",
            [
              [
                "Compare the two expressions.",
                "6x + 21 is exactly 3 times 2x + 7. Both terms were tripled.",
              ],
              ["Triple both sides.", "3(2x + 7) = 3 · 15, so 6x + 21 = 45."],
              [
                "Notice what you skipped.",
                "x = 4 works too, and 6(4) + 21 = 45. The jump just takes fewer steps, so there are fewer places to slip.",
              ],
            ],
          ),
        ],
        check(
          "If 5x − 2 = 11, what is the value of 10x − 4?",
          [
            ["22", null],
            ["13/5", "That is the value of x. The question asks for 10x − 4."],
            ["26", "That is the value of 10x. Subtract 4 to finish."],
          ],
          "10x − 4 is twice 5x − 2, so it equals 2 · 11.",
          () => 2 * 11,
        ),
      ),
      part(
        "One solution, none, or every number.",
        [
          "Simplify both sides as far as you can, and then compare the x terms and the numbers.",
          table(
            "What the two sides tell you",
            ["After simplifying", "Solutions", "Example"],
            [
              ["Different x terms", "Exactly one", "3x + 1 = 2x + 5"],
              ["Same x terms, different numbers", "None", "3x + 1 = 3x + 5"],
              ["Same x terms, same numbers", "Infinitely many", "3x + 1 = 3x + 1"],
            ],
          ),
          sort(
            "How many solutions?",
            "Simplify in your head, and then choose.",
            ["One", "None", "Infinitely many"],
            [
              [
                "2(x + 3) = 2x + 6",
                2,
                "The left side becomes 2x + 6, the same as the right side.",
              ],
              [
                "4x − 1 = 4x + 1",
                1,
                "The x terms match and the numbers do not. No x can fix that.",
              ],
              [
                "5x = 3x",
                0,
                "The x terms differ, so there is one solution, and it is x = 0.",
              ],
              [
                "3(x − 1) = 3x − 1",
                1,
                "The left side is 3x − 3, which never equals 3x − 1.",
              ],
              ["7 − x = 7 + x", 0, "The x terms are −x and x. Only x = 0 works."],
              ["−(x − 4) = 4 − x", 2, "Distributing the minus sign gives −x + 4."],
            ],
          ),
        ],
        check(
          "For what value of k does 6x + 9 = 3(kx + 5) have no solution?",
          [
            ["6", "Distribute first. The right side is 3kx + 15, so 3k must equal 6."],
            ["5/3", "This makes the numbers match, but you need the x terms to match."],
            ["2", null],
          ],
          "The right side is 3kx + 15. The x terms match when 3k = 6, and 9 is not 15, so no x works.",
          () => 6 / 3,
        ),
      ),
      part(
        "Turn a story into an equation.",
        [
          "Name the unknown in words first. Then translate one phrase at a time. A fixed amount stands alone, and an amount “per” or “each” multiplies the unknown.",
          example(
            "A phone plan",
            "A plan costs $18 a month plus $4 for each gigabyte over the limit. Dana paid $46. How many gigabytes over the limit did she use?",
            [
              ["Name the unknown.", "Let g be the gigabytes over the limit."],
              [
                "Translate.",
                "18 is fixed. 4 is per gigabyte, so it multiplies g: 18 + 4g = 46.",
              ],
              ["Solve.", "4g = 28, so g = 7."],
              [
                "Read the question again.",
                "It asks for gigabytes over the limit, and that is g. The answer is 7.",
              ],
            ],
          ),
        ],
        check(
          "A taxi charges $3.50 to start and $2.25 for each mile. Which equation gives the miles, m, for a $17 ride?",
          [
            [
              "3.50m + 2.25 = 17",
              "This charges the starting fee for every mile and the mile price once.",
            ],
            ["3.50 + 2.25m = 17", null],
            [
              "(3.50 + 2.25)m = 17",
              "This charges both prices for every mile, but the start is paid once.",
            ],
          ],
          "The starting fee is paid once, so it stands alone. The price for each mile multiplies m.",
        ),
      ),
    ],
    recap: [
      "Undo the outside step first, and check by plugging in.",
      "Circle what the question wants. It may not be x.",
      "Same x terms: no solution, or infinitely many. Look at the numbers to tell which.",
    ],
  }),

  lesson("math-linear-equations-two", {
    minutes: 9,
    lead: "An equation with x and y draws a line. Learn to move between the equation, the graph, and the story, and most of these questions take under a minute.",
    parts: [
      part(
        "Slope is a rate.",
        [
          "Slope is how much y changes when x goes up by 1. From two points, divide the change in y by the change in x, and subtract in the same order both times.",
          plot(
            "A line rises from (0, 1) to (4, 7). Dashed lines show a run of 4 and a rise of 6.",
            axis(-1, 6),
            axis(-1, 8),
            {
              lines: [
                {
                  points: [
                    [-1, -0.5],
                    [4.6, 7.9],
                  ],
                },
                {
                  points: [
                    [0, 1],
                    [4, 1],
                  ],
                  dashed: true,
                },
                {
                  points: [
                    [4, 1],
                    [4, 7],
                  ],
                  dashed: true,
                },
              ],
              points: [
                [0, 1],
                [4, 7],
              ],
              labels: [
                { at: [1.4, 0], text: "run 4" },
                { at: [4, 4], text: "rise 6" },
              ],
            },
          ),
          "Here the rise is 6 and the run is 4, so the slope is 6/4 = 3/2. A line that falls has a negative slope. A flat line has slope 0, and a vertical line has no slope at all.",
        ],
        check(
          "What is the slope of the line through (−2, 5) and (4, 2)?",
          [
            ["−1/2", null],
            ["1/2", "Check the sign. As x goes up, y goes down."],
            ["−2", "This is run over rise. Put the change in y on top."],
          ],
          "The change in y is 2 − 5 = −3, and the change in x is 4 − (−2) = 6.",
          () => (2 - 5) / (4 - -2),
        ),
      ),
      part(
        "Three forms, one line.",
        [
          "Choose the form that shows what you need. Then you can read the answer instead of working it out.",
          table(
            "What each form shows",
            ["Form", "You can read", "Example"],
            [
              ["y = mx + b", "Slope m and y-intercept b", "y = 3x − 2"],
              ["y − k = m(x − h)", "Slope m and the point (h, k)", "y − 4 = 3(x − 2)"],
              ["Ax + By = C", "Intercepts: set x or y to 0", "3x − y = 2"],
            ],
          ),
          example(
            "From two points to an equation",
            "The line through (2, 1) and (5, 10)",
            [
              ["Find the slope.", "(10 − 1)/(5 − 2) = 9/3 = 3"],
              ["Use a point.", "y = 3x + b, and (2, 1) gives 1 = 6 + b, so b = −5."],
              ["Write it.", "y = 3x − 5. The other point checks: 3(5) − 5 = 10 ✓"],
            ],
          ),
        ],
        check(
          "Which point is the x-intercept of 4x − 3y = 24?",
          [
            ["(0, −8)", "This is where x is 0, so it is the y-intercept."],
            ["(24, 0)", "Setting y to 0 leaves 4x = 24. Divide by 4."],
            ["(6, 0)", null],
          ],
          "On the x-axis, y is 0. Then 4x = 24 and x = 6.",
        ),
      ),
      part(
        "Parallel and perpendicular.",
        [
          "Parallel lines have the same slope and different y-intercepts. Perpendicular lines meet at a right angle, and their slopes are opposite reciprocals: flip the fraction and change the sign.",
          sort(
            "Compare the slopes",
            "Each line is compared with y = (2/3)x + 1.",
            ["Parallel", "Perpendicular", "Neither"],
            [
              ["y = (2/3)x − 7", 0, "The slopes are the same."],
              ["y = −(3/2)x + 1", 1, "Flip 2/3 and change the sign."],
              ["2x − 3y = 9", 0, "Solving for y gives y = (2/3)x − 3."],
              ["y = −(2/3)x", 2, "The sign changed, but the fraction was not flipped."],
              ["3x + 2y = 8", 1, "Solving for y gives y = −(3/2)x + 4."],
              ["y = (3/2)x", 2, "The fraction was flipped, but the sign did not change."],
            ],
          ),
        ],
        check(
          "Line k is perpendicular to y = −4x + 3. What is the slope of line k?",
          [
            ["4", "The sign changed, but the number also needs to be flipped."],
            ["1/4", null],
            ["−1/4", "The number was flipped, but the sign needs to change too."],
          ],
          "Flip −4 to −1/4, and then change the sign.",
          () => -1 / -4,
        ),
      ),
      part(
        "Read the equation as a story.",
        [
          "A question may give an equation and ask what one part means. Put units on each piece. A coefficient is an amount for each one, and the constant is a total or a fixed amount.",
          example(
            "What does the 12 mean?",
            "A shop sells mugs for $12 and bowls for $15. The equation 12m + 15b = 480 describes one day.",
            [
              ["Name the letters.", "m mugs and b bowls were sold."],
              ["Read one term.", "12m is dollars per mug times mugs: money from mugs."],
              ["Read the total.", "480 is all the money from both items, in dollars."],
              [
                "So 12 is…",
                "the price of one mug, in dollars. It is not a number of mugs.",
              ],
            ],
          ),
        ],
        check(
          "In 12m + 15b = 480, what does 15b represent?",
          [
            ["The number of bowls sold", "That is b alone."],
            ["The price of one bowl", "That is 15 alone."],
            ["The money from bowls that day", null],
          ],
          "It multiplies the price of a bowl by the number of bowls, which gives dollars.",
        ),
      ),
    ],
    recap: [
      "Slope is change in y over change in x, in the same order.",
      "Solve for y when you need the slope. Set a letter to 0 when you need an intercept.",
      "Put units on each piece to say what it means.",
    ],
  }),

  lesson("math-linear-functions", {
    minutes: 8,
    lead: "A linear function has a start and a steady rate. Find those two numbers in a table, a graph, or a sentence, and you have the whole function.",
    parts: [
      part(
        "What f(x) says.",
        [
          "f(3) means the output when the input is 3. It does not mean f times 3. If f(x) = 2x + 1, then f(3) = 2(3) + 1 = 7, and the point (3, 7) is on the graph.",
          table(
            "Two questions that look alike",
            ["The question says", "You know", "You do"],
            [
              ["What is f(4)?", "The input, 4", "Plug in 4 for x"],
              [
                "If f(x) = 4, what is x?",
                "The output, 4",
                "Set the rule equal to 4 and solve",
              ],
            ],
          ),
        ],
        check(
          "If f(x) = 5x − 3 and f(a) = 22, what is the value of a?",
          [
            ["5", null],
            ["107", "That is f(22). Here, 22 is the output."],
            ["25", "That is 5a. One step is left."],
          ],
          "Set 5a − 3 = 22. Then 5a = 25.",
          () => (22 + 3) / 5,
        ),
      ),
      part(
        "Find the rate, then the start.",
        [
          "In a linear function, equal steps in x give equal steps in f(x). Use any two rows of a table. The rate is the change in output divided by the change in input.",
          example("From a table", "x: 3, 5, 9\nf(x): 14, 20, 32", [
            [
              "Use two rows for the rate.",
              "From x = 3 to x = 5, f goes up 6. The rate is 6/2 = 3.",
            ],
            ["Step back to x = 0.", "From x = 3, go back 3 steps of 3: 14 − 9 = 5."],
            ["Write the rule.", "f(x) = 3x + 5"],
            ["Test the row you did not use.", "f(9) = 27 + 5 = 32 ✓"],
          ]),
          [
            "Watch the first row",
            "The first row is the start only when its input is 0. Here it is 3, so 14 is not the start.",
          ],
        ],
        check(
          "g is linear, g(2) = 11, and g(6) = 3. What is g(0)?",
          [
            ["7", "The rate is −8/4 = −2. From x = 2, go back 2 steps."],
            ["11", "That is g(2). The input 2 is not the start."],
            ["15", null],
          ],
          "The rate is −2, so going back 2 steps from g(2) adds 4: 11 + 4.",
          () => 11 - 2 * ((3 - 11) / (6 - 2)),
        ),
      ),
      part(
        "Say what each number means.",
        [
          "In f(t) = 250 − 15t, the 250 is the amount when t is 0, and the −15 is the change for each 1 of t. If t is in minutes, then the amount drops by 15 every minute.",
          sort(
            "Start or rate?",
            "A tank holds w(t) = 250 − 15t liters after t minutes. Which number does each fact come from?",
            ["250, the start", "15, the rate"],
            [
              [
                "The tank held this much before it was opened",
                0,
                "Before it opened, t = 0.",
              ],
              [
                "How much leaves every minute",
                1,
                "It multiplies t, so it happens again each minute.",
              ],
              ["Where the graph crosses the vertical axis", 0, "On that axis, t = 0."],
              ["How steep the graph is", 1, "The slope of the graph is −15."],
              [
                "It would change if the pipe were wider",
                1,
                "A wider pipe changes how fast water leaves.",
              ],
            ],
          ),
        ],
        check(
          "h(d) = 4 + 0.5d gives a plant’s height in centimeters d days after it was moved outside. What does 0.5 mean?",
          [
            [
              "The plant was 0.5 cm tall when it was moved",
              "At d = 0, the height is 4 cm.",
            ],
            ["The plant grows 0.5 cm each day", null],
            ["The plant grows 1 cm every 0.5 days", "At this rate, 1 cm takes 2 days."],
          ],
          "The 0.5 multiplies the number of days, so it is the change in height for one day.",
        ),
      ),
    ],
    recap: [
      "f(4) gives an input. f(x) = 4 gives an output.",
      "Rate first, and then step back to x = 0 for the start.",
      "The number with the variable is “for each.” The other is where it begins.",
    ],
  }),

  lesson("math-linear-systems", {
    minutes: 9,
    lead: "Two equations, two letters. The solution is the one pair that makes both true, and it is the point where the two lines cross.",
    parts: [
      part(
        "The solution is where the lines meet.",
        [
          "Every point on a line makes its equation true. A point on both lines makes both true. That is why a graph can solve a system, and why a calculator that draws both lines can check you.",
          plot(
            "Two lines cross at (2, 3). One rises from (0, 1), and the other falls from (0, 7).",
            axis(-1, 6),
            axis(-1, 8),
            {
              lines: [
                {
                  points: [
                    [-1, 0],
                    [6, 7],
                  ],
                },
                {
                  points: [
                    [-0.4, 7.8],
                    [4, -1],
                  ],
                },
              ],
              points: [[2, 3]],
              labels: [
                { at: [2.15, 2.4], text: "(2, 3)" },
                { at: [4.1, 4], text: "y = x + 1" },
                { at: [0.4, 6.4], text: "y = −2x + 7" },
              ],
            },
          ),
        ],
        check(
          "Which pair (x, y) solves both y = x + 1 and y = −2x + 7?",
          [
            ["(0, 1)", "It fits the first equation, but the second gives 7 when x = 0."],
            ["(3, 1)", "It fits the second equation, but the first gives 4 when x = 3."],
            ["(2, 3)", null],
          ],
          "2 + 1 = 3 and −2(2) + 7 = 3. Both equations give 3.",
        ),
      ),
      part(
        "Two ways to solve.",
        [
          "Substitute when a letter is already alone. Eliminate when both equations are lined up as Ax + By = C.",
          example("Elimination", "3x + 2y = 16\n5x − 2y = 8", [
            ["Look at the y terms.", "2y and −2y cancel when you add the equations."],
            ["Add.", "8x = 24, so x = 3."],
            ["Go back for y.", "3(3) + 2y = 16, so 2y = 7 and y = 7/2."],
            ["Check the other equation.", "5(3) − 2(7/2) = 15 − 7 = 8 ✓"],
          ]),
          [
            "The question may want x + y",
            "Try adding or subtracting the equations before you solve. In 3x + y = 10 and x + 3y = 14, adding gives 4x + 4y = 24, so x + y = 6.",
          ],
        ],
        check(
          "If 2x + 5y = 19 and 4x + y = 11, what is the value of x + y?",
          [
            ["5", null],
            ["30", "That is 6x + 6y. Divide by 6."],
            ["3", "That is y. The question asks for x + y."],
          ],
          "Adding the equations gives 6x + 6y = 30. Divide by 6.",
          () => (19 + 11) / 6,
        ),
      ),
      part(
        "No solution, or too many.",
        [
          "Parallel lines never meet, so the system has no solution. If both equations draw the same line, then every point on it works, and there are infinitely many.",
          table(
            "Compare the ratios",
            ["x and y terms", "Constants", "Solutions"],
            [
              ["Different ratios", "Any", "One"],
              ["Same ratio", "Different ratio", "None"],
              ["Same ratio", "Same ratio too", "Infinitely many"],
            ],
          ),
          example(
            "Find the missing number",
            "2x − 3y = 5 and 8x + ky = 7 have no solution. What is k?",
            [
              ["Compare the x terms.", "2x became 8x, so the factor is 4."],
              ["Use the same factor for y.", "−3 · 4 = −12, so k = −12."],
              [
                "Make sure the constants differ.",
                "5 · 4 = 20, and 20 is not 7. The lines are parallel ✓",
              ],
            ],
          ),
        ],
        check(
          "For what value of c does x + 4y = 6 and 3x + 12y = c have infinitely many solutions?",
          [
            ["6", "The left side was multiplied by 3, so the right side must be too."],
            ["18", null],
            ["2", "Multiply by 3 instead of dividing."],
          ],
          "The second left side is 3 times the first. For the same line, c must be 3 · 6.",
          () => 3 * 6,
        ),
      ),
      part(
        "Two facts, two equations.",
        [
          "Word problems usually give one equation that counts things and one that adds up their value. Write each fact as its own sentence before you use letters.",
          example(
            "Tickets",
            "A theater sold 90 tickets for $780. Adult tickets cost $10 and student tickets cost $6. How many adult tickets were sold?",
            [
              ["Count.", "a + s = 90"],
              ["Value.", "10a + 6s = 780"],
              [
                "Remove the letter you do not need.",
                "Multiply the first by 6: 6a + 6s = 540. Subtract: 4a = 240.",
              ],
              ["Answer.", "a = 60 adult tickets. Then s = 30, and 600 + 180 = 780 ✓"],
            ],
          ),
        ],
        check(
          "A jar has 40 coins, all nickels ($0.05) and dimes ($0.10), worth $3.10. How many are dimes?",
          [
            ["18", "That is the number of nickels."],
            ["31", "This treats every coin as a dime."],
            ["22", null],
          ],
          "If all 40 were nickels, they would be worth $2.00. Each dime adds $0.05, and $1.10 ÷ $0.05 = 22.",
          () => Math.round((310 - 40 * 5) / 5),
        ),
      ),
    ],
    recap: [
      "Solution = the point on both lines.",
      "Before you solve, see if adding or subtracting gives what the question wants.",
      "Same slope: none or infinitely many. The constants decide.",
    ],
  }),

  lesson("math-linear-inequalities", {
    minutes: 8,
    lead: "An inequality has many answers instead of one. Two habits earn most of these points: translate the words with care, and know when the sign flips.",
    parts: [
      part(
        "From words to symbols.",
        [
          "“At least 5” means 5 or more, so it is ≥ 5. “At most 5” means 5 or less, so it is ≤ 5. Test a number if you are not sure: can it be 6?",
          sort(
            "Which symbol?",
            "Choose the symbol for n, the number of people.",
            ["n ≥ 20", "n ≤ 20", "n > 20", "n < 20"],
            [
              ["At least 20 people came", 0, "20 or more. 20 itself is allowed."],
              ["No more than 20 can ride", 1, "20 or fewer."],
              ["More than 20 signed up", 2, "20 itself does not count as more than 20."],
              ["Fewer than 20 stayed", 3, "19 is the most it can be."],
              ["The minimum is 20", 0, "The smallest allowed number is 20."],
              ["Seats up to 20", 1, "20 is the most, and it is allowed."],
            ],
          ),
        ],
        check(
          "A van can carry no more than 1,500 pounds. Which inequality fits the load, w, in pounds?",
          [
            ["w ≥ 1,500", "This says the load must be heavy."],
            ["w ≤ 1,500", null],
            ["w < 1,500", "A load of exactly 1,500 pounds is allowed."],
          ],
          "“No more than” means that amount or less, and the amount itself is allowed.",
        ),
      ),
      part(
        "Solve it, and watch for the flip.",
        [
          "Work as you would with an equation. The one difference: when you multiply or divide both sides by a negative number, flip the sign. You can see why with 2 < 5. Multiply both by −1, and −2 > −5.",
          example("One flip", "7 − 3x ≤ 19", [
            ["Subtract 7.", "−3x ≤ 12. Subtracting never flips the sign."],
            ["Divide by −3.", "x ≥ −4. Dividing by a negative flips it."],
            ["Test a number.", "x = 0 fits x ≥ −4, and 7 − 0 = 7 ≤ 19 ✓"],
          ]),
        ],
        check(
          "Which describes all solutions to 5 − 2x > 13?",
          [
            ["x < −4", null],
            ["x > −4", "Dividing by −2 flips the sign."],
            ["x < 4", "13 − 5 is 8, and 8 ÷ (−2) is negative."],
          ],
          "Subtract 5 to get −2x > 8. Divide by −2 and flip the sign.",
        ),
      ),
      part(
        "Graphs and points.",
        [
          "The graph of an inequality in x and y is half of the plane. A solid line is included, for ≤ and ≥. A dashed line is not. For a system, a solution must be in both halves.",
          plot(
            "A solid line, y equals x minus 2, and a dashed line, y equals negative x plus 6. Point A at (3, 2) is between them on the left, and point B at (5, 4) is to the right of the crossing.",
            axis(-1, 8),
            axis(-3, 7),
            {
              lines: [
                {
                  points: [
                    [-1, -3],
                    [8, 6],
                  ],
                },
                {
                  points: [
                    [-1, 7],
                    [8, -2],
                  ],
                  dashed: true,
                },
              ],
              points: [
                [3, 2],
                [5, 4],
              ],
              labels: [
                { at: [3, 2], text: "A" },
                { at: [5, 4], text: "B" },
              ],
            },
          ),
          "You do not need the picture. To test A = (3, 2) in y ≥ x − 2 and y < −x + 6, plug it in: 2 ≥ 1 is true, and 2 < 3 is true. A works. For B = (5, 4), 4 ≥ 3 is true, but 4 < 1 is false.",
        ],
        check(
          "Which point is a solution to both y > 2x − 1 and x + y ≤ 4?",
          [
            ["(2, 2)", "The first part fails: 2 > 3 is false."],
            ["(1, 4)", "The second part fails: 1 + 4 is 5."],
            ["(0, 3)", null],
          ],
          "3 > −1 and 0 + 3 ≤ 4 are both true.",
        ),
      ),
      part(
        "Whole things and rounding.",
        [
          "You cannot buy 7.8 boxes. When the answer counts things, decide which way to round by thinking about the story, and not by the usual rounding rule.",
          example(
            "How many rides?",
            "Lena has $50. Entry costs $14, and each ride costs $4.50. What is the greatest number of rides she can take?",
            [
              ["Write the inequality.", "14 + 4.50r ≤ 50"],
              ["Solve.", "4.50r ≤ 36, so r ≤ 8."],
              [
                "Check the edge.",
                "8 rides cost exactly $36, and she has exactly $36 left. The answer is 8.",
              ],
            ],
          ),
        ],
        check(
          "Each bus holds 44 students, and 310 students are going. What is the least number of buses?",
          [
            ["7", "7 buses hold only 308 students. Two would be left behind."],
            ["8", null],
            ["7.05", "A bus is a whole thing. Round to fit everyone."],
          ],
          "310 ÷ 44 is a little more than 7, so 7 buses are not enough.",
          () => Math.ceil(310 / 44),
        ),
      ),
    ],
    recap: [
      "At least is ≥. At most is ≤. Test a number when unsure.",
      "Multiply or divide by a negative, and the sign flips.",
      "For points, plug in. For things you count, let the story decide how to round.",
    ],
  }),
];
