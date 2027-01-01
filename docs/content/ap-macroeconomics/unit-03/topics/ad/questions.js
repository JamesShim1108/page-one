import { bank as build, question } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "curve",
    4,
    "easy",
    "What are the labels on the axes of an aggregate demand graph?",
    [
      ["Price and quantity", "These belong to the market for one good."],
      ["Price level and real GDP", null],
      [
        "Inflation rate and unemployment rate",
        "These belong to the Phillips curve in Unit 5.",
      ],
      [
        "Interest rate and quantity of money",
        "These belong to the money market in Unit 4.",
      ],
    ],
    "A",
    "AD shows how much of a country’s whole output is wanted at each level of prices in general.",
    "The graph is about a whole economy, so one price is not enough.",
  ),
  question(
    "slope",
    1,
    "easy",
    "The price level rises, and people’s savings buy less than before, so they spend less. What is this called?",
    [
      ["The interest rate effect", "This works through the cost of borrowing."],
      ["The exchange rate effect", "This works through exports and imports."],
      [
        "The substitution effect",
        "This explains the demand for one good rather than AD.",
      ],
      ["The real wealth effect", null],
    ],
    "B",
    "The savings are the same number of dollars and have less buying power, so consumption falls.",
    "What has lost value here?",
  ),
  question(
    "shift",
    3,
    "easy",
    "Which event shifts aggregate demand to the right?",
    [
      ["A rise in government purchases", null],
      ["A rise in income taxes", "People have less to spend, so AD shifts left."],
      ["A fall in stock prices", "People are less wealthy, so AD shifts left."],
      ["A fall in the price level", "This is a move along AD."],
    ],
    "D",
    "G is a part of AD, so more of it shifts the curve to the right.",
    "Which one raises C, I, G, or Xn at the same price level?",
  ),
  question(
    "slope",
    2,
    "medium",
    "Why does the law of demand for one good not explain the slope of aggregate demand?",
    [
      [
        "Demand for one good does not depend on price.",
        "It does. That is the law of demand.",
      ],
      ["AD includes only what the government buys.", "It includes C, I, G, and Xn."],
      ["When all prices rise, there is no cheaper good to switch to.", null],
      ["The price level never changes in the short run.", "It does change."],
    ],
    "A",
    "The substitution effect needs one price to change while others stay. AD has the wealth, interest rate, and exchange rate effects in its place.",
    "What do you do when the price of beef rises? Can you do it when all prices rise?",
  ),
  question(
    "slope",
    2,
    "medium",
    "Which chain describes the interest rate effect of a higher price level?",
    [
      [
        "People need less money → interest rates fall → investment rises",
        "At higher prices, people need more money.",
      ],
      [
        "Savings buy less → people feel poorer → consumption falls",
        "This is the real wealth effect.",
      ],
      [
        "Exports become cheaper → foreigners buy more → net exports rise",
        "A higher price level makes exports more expensive.",
      ],
      ["People need more money → interest rates rise → investment falls", null],
    ],
    "C",
    "Higher prices raise the demand for money, which pushes interest rates up and makes borrowing more expensive.",
    "Follow the cost of borrowing.",
  ),
  question(
    "shift",
    3,
    "medium",
    "Incomes rise quickly in Canada, a large buyer of U.S. goods. What happens in the United States?",
    [
      [
        "AD shifts left, because Canadians compete for U.S. goods.",
        "More buying raises demand.",
      ],
      ["AD shifts right, because U.S. exports rise.", null],
      [
        "SRAS shifts right, because more goods are sold.",
        "Costs in the United States have not changed.",
      ],
      [
        "AD does not shift, because the change is in another country.",
        "Foreign buyers are part of AD.",
      ],
    ],
    "A",
    "Canadians buy more, so net exports rise, and AD shifts right.",
    "Which letter in C + I + G + Xn changes?",
  ),
  question(
    "shift",
    3,
    "medium",
    "Firms expect a recession next year. What is the most likely effect today?",
    [
      [
        "Consumption rises, and AD shifts right.",
        "Fear of a recession makes people careful.",
      ],
      [
        "Government purchases fall, and AD shifts left.",
        "Firms do not set government purchases.",
      ],
      ["Investment falls, and AD shifts left.", null],
      [
        "Real GDP rises along a fixed AD curve.",
        "No change in the price level is mentioned.",
      ],
    ],
    "B",
    "Firms put off new machines and buildings if they expect weak sales.",
    "What do firms decide on: C, I, or G?",
  ),
  question(
    "shift",
    2,
    "hard",
    "Why does a fall in interest rates sometimes shift AD and sometimes only move the economy along it?",
    [
      ["It depends on whether a change in the price level caused the fall.", null],
      [
        "It always shifts AD, because investment is part of AD.",
        "Not if a lower price level caused the fall.",
      ],
      [
        "It never shifts AD, because interest rates are not on the graph.",
        "Something that is not on the axes can shift the curve.",
      ],
      [
        "A small fall moves along AD, and a large fall shifts it.",
        "The size does not matter.",
      ],
    ],
    "C",
    "If a lower price level brings rates down, this is the interest rate effect, which is built into the slope. If the central bank lowers them, AD shifts.",
    "What was the first cause?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "curve",
    1,
    "easy",
    "What does the aggregate demand curve add up at each price level?",
    [
      [
        "Wages + rent + interest + profit",
        "This is the income approach to GDP, not aggregate demand.",
      ],
      [
        "The quantity demanded of one good",
        "This is the demand curve of a single market.",
      ],
      ["C + I + G + Xn", null],
      [
        "C + I + G",
        "This leaves out net exports, the spending of foreigners minus imports.",
      ],
    ],
    "D",
    "Aggregate demand is the spending of households, firms, the government, and foreigners on a country’s output.",
    "Count the four groups that buy a country’s output.",
    { bookOnly: true },
  ),
]);
