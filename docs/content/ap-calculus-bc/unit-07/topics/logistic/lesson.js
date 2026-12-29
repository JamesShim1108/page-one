import {
  lesson as build,
  order,
  section,
  slopeField,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("7.9", {
  summary:
    "Growth that starts out like an explosion and ends like a ceiling. You can read nearly everything about it without solving it.",
  minutes: 9,
  learningGoals: [
    "FUN-7.H Interpret the meaning of the logistic growth model in context.",
  ],
  bigIdea: "In dP/dt = kP(a − P), the ceiling is a, and the fastest growth is at a/2.",
  context:
    "Exponential growth cannot go on forever. A second factor slows it down as space runs out.",
  sections: [
    section(
      "read",
      "Two factors",
      [
        "In dP/dt = kP(a − P), the factor P says that a larger population grows faster. The factor a − P is the room that is left. When P is small, there is plenty of room, and growth is nearly exponential. When P is near a, there is almost none.",
        slopeField(
          "dP/dt = 0.1P(10 − P), with P(0) = 1",
          "A slope field with flat rows at P = 0 and P = 10. An S-shaped curve starts at (0, 1), is steepest at height 5, and levels off at 10. A dashed line marks P = 10, and a dot marks the point at P = 5.",
          (t, p) => 0.1 * p * (10 - p),
          [-0.5, 7.5],
          [-1, 12],
          {
            height: 300,
            step: 1,
            ticks: { x: 1, y: 5 },
            axisLabels: { x: "t", y: "P" },
            functions: [
              { expr: "10/(1 + 9*e^(-x))", domain: [0, 7.4], color: 3 },
              { expr: "10", domain: [0, 7.4], dashed: true },
            ],
            points: [{ at: [2.197, 5] }],
          },
        ),
        "As a function of P, the rate kP(a − P) is a parabola that opens downward, with zeros at 0 and a. So it is largest halfway between them, at P = a/2. On the graph of P, this is the point of inflection, marked with a dot.",
      ],
      "Ceiling at a. Fastest at a/2.",
    ),
    section(
      "limit",
      "Where it ends up",
      [
        "The limit as t goes to infinity is the carrying capacity, a, for any starting value above zero. If P starts below a, it rises. If it starts above a, the rate is negative, and it falls.",
        sort(
          "What does P do?",
          "For dP/dt = 0.01P(200 − P), what happens from each starting value?",
          [
            "Rises, fastest later",
            "Rises, more and more slowly",
            "Falls",
            "Stays the same",
          ],
          [
            ["P(0) = 20", 0, "It has not yet reached 100, where growth is fastest."],
            ["P(0) = 150", 1, "It is already past 100."],
            ["P(0) = 260", 2, "It is above the carrying capacity."],
            ["P(0) = 200", 3, "The rate is zero."],
          ],
        ),
        [
          "Read the question twice",
          "“What is the limit of P?” asks for a. “When is it growing fastest?” asks for a/2. “What is the greatest rate?” asks you to put a/2 back into the equation. The limit of dP/dt is 0.",
        ],
      ],
      "Any positive start leads to a.",
    ),
    section(
      "form",
      "Get it into the right form",
      [
        "The equation may come in disguise. Factor until it looks like kP(a − P).",
        table(
          "Three disguises",
          ["Given", "Factored", "a"],
          [
            ["dP/dt = 3P − 0.01P²", "0.01P(300 − P)", "300"],
            ["dP/dt = 0.6P(1 − P/300)", "0.002P(300 − P)", "300"],
            ["dP/dt = P(8 − P)/10", "0.1P(8 − P)", "8"],
          ],
        ),
        order(
          "Find the greatest rate of growth for dP/dt = 3P − 0.01P²",
          "Put the steps in order.",
          [
            "Factor: 0.01P(300 − P).",
            "Read the carrying capacity: 300.",
            "Take half of it: 150.",
            "Put 150 into the equation: 0.01(150)(150) = 225.",
          ],
          "The answer to “how fast” is 225. The answer to “at what size” is 150.",
        ),
        "You do not need to memorize the solution, though you can find it with the partial fractions from 6.12: P = a/(1 + Be^(−akt)).",
      ],
      "Set the rate to zero, and the nonzero answer is a.",
    ),
  ],
  terms: {
    "Logistic growth": "Growth modeled by dP/dt = kP(a − P), which slows as P nears a.",
    "Carrying capacity": "The limiting value, a, of a logistic model.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "No formula needed",
      body: "A question gives dP/dt = P(12 − P)/6 with P(0) = 4 and asks for the limit of P, and for the value of P at which it is growing fastest.",
      transferQuestion: "Answer both, with reasons.",
      feedback:
        "The limit is 12, because the rate is zero there and positive between 0 and 12. Growth is fastest at P = 6, because the rate is a parabola in P with zeros at 0 and 12. You did not need the solution, and solving for it would have cost you ten minutes.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
