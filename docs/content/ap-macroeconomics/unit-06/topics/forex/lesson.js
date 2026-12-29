import { lesson as build, section, sketch, sort } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "The market graph appears one last time. Now the good for sale is money itself.",
  minutes: 8,
  learningGoals: [
    "MKT-5.B Define the demand for and the supply of a currency.",
    "MKT-5.C Define the equilibrium exchange rate.",
    "MKT-5.D Explain how exchange rates adjust to restore equilibrium.",
  ],
  bigIdea:
    "Foreigners who want a country’s goods and assets demand its currency, and its own people supply it when they want things from abroad.",
  context: "You know how to read an exchange rate. This topic shows what sets it.",
  sections: [
    section(
      "curves",
      "Who wants dollars, and who offers them",
      [
        sketch(
          "The market for U.S. dollars",
          "Supply of dollars, S, slopes up. Demand for dollars, D, slopes down. They cross at the exchange rate e₁ and the quantity Q₁. The vertical axis is euros per dollar.",
          ["Quantity of dollars", "Euros per dollar"],
          [
            ["S", "up", 0],
            ["D", "down", 9],
          ],
          [["S", "D", "", "Q₁", "e₁"]],
        ),
        "Demand for dollars comes from people outside the United States who want American goods, services, stocks, or bonds. They have to pay in dollars. When the dollar is expensive, American things cost them more, so they want fewer dollars.",
        "Supply of dollars comes from Americans who want things from other countries. They give up dollars to get euros. When the dollar is worth more euros, foreign things are cheaper for them, so they offer more dollars.",
        [
          "Label it fully",
          "The vertical axis is the price of this currency in the other one. For the market for dollars, write “euros per dollar.” For the market for euros, write “dollars per euro.” “Exchange rate” alone may not earn the point.",
        ],
      ],
      "Foreigners demand dollars. Americans supply them.",
    ),
    section(
      "two",
      "Two markets at once",
      [
        "To buy euros, you have to sell dollars. So each trade shows up in two markets: it adds to the supply of dollars and to the demand for euros.",
        sort(
          "What does it do in the market for dollars?",
          "Decide who needs which money.",
          ["Adds to demand for dollars", "Adds to supply of dollars"],
          [
            [
              "A French airline buys planes from a U.S. company.",
              0,
              "It has to pay in dollars.",
            ],
            ["American tourists fly to Spain.", 1, "They give up dollars to get euros."],
            [
              "Investors in Italy buy U.S. government bonds.",
              0,
              "They need dollars to pay for them.",
            ],
            [
              "A U.S. firm buys an office building in Berlin.",
              1,
              "It sells dollars to get euros.",
            ],
          ],
        ),
      ],
      "Demand for one is supply of the other.",
    ),
    section(
      "adjust",
      "Back to equilibrium",
      [
        "If the dollar is above its equilibrium price, more dollars are offered than wanted. There is a surplus of dollars, and the dollar depreciates. If it is below, there is a shortage, and the dollar appreciates.",
        "This course looks at floating exchange rates, which move with demand and supply.",
      ],
      "Surplus: depreciates. Shortage: appreciates.",
    ),
  ],
  terms: {
    "Foreign exchange market": "The market in which currencies are bought and sold.",
    "Demand for a currency":
      "The amount of a currency that people want at each exchange rate in order to buy the country’s goods, services, and assets.",
    "Supply of a currency":
      "The amount of a currency that people offer at each exchange rate in order to buy things from other countries.",
    "Floating exchange rate": "An exchange rate that is set by demand and supply.",
  },
  connections: [
    {
      type: "Draw it",
      title: "One trade, two graphs",
      body: "Imagine the market for dollars and the market for euros side by side.",
      transferQuestion:
        "Americans begin to buy many more German cars. Which curve shifts in each market? What happens to each currency?",
      feedback:
        "In the market for dollars, supply shifts right, and the dollar depreciates. In the market for euros, demand shifts right, and the euro appreciates. The two graphs tell one story.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
