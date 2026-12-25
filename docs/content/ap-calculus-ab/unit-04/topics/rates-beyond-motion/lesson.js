import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "How to use derivatives for tanks, crowds, costs, and other changing amounts.",
  minutes: 9,
  learningGoals: ["CHA-3.C Interpret rates of change in applied contexts."],
  bigIdea:
    "First decide whether a function gives an amount or a rate. Its derivative means something different in each case.",
  context:
    "The derivative works the same way for a tank as for a particle. What changes is the story, and the exam checks whether you can follow it.",
  sections: [
    section(
      "amount-or-rate",
      "Is the function an amount or already a rate?",
      [
        "Suppose that people enter a museum at a rate of R(t) people per hour. R is already a rate. So R′(t) is the rate of change of a rate, in people per hour per hour.",
        "If R(2) = 300 and R′(2) = −40, people are still coming in at t = 2, at 300 per hour. The flow is getting slower, but the museum is not emptying.",
        sort(
          "What does it describe?",
          "W(t) is the water in a tank, in liters. R(t) is the rate at which water flows in, in liters per hour. No water leaves.",
          ["An amount", "A rate", "How a rate is changing"],
          [
            ["W(3)", 0, "Liters in the tank at t = 3."],
            ["W′(3)", 1, "Liters per hour, the same as R(3)."],
            ["R(3)", 1, "R is given as a rate, in liters per hour."],
            ["R′(3)", 2, "Liters per hour per hour."],
            ["W″(3)", 2, "The derivative of W′, so it is the same as R′(3)."],
          ],
        ),
        [
          "A falling rate is not a falling amount",
          "The amount falls only when the rate itself is negative. While R is positive, the tank keeps filling, even if R′ is negative.",
        ],
      ],
      "Check the units given. If they already say “per,” the function is a rate.",
    ),
    section(
      "in-and-out",
      "When something flows in and out.",
      [
        "If water enters at rate I(t) and leaves at rate O(t), the amount changes at the rate I(t) − O(t). The amount increases while I(t) > O(t).",
        graph(
          "Water in at I(t) = 10 + 2t and out at O(t) = t² + 2",
          "A rising line that starts at 10 and a parabola that starts at 2. They cross at t = 4, where both are 18. Before t = 4 the line is higher.",
          [-0.5, 6],
          [-2, 28],
          {
            ticks: { x: 1, y: 5 },
            axisLabels: { x: "t", y: "gal/h" },
            functions: [
              {
                expr: "10 + 2t",
                variable: "t",
                domain: [0, 6],
                label: "I",
                labelAt: 2,
                labelPosition: "n",
              },
              {
                expr: "t^2 + 2",
                variable: "t",
                domain: [0, 5],
                label: "O",
                labelAt: 2.4,
                labelPosition: "se",
                color: 2,
                dashed: true,
              },
            ],
            points: [{ at: [4, 18] }],
          },
        ),
        "Up to t = 4, more water comes in than goes out, so the tank gains water. After t = 4, it loses water. The tank is fullest at the crossing, and not where either curve is highest.",
        "The same idea gives the marginal cost in economics. If C(x) is the cost of making x items, C′(x) is about the cost of making one more.",
      ],
      "Amount in the tank: compare the two rates. Net rate = rate in − rate out.",
    ),
  ],
  terms: {
    "Net rate of change": "The rate in minus the rate out.",
    "Marginal cost":
      "The derivative of a cost function, which is about the cost of one more item.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The rate-in, rate-out question",
      body: "Many exams include a free-response question with two rates. To say whether the amount is increasing at a time, compute both rates at that time and compare them in a sentence.",
      transferQuestion:
        "Sand arrives at a pile at 12 tons per hour and is removed at 15 tons per hour at t = 4. Is the amount increasing or decreasing, and how fast?",
      feedback:
        "It is decreasing at 3 tons per hour, because the rate removed is greater than the rate added.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
