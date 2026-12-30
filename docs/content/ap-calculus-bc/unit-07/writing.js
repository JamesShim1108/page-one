// The two AB questions, and one on the BC-only topics.
import { writingQuizzes as shared } from "../../ap-calculus-ab/unit-07/writing.js";
import { fromAB } from "../from-ab.js";
import { frq } from "../kit.js";

export const writingQuizzes = [
  ...fromAB(shared),
  frq(7, 3, {
    title: "Two models for one rumor",
    headline:
      "Use Euler’s method, interpret a logistic equation, and solve a second model.",
    kind: "Euler’s method and logistic growth, BC only",
    prompt:
      "The number of students, in hundreds, who have heard a rumor after t days is modeled by the function P, where dP/dt = P(10 − P)/20 and P(0) = 2. (The situation is made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Use Euler’s method, starting at t = 0 with two steps of equal size, to approximate P(1). Show the work that leads to your answer.",
        points: [
          ["First step", "Earn the point for P(0.5) ≈ 2 + 0.5(0.8) = 2.4."],
          ["Second step", "Earn the point for P(1) ≈ 2.4 + 0.5(0.912) = 2.856."],
        ],
        answer:
          "At P = 2, dP/dt = 2(8)/20 = 0.8, so P(0.5) ≈ 2 + 0.5(0.8) = 2.4. At P = 2.4, dP/dt = 2.4(7.6)/20 = 0.912, so P(1) ≈ 2.4 + 0.5(0.912) = 2.856.",
        review: ["7.5", "table", "Keep a table"],
      },
      {
        id: "b",
        ask: "Find the limit of P(t) as t approaches infinity. For what value of P is the rumor spreading the fastest?",
        points: [
          ["Limit", "Earn the point for 10."],
          ["Fastest", "Earn the point for P = 5."],
        ],
        answer:
          "The limit is 10, the carrying capacity. The rate P(10 − P)/20 is a parabola in P with zeros at 0 and 10, so it is greatest at P = 5.",
        review: ["7.9", "read", "Two factors"],
      },
      {
        id: "c",
        ask: "Show that d²P/dt² > 0 when P = 2. What does this suggest about the approximation in part (a)?",
        points: [
          [
            "Second derivative",
            "Earn the point for (1/20)(10 − 2P)(dP/dt), and for a positive value at P = 2, which is 0.24.",
          ],
          [
            "Meaning",
            "Earn the point for stating that the graph is concave up while P < 5, so the approximation is an underestimate.",
          ],
        ],
        answer:
          "d²P/dt² = (1/20)(10 − 2P)(dP/dt). At P = 2, this is (6/20)(0.8) = 0.24 > 0. The graph of P is concave up while P is between 0 and 5, so the tangent lines are below it, and the approximation is too small.",
        review: ["7.5", "error", "Too large or too small?"],
      },
      {
        id: "d",
        ask: "Another model for the rumor is Q, where dQ/dt = (Q/4)(1 − t/6) and Q(0) = 2. Find Q(t).",
        points: [
          ["Separation", "Earn the point for (1/Q) dQ = (1/4)(1 − t/6) dt."],
          [
            "Antiderivatives and constant",
            "Earn the point for ln|Q| = t/4 − t²/48 + C and for using Q(0) = 2.",
          ],
          ["Answer", "Earn the point for Q = 2e^(t/4 − t²/48)."],
        ],
        answer:
          "(1/Q) dQ = (1/4 − t/24) dt, so ln|Q| = t/4 − t²/48 + C. At t = 0, ln 2 = C. Therefore, Q = 2e^(t/4 − t²/48).",
        review: ["7.7", "solve", "The entire routine"],
      },
    ],
    alternate:
      "In (c), you can expand first: dP/dt = P/2 − P²/20, so d²P/dt² = (1/2 − P/10)(dP/dt).",
    errors: [
      "Using the slope at t = 0 for both steps in part (a).",
      "Giving 5 as the limit and 10 as the point of fastest growth.",
      "Forgetting the factor dP/dt in the second derivative.",
      "Treating the second model as logistic. Its rate depends on t.",
    ],
  }),
];
