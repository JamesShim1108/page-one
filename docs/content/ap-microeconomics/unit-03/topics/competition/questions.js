import { bank as build, question, stimulus, table, firm } from "../../../kit.js";

const firmA = stimulus(
  firm(
    "A price-taking firm",
    "A flat price line at P₁ meets MC at quantity q₁. At that quantity, ATC is below the price, at C₁.",
    {
      price: 7.2,
      names: { quantity: "q₁", price: "P₁", line: "MR", cost: "C₁" },
      shade: "profit",
    },
  ),
);
const eggs = stimulus(
  table(
    "One of many identical egg farms, at its best output (invented numbers)",
    ["Measure", "Value"],
    [
      ["Market price", "$4"],
      ["Output", "1,000 boxes"],
      ["Average total cost", "$4.50"],
      ["Average variable cost", "$3"],
    ],
  ),
);

export const bank = build("3.7", [
  question(
    "traits",
    1,
    "easy",
    "Why is a wheat farm in perfect competition a price taker?",
    [
      ["The government sets the price of wheat.", "The market sets it."],
      ["Its output is too small to affect the market price.", null],
      [
        "Its costs are the same as those of every other farm.",
        "This does not decide who sets the price.",
      ],
      ["All wheat farmers agree on a price.", "They act on their own."],
    ],
    "A",
    "Buyers can obtain the same wheat from thousands of others at the market price.",
    "What would happen if one farm asked for more?",
  ),
  question(
    "traits",
    1,
    "easy",
    "For a firm in perfect competition, what is always equal to marginal revenue?",
    [
      ["Marginal cost", "They are equal only at the best output."],
      ["Average total cost", "They are equal only at the break-even price."],
      ["Total revenue", "This is price times quantity."],
      ["The market price", null],
    ],
    "B",
    "Each unit is sold at the same price, so each one adds the price to revenue.",
    "What does the farm receive for one more bushel?",
  ),
  question(
    "side",
    2,
    "medium",
    "What does the shaded area show?",
    [
      ["The firm’s economic profit", null],
      ["Total variable cost", "AVC is not on this graph."],
      ["Producer surplus of the entire market", "The graph shows one firm."],
      ["Total revenue", "This is the entire rectangle from the axis up to P₁."],
    ],
    "B",
    "Its height is price minus ATC, and its width is the quantity.",
    "What is the distance between P₁ and C₁?",
    firmA,
  ),
  question(
    "long",
    3,
    "medium",
    "All firms in this market are like this one. What happens in the long run?",
    [
      ["Firms exit, and the price rises above P₁.", "There is no loss here."],
      [
        "Nothing, because the firm has chosen its best output.",
        "Others will want the same profit.",
      ],
      ["Firms enter, and the price falls below P₁.", null],
      ["Each firm grows until the profit is twice as large.", "MR = MC at q₁ already."],
    ],
    "A",
    "Economic profit attracts firms, so market supply shifts right.",
    "Is there a reason for others to join?",
    firmA,
  ),
  question(
    "side",
    2,
    "medium",
    "What is this farm’s economic profit?",
    [
      ["$1,000", "This uses AVC rather than ATC."],
      ["$500", "Check which is larger, the price or ATC."],
      ["$4,000", "This is its total revenue."],
      ["−$500", null],
    ],
    "A",
    "(4.00 − 4.50) × 1,000 = −$500.",
    "Price minus ATC, times the quantity.",
    eggs,
  ),
  question(
    "long",
    3,
    "medium",
    "What is expected in the short run and in the long run?",
    [
      [
        "The farms shut down now and exit later.",
        "The price covers the average variable cost.",
      ],
      ["The farms produce now, and some exit later.", null],
      [
        "The farms shut down now and return when the price rises.",
        "They lose less by producing.",
      ],
      [
        "The farms produce now, and more farms enter later.",
        "Losses do not attract anyone.",
      ],
    ],
    "C",
    "$4 is above the AVC of $3, so they remain open. It is below the ATC, so some leave in the long run.",
    "Compare the price first with AVC and then with ATC.",
    eggs,
  ),
  question(
    "efficient",
    1,
    "medium",
    "A market is in long-run competitive equilibrium. Which of the following statements describes its allocative efficiency?",
    [
      ["Price equals the lowest average total cost.", "This is productive efficiency."],
      ["Economic profit is zero.", "This is true, but it is a result of entry and exit."],
      ["Price equals marginal cost.", null],
      ["All buyers can afford the good.", "Efficiency does not promise this."],
    ],
    "B",
    "The value of the last unit to buyers equals the cost of making it.",
    "Which two values does a buyer’s and a seller’s last unit match?",
  ),
  question(
    "long",
    3,
    "hard",
    "A constant-cost industry is in long-run equilibrium. Demand falls permanently. Compared with the start, what are the price and the number of firms in the new long-run equilibrium?",
    [
      ["The price is the same, and the number of firms is smaller.", null],
      [
        "The price is lower, and the number of firms is smaller.",
        "This is the way there. Exit brings the price back.",
      ],
      [
        "The price is higher, and the number of firms is smaller.",
        "Costs have not changed, so the price returns to where it was.",
      ],
      [
        "The price is lower, and the number of firms is the same.",
        "At a lower price, firms have losses, and some leave.",
      ],
    ],
    "D",
    "Losses drive firms out until the price is back at the lowest ATC, which has not moved.",
    "Where is the lowest ATC in the end?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "efficient",
    1,
    "medium",
    "Which condition shows that a market is productively efficient?",
    [
      ["Price equals marginal cost.", "This is allocative efficiency."],
      [
        "Marginal revenue equals marginal cost.",
        "Every firm that maximizes profit meets this condition, including a monopoly.",
      ],
      ["Price equals the minimum of average total cost.", null],
      [
        "Price is greater than average variable cost.",
        "This tells a firm to stay open in the short run.",
      ],
    ],
    "A",
    "Productive efficiency means that the good is made at the lowest possible cost per unit.",
    "Productive: the lowest cost. Allocative: the right amount.",
    { bookOnly: true },
  ),
]);
