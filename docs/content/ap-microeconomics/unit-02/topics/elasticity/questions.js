import { bank as build, question, stimulus, graph } from "../../../kit.js";

const demandLine = stimulus(
  graph(
    "Demand for bus passes (invented numbers)",
    "A straight line that falls from $10 on the vertical axis to 100 passes on the horizontal axis. Three points are marked: F at 20 passes and $8, G at 50 passes and $5, H at 80 passes and $2.",
    [0, 110],
    [0, 12],
    {
      ticks: { x: 20, y: 2 },
      axisLabels: { x: "Passes", y: "Price ($)" },
      functions: [
        {
          expr: "10 - x/10",
          domain: [0, 100],
          label: "D",
          labelAt: 95,
          labelPosition: "ne",
        },
      ],
      points: [
        { at: [20, 8], label: "F", position: "ne" },
        { at: [50, 5], label: "G", position: "ne" },
        { at: [80, 2], label: "H", position: "ne" },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("2.3", [
  question(
    "measure",
    1,
    "easy",
    "What does price elasticity of demand compare?",
    [
      [
        "The change in dollars with the change in units",
        "This is the reciprocal of the slope.",
      ],
      ["The percentage changes in quantity and price", null],
      ["The old price with the new price", "Quantity belongs in the fraction as well."],
      ["The change in demand with the change in supply", "It considers one curve only."],
    ],
    "A",
    "It is the percentage change in quantity demanded divided by the percentage change in price.",
    "It uses percentages.",
  ),
  question(
    "why",
    1,
    "easy",
    "Which good probably has the most inelastic demand?",
    [
      ["One brand of orange juice", "There are other brands beside it."],
      ["Tickets for a cruise", "Cruises are expensive, and people can do without them."],
      ["One of ten pizzerias in a town", "Nine others are open."],
      ["Water for homes in a city", null],
    ],
    "B",
    "It is a necessity, and there is no good substitute.",
    "Which one can people hardly do without?",
  ),
  question(
    "measure",
    2,
    "medium",
    "A shop raises the price of a poster from $20 to $22, and sales fall from 100 to 85. What is the size of the elasticity, measured from the starting values?",
    [
      ["1.5", null],
      ["7.5", "This divides 15 posters by 2 dollars. Use percentages."],
      ["10", "This is the percentage change in the price."],
      ["0.67", "This places price in the numerator."],
    ],
    "C",
    "Quantity falls by 15%, price rises by 10%, and 15 ÷ 10 = 1.5.",
    "Turn both changes into percentages first.",
  ),
  question(
    "revenue",
    3,
    "medium",
    "A theater raises its price and finds that its total revenue increases. What does this demonstrate?",
    [
      ["Demand is elastic at the old price.", "Then revenue would fall."],
      ["Demand is unit elastic at the old price.", "Then revenue would not change."],
      ["Demand is inelastic at the old price.", null],
      [
        "Demand has shifted to the right.",
        "A price change moves people along the curve.",
      ],
    ],
    "A",
    "The higher price mattered more than the lost customers.",
    "Which was larger, the percentage change in price or in quantity?",
  ),
  question(
    "line",
    2,
    "medium",
    "At which point is demand most elastic?",
    [
      ["G", "This is the middle of the line, where the elasticity is 1."],
      ["H", "At a low price and a large quantity, demand is inelastic."],
      [
        "All three, because the line is straight",
        "The slope is the same, but the elasticity is not.",
      ],
      ["F", null],
    ],
    "B",
    "High on the line, a small percentage change in price corresponds to a large percentage change in quantity.",
    "Where is the price high and the quantity small?",
    demandLine,
  ),
  question(
    "revenue",
    2,
    "medium",
    "At which price is the total revenue from bus passes largest?",
    [
      ["$8", "8 × 20 = $160."],
      ["$5", null],
      ["$10", "No one buys at $10."],
      ["$2", "2 × 80 = $160."],
    ],
    "C",
    "5 × 50 = $250, at the point where demand is unit elastic.",
    "Multiply price by quantity at each point.",
    demandLine,
  ),
  question(
    "why",
    3,
    "medium",
    "A city doubles its parking fees. In the first month, traffic hardly changes. After three years, far fewer people drive downtown. What explains this?",
    [
      ["The demand curve became inelastic over time.", "It became more elastic."],
      ["Parking became an inferior good.", "Nothing is said about incomes."],
      ["Demand is more elastic when people have time to adjust.", null],
      [
        "The law of demand does not hold in the short run.",
        "Traffic did fall slightly at once.",
      ],
    ],
    "A",
    "Over the years, people can change jobs, routes, and habits.",
    "What can you change in three years but not in a month?",
  ),
  question(
    "measure",
    2,
    "hard",
    "The elasticity of demand for a medicine is 0.2. Its price rises by 30%. What happens to the quantity sold and to total revenue?",
    [
      ["It falls by 6%, and revenue rises.", null],
      ["It falls by 15%, and revenue rises.", "This uses 0.5."],
      [
        "It falls by 6%, and revenue falls.",
        "Demand is inelastic, so compare 6% with 30%.",
      ],
      ["It falls by 150%, and revenue falls.", "Multiply, and do not divide."],
    ],
    "B",
    "0.2 × 30% = 6%, and the price gain of 30% is much larger.",
    "Elasticity × percentage change in price = percentage change in quantity.",
  ),
]);
