// Free-response practice in the AP Calculus format. Keys are checked in tests/frq.test.mjs.
import { frq, graph } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Reading the graph of f′",
    headline: "Use the graph of a derivative to describe the function, with reasons.",
    kind: "Analysis of a graph",
    prompt:
      "The function f is differentiable on the closed interval [0, 8]. The graph of f′, the derivative of f, consists of three line segments, as shown.",
    blocks: [
      {
        ...graph(
          "The graph of f′ on the interval 0 ≤ x ≤ 8",
          "Three connected line segments. The first rises from (0, −2) to (2, 2). The second falls from (2, 2) to (4, −2). The third rises from (4, −2) to (8, 2). The graph crosses the x-axis at x = 1, x = 3, and x = 6.",
          [-0.5, 9],
          [-3, 3],
          {
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "x", y: "f′(x)" },
            segments: [
              { from: [0, -2], to: [2, 2] },
              { from: [2, 2], to: [4, -2] },
              { from: [4, -2], to: [8, 2] },
            ],
            points: [
              { at: [0, -2] },
              { at: [2, 2], label: "(2, 2)", position: "n" },
              { at: [4, -2], label: "(4, −2)", position: "s" },
              { at: [8, 2], label: "(8, 2)", position: "n" },
            ],
          },
        ),
      },
    ],
    parts: [
      {
        id: "a",
        ask: "Find all values of x in the interval 0 < x < 8 at which f has a relative minimum. Give a reason for your answer.",
        points: [
          ["Answer", "Earn the point for x = 1 and x = 6."],
          [
            "Reason",
            "Earn the point for stating that f′ changes from negative to positive at these values.",
          ],
        ],
        answer:
          "f has relative minimums at x = 1 and x = 6, because f′ changes from negative to positive at each of these values.",
        review: ["5.4", "the-test", "The First Derivative Test"],
      },
      {
        id: "b",
        ask: "On which open intervals is the graph of f both decreasing and concave up? Give a reason for your answer.",
        points: [
          ["Intervals", "Earn the point for 0 < x < 1 and 4 < x < 6."],
          [
            "Reason",
            "Earn the point for stating that f′ is negative and increasing on these intervals.",
          ],
        ],
        answer:
          "f is decreasing and its graph is concave up on 0 < x < 1 and on 4 < x < 6, because f′ is negative and increasing on both intervals.",
        review: ["5.6", "bending", "Concavity"],
      },
      {
        id: "c",
        ask: "Find the x-coordinate of each point of inflection of the graph of f. Give a reason for your answer.",
        points: [
          ["Answer", "Earn the point for x = 2 and x = 4."],
          [
            "Reason",
            "Earn the point for stating that f′ changes from increasing to decreasing at x = 2 and from decreasing to increasing at x = 4.",
          ],
        ],
        answer:
          "The graph of f has points of inflection at x = 2, where f′ changes from increasing to decreasing, and at x = 4, where f′ changes from decreasing to increasing.",
        review: ["5.9", "the-chain", "Connecting f, f′, and f″"],
      },
      {
        id: "d",
        ask: "It is known that f(2) = 3. Let h(x) = (f(x))². Is h increasing or decreasing at x = 2? Show the work that leads to your answer.",
        points: [
          ["Derivative of h", "Earn the point for h′(x) = 2f(x) · f′(x)."],
          ["Value", "Earn the point for h′(2) = 2(3)(2) = 12."],
          ["Conclusion", "Earn the point for “increasing, because h′(2) > 0.”"],
        ],
        answer:
          "By the chain rule, h′(x) = 2f(x) · f′(x). Therefore, h′(2) = 2(3)(2) = 12. Since h′(2) > 0, h is increasing at x = 2.",
        review: ["5.3", "sign-of-f-prime", "Increasing and decreasing"],
      },
    ],
    alternate:
      "In (c), you can state that f″ changes sign: the slope of the graph of f′ is 2, then −2, and then 1.",
    errors: [
      "Reading the graph as if it showed f, and giving x = 4 as the only minimum in part (a).",
      "Writing “it changes from negative to positive” without stating that f′ is what changes.",
      "Giving 0 < x < 2 in part (b). f is increasing on part of that interval.",
      "Omitting the factor f′(x) in part (d).",
    ],
  }),
  frq(5, 2, {
    title: "One function, from end to end",
    headline: "Find and justify extrema and a point of inflection, and use a theorem.",
    kind: "Analysis of a function",
    prompt:
      "Let f be the function defined by f(x) = x³ − 6x² + 9x + 2 on the closed interval [0, 5].",
    parts: [
      {
        id: "a",
        ask: "Find the x-coordinate of each critical point of f in the interval 0 < x < 5, and classify each one as a relative maximum, a relative minimum, or neither. Justify your answers.",
        points: [
          ["Derivative", "Earn the point for f′(x) = 3x² − 12x + 9."],
          ["Critical points", "Earn the point for x = 1 and x = 3."],
          [
            "Classification with reasons",
            "Earn the point for a relative maximum at x = 1 and a relative minimum at x = 3, supported by sign changes of f′ or by the values f″(1) = −6 and f″(3) = 6.",
          ],
        ],
        answer:
          "f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3), so the critical points are x = 1 and x = 3. f has a relative maximum at x = 1, because f′ changes from positive to negative there. f has a relative minimum at x = 3, because f′ changes from negative to positive there.",
        review: ["5.4", "the-test", "The First Derivative Test"],
      },
      {
        id: "b",
        ask: "Find the absolute maximum value and the absolute minimum value of f on [0, 5]. Justify your answer.",
        points: [
          [
            "Candidates",
            "Earn the point for evaluating f at the critical points and at both endpoints.",
          ],
          [
            "Answer",
            "Earn the point for an absolute maximum value of 22 and an absolute minimum value of 2.",
          ],
        ],
        answer:
          "The candidates are 0, 1, 3, and 5. f(0) = 2, f(1) = 6, f(3) = 2, and f(5) = 22. The absolute maximum value is 22, and the absolute minimum value is 2.",
        review: ["5.5", "the-method", "The Candidates Test"],
      },
      {
        id: "c",
        ask: "Find the x-coordinate of the point of inflection of the graph of f. Justify your answer.",
        points: [
          ["Second derivative", "Earn the point for f″(x) = 6x − 12 and x = 2."],
          [
            "Reason",
            "Earn the point for stating that f″ changes from negative to positive at x = 2.",
          ],
        ],
        answer:
          "f″(x) = 6x − 12 is 0 at x = 2. The graph of f has a point of inflection there, because f″ changes from negative to positive at x = 2.",
        review: ["5.6", "inflection", "Points of inflection"],
      },
      {
        id: "d",
        ask: "Explain why the Mean Value Theorem applies to f on [0, 3], and find all values of c that satisfy its conclusion on that interval.",
        points: [
          [
            "Conditions",
            "Earn the point for stating that f is continuous on [0, 3] and differentiable on (0, 3), because it is a polynomial.",
          ],
          [
            "Value of c",
            "Earn the point for using the average rate of change, 0, to find c = 1 only.",
          ],
        ],
        answer:
          "f is a polynomial, so it is continuous on [0, 3] and differentiable on (0, 3). The average rate of change is (f(3) − f(0))/(3 − 0) = (2 − 2)/3 = 0. f′(c) = 0 at 1 and 3, and only c = 1 is in the open interval (0, 3).",
        review: ["5.1", "the-theorem", "The Mean Value Theorem"],
      },
    ],
    alternate:
      "In (a), the Second Derivative Test works as well: f′(1) = 0 and f″(1) = −6 < 0 give a relative maximum, and f′(3) = 0 and f″(3) = 6 > 0 give a relative minimum.",
    errors: [
      "Leaving the endpoints out of part (b), which gives 6 as the absolute maximum value.",
      "Justifying part (c) with “f″(2) = 0” alone.",
      "Including c = 3 in part (d). The theorem’s number is inside the open interval.",
      "Stating in part (d) that the theorem applies without naming its conditions.",
    ],
  }),
];
