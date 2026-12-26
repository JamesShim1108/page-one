// Lessons on taking the test itself: the calculator, testing the choices, time, and wrong
// answers. They belong to no single skill, so they have no bank questions at the end.
// Timing and formats follow the College Board. The methods were checked against The
// Princeton Review's free SAT pages. The builders are the same as for the skill lessons.
import {
  axis,
  check,
  example,
  order,
  pair,
  part,
  plot,
  reading,
  sort,
  table,
} from "./lessons/kit.js";

const lesson = (id, title, details) => ({ id: `strategy-${id}`, title, ...details });

export const lessons = [
  lesson("calculator", "Use the graphing calculator", {
    minutes: 9,
    lead: "A Desmos graphing calculator is built into the test and is open for every math question. It can solve some of the hardest ones in seconds, if you know what to type.",
    parts: [
      part(
        "Solve an equation by drawing it",
        [
          "Type the left side as one graph and the right side as another. Where the graphs cross, the two sides are equal. The x-value there is a solution.",
          example(
            "No algebra needed",
            "2x² − 5x = 3x + 10. What is the positive solution?",
            [
              ["Type the left side.", "y = 2x² − 5x"],
              ["Type the right side.", "y = 3x + 10"],
              [
                "Click where they cross.",
                "(−1, 7) and (5, 25). The gray dots show the numbers.",
              ],
              ["Answer the question.", "The positive solution is x = 5."],
            ],
          ),
          plot(
            "A parabola and a line that cross at (−1, 7) and (5, 25).",
            axis(-3, 7, 1),
            axis(-10, 35, 5),
            {
              curves: [
                { from: -2.3, to: 5.8, expression: "2 * x * x - 5 * x" },
                { from: -3, to: 7, expression: "3 * x + 10" },
              ],
              points: [
                [-1, 7],
                [5, 25],
              ],
            },
          ),
        ],
        check(
          "You graph both sides of an equation, and the graphs never meet. What does this tell you?",
          [
            [
              "The equation has infinitely many solutions.",
              "Then the two graphs would lie on top of each other.",
            ],
            ["The equation has no real solution.", null],
            ["The solution is 0.", "Then they would cross where x = 0."],
          ],
          "A solution is a point where both sides are equal. No crossing point means no solution. Zoom out first, to be sure.",
        ),
      ),
      part(
        "Let a slider find the constant",
        [
          "Some questions hide a number behind a letter such as k. Type the equation with the letter, and the calculator offers a slider. Move it until the graph does what the question says.",
          example(
            "Touch once",
            "The line y = 4x + k touches the parabola y = x² + 1 at exactly one point. What is k?",
            [
              ["Type both.", "y = x² + 1 and y = 4x + k. Add the slider for k."],
              ["Move it.", "At k = 0 the line crosses twice. At k = −5 it misses."],
              ["Find the edge.", "At k = −3 the line touches the curve at (2, 5) only."],
              [
                "Check it.",
                "x² + 1 = 4x − 3 gives (x − 2)² = 0, so there is one solution.",
              ],
            ],
          ),
          [
            "Type every condition",
            "You can type a limit next to a rule, such as y = 3x {x > 2}. You can also type an inequality, and the calculator shades it.",
          ],
        ],
        check(
          "x² − 6x + c = 0 has exactly one solution. With a slider for c, what should you look for?",
          [
            ["The parabola touches the x-axis at one point.", null],
            [
              "The parabola crosses the y-axis at one point.",
              "Every parabola like this one does that, whatever c is.",
            ],
            [
              "The parabola is entirely above the x-axis.",
              "Then there is no real solution.",
            ],
          ],
          "Solutions are where the graph meets the x-axis. One meeting point means one solution, and it happens at c = 9.",
        ),
      ),
      part(
        "Fit a line or a curve to a table",
        [
          "Put a table of values in the calculator, and it can find the rule. Use a tilde (~) where an equation would have an equals sign.",
          table(
            "What to type under a table with columns x₁ and y₁",
            ["Kind of rule", "Type this"],
            [
              ["Linear", "y₁ ~ mx₁ + b"],
              ["Quadratic", "y₁ ~ ax₁² + bx₁ + c"],
              ["Exponential", "y₁ ~ a · b^x₁"],
            ],
          ),
          "If the question says that the rule is exactly linear, two points are enough. For a quadratic, use three. The calculator gives you each constant.",
        ],
        check(
          "A table gives f(0) = 5, f(1) = 15, and f(2) = 45, and f is exponential. You type y₁ ~ a · b^x₁. What does the calculator give?",
          [
            ["a = 5 and b = 10", "This adds 10. An exponential rule multiplies."],
            ["a = 3 and b = 5", "At x = 0 the value is a, and f(0) is 5."],
            ["a = 5 and b = 3", null],
          ],
          "The value at 0 is 5, and each step multiplies by 3.",
        ),
      ),
      part(
        "When to leave it alone",
        [
          "Typing takes time. If you can see the answer, take it. The calculator pays off when the algebra is long, when the numbers are ugly, or when you want to check.",
          sort(
            "Calculator, or your head?",
            "Choose the faster way.",
            ["Graph it", "Do it by hand"],
            [
              ["3x + 6 = 21", 1, "Two small steps."],
              ["Solve x³ − 4x = 2x² − 8", 0, "Graph both sides and read the crossings."],
              ["What is 25% of 80?", 1, "A quarter of 80 is 20."],
              [
                "Find the maximum of −0.3x² + 7.2x + 11",
                0,
                "The calculator marks the top of the curve.",
              ],
              [
                "Which form shows the vertex?",
                1,
                "The question is about the form, and there is nothing to calculate.",
              ],
            ],
          ),
        ],
        check(
          "The calculator says x ≈ 0.6667, and the choices are fractions. What should you do?",
          [
            ["Choose 6/10, because the decimal starts with 0.6.", "6/10 is exactly 0.6."],
            [
              "Choose the closest fraction without checking.",
              "Two choices may be close. Test them.",
            ],
            ["Turn each choice into a decimal and compare.", null],
          ],
          "2/3 = 0.6667 to four places. For a typed answer, 2/3, .6667, and 0.667 are all accepted.",
        ),
      ),
    ],
    recap: [
      "Graph both sides, and read where they cross.",
      "Use a slider for a missing constant and a tilde to fit a table.",
      "If you can do it in your head in ten seconds, do that.",
    ],
  }),
  lesson("choices", "Test the choices", {
    minutes: 7,
    lead: "On a multiple-choice question, the answer is already on the screen. Sometimes the fastest way to find it is to try the choices, or to try a number of your own.",
    parts: [
      part(
        "Work backward from the answers",
        [
          "If the choices are numbers and the question asks for x, put a choice into the problem. Numbers are usually in order, so begin with one in the middle. If it is too big, you know which way to go.",
          example(
            "Start in the middle",
            "Tickets cost $8 for adults and $5 for children. A group of 20 paid $124. How many adults were there? (A) 6 (B) 8 (C) 10 (D) 12",
            [
              [
                "Try C, 10 adults.",
                "10 · 8 + 10 · 5 = $130. This is too much, so there were fewer adults.",
              ],
              ["Try B, 8 adults.", "8 · 8 + 12 · 5 = $124 ✓"],
              ["Stop.", "Only one choice can work. You do not need to test A."],
            ],
          ),
        ],
        check(
          "You test choice B, 12, and the total comes out too small. The choices are 9, 12, 15, and 18, and a larger number gives a larger total. What next?",
          [
            ["Try 9.", "A smaller number would make the total smaller still."],
            ["Try 15.", null],
            [
              "Start over with algebra.",
              "You have already ruled out two of the four choices.",
            ],
          ],
          "12 is too small, so 9 is out as well. If 15 is also too small, the answer is 18, and you do not have to test it.",
        ),
      ),
      part(
        "Pick a number for the letter",
        [
          "If the choices have letters in them, choose an easy number for the letter. Work out the problem with it. Then put the same number into each choice and look for a match.",
          example(
            "A number in place of x",
            "Which is equivalent to (x² − 9)/(x − 3): x − 3, x + 3, or x² + 3?",
            [
              ["Choose a number.", "Let x = 5. Avoid 0, 1, and numbers in the problem."],
              ["Work out the original.", "(25 − 9)/(5 − 3) = 16/2 = 8"],
              ["Try each choice.", "5 − 3 = 2, 5 + 3 = 8 ✓, 25 + 3 = 28"],
              [
                "Check for ties.",
                "Only one gave 8. If two had, you would try another number.",
              ],
            ],
          ),
        ],
        check(
          "Why is x = 1 a poor number to test with?",
          [
            ["Different expressions often give the same value at 1.", null],
            ["The test does not allow it.", "You may use any number you like."],
            [
              "1 is too small to be a real answer.",
              "It could be. The trouble is that it hides differences.",
            ],
          ],
          "x, x², and x³ are all 1 when x = 1, so you could not tell them apart.",
        ),
      ),
      part(
        "Cross out, and always answer",
        [
          "There is no penalty for a wrong answer. A blank is always worth nothing, so never leave one. Each choice that you can cross out makes a guess better.",
          table(
            "What a guess is worth",
            ["Choices left", "Chance of being right"],
            [
              ["4", "25%"],
              ["3", "33%"],
              ["2", "50%"],
            ],
          ),
          "Estimate before you work. If a price goes up, a choice below the old price is out. If an angle is less than 90° in the drawing and the drawing is to scale, a choice of 130° is out.",
        ],
        check(
          "A shirt costs $40 after a 20% discount. The choices for the first price are $32, $48, $50, and $60. Which can you cross out at once?",
          [
            ["$32", null],
            ["$50", "This is the answer: 0.8 · 50 = 40."],
            ["$60", "You need a quick test for this one: 0.8 · 60 = 48."],
          ],
          "A discount lowers the price, so the first price must be more than $40.",
        ),
      ),
    ],
    recap: [
      "Numbers in the choices: try a middle one.",
      "Letters in the choices: put in your own number.",
      "Never leave a blank.",
    ],
  }),
  lesson("pacing", "Manage your time", {
    minutes: 7,
    lead: "The clock is the same for everyone. What differs is where people spend it. The aim is to see every question that you could get right.",
    parts: [
      part(
        "Know the numbers",
        [
          table(
            "Time for each module",
            ["Section", "Questions", "Minutes", "For each question"],
            [
              ["Reading and Writing", "27", "32", "about 71 seconds"],
              ["Math", "22", "35", "about 95 seconds"],
            ],
          ),
          "Every question counts, and you can go back to any question in the module until its time runs out. Once a module ends, you cannot return to it.",
        ],
        check(
          "You are in the first math module with 11 questions done. About how much time should be left if you are on pace?",
          [
            ["About 10 minutes", "You would be behind. Half the questions are left."],
            ["About 25 minutes", "You would be well ahead."],
            ["About 17 minutes", null],
          ],
          "11 is half of 22, and half of 35 minutes is 17 and a half.",
        ),
      ),
      part(
        "Know the order",
        [
          "The two sections are arranged in different ways, and this changes where you should slow down.",
          table(
            "How each module is arranged",
            ["Section", "Order"],
            [
              [
                "Reading and Writing",
                "By type: words in context, then other reading, then grammar, transitions, and notes. Most types go from easier to harder, and then the next type begins.",
              ],
              ["Math", "From easier to harder, with the topics mixed"],
            ],
          ),
          "So the last few math questions are usually the hardest. In Reading and Writing, the last questions are often quick ones. Do not let a hard reading question in the middle keep you from reaching them.",
        ],
        check(
          "You have 6 minutes left in a Reading and Writing module, and you are stuck on question 15 of 27. What is the best plan?",
          [
            [
              "Stay with it, since the later ones will be harder.",
              "The grammar and transition questions at the end are often faster.",
            ],
            ["Mark it, guess, and move on to the grammar questions.", null],
            [
              "Jump to question 27 and work back.",
              "This wastes time finding your place, and nothing makes 27 the easiest.",
            ],
          ],
          "Twelve questions are left, and many of them take under a minute.",
        ),
      ),
      part(
        "Go through twice",
        [
          order(
            "Two passes",
            "Put the steps in order.",
            [
              "Answer every question that you can see how to do.",
              "Guess on the others, and mark them for review.",
              "Return to the marked ones, starting with those that you nearly had.",
              "In the last minute, check that nothing is blank.",
            ],
            "The first pass collects the points that you are sure of. A guess goes in at once, so a marked question is never left empty.",
          ),
          [
            "A limit for one question",
            "If you have spent a minute and do not know what to do next, mark it and go on. Knowing what to do and needing more time is different: finish it.",
          ],
        ],
        check(
          "Why put in a guess before you move on?",
          [
            [
              "A guess is easier to change than a blank.",
              "They are equally easy to change.",
            ],
            [
              "The review page hides questions that have an answer.",
              "It shows all of them, and it shows your marks.",
            ],
            ["If time runs out, a guess may be right, and a blank cannot be.", null],
          ],
          "Wrong answers cost nothing, so a guess can only help.",
        ),
      ),
    ],
    recap: [
      "About 71 seconds for reading and writing, and 95 for math.",
      "Answer, guess and mark, return, and check for blanks.",
      "Grammar questions near the end of a module are often the fastest.",
    ],
  }),
  lesson("wrong-answers", "Know the wrong answers", {
    minutes: 7,
    lead: "Every wrong choice was written to look right to someone. There are only a few ways to do that, and once you can name them, they lose their power.",
    parts: [
      part(
        "The usual suspects",
        [
          "Read this short text. Then see how wrong choices could be made from it.",
          reading(
            "In a two-year study of one forest, researchers found that owls hunted closer to roads in winter than in summer. The researchers suggest that snow makes mice easier to find along cleared ground, though they note that they did not count the mice.",
          ),
          table(
            "Five ways to be wrong",
            ["Kind", "What it might say about the owls"],
            [
              ["Too strong", "Owls always hunt near roads in winter."],
              [
                "Half right",
                "Owls hunted closer to roads in winter because cars scare up mice.",
              ],
              ["New fact", "Mice are more common near roads than in the forest."],
              ["Wrong size", "Winter changes how all birds find food."],
              [
                "Cause from a link",
                "Roads cause owls to change the season in which they hunt.",
              ],
            ],
          ),
        ],
        check(
          "“Owls hunted nearer to roads in winter, and the researchers proved that this was because of mice.” What is wrong with it?",
          [
            ["It is too broad. It talks about all birds.", "It talks only about owls."],
            ["The first half is right, and the second half goes too far.", null],
            [
              "Nothing is wrong with it.",
              "Look at “proved.” The researchers only suggest a reason.",
            ],
          ],
          "This is the most tempting kind. Read to the end of every choice, because the mistake is often in the last few words.",
        ),
      ),
      part(
        "Familiar words are bait",
        [
          "A wrong choice often borrows the exact words of the text and changes what they say. The right one often says the same thing in new words.",
          pair(
            "“Researchers counted the mice along cleared ground.”",
            "It uses “mice” and “cleared ground,” but the text says that no one counted them.",
            "“The team offered an explanation that it had not tested directly.”",
            "No word is borrowed, and it matches the last sentence.",
          ),
          "So when a choice sounds just like the text, slow down. Put your finger on the sentence and compare the meaning, not the words.",
        ],
        check(
          "Which choice about the owl study is best supported?",
          [
            [
              "Snow on cleared ground kept owls away from roads in winter.",
              "The words are familiar, but the owls came closer.",
            ],
            [
              "The mice hunted by owls moved closer to roads in summer.",
              "The text says nothing about where mice moved.",
            ],
            ["The season affected where the owls looked for food.", null],
          ],
          "“Hunted closer to roads in winter than in summer” means that the place changed with the season.",
        ),
      ),
      part(
        "Traps in math",
        [
          "In math, a wrong choice is usually a right answer to another question, or the result of one common slip.",
          table(
            "Where the wrong numbers come from",
            ["Trap", "Example"],
            [
              ["The step before the last", "You found x, and the question asked for 2x."],
              [
                "The other value",
                "You found the number of children, and it asked for adults.",
              ],
              ["A lost sign", "−(x − 4) written as −x − 4"],
              ["The wrong whole", "20% of the new price in place of the old one"],
              ["The wrong unit", "Minutes when the question asked for hours"],
            ],
          ),
          "Before you choose, read the last line of the question again. It takes three seconds, and it is the cheapest point on the test.",
        ],
        check(
          "If 3x − 4 = 11, what is the value of 6x? The choices are 5, 15, 22, and 30. Who would choose 5?",
          [
            ["Someone who found x and stopped", null],
            [
              "Someone who made a mistake with a sign",
              "A lost sign gives 3x = 7, which is not one of the choices.",
            ],
            ["Someone who answered the question correctly", "x is 5, so 6x is 30."],
          ],
          "x = 5 is true, but it is not what was asked. The answer is 30.",
        ),
      ),
    ],
    recap: [
      "Read every choice to its last word.",
      "Match the meaning and not the words.",
      "In math, read the last line of the question again.",
    ],
  }),
];
