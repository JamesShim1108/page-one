import { bank as build, question, stimulus, table, firm } from "../../../kit.js";

const mono = stimulus(
  firm(
    "A monopoly",
    "Demand and marginal revenue slope down. MR crosses MC at quantity Q₁. The price on demand above Q₁ is P₁. Demand crosses MC at a larger quantity, Q₂.",
    {
      demand: [10, 0.75],
      show: ["MC"],
      names: { quantity: "Q₁", price: "P₁" },
      efficient: "Q₂",
      shade: "deadweight",
    },
  ),
);
const cable = stimulus(
  table(
    "A cable company (invented numbers)",
    ["Quantity", "Price", "Total cost"],
    [
      ["1", "$50", "$40"],
      ["2", "$45", "$55"],
      ["3", "$40", "$72"],
      ["4", "$35", "$95"],
      ["5", "$30", "$125"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "graph",
    1,
    "easy",
    "How does a monopoly find its price?",
    [
      ["It reads the price where MR meets MC.", "This crossing gives the quantity."],
      ["It reads the price on demand, above its best quantity.", null],
      [
        "It picks the highest price on the demand curve.",
        "No one would buy at that price.",
      ],
      ["It reads the price where MC meets demand.", "This is the efficient price."],
    ],
    "D",
    "MR = MC gives the quantity, and demand tells what buyers will pay for it.",
    "First quantity, and then up. To which curve?",
  ),
  question(
    "loss",
    4,
    "easy",
    "What does the shaded area show?",
    [
      ["The monopoly’s economic profit", "This needs ATC, which is not drawn."],
      ["The consumer surplus", "This is below demand and above P₁."],
      ["The firm’s total cost", "This is not an area between demand and MC."],
      ["The deadweight loss", null],
    ],
    "A",
    "These units are worth more to buyers than they cost, and they are not made.",
    "The area lies between Q₁ and Q₂.",
    mono,
  ),
  question(
    "numbers",
    2,
    "medium",
    "What is the marginal revenue of the third unit?",
    [
      ["$30", null],
      ["$120", "This is the total revenue from 3 units."],
      ["$17", "This is the marginal cost of the third unit."],
      ["$40", "This is the price of the third unit."],
    ],
    "D",
    "3 × 40 − 2 × 45 = 120 − 90 = $30.",
    "Find total revenue at 2 and at 3.",
    cable,
  ),
  question(
    "numbers",
    2,
    "medium",
    "Which quantity and price give the largest profit?",
    [
      ["2 units at $45", "The third unit adds $30 and costs $17."],
      ["4 units at $35", "The fourth unit adds $20 and costs $23."],
      ["3 units at $40", null],
      ["5 units at $30", "The fifth unit adds $10 and costs $30."],
    ],
    "D",
    "The profits are $10, $35, $48, $45, and $25.",
    "Find total revenue minus total cost in each row.",
    cable,
  ),
  question(
    "elastic",
    1,
    "medium",
    "Why does a monopoly never choose an output at which demand is inelastic?",
    [
      [
        "Its price would then be below its average total cost.",
        "This depends on its costs.",
      ],
      ["Buyers would then switch to another seller.", "There is no other seller."],
      ["The government does not allow it.", "The firm avoids it by its own choice."],
      ["Its marginal revenue would then be negative.", null],
    ],
    "B",
    "Selling less would raise revenue and lower cost at the same time.",
    "What happens to revenue if the price rises where demand is inelastic?",
  ),
  question(
    "graph",
    3,
    "medium",
    "The monopoly’s yearly rent increases. It still covers its variable cost. What happens to its price and quantity in the short run?",
    [
      ["The price rises, and the quantity falls.", "Rent is not a part of MC."],
      ["Neither one changes.", null],
      ["Both fall.", "Neither MR nor MC has changed."],
      [
        "The price rises, and the quantity remains the same.",
        "It already charges what buyers will pay at Q₁.",
      ],
    ],
    "A",
    "Rent is a fixed cost, so MR still equals MC at Q₁.",
    "Does the rent shift MR or MC?",
    mono,
  ),
  question(
    "natural",
    1,
    "medium",
    "What makes a market a natural monopoly?",
    [
      [
        "One firm controls a natural resource",
        "This is a barrier to entry, but the name means something else.",
      ],
      [
        "One firm was the first to enter the market",
        "Being first does not keep others out.",
      ],
      ["One firm’s average cost falls over the entire demand", null],
      ["One firm has the best product", "Quality is not the point."],
    ],
    "D",
    "With such economies of scale, a single firm can supply everyone at the lowest cost.",
    "Consider water pipes under a street.",
  ),
  question(
    "loss",
    2,
    "hard",
    "A monopoly faces demand P = 30 − Q and has a constant marginal cost of $10. What is the deadweight loss?",
    [
      ["$50", null],
      ["$200", "This would be consumer surplus under competition."],
      ["$25", "Check the monopoly’s quantity: 30 − 2Q = 10."],
      ["$100", "The area is a triangle, so halve 10 × 10."],
    ],
    "B",
    "The monopoly sells 10 at $20. The efficient quantity is 20. ½ × (20 − 10) × (20 − 10) = 50.",
    "Find both quantities, and then the price on demand.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "elastic",
    3,
    "hard",
    "A monopoly sells at a point on its demand curve where the price elasticity is −0.5. How can it raise its profit?",
    [
      [
        "Keep the price, because inelastic demand gives the most profit",
        "MR is negative here, so selling fewer units would raise revenue.",
      ],
      ["Raise the price, because revenue rises and total cost falls", null],
      [
        "Raise the price, although revenue falls",
        "With inelastic demand, a higher price raises revenue.",
      ],
      [
        "Lower the price, because revenue rises",
        "When demand is inelastic, a lower price reduces revenue.",
      ],
    ],
    "D",
    "A higher price raises revenue when demand is inelastic, and a smaller output costs less to make.",
    "Use the link between elasticity and total revenue.",
    { bookOnly: true },
  ),
  question(
    "natural",
    1,
    "medium",
    "Why would it be wasteful for two water companies to lay pipes to every home in the same town?",
    [
      [
        "The marginal cost of serving one more home is very high.",
        "One more home costs almost nothing. The fixed cost of the pipes is high.",
      ],
      [
        "The demand for water is too elastic.",
        "The demand for water is inelastic, and the cost is what makes this a natural monopoly.",
      ],
      [
        "Two companies would charge more than one monopoly.",
        "Competition would not raise the price. The waste is in the cost.",
      ],
      [
        "Each would have a higher average total cost than one firm serving everyone.",
        null,
      ],
    ],
    "C",
    "The large fixed cost is spread over all the homes. With two firms, each spreads it over fewer.",
    "Think about what happens to a large fixed cost when it is paid twice.",
    { bookOnly: true },
  ),
]);
