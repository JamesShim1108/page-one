import { graph, lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "When the price falls, people buy more. When anything else changes, the whole curve moves.",
  minutes: 9,
  learningGoals: [
    "MKT-2.A Define the law of demand, and explain how price and quantity demanded are related.",
    "MKT-2.B Explain what shifts a demand curve.",
  ],
  bigIdea:
    "A change in the good’s own price moves you along the curve. A change in anything else shifts it.",
  context:
    "The next three topics build the graph that you will use, with new labels, in every unit of this course.",
  sections: [
    section(
      "law",
      "The law of demand",
      [
        graph(
          "Demand for movie tickets in one town",
          "A line that slopes down from left to right. At $12 people buy 40 tickets a day, and at $6 they buy 100.",
          [0, 140],
          [0, 18],
          {
            ticks: { x: 20, y: 2 },
            axisLabels: { x: "Tickets each day", y: "Price ($)" },
            functions: [
              {
                expr: "16 - 0.1x",
                domain: [10, 130],
                label: "D",
                labelAt: 125,
                labelPosition: "ne",
              },
            ],
            points: [
              { at: [40, 12], label: "$12, 40", position: "ne" },
              { at: [100, 6], label: "$6, 100", position: "ne" },
            ],
          },
        ),
        "The law of demand says that when the price of a good goes up, the quantity demanded goes down, if nothing else changes. That is why the curve slopes downward.",
        "Why? A ticket that costs more looks worse beside other ways to spend an evening, so people switch (the substitution effect). A higher price also means that the same pay buys less (the income effect).",
      ],
      "Price up, quantity demanded down.",
    ),
    section(
      "shift",
      "Slide or shift?",
      [
        "If the price falls from $12 to $6, the town moves along the curve, from 40 tickets to 100. The curve stays where it is. This is a change in quantity demanded.",
        "If something else changes, people want more or fewer tickets at every price. Then the whole curve shifts. This is a change in demand.",
        sketch(
          "An increase in demand",
          "A downward-sloping demand curve labeled D₁ and a second one, dashed and labeled D₂, to the right of it.",
          ["Quantity", "Price"],
          [
            ["D₁", "down", 8],
            ["D₂", "down", 11, { color: 2, dashed: true }],
          ],
        ),
        [
          "Right and left",
          "Say that demand shifts right or left. “Up” and “down” cause mistakes later, when you draw supply.",
        ],
      ],
      "Own price: slide. Anything else: shift.",
    ),
    section(
      "determinants",
      "What shifts demand",
      [
        table(
          "The determinants of demand",
          ["Determinant", "Demand shifts right when…"],
          [
            [
              "Income",
              "income rises (for a normal good) or falls (for an inferior good)",
            ],
            ["Related goods", "a substitute costs more, or a complement costs less"],
            ["Tastes", "the good becomes more popular"],
            ["Expectations", "buyers expect a higher price soon"],
            ["Number of buyers", "more people enter the market"],
          ],
        ),
        "A substitute is something that you could buy in its place, like tea for coffee. A complement goes with it, like printers and ink.",
        sort(
          "What happens to the demand for coffee?",
          "Think about the curve for coffee only.",
          ["Shifts right", "Shifts left", "Slides along the curve"],
          [
            [
              "The price of tea goes up.",
              0,
              "Tea is a substitute, so some people switch to coffee.",
            ],
            [
              "The price of coffee goes down.",
              2,
              "Coffee’s own price moves you along its curve.",
            ],
            [
              "A study makes people worry about caffeine.",
              1,
              "Tastes have changed against coffee.",
            ],
            [
              "Incomes rise, and coffee is a normal good.",
              0,
              "People buy more normal goods when they earn more.",
            ],
            [
              "People expect coffee to be much cheaper next week.",
              1,
              "Some of them wait, so they want less at today’s price.",
            ],
          ],
        ),
      ],
      "Income, related goods, tastes, expectations, buyers.",
    ),
  ],
  terms: {
    "Law of demand":
      "When the price of a good rises, the quantity demanded falls, other things being equal.",
    "Quantity demanded":
      "The amount that buyers want at one price: a single point on the curve.",
    "Determinant of demand":
      "Something other than the good’s own price that shifts its demand curve.",
    "Normal good": "A good that people buy more of when their income rises.",
    "Inferior good":
      "A good that people buy less of when their income rises, such as instant noodles.",
    Substitutes: "Goods that can be used in place of each other.",
    Complements: "Goods that are used together.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Not the same curve",
      body: "Unit 3 has a curve called aggregate demand. It slopes down too, but for different reasons.",
      transferQuestion:
        "The substitution effect says that people switch to other goods when one price rises. Why can’t this explain a curve for all goods at once?",
      feedback:
        "If all prices rise together, there is no other good that has become cheaper by comparison. Aggregate demand needs its own reasons, and you will meet three of them.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
