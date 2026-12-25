import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary: "How a sum of thinner and thinner rectangles becomes a definite integral.",
  minutes: 12,
  learningGoals: [
    "LIM-5.B Interpret the limiting case of the Riemann sum as a definite integral.",
    "LIM-5.C Represent the limiting case of the Riemann sum as a definite integral.",
  ],
  bigIdea:
    "The definite integral is the number that Riemann sums approach as the widths shrink to 0.",
  context:
    "More rectangles give a better estimate. A limit is how calculus gets from “better and better” to “exact,” and it worked for slopes in the same way.",
  sections: [
    section(
      "the-limit",
      "Left and right sums close in on one number.",
      [
        "Here are left and right sums for y = x² on [0, 3]. The left sums are too small, and the right sums are too big. As the number of rectangles n grows, the two get closer to each other and to 9.",
        table(
          "Riemann sums for y = x² on [0, 3]",
          ["n", "Left sum", "Right sum", "Gap"],
          [
            ["4", "5.906", "12.656", "6.75"],
            ["10", "7.695", "10.395", "2.7"],
            ["100", "8.865", "9.135", "0.27"],
            ["1000", "8.987", "9.014", "0.027"],
          ],
        ),
        "That number is called the definite integral of x² from 0 to 3, written ∫[0, 3] x² dx = 9. The sign ∫ is a stretched letter S, for “sum.” The numbers 0 and 3 are the limits of integration. The dx stands for the tiny width of a strip.",
        [
          "What the notation says",
          "∫[a, b] f(x) dx reads as “add up height f(x) times width dx, from x = a to x = b.”",
        ],
      ],
      "Definite integral = the limit of Riemann sums as the widest strip shrinks to 0.",
    ),
    section(
      "sigma",
      "Sigma notation packs the sum into one line.",
      [
        "The Greek letter Σ means “add these up.” Under the sign is the first value of the counter k, and above it is the last one. So Σ[k = 1, 4] k² means 1 + 4 + 9 + 16 = 30.",
        "To write a right sum for f on [a, b] with n equal subintervals, you need two pieces. The width of each strip is Δx = (b − a)/n. The right end of strip number k is x = a + kΔx.",
        "Then the sum is Σ[k = 1, n] f(a + kΔx) Δx. Let n go to infinity, and you get the integral.",
        order(
          "Build the sum",
          "Put the steps in order to write ∫[2, 5] x³ dx as a limit of right Riemann sums.",
          [
            "Find the width: Δx = (5 − 2)/n = 3/n.",
            "Find the right end of strip k: x = 2 + 3k/n.",
            "Find the height there: (2 + 3k/n)³.",
            "Multiply height by width: (2 + 3k/n)³ · 3/n.",
            "Add from k = 1 to n, and take the limit as n → ∞.",
          ],
          "The right end needs the width, and the height needs the right end.",
        ),
      ],
      "∫[a, b] f(x) dx = lim[n → ∞] Σ[k = 1, n] f(a + kΔx) Δx, where Δx = (b − a)/n.",
    ),
    section(
      "translate",
      "To go from the limit to the integral, find the width first.",
      [
        "Suppose you see lim[n → ∞] Σ[k = 1, n] √(1 + 4k/n) · 4/n. The factor outside the function is the width, 4/n. So b − a = 4.",
        "Next, look inside. The expression 1 + 4k/n has the form a + kΔx, so a = 1 and b = 1 + 4 = 5. Replace the whole expression with x, and the function is √x. The integral is ∫[1, 5] √x dx.",
        "There is another correct answer. If you let x be only 4k/n, then x runs from 0 to 4, and the function is √(1 + x). So ∫[0, 4] √(1 + x) dx has the same value. Shifting a graph sideways does not change the area under it.",
        sort(
          "What does each piece tell you?",
          "Look at Σ[k = 1, n] cos(2 + 6k/n) · 6/n. Match each piece to its job.",
          ["Width of a strip", "Starting point a", "Function", "Length b − a"],
          [
            ["6/n", 0, "It multiplies the height, so it is Δx."],
            ["2", 1, "It is the value of x when k = 0."],
            ["cos", 2, "It is applied to a + kΔx."],
            ["6", 3, "It is n times the width. So b = 2 + 6 = 8."],
          ],
        ),
      ],
      "Width → length of the interval → starting point → function.",
    ),
  ],
  terms: {
    "Definite integral":
      "The limit of Riemann sums as the widths of the subintervals approach 0. It is a number.",
    "Limits of integration": "The two ends of the interval, written at the ∫ sign.",
    Integrand: "The function being integrated. In ∫[0, 3] x² dx, it is x².",
    "Sigma notation":
      "A short way to write a sum, with the sign Σ and a counter such as k.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A recognition question",
      body: "Multiple-choice questions show a limit of a sum and ask for the matching integral. You never need to compute the limit. Find Δx, then a, then b, and then f.",
      transferQuestion: "Which integral equals lim[n → ∞] Σ[k = 1, n] (3k/n)² · 3/n?",
      feedback:
        "The width is 3/n, and x = 3k/n starts at 0. So it is ∫[0, 3] x² dx, which the table shows is 9.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
