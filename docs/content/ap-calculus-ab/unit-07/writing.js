// Free-response practice in the AP Calculus format. Keys are checked in tests/calculus.test.mjs.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Slopes, then the curve",
    headline:
      "Determine slopes from an equation, find a second derivative, and solve for the function.",
    kind: "Differential equation, no calculator",
    prompt:
      "Consider the differential equation dy/dx = 2x(3 − y). Let y = f(x) be the particular solution to the equation with the initial condition f(0) = 1.",
    parts: [
      {
        id: "a",
        ask: "Suppose that you sketch a slope field for this equation. Find the slope of the segment at each of the points (0, 1), (1, 1), and (−1, 2).",
        points: [
          ["Zero slope", "Earn the point for a slope of 0 at (0, 1)."],
          [
            "Other slopes",
            "Earn the point for a slope of 4 at (1, 1) and a slope of −2 at (−1, 2).",
          ],
        ],
        answer:
          "At (0, 1), the slope is 2(0)(2) = 0. At (1, 1), it is 2(1)(2) = 4. At (−1, 2), it is 2(−1)(1) = −2.",
        review: ["7.3", "draw", "One point at a time"],
      },
      {
        id: "b",
        ask: "Find d²y/dx² in terms of x and y. Then determine whether f has a relative minimum, a relative maximum, or neither at x = 0. Justify your answer.",
        points: [
          [
            "Product rule",
            "Earn the point for 2(3 − y) + 2x(−dy/dx), or the same thing in another form.",
          ],
          [
            "In terms of x and y",
            "Earn the point for replacing dy/dx, as in 2(3 − y) − 4x²(3 − y).",
          ],
          [
            "Conclusion with a reason",
            "Earn the point for a relative minimum, because f′(0) = 0 and f″(0) = 4 > 0.",
          ],
        ],
        answer:
          "d²y/dx² = 2(3 − y) − 2x(dy/dx) = 2(3 − y) − 4x²(3 − y). At (0, 1), dy/dx = 0 and d²y/dx² = 2(2) − 0 = 4. Since f′(0) = 0 and f″(0) > 0, f has a relative minimum at x = 0.",
        review: ["7.4", "concavity", "How it bends"],
      },
      {
        id: "c",
        ask: "Find y = f(x), the particular solution to the differential equation with f(0) = 1.",
        points: [
          ["Separation", "Earn the point for dy/(3 − y) = 2x dx."],
          ["Antiderivatives", "Earn the point for −ln|3 − y| = x²."],
          [
            "Constant and initial condition",
            "Earn the point for adding C and using f(0) = 1, as in −ln 2 = 0 + C.",
          ],
          ["Answer", "Earn the point for y = 3 − 2e^(−x²)."],
        ],
        answer:
          "dy/(3 − y) = 2x dx, so −ln|3 − y| = x² + C. At (0, 1), −ln 2 = C. Then ln|3 − y| = −x² + ln 2, so |3 − y| = 2e^(−x²). Since 3 − y is positive at the start, 3 − y = 2e^(−x²), and y = 3 − 2e^(−x²).",
        review: ["7.7", "solve", "The entire routine"],
      },
    ],
    alternate:
      "In (b), you can also use the first derivative: near (0, 1), dy/dx is negative for x < 0 and positive for x > 0, so f changes from decreasing to increasing.",
    errors: [
      "Omitting the minus sign in the integral of 1/(3 − y).",
      "Treating y as a constant in the second derivative and stopping at 2(3 − y).",
      "Adding C at the end, after solving for y.",
      "Saying “minimum, because f″ is positive” without stating that f′(0) = 0.",
    ],
  }),
  frq(7, 2, {
    title: "A cup of tea",
    headline:
      "Estimate a temperature, determine whether it is an underestimate, and then find the exact value.",
    kind: "Differential equation in context, no calculator",
    prompt:
      "A cup of tea is cooling in a room. Its temperature H, in degrees Celsius, satisfies dH/dt = −(1/10)(H − 20), where t is the time in minutes. At t = 0, the temperature of the tea is 90 degrees Celsius. (The situation is made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Use the line tangent to the graph of H at t = 0 to approximate the temperature of the tea at t = 5.",
        points: [
          ["Slope", "Earn the point for dH/dt = −7 at t = 0."],
          ["Approximation", "Earn the point for 90 − 7(5) = 55."],
        ],
        answer:
          "At t = 0, dH/dt = −(1/10)(90 − 20) = −7. Therefore, H(5) ≈ 90 + (−7)(5) = 55 degrees Celsius.",
        review: ["7.4", "concavity", "How it bends"],
      },
      {
        id: "b",
        ask: "Write d²H/dt² in terms of H. Use it to determine whether the approximation in part (a) is an underestimate or an overestimate. Give a reason.",
        points: [
          ["Second derivative", "Earn the point for −(1/10)(dH/dt) = (1/100)(H − 20)."],
          [
            "Conclusion with a reason",
            "Earn the point for an underestimate, because d²H/dt² > 0 for H > 20, so the graph is concave up and lies above its tangent line.",
          ],
        ],
        answer:
          "d²H/dt² = −(1/10)(dH/dt) = (1/100)(H − 20). For H > 20 this is positive, so the graph of H is concave up and lies above the tangent line. The approximation is an underestimate.",
        review: ["7.4", "concavity", "How it bends"],
      },
      {
        id: "c",
        ask: "Use separation of variables to find H(t).",
        points: [
          ["Separation", "Earn the point for dH/(H − 20) = −(1/10) dt."],
          ["Antiderivatives", "Earn the point for ln|H − 20| = −t/10."],
          [
            "Constant and initial condition",
            "Earn the point for adding C and using H(0) = 90, as in ln 70 = C.",
          ],
          ["Answer", "Earn the point for H = 20 + 70e^(−t/10)."],
        ],
        answer:
          "dH/(H − 20) = −(1/10) dt, so ln|H − 20| = −t/10 + C. At t = 0, ln 70 = C. Therefore, |H − 20| = 70e^(−t/10). The tea starts warmer than 20 degrees, so H − 20 is positive, and H = 20 + 70e^(−t/10).",
        review: ["7.8", "cooling", "When it settles somewhere else"],
      },
      {
        id: "d",
        ask: "Find the limit of H(t) as t approaches infinity, and interpret it in the context of the problem.",
        points: [
          [
            "Limit and meaning",
            "Earn the point for 20 and for stating that the temperature of the tea approaches 20 degrees Celsius, the temperature of the room.",
          ],
        ],
        answer:
          "e^(−t/10) approaches 0, so the limit is 20. Over time, the temperature of the tea approaches 20 degrees Celsius, which is the temperature of the room.",
        review: ["7.8", "cooling", "When it settles somewhere else"],
      },
    ],
    alternate:
      "In (b), you can also state that dH/dt is negative and increasing toward 0, so the tea cools more slowly than the tangent line does.",
    errors: [
      "Writing H = 90e^(−t/10). That tea would cool to 0 degrees.",
      "Saying “underestimate, because it is concave up” without showing the second derivative.",
      "Leaving the units and the room out of part (d).",
      "Putting −1/10 with the wrong side, as in −10 dH/(H − 20) = dt, and then losing the minus sign.",
    ],
  }),
];
