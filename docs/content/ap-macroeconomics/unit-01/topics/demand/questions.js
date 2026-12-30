import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const market = stimulus(
  sketch(
    "The market for bicycles",
    "Two downward-sloping demand curves. D₂ is to the right of D₁. Points A and B are both on D₁, with B lower and farther right. Point C is on D₂ at the same price as A.",
    ["Bicycles", "Price"],
    [
      ["D₁", "down", 8],
      ["D₂", "down", 11, { color: 2 }],
      ["pa", "flat", 5.5, 4],
      ["pb", "flat", 3, 4],
    ],
    [
      ["D₁", "pa", "A", "", "", "sw"],
      ["D₁", "pb", "B", "", "", "sw"],
      ["D₂", "pa", "C"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "law",
    1,
    "easy",
    "What does the law of demand state?",
    [
      [
        "When income rises, people buy more.",
        "This concerns income, and it is not true of every good.",
      ],
      ["When the price rises, people buy less.", null],
      ["When demand rises, the price rises.", "This describes a change in equilibrium."],
      ["When the price rises, sellers offer more.", "This is the law of supply."],
    ],
    "C",
    "Other things being equal, price and quantity demanded move in opposite directions.",
    "Which two things does a demand curve relate?",
  ),
  question(
    "determinants",
    1,
    "easy",
    "Peanut butter and jelly are often eaten together. What are they?",
    [
      ["Substitutes", "You would use a substitute in place of the other good."],
      ["Inferior goods", "This word concerns how demand responds to income."],
      ["Inputs", "An input is used to make another good for sale."],
      ["Complements", null],
    ],
    "B",
    "Complements are used together, so when one costs more, people want less of the other.",
    "Do people buy one in place of the other, or with it?",
  ),
  question(
    "shift",
    4,
    "easy",
    "The price of oranges falls. What happens in the market for oranges?",
    [
      ["Quantity demanded rises along the same curve.", null],
      ["The demand curve shifts to the left.", "Nothing except price has changed."],
      ["Quantity demanded falls.", "At a lower price, people want more."],
      [
        "The demand curve shifts to the right.",
        "The good’s own price does not shift its curve.",
      ],
    ],
    "D",
    "A change in the good’s own price is a move along the demand curve.",
    "Is price one of the determinants of demand?",
  ),
  question(
    "shift",
    4,
    "medium",
    "Which event could cause the move from A to C?",
    [
      ["A lower price for bicycles", "This would move people from A to B."],
      ["A higher price for bicycles", "This would move them up along D₁."],
      ["A higher price for gasoline", null],
      ["A new factory that makes bicycles more cheaply", "This shifts supply."],
    ],
    "A",
    "C is on a new curve to the right. Bicycles can take the place of driving, so expensive gasoline raises the demand for them.",
    "The price of bicycles is the same at A and at C.",
    market,
  ),
  question(
    "determinants",
    3,
    "medium",
    "Incomes fall during a recession, and stores sell more instant noodles at the same price. What does this demonstrate?",
    [
      [
        "Instant noodles are a normal good.",
        "People buy less of a normal good when they earn less.",
      ],
      ["The law of demand does not hold for noodles.", "The price has not changed."],
      ["Noodles and income are complements.", "Income is not a good."],
      ["Instant noodles are an inferior good.", null],
    ],
    "A",
    "When income falls, the demand for an inferior good shifts to the right.",
    "Income decreased, and demand increased.",
  ),
  question(
    "determinants",
    3,
    "medium",
    "People expect the price of phones to drop a lot next month. What happens to the demand for phones today?",
    [
      [
        "It shifts right, because phones will be a bargain.",
        "The bargain is next month, so people wait.",
      ],
      ["It shifts left, because some people decide to wait.", null],
      ["Quantity demanded rises along the same curve.", "Today’s price has not moved."],
      ["It does not change until the price changes.", "Expectations shift demand now."],
    ],
    "D",
    "Expecting a lower price later makes people want less at today’s price.",
    "Would you buy a phone today?",
  ),
  question(
    "shift",
    1,
    "medium",
    "Which sentence uses the terms correctly?",
    [
      [
        "“The price fell, so demand rose.”",
        "A fall in price changes the quantity demanded.",
      ],
      [
        "“Incomes rose, so quantity demanded shifted.”",
        "Quantity demanded is a point, and a point does not shift the curve.",
      ],
      ["“Incomes rose, so demand rose.”", null],
      [
        "“Demand fell because the price rose.”",
        "The price moves people along the curve.",
      ],
    ],
    "B",
    "Income is a determinant of demand, so it shifts the entire curve. A change in price changes only the quantity demanded.",
    "“Demand” is the curve, and “quantity demanded” is a point on it.",
  ),
  question(
    "law",
    2,
    "hard",
    "The price of beef rises, and nothing else changes. Why do people buy less beef because of the income effect?",
    [
      ["The same pay now buys less than it did.", null],
      ["People expect beef to cost even more.", "This is a change in expectations."],
      ["Their employers pay them less.", "Wages have not changed."],
      ["Chicken now looks cheap beside beef.", "This is the substitution effect."],
    ],
    "D",
    "A higher price cuts what an income can buy. People feel poorer and buy less, beef included.",
    "Which reason is about what your paycheck can buy?",
  ),
]);
