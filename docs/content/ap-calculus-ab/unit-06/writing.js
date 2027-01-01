// Free-response practice in the AP Calculus format. Keys are checked in tests/calculus.test.mjs.
import { frq, graph, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "A leaking tank",
    headline: "Use a table of rates to estimate an integral, and interpret its meaning.",
    kind: "Rate in and rate out, from a table",
    prompt:
      "Water leaks out of a tank at a rate of R(t) liters per hour, where t is measured in hours. R is differentiable and strictly decreasing for 0 ≤ t ≤ 12. Selected values of R are in the table. The data are hypothetical.",
    blocks: [
      table(
        "Rate at which water leaks out",
        ["t (hours)", "0", "2", "5", "9", "12"],
        [["R(t) (liters per hour)", "12", "10", "7", "4", "3"]],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Use the data to approximate R′(3.5). Show the computation, and give units.",
        points: [
          ["Approximation", "Earn the point for (7 − 10)/(5 − 2) = −1."],
          ["Units", "Earn the point for liters per hour per hour, or liters per hour²."],
        ],
        answer:
          "R′(3.5) ≈ (R(5) − R(2))/(5 − 2) = (7 − 10)/3 = −1 liter per hour per hour.",
        review: ["6.2", "rectangles", "Working from a table"],
      },
      {
        id: "b",
        ask: "Use a right Riemann sum with the four subintervals in the table to approximate ∫[0, 12] R(t) dt. Is your answer an overestimate or an underestimate? Give a reason.",
        points: [
          ["Sum", "Earn the point for 2 · 10 + 3 · 7 + 4 · 4 + 3 · 3."],
          ["Value", "Earn the point for 66."],
          [
            "Underestimate, with a reason",
            "Earn the point for “underestimate, because R is decreasing.”",
          ],
        ],
        answer:
          "∫[0, 12] R(t) dt ≈ 2 · 10 + 3 · 7 + 4 · 4 + 3 · 3 = 20 + 21 + 16 + 9 = 66. This is an underestimate, because R is strictly decreasing and the right end of each subinterval gives the smallest value.",
        review: ["6.2", "too-big-or-small", "Over and under"],
      },
      {
        id: "c",
        ask: "Interpret the meaning of ∫[0, 12] R(t) dt in the context of the problem.",
        points: [
          [
            "Meaning",
            "Earn the point for the amount of water, in liters, that leaks out from t = 0 to t = 12 hours. All of these parts are needed.",
          ],
        ],
        answer:
          "It is the total amount of water, in liters, that leaks out of the tank from t = 0 to t = 12 hours.",
        review: ["6.1", "sign-and-units", "What an area means"],
      },
      {
        id: "d",
        ask: "At t = 0 the tank holds 100 liters. While the tank leaks, water is pumped in at a rate of E(t) = t²/24 + 1 liters per hour. Use your answer from part (b) to approximate the number of liters in the tank at t = 12.",
        points: [
          [
            "Setup",
            "Earn the point for 100 + ∫[0, 12] E(t) dt − ∫[0, 12] R(t) dt, or the numerical equivalent.",
          ],
          ["Antiderivative", "Earn the point for t³/72 + t."],
          [
            "Answer",
            "Earn the point for 70, or for an answer that follows from your value in part (b).",
          ],
        ],
        answer:
          "The amount is 100 + ∫[0, 12] (t²/24 + 1) dt − ∫[0, 12] R(t) dt. An antiderivative of E is t³/72 + t, and its value goes from 0 to 24 + 12 = 36. Therefore, the amount is about 100 + 36 − 66 = 70 liters.",
        review: ["6.7", "net-change", "Start value plus change"],
      },
    ],
    alternate:
      "In (b), you can also state that every rectangle of a right sum lies below the graph of a decreasing function.",
    errors: [
      "Using a width of 3 for every subinterval. The widths are 2, 3, 4, and 3.",
      "Saying “underestimate, because it is decreasing” without stating that R is what decreases.",
      "Leaving the units or the time interval out of the interpretation in part (c).",
      "Forgetting the 100 liters that were in the tank at the start.",
    ],
  }),
  frq(6, 2, {
    title: "An area function from a graph",
    headline: "Describe g by reading the graph of its derivative, f.",
    kind: "Analysis of an accumulation function",
    prompt:
      "The continuous function f is defined on the closed interval [−2, 6]. Its graph consists of two line segments and a semicircle, as shown. Let g(x) = ∫[0, x] f(t) dt.",
    blocks: [
      graph(
        "The graph of f on the interval −2 ≤ x ≤ 6",
        "A line segment rises from (−2, 0) to (0, 2). A second segment falls from (0, 2) to (2, 0). Then a semicircle below the axis goes from (2, 0) down to (4, −2) and up to (6, 0). Its center is (4, 0), and its radius is 2.",
        [-2.8, 6.9],
        [-3, 3],
        {
          ticks: { x: 1, y: 1 },
          axisLabels: { x: "x", y: "f(x)" },
          segments: [
            { from: [-2, 0], to: [0, 2] },
            { from: [0, 2], to: [2, 0] },
          ],
          functions: [{ expr: "-sqrt(4 - (x - 4)^2)", domain: [2, 6] }],
          points: [
            { at: [-2, 0] },
            { at: [0, 2], label: "(0, 2)", position: "ne" },
            { at: [2, 0] },
            { at: [4, -2], label: "(4, −2)", position: "s" },
            { at: [6, 0] },
          ],
        },
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Find g(6) and g(−2).",
        points: [
          ["g(6)", "Earn the point for 2 − 2π."],
          ["g(−2)", "Earn the point for −2."],
        ],
        answer:
          "g(6) = ∫[0, 6] f(t) dt = 2 − 2π. The triangle has area 2, and the semicircle has area (1/2)π(2)² = 2π and lies below the axis. g(−2) = ∫[0, −2] f(t) dt = −∫[−2, 0] f(t) dt = −2.",
        review: ["6.6", "geometry", "Integrals from shapes"],
      },
      {
        id: "b",
        ask: "Find the x-coordinate of each point of inflection of the graph of g on −2 < x < 6. Give a reason for your answer.",
        points: [
          ["Answer", "Earn the point for x = 0 and x = 4."],
          [
            "Reason",
            "Earn the point for stating that g′ = f changes from increasing to decreasing at x = 0 and from decreasing to increasing at x = 4.",
          ],
        ],
        answer:
          "The points of inflection are at x = 0 and x = 4. g′ = f, and f changes from increasing to decreasing at x = 0 and from decreasing to increasing at x = 4.",
        review: ["6.5", "same-rules", "What f tells you about g"],
      },
      {
        id: "c",
        ask: "Find the absolute minimum value of g on the closed interval [−2, 6]. Justify your answer.",
        points: [
          [
            "Critical point",
            "Earn the point for using g′(x) = f(x) = 0 to find x = 2 inside the interval.",
          ],
          [
            "Candidates",
            "Earn the point for finding g at x = −2, x = 2, and x = 6, or for an argument that rules one out.",
          ],
          ["Answer", "Earn the point for 2 − 2π."],
        ],
        answer:
          "g′(x) = f(x), which is 0 at x = 2 in the open interval. The candidates are x = −2, 2, and 6. g(−2) = −2, g(2) = 2, and g(6) = 2 − 2π ≈ −4.28. The absolute minimum value is 2 − 2π.",
        review: ["6.5", "values", "Values of g"],
      },
      {
        id: "d",
        ask: "Let h(x) = ∫[0, x²] f(t) dt. Find h′(1).",
        points: [
          ["Derivative", "Earn the point for h′(x) = f(x²) · 2x."],
          ["Answer", "Earn the point for h′(1) = f(1) · 2 = 2."],
        ],
        answer:
          "By the Fundamental Theorem and the chain rule, h′(x) = f(x²) · 2x. Therefore, h′(1) = f(1) · 2 = 1 · 2 = 2.",
        review: ["6.4", "chain", "When the upper limit is a function"],
      },
    ],
    alternate:
      "In (c), you can state that g increases on [−2, 2] and decreases on [2, 6], because f changes from positive to negative at x = 2. Therefore, the minimum must be at an endpoint.",
    errors: [
      "Giving g(−2) = 2. The integral goes from 0 back to −2, so its sign changes.",
      "Adding 2π in part (a), although the semicircle is below the axis.",
      "Giving x = 2 as a point of inflection. f changes sign there, so g has a maximum.",
      "Omitting the factor 2x in part (d).",
    ],
  }),
];
