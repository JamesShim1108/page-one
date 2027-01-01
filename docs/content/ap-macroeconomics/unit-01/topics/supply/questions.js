import { bank as build, question } from "../../../kit.js";

export const bank = build("1.5", [
  question(
    "law",
    1,
    "easy",
    "Why does a supply curve slope upward?",
    [
      [
        "Buyers want more when the price is high.",
        "Buyers want less when the price is high.",
      ],
      ["A higher price makes it worth producing more.", null],
      [
        "Sellers must cover higher taxes at a high price.",
        "Taxes would shift the curve.",
      ],
      [
        "Goods cost more to buy when more are sold.",
        "This turns cause and effect around.",
      ],
    ],
    "D",
    "At a higher price, sellers can cover the cost of extra output, so they offer more.",
    "Think like the owner of a theater.",
  ),
  question(
    "shift",
    3,
    "easy",
    "The price of steel rises. What happens to the supply of cars?",
    [
      ["It shifts to the right.", "Cars now cost more to make."],
      [
        "It does not shift, because steel is not a car.",
        "Steel is an input, and input prices shift supply.",
      ],
      [
        "Quantity supplied rises along the curve.",
        "The price of cars would have to rise first.",
      ],
      ["It shifts to the left.", null],
    ],
    "A",
    "Steel is an input. When it costs more, car makers offer fewer cars at every price.",
    "Has it become cheaper or more expensive to make a car?",
  ),
  question(
    "left",
    4,
    "easy",
    "On a graph, a new supply curve is drawn to the left of the old one. What does this demonstrate?",
    [
      ["A decrease in supply", null],
      [
        "A higher quantity supplied at each price",
        "At each price, the quantity is smaller.",
      ],
      ["A lower price for the good", "The curve shows quantities at many prices."],
      [
        "An increase in supply, because the curve is higher",
        "Read the graph sideways, at one price.",
      ],
    ],
    "D",
    "At any given price, the new curve gives a smaller quantity.",
    "Pick one price, and compare the two quantities.",
  ),
  question(
    "shift",
    3,
    "medium",
    "Which event shifts the supply of solar panels to the right?",
    [
      ["More homeowners want solar panels.", "This shifts demand."],
      ["The price of solar panels increases.", "This is a move along the curve."],
      ["The government pays a subsidy to panel makers.", null],
      ["Workers in the factories win a raise.", "Higher wages shift supply to the left."],
    ],
    "B",
    "A subsidy lowers the cost of each panel to the maker, so more are offered at every price.",
    "Who is helped by the event: buyers or makers?",
  ),
  question(
    "law",
    3,
    "medium",
    "The price of coffee beans rises because people drink more coffee. What happens to coffee growers?",
    [
      [
        "Their supply curve shifts to the right.",
        "A higher price for their own good does not shift the curve.",
      ],
      [
        "Their supply curve shifts to the left.",
        "Nothing has made coffee more expensive to grow.",
      ],
      ["Their quantity supplied falls.", "A higher price is a reason to offer more."],
      ["They move up along their supply curve.", null],
    ],
    "C",
    "Demand shifted. Growers respond to the higher price by offering more, along the same curve.",
    "Which curve did the event shift?",
  ),
  question(
    "shift",
    2,
    "medium",
    "Oil companies expect the price of oil to rise a great deal next month. What are they likely to do today?",
    [
      ["Sell more now, which shifts supply right", "They would earn more by waiting."],
      ["Hold oil back, which shifts supply left", null],
      ["Cut today’s price to sell faster", "They have a reason to wait."],
      [
        "Sell the same amount as they did before",
        "Expectations matter to sellers as well.",
      ],
    ],
    "D",
    "Oil that is kept can be sold for more next month, so less is offered today.",
    "When would you rather sell?",
  ),
  question(
    "shift",
    1,
    "medium",
    "Which of the following is a determinant of supply but not of demand?",
    [
      [
        "The number of people who are in the market",
        "Both buyers and sellers can enter a market.",
      ],
      ["What people expect prices to be", "Expectations shift both curves."],
      ["The technology of production", null],
      ["The price of the good itself", "This shifts neither curve."],
    ],
    "A",
    "Technology changes the cost of production. Buyers do not care how the good was made when they decide how much to buy at a price.",
    "Which one changes the cost of making it?",
  ),
  question(
    "left",
    4,
    "hard",
    "In a table, sellers offer 50 lamps at $20 and 80 lamps at $30. After a change, they offer 80 lamps at $20 and 110 at $30. What happened?",
    [
      ["Supply increased by 30 lamps at each price.", null],
      ["Supply decreased by 30 lamps.", "The quantities went up."],
      [
        "Quantity supplied rose along the curve.",
        "At the same price, the quantity is different, so the curve moved.",
      ],
      ["The price of lamps rose.", "Compare the two rows at $20."],
    ],
    "C",
    "At $20 and at $30, the quantity is 30 lamps higher. The entire curve shifted to the right.",
    "Compare the quantities at one price.",
  ),
]);
