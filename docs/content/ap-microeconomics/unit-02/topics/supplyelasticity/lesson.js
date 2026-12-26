import { lesson as build, order, section, sketch, sort } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Strawberry growers cannot plant more on the morning when the price jumps. T-shirt makers can print more by lunch.",
  minutes: 7,
  learningGoals: ["MKT-3.E Define, calculate, and explain price elasticity of supply."],
  bigIdea:
    "Supply is more elastic when firms can change their output easily, and time makes everything easier.",
  context: "The same fraction works for sellers. Only the reasons are different.",
  sections: [
    section(
      "measure",
      "The same fraction",
      [
        "Price elasticity of supply = percentage change in quantity supplied ÷ percentage change in price. It is positive, because sellers offer more at higher prices. The words are the same: greater than 1 is elastic, and less than 1 is inelastic.",
        order(
          "Work one out",
          "The price of T-shirts rises from $10 to $12. Printers offer 650 in place of 500.",
          [
            "Change in quantity: 150 ÷ 500 = 30%.",
            "Change in price: $2 ÷ $10 = 20%.",
            "Divide: 30% ÷ 20% = 1.5.",
            "1.5 is more than 1, so supply is elastic.",
          ],
          "No minus sign to drop this time.",
        ),
      ],
      "Positive, and quantity on top.",
    ),
    section(
      "why",
      "What makes supply elastic",
      [
        "The main question is how fast and how cheaply a firm can get more inputs. A printer buys more shirts and ink at almost the same price as before, and its machines were idle anyway. A vineyard needs land with the right soil, and vines take years.",
        sort(
          "Can sellers respond?",
          "Compare each case with an average good.",
          ["More elastic supply", "More inelastic supply"],
          [
            [
              "A factory is running at half of its capacity.",
              0,
              "It can use idle machines at once.",
            ],
            [
              "A painter has died, and 34 of her works exist.",
              1,
              "Nobody can make a 35th. Supply is perfectly inelastic.",
            ],
            [
              "The input can be bought from hundreds of suppliers at the same price.",
              0,
              "More output does not make inputs more expensive.",
            ],
            [
              "A gold mine is almost empty.",
              1,
              "Each additional ounce is harder to reach.",
            ],
          ],
        ),
      ],
      "Easy inputs, spare capacity.",
    ),
    section(
      "time",
      "The clock matters",
      [
        sketch(
          "Three supply curves through one point",
          "Three supply curves that cross at the same point. The curve for today is vertical, the curve for this season slopes up, and the curve for ten years is flat.",
          ["Quantity", "Price"],
          [
            ["Today", "vertical", 5],
            ["This season", "up", 0, 2],
            ["In ten years", "flat", 5, 3],
          ],
          [["Today", "In ten years", "", "Q", "P"]],
        ),
        "On market day, a fishing boat has the fish that it caught, and no price can change that. In a season, the crew can sail more often. In ten years, new boats can be built. The longer the time, the more elastic the supply.",
      ],
      "More time, more elastic.",
    ),
  ],
  terms: {
    "Price elasticity of supply":
      "The percentage change in quantity supplied divided by the percentage change in price.",
    "Perfectly inelastic supply":
      "A fixed quantity that does not respond to price, drawn as a vertical line.",
    "Perfectly elastic supply": "Any quantity at one price, drawn as a horizontal line.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Who pays the tax?",
      body: "Later in this unit, a tax falls mostly on the side that cannot get away.",
      transferQuestion:
        "If supply is perfectly inelastic, who do you think pays all of a tax on the good?",
      feedback:
        "The sellers. They will sell the same amount at any price, so buyers do not have to pay a cent more than before.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
