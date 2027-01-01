import { bank as build, question, stimulus, table } from "../../../kit.js";

const pool = stimulus(
  table(
    "A swimming pool with a marginal cost of $2 per visitor (invented numbers)",
    ["Group", "Demand", "Marginal revenue"],
    [
      ["Adults", "P = 18 − Q", "MR = 18 − 2Q"],
      ["Children", "P = 10 − Q", "MR = 10 − 2Q"],
    ],
  ),
);

export const bank = build("4.3", [
  question(
    "conditions",
    1,
    "easy",
    "What is price discrimination?",
    [
      [
        "Refusing to sell to some buyers",
        "The firm sells to all groups, but at different prices.",
      ],
      ["Charging different prices for the same good", null],
      ["Selling below cost to drive out rivals", "This is another strategy."],
      [
        "Charging more for a product that costs more to make",
        "The price difference must not come from cost.",
      ],
    ],
    "A",
    "The difference reflects what buyers will pay rather than what the good costs.",
    "Consider the student ticket.",
  ),
  question(
    "conditions",
    1,
    "easy",
    "Why does an airline print a name on each ticket?",
    [
      ["To lower the marginal cost of a seat", "Printing a name does not save money."],
      [
        "To show buyers that some seats are different from others",
        "The seats are the same.",
      ],
      ["To follow the law of demand", "No rule of economics requires a name."],
      ["To stop people from reselling cheap tickets", null],
    ],
    "B",
    "Without this, people with cheap tickets could sell to those who would pay a high price.",
    "What would destroy the airline’s two prices?",
  ),
  question(
    "groups",
    2,
    "medium",
    "What price does the pool charge adults if it can price discriminate?",
    [
      ["$10", null],
      ["$2", "This is the marginal cost."],
      ["$6", "This is the price for children."],
      ["$8", "This is the number of adult visitors."],
    ],
    "C",
    "18 − 2Q = 2 gives Q = 8, and the price is 18 − 8 = $10.",
    "Set MR equal to $2, and then use the demand curve.",
    pool,
  ),
  question(
    "groups",
    3,
    "medium",
    "Which group pays more, and why?",
    [
      [
        "Children, because they want fewer visits",
        "Compare the prices that the rule gives.",
      ],
      [
        "Adults, because each adult costs the pool more",
        "The marginal cost is the same for both.",
      ],
      ["Adults, because their demand is less elastic at any given price", null],
      [
        "Neither, because the marginal cost is the same",
        "Equal costs do not mean equal prices here.",
      ],
    ],
    "A",
    "A firm charges more to buyers who are less sensitive to price.",
    "Who would still come after a higher price?",
    pool,
  ),
  question(
    "perfect",
    1,
    "medium",
    "What happens to consumer surplus under perfect price discrimination?",
    [
      [
        "It is as large as under perfect competition.",
        "Total surplus is, but consider who gets it.",
      ],
      ["It is half of the total surplus.", "Buyers receive less than that."],
      [
        "It rises for the buyers who have the lowest willingness to pay.",
        "They pay exactly what the good is worth to them.",
      ],
      ["It is zero, because no one pays less than the good is worth.", null],
    ],
    "B",
    "The seller captures the entire gap between value and cost.",
    "How much is left between a buyer’s value and the price?",
  ),
  question(
    "perfect",
    3,
    "medium",
    "Why does a monopoly with perfect price discrimination produce the efficient quantity?",
    [
      ["It wants to be fair to every buyer.", "Its goal is profit."],
      ["One more sale no longer lowers its other prices.", null],
      ["Its marginal cost falls to zero.", "Its costs do not change."],
      ["It must follow the price that the market has set.", "It sets each price itself."],
    ],
    "A",
    "Marginal revenue equals the price, so it sells until the price equals marginal cost.",
    "Why did the ferry stop at 8 trips when it had one price?",
  ),
  question(
    "perfect",
    2,
    "medium",
    "Demand is P = 12 − Q, and marginal cost is constant at $2. A monopoly changes from one price to perfect price discrimination. How does its output change?",
    [
      [
        "From 10 to 12",
        "It would not sell to people who value the good at less than $2.",
      ],
      ["From 5 to 6", "Where does demand meet marginal cost?"],
      ["From 5 to 10", null],
      ["It remains at 5.", "The firm can now gain from more buyers."],
    ],
    "D",
    "One price: 12 − 2Q = 2, so Q = 5. Perfect price discrimination: 12 − Q = 2, so Q = 10.",
    "Use MR = MC first and then D = MC.",
  ),
  question(
    "groups",
    3,
    "hard",
    "A judge orders the pool to charge everyone the same price. The best single price for the pool is $8. Who gains from the order?",
    [
      ["Adults, because they paid $10 before", null],
      ["Children, because rules like this protect them", "They paid $6 before."],
      ["Both groups, because one price is fairer", "Compare $8 with both old prices."],
      [
        "No one, because the pool loses money",
        "The pool loses, but one group pays less.",
      ],
    ],
    "B",
    "Adults pay $2 less, and children pay $2 more than their old price of $6.",
    "Find the children’s old price as well.",
    pool,
  ),
]);
