import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "Raise the price of salt by 10%, and hardly anyone notices. Raise the price of one brand of cola, and the shelf stays full.",
  minutes: 13,
  learningGoals: [
    "MKT-3.E Define and calculate price elasticity of demand, and explain its link to total revenue.",
  ],
  bigIdea:
    "Elasticity compares percentages. It tells a seller whether a higher price brings in more money or less.",
  context:
    "The law of demand says that people buy less when a price rises. Elasticity says how much less.",
  sections: [
    section(
      "measure",
      "Percent over percent",
      [
        "Price elasticity of demand = percentage change in quantity demanded ÷ percentage change in price. The answer is negative, because the two move in opposite directions. Economists usually drop the minus sign and use the size.",
        table(
          "What the size means",
          ["Size", "Name", "Buyers are"],
          [
            ["Greater than 1", "Elastic", "Sensitive to price"],
            ["Exactly 1", "Unit elastic", "In balance"],
            ["Less than 1", "Inelastic", "Not very sensitive"],
            ["0", "Perfectly inelastic", "Not sensitive at all: a vertical curve"],
            [
              "Infinite",
              "Perfectly elastic",
              "Gone if the price rises by a cent: a flat curve",
            ],
          ],
        ),
        order(
          "Work one out",
          "A café raises the price of tea from $4 to $5. Sales fall from 200 cups to 140.",
          [
            "Change in quantity: 140 − 200 = −60 cups.",
            "As a percentage of the start: −60 ÷ 200 = −30%.",
            "Change in price: $1 ÷ $4 = +25%.",
            "Divide: −30% ÷ 25% = −1.2.",
            "The size is 1.2, which is more than 1, so demand is elastic.",
          ],
          "Always put quantity on top.",
        ),
        [
          "The midpoint method",
          "If you divide each change by the average of the two values and not by the first value, the answer is the same in both directions. Either method is correct if you show it and the question names no method.",
        ],
      ],
      "Quantity on top, price below.",
    ),
    section(
      "why",
      "What makes demand elastic",
      [
        sort(
          "Elastic or inelastic?",
          "Ask how easily the buyer can walk away.",
          ["More elastic", "More inelastic"],
          [
            ["One brand of bottled water", 0, "There are many close substitutes."],
            [
              "Insulin for a person with diabetes",
              1,
              "There is no substitute, and it is a necessity.",
            ],
            [
              "A used car",
              0,
              "It takes a large part of a budget, so people shop around.",
            ],
            ["Table salt", 1, "It costs very little, and nothing else does its job."],
            [
              "Gasoline in the first week after a price rise",
              1,
              "People need time to change cars, jobs, or homes. Over years, demand is more elastic.",
            ],
          ],
        ),
      ],
      "Substitutes, need, share of budget, time.",
    ),
    section(
      "line",
      "One line, every elasticity",
      [
        "On a straight demand curve, the slope never changes, but the elasticity does. Slide the price, and watch the size of the elasticity and the revenue.",
        graph(
          "Demand: Q = 24 − 2P",
          "A straight demand curve from a price of $12 to a quantity of 24. A rectangle under it shows total revenue. A slider sets the price. The elasticity is 1 at $6.",
          [0, 26],
          [0, 13],
          {
            ticks: { x: 4, y: 2 },
            axisLabels: { x: "Quantity", y: "Price ($)" },
            sliders: [
              { name: "p", label: "Price ($)", min: 1, max: 11, step: 1, value: 9 },
            ],
            functions: [
              {
                expr: "12 - x/2",
                domain: [0, 24],
                label: "D",
                labelAt: 22,
                labelPosition: "ne",
              },
            ],
            regions: [{ expr: "p", base: "0", from: 0, to: "24 - 2*p", color: 1 }],
            points: [
              {
                at: ["24 - 2*p", "p"],
                label: "Elasticity {p/(12 - p)}, revenue ${p*(24 - 2*p)}",
                position: "ne",
              },
            ],
            height: 330,
          },
        ),
        "At high prices, a $1 change is a small percentage of the price and a large percentage of the few units sold, so demand is elastic. At low prices, it is the other way around. In the middle, the elasticity is 1.",
        [
          "Slope is not elasticity",
          "Slope compares units. Elasticity compares percentages. Never judge elasticity by how steep a line looks unless two curves share the same axes and cross at the same point.",
        ],
      ],
      "Top half elastic, bottom half inelastic.",
    ),
    section(
      "revenue",
      "The total revenue test",
      [
        "Total revenue is price × quantity. Raise the price, and two things happen: each unit brings in more, and fewer units are sold. Elasticity says which effect wins.",
        table(
          "Raise the price",
          ["Demand is", "Total revenue", "Because"],
          [
            ["Elastic", "Falls", "The loss of buyers is larger"],
            ["Unit elastic", "Stays the same", "The two effects cancel"],
            ["Inelastic", "Rises", "Few buyers leave"],
          ],
        ),
        "In the café, revenue went from $4 × 200 = $800 to $5 × 140 = $700. It fell, so demand is elastic, and no percentages were needed.",
      ],
      "Price up, revenue down: elastic.",
    ),
  ],
  terms: {
    "Price elasticity of demand":
      "The percentage change in quantity demanded divided by the percentage change in price.",
    Elastic: "Having an elasticity with a size greater than 1.",
    Inelastic: "Having an elasticity with a size less than 1.",
    "Unit elastic": "Having an elasticity with a size of exactly 1.",
    "Total revenue": "The money that sellers take in: price × quantity.",
    "Total revenue test":
      "A way to judge elasticity by whether revenue rises or falls when the price changes.",
  },
  connections: [
    {
      type: "In the world",
      title: "Museum tickets",
      body: "A museum with empty rooms and a tight budget often wonders whether to raise its price.",
      transferQuestion:
        "A museum cuts its ticket price by 20%, and visits rise by 8%. What happens to its revenue, and what does this say about demand?",
      feedback:
        "Revenue falls, because 8% more visitors do not make up for a price that is 20% lower. The elasticity is 8 ÷ 20 = 0.4, so demand is inelastic.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
