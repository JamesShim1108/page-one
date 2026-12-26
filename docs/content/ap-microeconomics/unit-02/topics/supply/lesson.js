import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "A seller asks one question about every unit: does the price cover what this one costs me?",
  minutes: 8,
  learningGoals: [
    "MKT-3.C Define the law of supply, and explain the link between price and quantity supplied.",
    "MKT-3.D Explain what shifts a supply curve.",
  ],
  bigIdea:
    "A supply curve shows the marginal cost of each unit, so anything that changes the cost shifts it.",
  context: "Demand came from marginal benefit. Supply comes from marginal cost.",
  sections: [
    section(
      "why",
      "Why the line slopes up",
      [
        "Rafa sells firewood. The first loads come from trees beside the road and cost him $20 each. Later loads come from up the hill and cost $35. The last ones need a rented winch and cost $60. At a price of $30, only the easy loads are worth cutting. At $70, all of them are.",
        "Law of supply: when the price rises, and nothing else changes, sellers offer more. A higher price covers the cost of units that were not worth making before.",
        [
          "Down is right",
          "Think of a supply curve as a floor of costs. When costs fall, the floor drops, and it looks as if the curve has moved to the right. Read shifts as right and left, and not as up and down.",
        ],
      ],
      "A higher price covers higher costs.",
    ),
    section(
      "shift",
      "What shifts supply",
      [
        table(
          "Six reasons for a shift",
          ["Change", "Supply shifts right when"],
          [
            ["Input prices", "Wages, rent, or materials get cheaper"],
            ["Technology", "The same inputs make more"],
            ["Number of sellers", "New firms enter"],
            ["Taxes and subsidies", "A tax is cut or a subsidy is paid"],
            ["Other goods that the firm could make", "Their prices fall"],
            ["Expectations", "Sellers expect a lower price later and sell now"],
          ],
        ),
        sort(
          "What happens to the supply of bread?",
          "Think about the baker’s costs and choices.",
          ["Shifts right", "Shifts left", "Moves along the curve"],
          [
            ["The price of flour jumps.", 1, "An input costs more."],
            [
              "A new oven bakes twice as fast.",
              0,
              "Technology cuts the cost of each loaf.",
            ],
            [
              "People want more bread, and its price rises.",
              2,
              "Bakers respond to the higher price. The demand curve is the one that moved.",
            ],
            [
              "The price of pizza dough rises, and bakers can make either one.",
              1,
              "Bread now costs them the chance to sell dough.",
            ],
            ["Four bakeries open in town.", 0, "There are more sellers."],
          ],
        ),
      ],
      "Costs, technology, sellers.",
    ),
    section(
      "market",
      "Add the sellers",
      [
        "Market supply is the sum of what every seller offers at each price. As with demand, add the quantities and leave the price alone.",
        table(
          "Loads of firewood",
          ["Price", "Rafa", "Suri", "Market"],
          [
            ["$20", "2", "0", "2"],
            ["$40", "5", "4", "9"],
            ["$60", "7", "9", "16"],
          ],
        ),
      ],
      "Add across again.",
    ),
  ],
  terms: {
    "Law of supply":
      "When the price of a good rises and nothing else changes, the quantity supplied rises.",
    "Quantity supplied": "The amount that sellers offer at one price.",
    "Market supply": "The sum of the quantities that all sellers offer at each price.",
    Subsidy:
      "A payment by the government that lowers the cost of making or buying a good.",
    "Input price": "What a firm pays for a resource, such as labor or steel.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Where the curve comes from",
      body: "In Unit 3, you will draw a single firm’s marginal cost, and its supply curve will be a part of it.",
      transferQuestion:
        "Rafa’s chainsaw breaks, and he must use a hand saw. What happens to his supply curve?",
      feedback:
        "It shifts left. Each load takes more work, so its cost is higher, and he offers fewer loads at each price.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
