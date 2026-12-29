import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "A curve for everything that a whole country buys. It looks like demand, but it bends for its own reasons.",
  minutes: 10,
  learningGoals: [
    "MOD-2.A Define the aggregate demand curve, and explain its slope and what shifts it.",
  ],
  bigIdea:
    "AD shows how much real GDP all buyers want at each price level, and it shifts when C, I, G, or Xn changes for any other reason.",
  context:
    "Unit 2 described recessions. The model in this unit explains them, and it starts with the buyers.",
  sections: [
    section(
      "curve",
      "New labels, new meaning",
      [
        sketch(
          "Aggregate demand",
          "A downward-sloping line labeled AD. The vertical axis is the price level, and the horizontal axis is real GDP.",
          ["Real GDP", "Price level"],
          [["AD", "down", 9.5]],
        ),
        "Aggregate demand is the total amount of goods and services that households, firms, the government, and foreigners want to buy at each price level. It is C + I + G + Xn.",
        [
          "Check your axes",
          "The vertical axis is the price level, not the price. The horizontal axis is real GDP, not quantity. On the exam, wrong labels lose the first point of the graph.",
        ],
      ],
      "Price level and real GDP.",
    ),
    section(
      "slope",
      "Three reasons for the slope",
      [
        "When the price of beef rises, you can switch to chicken. When all prices rise, there is nothing to switch to. So the law of demand cannot explain this curve. Three other effects do.",
        table(
          "What happens when the price level rises",
          ["Effect", "The chain"],
          [
            ["Real wealth effect", "Savings buy less → people feel poorer → C falls"],
            [
              "Interest rate effect",
              "People need more money to shop → interest rates rise → I falls",
            ],
            [
              "Exchange rate effect",
              "Interest rates rise → foreigners buy the currency → it gains value → exports cost more abroad → Xn falls",
            ],
          ],
        ),
        sort(
          "Which effect is it?",
          "The price level has gone up.",
          ["Real wealth", "Interest rate", "Exchange rate"],
          [
            [
              "A retired couple sees that its savings buy less, and it cancels a trip.",
              0,
              "Their wealth has the same number of dollars and less buying power.",
            ],
            [
              "A firm puts off a new factory because borrowing costs more.",
              1,
              "Higher interest rates cut investment.",
            ],
            [
              "Tractors made here become too expensive for farmers in other countries.",
              2,
              "A stronger currency cuts exports.",
            ],
            [
              "A family decides not to borrow for a new kitchen.",
              1,
              "The cost of the loan has gone up.",
            ],
          ],
        ),
      ],
      "Wealth, interest, exchange.",
    ),
    section(
      "shift",
      "What shifts AD",
      [
        "The price level moves the economy along AD. Anything else that changes C, I, G, or Xn shifts it.",
        table(
          "Shifts of AD",
          ["Part", "Shifts AD right"],
          [
            [
              "C",
              "Income taxes are cut; house and stock prices rise; people feel sure of their jobs",
            ],
            [
              "I",
              "Interest rates fall for a reason other than the price level; firms expect good sales",
            ],
            ["G", "The government buys more"],
            ["Xn", "Incomes rise in other countries; the currency loses value"],
          ],
        ),
        sort(
          "What happens to AD?",
          "Decide first which part of spending changes.",
          ["Shifts right", "Shifts left", "Does not shift"],
          [
            ["The government builds 1,000 miles of railway.", 0, "G rises."],
            [
              "The stock market loses a third of its value.",
              1,
              "People are poorer, so C falls.",
            ],
            ["The price level falls.", 2, "This is a move along the curve."],
            [
              "A recession hits the country’s main trading partner.",
              1,
              "Foreigners buy fewer exports, so Xn falls.",
            ],
            ["Firms become optimistic and order new machines.", 0, "I rises."],
          ],
        ),
      ],
      "Find the letter, and then shift.",
    ),
  ],
  terms: {
    "Aggregate demand (AD)":
      "The total amount of a country’s output that all buyers want at each price level.",
    "Price level": "The average of all prices in an economy, measured by an index.",
    "Real wealth effect":
      "A higher price level cuts what savings can buy, so consumption falls.",
    "Interest rate effect":
      "A higher price level raises interest rates, so investment falls.",
    "Exchange rate effect":
      "A higher price level raises interest rates and the value of the currency, so net exports fall.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the letter",
      body: "An answer such as “AD increases” is stronger when it says why.",
      transferQuestion:
        "House prices double in a country. In one sentence, link this to AD.",
      feedback:
        "Homeowners are wealthier, so consumption rises, and AD shifts right. The question says nothing about the price level, so the change is a shift and not a move along the curve.",
    },
  ],
  sourceIds: ["princeton", "fiveable-3", "albert-3"],
});
