import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "The market graph is back. This time, the thing for sale is money, and its price is the interest rate.",
  minutes: 9,
  learningGoals: [
    "MKT-3.A Define money demand and money supply.",
    "MKT-3.B Define equilibrium in the money market.",
    "MKT-3.C Explain how the nominal interest rate restores equilibrium.",
    "MKT-3.D Explain what shifts the curves and what this does to the nominal interest rate.",
  ],
  bigIdea:
    "The central bank fixes the quantity of money, and people’s demand for it sets the nominal interest rate.",
  context:
    "This graph is for economies where reserves are scarce. Topic 4.6 adds the version that the United States uses today.",
  sections: [
    section(
      "curves",
      "One slope, one wall",
      [
        sketch(
          "The money market",
          "Money demand, MD, slopes down. Money supply, MS, is a vertical line. They cross at the nominal interest rate i₁.",
          ["Quantity of money", "Nominal interest rate"],
          [
            ["MD", "down", 9.5],
            ["MS", "vertical", 5, { color: 2 }],
          ],
          [["MD", "MS", "", "Q₁", "i₁"]],
        ),
        "Money demand slopes down. When the interest rate is high, holding money means giving up a lot of interest, so people hold less and buy bonds in its place. When the rate is low, they hold more.",
        "Money supply is vertical. The central bank decides how much there is, whatever the interest rate.",
      ],
      "MD slopes down. MS is vertical.",
    ),
    section(
      "balance",
      "Back to equilibrium",
      [
        "Suppose that the rate is above equilibrium. People hold more money than they want, so they buy bonds with it. This pushes bond prices up, and the interest rate falls until people are content to hold the money that exists. Below equilibrium, they sell bonds to get money, bond prices fall, and the rate rises.",
      ],
      "People trade money for bonds, and the rate moves.",
    ),
    section(
      "shifts",
      "What shifts each curve",
      [
        table(
          "Shifts in the money market",
          ["Curve", "What shifts it right", "Nominal rate"],
          [
            ["Money demand", "A higher price level; more real GDP", "Rises"],
            [
              "Money supply",
              "The central bank buys bonds or lowers the reserve requirement or the discount rate",
              "Falls",
            ],
          ],
        ),
        "At higher prices, or with more to buy, people need more money for the same week of shopping.",
        sort(
          "What happens to the nominal interest rate?",
          "Shift one curve in the money market.",
          ["Rises", "Falls", "Stays the same"],
          [
            ["The price level goes up.", 0, "Money demand shifts right."],
            ["The central bank buys bonds.", 1, "Money supply shifts right."],
            [
              "Real GDP falls in a recession.",
              1,
              "People buy less, so money demand shifts left.",
            ],
            [
              "The central bank raises the reserve requirement.",
              0,
              "Banks can lend less, so money supply shifts left.",
            ],
            [
              "Money demand and money supply both rise by the same amount.",
              2,
              "The two shifts cancel.",
            ],
          ],
        ),
        [
          "Not a shift",
          "A change in the interest rate itself moves people along MD. It shifts nothing.",
        ],
      ],
      "Prices and output move MD. The central bank moves MS.",
    ),
  ],
  terms: {
    "Money demand": "How much money people want to hold at each nominal interest rate.",
    "Money supply":
      "The amount of money in the economy, set by the central bank and the banking system.",
    "Money market":
      "A model in which money demand and money supply set the nominal interest rate.",
  },
  connections: [
    {
      type: "Link back",
      title: "The effect behind AD",
      body: "Unit 3 said that a higher price level raises interest rates. You can now show it.",
      transferQuestion: "Use the money market to explain the interest rate effect.",
      feedback:
        "A higher price level shifts money demand right. With a fixed money supply, the nominal interest rate rises, and investment falls. This is one of the reasons that AD slopes down.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
