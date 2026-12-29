// Lessons for the Advanced Math domain. Every example and number is original.
import { axis, check, example, lesson, pair, part, plot, sort, table } from "./kit.js";

export const lessons = [
  lesson("math-equivalent-expressions", {
    minutes: 9,
    lead: "Two expressions are equivalent when they give the same value for every x. You rewrite one into the other by factoring, expanding, or using exponent rules.",
    parts: [
      part(
        "Expand and factor.",
        [
          "Expanding multiplies everything out. Factoring goes the other way. Look for a factor that every term shares first, because it makes the rest smaller.",
          table(
            "Three patterns to know on sight",
            ["Factored", "Expanded", "How to spot it"],
            [
              ["(a + b)(a − b)", "a² − b²", "Two squares with a minus between them"],
              [
                "(a + b)²",
                "a² + 2ab + b²",
                "Square ends, and the middle is twice their roots",
              ],
              [
                "(x + p)(x + q)",
                "x² + (p + q)x + pq",
                "Two numbers that add to the middle and multiply to the end",
              ],
            ],
          ),
          pair(
            "(x + 5)² = x² + 25",
            "At x = 1 the left side is 36 and the right side is 26.",
            "(x + 5)² = x² + 10x + 25",
            "Multiply (x + 5)(x + 5). The two middle products are 5x each.",
          ),
        ],
        check(
          "Which expression is equivalent to 3x² − 6x − 24?",
          [
            ["3(x − 4)(x + 2)", null],
            ["3(x + 4)(x − 2)", "This gives +6x in the middle. Swap the signs."],
            ["(3x − 4)(x + 6)", "The ends work out, but the middle is +14x."],
          ],
          "Take out 3 to get 3(x² − 2x − 8). Two numbers that add to −2 and multiply to −8 are −4 and 2.",
        ),
      ),
      part(
        "Exponents and roots.",
        [
          "Exponent rules come from counting factors. x³ · x² is five x’s multiplied together, so it is x⁵.",
          table(
            "The rules, with a reason",
            ["Rule", "Example", "Why"],
            [
              ["Multiply: add", "x³ · x² = x⁵", "3 factors and 2 more"],
              ["Divide: subtract", "x⁵ / x² = x³", "2 factors cancel"],
              ["Power of a power: multiply", "(x³)² = x⁶", "2 groups of 3"],
              [
                "Negative: reciprocal",
                "x⁻² = 1/x²",
                "It keeps the subtracting pattern going",
              ],
              [
                "Fraction: root",
                "x^(2/3) = ∛(x²)",
                "Top is the power, bottom is the root",
              ],
            ],
          ),
          sort(
            "True for every positive x?",
            "Check each one with the rules, or try x = 4.",
            ["True", "False"],
            [
              ["x² · x⁴ = x⁸", 1, "Add the exponents: x⁶."],
              ["√(x⁶) = x³", 0, "A square root halves the exponent."],
              ["(2x)³ = 2x³", 1, "The 2 is cubed too: 8x³."],
              ["x^(1/2) · x^(1/2) = x", 0, "1/2 + 1/2 = 1."],
              [
                "√(x² + 9) = x + 3",
                1,
                "At x = 4, the left side is 5 and the right side is 7.",
              ],
              ["x⁻¹ = 1/x", 0, "A negative exponent means the reciprocal."],
            ],
          ),
        ],
        check(
          "For x > 0, which is equivalent to √x · x²?",
          [
            ["x", "Add the exponents instead of multiplying them."],
            ["x³", "√x is x^(1/2), not x¹."],
            ["x^(5/2)", null],
          ],
          "√x is x^(1/2), and 1/2 + 2 = 5/2.",
        ),
      ),
      part(
        "Fractions with x in them.",
        [
          "You can cancel only what multiplies the whole top and the whole bottom. So factor first, and then cancel.",
          pair(
            "(x² + 6)/x = x + 6",
            "The x was canceled from one term only. At x = 1, the sides are 7 and 7, but at x = 2 they are 5 and 8.",
            "(x² + 6x)/x = x + 6",
            "Here x is a factor of the whole top: x(x + 6)/x.",
          ),
          example("Add two fractions", "2/(x + 1) + 3/x", [
            ["Find a common denominator.", "x(x + 1)"],
            ["Rewrite each top.", "2x/(x(x + 1)) + 3(x + 1)/(x(x + 1))"],
            ["Add the tops.", "(2x + 3x + 3)/(x(x + 1)) = (5x + 3)/(x(x + 1))"],
          ]),
        ],
        check(
          "For x ≠ 3, which is equivalent to (x² − 9)/(x − 3)?",
          [
            ["x − 3", "Check the sign. The factor x − 3 is the one that cancels."],
            ["x + 3", null],
            ["x² − 3", "Factor the top before you cancel anything."],
          ],
          "The top is (x + 3)(x − 3), and the x − 3 cancels.",
        ),
      ),
      part(
        "The number test.",
        [
          "Stuck, or want to be sure? Choose a small number such as x = 2. Work out the original, and then work out each choice. A choice that gives a different value is wrong.",
          example(
            "Match by numbers",
            "Which equals (x + 1)² − 4: (x + 3)(x − 1) or (x + 5)(x − 3)?",
            [
              ["Use x = 2 in the original.", "(3)² − 4 = 5"],
              ["Use x = 2 in the first choice.", "(5)(1) = 5. It could be this one."],
              ["Use x = 2 in the second choice.", "(7)(−1) = −7. This one is out."],
              [
                "Be careful.",
                "If two choices match, test another number. Avoid 0 and 1, because many different expressions agree there.",
              ],
            ],
          ),
        ],
        check(
          "If 2x² + kx − 15 = (2x − 3)(x + 5) for all x, what is k?",
          [
            ["13", "The two middle products are 10x and −3x. Mind the sign."],
            ["2", "The number in front of x comes from two products, 2x · 5 and −3 · x."],
            ["7", null],
          ],
          "2x · 5 = 10x and −3 · x = −3x, which add to 7x.",
          () => 2 * 5 - 3,
        ),
      ),
    ],
    recap: [
      "Common factor first. Then look for a pattern.",
      "Cancel factors, never single terms.",
      "Test x = 2 when you are not sure.",
    ],
  }),

  lesson("math-nonlinear-equations", {
    minutes: 10,
    lead: "Quadratics, absolute values, roots, and systems with a curve. Each type has a first move, and knowing it is most of the work.",
    parts: [
      part(
        "Solve a quadratic.",
        [
          "Get 0 on one side. Then factor if you can, because a product is 0 only when one of its factors is 0. If factoring does not come quickly, use the quadratic formula, x = (−b ± √(b² − 4ac)) / (2a).",
          example("Factoring", "x² − 2x = 35", [
            ["Get 0 on one side.", "x² − 2x − 35 = 0"],
            ["Factor.", "(x − 7)(x + 5) = 0, because −7 + 5 = −2 and −7 · 5 = −35."],
            ["Set each factor to 0.", "x = 7 or x = −5"],
            [
              "Read what is asked.",
              "The positive solution is 7. The sum of the solutions is 2.",
            ],
          ]),
          [
            "A shortcut for sums",
            "In ax² + bx + c = 0, the solutions add to −b/a and multiply to c/a. For 3x² − 12x + 5 = 0, the sum is 12/3 = 4, with nothing solved.",
          ],
        ],
        check(
          "What is the positive solution to x² + 4x = 45?",
          [
            ["5", null],
            ["9", "The factors are (x + 9)(x − 5), so 9 has the wrong sign."],
            ["45", "Get 0 on one side before you factor."],
          ],
          "x² + 4x − 45 = (x + 9)(x − 5), so x is −9 or 5.",
          () => (-4 + Math.sqrt(16 + 180)) / 2,
        ),
      ),
      part(
        "Count the solutions.",
        [
          "The part under the root, b² − 4ac, tells you how many real solutions there are. On a graph, it is how many times the parabola meets the x-axis.",
          plot(
            "Three parabolas that open up. The left one crosses the x-axis twice, the middle one touches it once, and the right one stays above it.",
            axis(-7, 7),
            axis(-3, 6),
            {
              curves: [
                { from: -7, to: -2, expression: "(x + 4.5) ** 2 - 2" },
                { from: -2.2, to: 2.2, expression: "x ** 2" },
                { from: 2.7, to: 6.3, expression: "(x - 4.5) ** 2 + 1.5" },
              ],
              labels: [
                { at: [-6, -2.8], text: "two" },
                { at: [0.2, -1.6], text: "one" },
                { at: [3.8, 0.3], text: "none" },
              ],
            },
          ),
          "Positive gives two solutions, 0 gives one, and negative gives none.",
        ],
        check(
          "How many real solutions does 2x² − 4x + 5 = 0 have?",
          [
            ["Two", "Work out b² − 4ac: 16 − 40."],
            ["One", "That needs b² − 4ac to be exactly 0."],
            ["None", null],
          ],
          "b² − 4ac = 16 − 40 = −24, which is negative.",
        ),
      ),
      part(
        "Check for false solutions.",
        [
          "Squaring both sides can create an answer that does not fit the original equation. So can clearing a denominator. Always put your answers back in.",
          example("A root equation", "√(x + 6) = x", [
            ["Square both sides.", "x + 6 = x²"],
            ["Get 0 and factor.", "x² − x − 6 = 0, so (x − 3)(x + 2) = 0."],
            ["Test x = 3.", "√9 = 3 ✓"],
            ["Test x = −2.", "√4 = 2, which is not −2 ✗. The only solution is 3."],
          ]),
          [
            "Absolute value",
            "|x − 4| = 9 splits into two equations: x − 4 = 9 and x − 4 = −9. So x is 13 or −5. If the right side is negative, there is no solution.",
          ],
        ],
        check(
          "What are all the solutions to √(2x + 3) = x?",
          [
            ["−1 and 3", "Test −1: √1 = 1, and 1 is not −1."],
            ["3", null],
            ["−1", "Test it: the left side is 1, which is not −1."],
          ],
          "Squaring gives x² − 2x − 3 = 0, with x = 3 or −1. Only 3 works in the original.",
        ),
      ),
      part(
        "A line and a curve.",
        [
          "To solve a system with a line and a parabola, set the two rules for y equal. Each solution is a crossing point.",
          example("Where do they meet?", "y = x² − 3x and y = x + 5", [
            ["Set them equal.", "x² − 3x = x + 5"],
            ["Get 0 on one side.", "x² − 4x − 5 = 0, so (x − 5)(x + 1) = 0."],
            ["Find y from the line.", "x = 5 gives y = 10, and x = −1 gives y = 4."],
            [
              "If the question says “exactly one point”…",
              "set b² − 4ac equal to 0. The line then only touches the curve.",
            ],
          ]),
        ],
        check(
          "The line y = c meets y = x² − 6x + 11 at exactly one point. What is c?",
          [
            ["3", "That is the x-value of the lowest point."],
            ["11", "At that height, the line crosses twice, at x = 0 and x = 6."],
            ["2", null],
          ],
          "A flat line touches a parabola once at its lowest point. At x = 3, y = 9 − 18 + 11.",
          () => 9 - 18 + 11,
        ),
      ),
    ],
    recap: [
      "Get 0 on one side, and then factor or use the formula.",
      "b² − 4ac: positive two, zero one, negative none.",
      "After squaring, test every answer in the original.",
    ],
  }),

  lesson("math-nonlinear-functions", {
    minutes: 10,
    lead: "Parabolas, exponential growth, and what happens to a graph when its rule changes. The form of the equation usually hands you the answer.",
    parts: [
      part(
        "Three forms of a quadratic.",
        [
          "Each form shows a different fact with no work. When a question asks which form “displays” a value as a number in the equation, it is asking this.",
          table(
            "What each form shows",
            ["Form", "Shows", "Example"],
            [
              [
                "a(x − h)² + k",
                "The vertex (h, k)",
                "(x − 3)² − 4 has its lowest point at (3, −4)",
              ],
              ["a(x − r)(x − s)", "The zeros r and s", "(x − 1)(x − 5) is 0 at 1 and 5"],
              [
                "ax² + bx + c",
                "The value at x = 0",
                "x² − 6x + 5 crosses the y-axis at 5",
              ],
            ],
          ),
          "All three examples are the same function. The vertex is halfway between the zeros: (1 + 5)/2 = 3. You can also use x = −b/(2a).",
          plot(
            "A parabola that opens up. It crosses the x-axis at 1 and 5 and the y-axis at 5, and its lowest point is (3, −4).",
            axis(-1, 7),
            axis(-5, 7),
            {
              curves: [{ from: -0.3, to: 6.3, expression: "(x - 3) ** 2 - 4" }],
              points: [
                [1, 0],
                [5, 0],
                [0, 5],
                [3, -4],
              ],
            },
          ),
        ],
        check(
          "What is the minimum value of f(x) = (x + 2)(x − 6)?",
          [
            ["2", "That is where the minimum happens. Plug it in to get the value."],
            ["−16", null],
            ["−12", "That is f(0)."],
          ],
          "Halfway between −2 and 6 is 2, and f(2) = 4 · (−4).",
          () => (2 + 2) * (2 - 6),
        ),
      ),
      part(
        "Linear or exponential?",
        [
          "A linear function adds the same amount each step. An exponential function multiplies by the same factor each step. In f(t) = 500(1.04)ᵗ, the start is 500 and the factor is 1.04, which is 4% growth.",
          sort(
            "Add or multiply?",
            "Which kind of function fits?",
            ["Linear", "Exponential"],
            [
              [
                "A club gains 12 members a month",
                0,
                "The same amount is added each month.",
              ],
              ["A town shrinks by 2% a year", 1, "Each year multiplies by 0.98."],
              [
                "The number of cells doubles every hour",
                1,
                "Doubling is multiplying by 2.",
              ],
              [
                "A candle loses 3 cm each hour",
                0,
                "The same amount is subtracted each hour.",
              ],
              ["3, 6, 12, 24", 1, "Each number is 2 times the one before."],
              ["3, 6, 9, 12", 0, "Each number is 3 more than the one before."],
            ],
          ),
        ],
        check(
          "A car worth $20,000 loses 15% of its value each year. Which gives its value after t years?",
          [
            ["20,000(0.15)ᵗ", "This keeps 15% each year instead of losing 15%."],
            ["20,000 − 0.15t", "This loses 15 cents a year."],
            ["20,000(0.85)ᵗ", null],
          ],
          "Losing 15% leaves 85%, so each year multiplies by 0.85.",
        ),
      ),
      part(
        "Growth over other lengths of time.",
        [
          "Sometimes the factor covers more than one unit of time. If a value doubles every 6 hours, then after t hours it has doubled t/6 times. The exponent counts how many times the change has happened.",
          example("Read the exponent", "P(t) = 300(2)^(t/6), with t in hours", [
            ["Start.", "At t = 0, P = 300."],
            ["Try t = 6.", "The exponent is 1, so P = 600. It took 6 hours to double."],
            ["Try t = 24.", "The exponent is 4, so P = 300 · 16 = 4,800."],
            [
              "Compare with 2^(6t).",
              "There, the value would double 6 times each hour. That is very different.",
            ],
          ]),
        ],
        check(
          "A sample loses half its mass every 8 days. It starts at 80 grams. Which gives its mass after d days?",
          [
            ["80(1/2)^(d/8)", null],
            ["80(1/2)^(8d)", "This halves the mass 8 times every day."],
            ["80(1/2)ᵈ/8", "This divides the mass by 8 and halves it daily."],
          ],
          "After d days, the mass has been halved d/8 times. At d = 8, that is once.",
        ),
      ),
      part(
        "Move a graph.",
        [
          "A change outside the function moves the graph up or down, as you expect. A change inside, next to x, moves it left or right, and it goes the opposite way from the sign.",
          table(
            "Starting from y = f(x)",
            ["New rule", "What happens"],
            [
              ["f(x) + 3", "Up 3"],
              ["f(x − 3)", "Right 3"],
              ["f(x + 3)", "Left 3"],
              ["−f(x)", "Flips over the x-axis"],
              ["2f(x)", "Every height is doubled"],
            ],
          ),
          "To see why x − 3 moves right, ask which x gives the old f(0). It is now x = 3, so that point moved 3 to the right.",
        ],
        check(
          "The vertex of y = f(x) is (4, −1). What is the vertex of y = f(x + 2) + 5?",
          [
            ["(6, 4)", "Inside, + 2 moves the graph left."],
            ["(2, 4)", null],
            ["(2, −6)", "Outside, + 5 moves the graph up."],
          ],
          "Left 2 changes 4 to 2, and up 5 changes −1 to 4.",
        ),
      ),
    ],
    recap: [
      "Vertex form shows the minimum or maximum. Factored form shows the zeros.",
      "Adding each time is linear. Multiplying each time is exponential.",
      "Inside changes go left or right, opposite to the sign.",
    ],
  }),
];
