import { bank as build, question, stimulus, table, market } from "../../../kit.js";

const mugs = stimulus(
  market(
    "The market for mugs (invented numbers)",
    "Demand falls from $20 and supply rises from $2. They cross at 6 mugs and $8.",
    { demand: [20, 2], supply: [2, 1], window: [12, 22], ticks: [2, 2] },
  ),
);
const four = stimulus(
  table(
    "The most that each buyer would pay, and the least that each seller would accept (invented numbers)",
    ["Pair", "Buyer", "Seller"],
    [
      ["1st", "$50", "$10"],
      ["2nd", "$40", "$20"],
      ["3rd", "$30", "$30"],
      ["4th", "$20", "$40"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "surplus",
    1,
    "easy",
    "What is consumer surplus?",
    [
      ["The number of goods that stay unsold", "This is a surplus of goods."],
      ["What buyers would have paid above what they pay", null],
      ["The money that buyers spend on a good", "Spending is price × quantity."],
      ["What sellers receive above their lowest price", "This is producer surplus."],
    ],
    "A",
    "It measures the gain of buyers in dollars.",
    "Think of a buyer who smiles at a price tag.",
  ),
  question(
    "find",
    4,
    "easy",
    "What are the equilibrium price and quantity?",
    [
      ["$6 and 8 mugs", "Check which axis is which."],
      ["$20 and 2 mugs", "The curves start at $20 and $2."],
      ["$2 and 0 mugs", "Buyers want 9 mugs at $2, and sellers offer none."],
      ["$8 and 6 mugs", null],
    ],
    "B",
    "The curves cross at 6 on the horizontal axis and $8 on the vertical axis.",
    "Read the quantity below the crossing and the price to its left.",
    mugs,
  ),
  question(
    "surplus",
    2,
    "medium",
    "What is consumer surplus at equilibrium?",
    [
      ["$36", null],
      ["$72", "Remember to take half of the rectangle."],
      ["$48", "This is what buyers spend: 6 × $8."],
      ["$18", "This is producer surplus."],
    ],
    "D",
    "The triangle has a base of 6 mugs and a height of 20 − 8 = $12, and ½ × 6 × 12 = 36.",
    "Which triangle is below demand and above the price?",
    mugs,
  ),
  question(
    "surplus",
    2,
    "medium",
    "What is total surplus at equilibrium?",
    [
      ["$36", "This is consumer surplus alone."],
      ["$18", "This is producer surplus alone."],
      ["$54", null],
      ["$108", "Take half of the rectangle."],
    ],
    "D",
    "The whole triangle has a height of 20 − 2 = $18 and a base of 6, and ½ × 6 × 18 = 54.",
    "Add the two triangles, or find one large one.",
    mugs,
  ),
  question(
    "best",
    1,
    "medium",
    "Why is the competitive equilibrium quantity efficient when there are no market failures?",
    [
      [
        "Every person who wants the good gets it.",
        "People who value it at less than the price do not buy it.",
      ],
      [
        "Consumer surplus is always equal to producer surplus there.",
        "The two can be very different.",
      ],
      ["Sellers make the largest possible profit.", "Competition limits their gain."],
      ["Each unit is worth at least what it costs, and no such unit is missing.", null],
    ],
    "B",
    "Up to equilibrium, marginal benefit is above marginal cost. Past it, marginal benefit is below.",
    "Compare benefit and cost for the units on both sides of the crossing.",
  ),
  question(
    "best",
    3,
    "medium",
    "Only 4 mugs are made. What is true of the fifth mug?",
    [
      ["It would cost more than it is worth.", "Look at both curves at 5."],
      ["It would be worth $10 to a buyer and cost $7.", null],
      ["It would lower total surplus.", "It would add to it."],
      ["It would be worth exactly what it costs.", "This happens at the sixth mug."],
    ],
    "A",
    "At 5, demand is 20 − 10 = $10, and supply is 2 + 5 = $7, so making it would add $3 of surplus.",
    "Read both curves above 5.",
    mugs,
  ),
  question(
    "surplus",
    2,
    "medium",
    "The price is $30. What is the producer surplus?",
    [
      ["$20", "This leaves out the second seller."],
      ["$60", "This is what three sellers would accept in total."],
      ["$30", null],
      ["$90", "This is what three sellers receive."],
    ],
    "B",
    "The sellers gain 30 − 10 = $20, 30 − 20 = $10, and $0. The fourth does not sell.",
    "Subtract each seller’s number from $30.",
    four,
  ),
  question(
    "find",
    3,
    "hard",
    "A planner arranges for the fourth buyer and the fourth seller to trade as well. What happens to total surplus?",
    [
      ["It falls by $20, because the good is worth less than it costs.", null],
      [
        "It stays the same, because one side’s gain is the other’s loss.",
        "The gain and the loss are not equal here.",
      ],
      [
        "It rises by $20, the value to the fourth buyer.",
        "Subtract the cost to the fourth seller.",
      ],
      ["It rises, because one more person has the good.", "What did it cost?"],
    ],
    "C",
    "The buyer values it at $20, and the seller gives up $40.",
    "Compare $20 with $40.",
    four,
  ),
]);
