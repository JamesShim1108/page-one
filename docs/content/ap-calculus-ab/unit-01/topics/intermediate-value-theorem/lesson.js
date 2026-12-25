import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("1.16", {
  summary:
    "Why a continuous function cannot skip values, and how to use that fact to prove that a solution exists.",
  minutes: 9,
  learningGoals: [
    "FUN-1.A Explain the behavior of a function on an interval using the Intermediate Value Theorem.",
  ],
  bigIdea:
    "If you walk from height 2 to height 9 without a break, you pass through every height in between.",
  context:
    "This is the first of several existence theorems. It guarantees that something happens without saying where.",
  sections: [
    section(
      "statement",
      "What the theorem says.",
      [
        "The Intermediate Value Theorem (IVT): if f is continuous on the closed interval [a, b], and d is a number between f(a) and f(b), then there is at least one number c between a and b with f(c) = d.",
        graph(
          "Move the height d. The curve always meets it.",
          "A continuous curve from (0, 1) to (6, 7), with a horizontal line at height d that a slider moves.",
          [-1, 7],
          [-1, 9],
          {
            ticks: { x: 1, y: 1 },
            sliders: [{ name: "d", label: "d", min: 1.5, max: 6.5, step: 0.5, value: 4 }],
            functions: [
              {
                expr: "x + 1 + 1.5sin(pi*x/3)",
                domain: [0, 6],
                endpoints: ["closed", "closed"],
                label: "f",
                labelAt: 1.5,
                labelPosition: "nw",
              },
              { expr: "d", color: 2, dashed: true },
            ],
          },
        ),
        "The theorem promises at least one c. There may be more. It does not say what c is.",
        "Both conditions matter. If f has a jump, it can skip values. If d is not between f(a) and f(b), nothing is promised.",
        sort(
          "Does the IVT guarantee f(c) = 5 for some c in (1, 4)?",
          "Check both conditions.",
          ["Guaranteed", "Not guaranteed"],
          [
            [
              "f is continuous on [1, 4], f(1) = 2, and f(4) = 8.",
              0,
              "5 is between 2 and 8.",
            ],
            [
              "f(1) = 2 and f(4) = 8. Nothing else is known.",
              1,
              "Without continuity, f could skip 5.",
            ],
            [
              "f is continuous on [1, 4], f(1) = 6, and f(4) = 9.",
              1,
              "5 is not between 6 and 9. f might still reach 5, but nothing guarantees it.",
            ],
            [
              "f is continuous on [1, 4], f(1) = 7, and f(4) = −3.",
              0,
              "5 is between −3 and 7. The function may be going down.",
            ],
          ],
        ),
      ],
      "Continuous on [a, b], and d between f(a) and f(b): then f(c) = d for at least one c in between.",
    ),
    section(
      "using-it",
      "Show that an equation has a solution.",
      [
        "Show that x³ + x = 5 has a solution between 1 and 2.",
        "Let f(x) = x³ + x. It is a polynomial, so it is continuous on [1, 2]. f(1) = 2 and f(2) = 10. Since 5 is between 2 and 10, the IVT guarantees a number c in (1, 2) with f(c) = 5.",
        order(
          "Write an IVT argument",
          "Put the parts in the order a reader needs them.",
          [
            "Name the function and the interval",
            "State that the function is continuous on the closed interval, and why",
            "Compute the values at both endpoints",
            "Point out that the target is between those values",
            "Conclude by the IVT that some c in the interval reaches the target",
          ],
          "Continuity comes before the theorem, because the theorem does not apply without it.",
        ),
        [
          "Where points are lost",
          "The most common missing piece is continuity. If a problem says that f is differentiable, write “f is differentiable, so f is continuous” before you use the IVT.",
        ],
        "With a table, look for two neighboring entries on opposite sides of the target. If f is continuous, each such pair guarantees at least one solution between them.",
      ],
      "State continuity, compute both ends, show that the target is between them, and name the theorem.",
    ),
  ],
  terms: {
    "Intermediate Value Theorem":
      "A continuous function on [a, b] takes every value between f(a) and f(b) at some input in between.",
    "Existence theorem":
      "A theorem that guarantees that something exists without telling you where it is.",
    "Closed interval": "An interval that includes its endpoints, written [a, b].",
  },
  connections: [
    {
      type: "Unit wrap-up",
      title: "From limits to theorems",
      body: "Limits gave you the definition of continuity, and continuity gave you the IVT. Unit 2 uses limits again to define the derivative.",
      transferQuestion:
        "The temperature was 50°F at 6 a.m. and 71°F at noon. Must it have been exactly 60°F at some time between?",
      feedback:
        "Yes, if temperature changes continuously with time, which is a reasonable model. Since 60 is between 50 and 71, the IVT applies.",
    },
  ],
  sourceIds: ["khan", "fiveable", "albert"],
});
