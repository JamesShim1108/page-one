import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "The same price ceiling can empty the shelves in one market and fill them in another.",
  minutes: 13,
  learningGoals: [
    "POL-4.A Define policies for imperfect markets, and explain and calculate how they change outcomes in different market structures.",
  ],
  bigIdea:
    "A policy works when it corrects the incentive that caused the failure, so the right policy depends on the market structure.",
  context:
    "You have a toolbox: taxes, subsidies, price controls, and laws. Which tool fits which market?",
  sections: [
    section(
      "lump",
      "Per unit or lump sum?",
      [
        "The ferry company from Topic 4.2 faces P = 20 − Q and a marginal cost of $4. The town wants to tax it. Compare two ways.",
        table(
          "Two taxes on a monopoly",
          ["Tax", "MC", "Trips", "Price", "Who notices?"],
          [
            ["None", "$4", "8", "$12", "—"],
            ["$2 per trip", "$6", "7", "$13", "Riders and the company"],
            ["$20 a day, lump sum", "$4", "8", "$12", "Only the company’s profit"],
          ],
        ),
        "A per-unit tax is paid again on each trip, so it raises marginal cost and changes the quantity. A lump-sum tax is a fixed cost. It takes some of the profit and changes nothing else. The same is true of subsidies.",
        sort(
          "Does output change in the short run?",
          "The firm goes on producing in every case.",
          ["Output changes", "Output stays the same"],
          [
            ["A yearly license fee of $5,000", 1, "It is a fixed cost."],
            ["A subsidy of $1 for each unit", 0, "Marginal cost falls."],
            ["A one-time grant to a firm", 1, "It does not depend on output."],
            ["A tax of $3 on each unit", 0, "Marginal cost rises."],
          ],
        ),
      ],
      "Only per-unit policies move MC.",
    ),
    section(
      "ceiling",
      "A ceiling on a monopoly",
      [
        "In a competitive market, a binding price ceiling cuts the quantity and causes a shortage. Now put a ceiling of $10 on the ferry. The company can no longer gain by holding back, because the next ticket sells at $10 without lowering the price of the others. Up to 10 trips, its marginal revenue is $10, well above its cost of $4. So it runs 10 trips and not 8. The price falls, and the quantity rises.",
        table(
          "The same tool in two markets",
          ["Market", "Price after a binding ceiling", "Quantity"],
          [
            ["Perfect competition", "Lower", "Smaller, with a shortage"],
            ["Monopoly", "Lower", "Larger, if the ceiling is not too low"],
          ],
        ),
        "The monopsony in Unit 5 was the mirror image: a minimum wage raised both the wage and the number of jobs.",
      ],
      "Lower price and more output.",
    ),
    section(
      "natural",
      "The natural monopoly problem",
      [
        "Water companies are natural monopolies, so breaking one into five would raise costs. Most governments regulate the price. Which price?",
        graph(
          "Three prices for a water company",
          "Demand falls from $12. MC is flat at $2, and ATC is 2 + 16/Q. The monopoly sells 5 at $7. With P = ATC, it sells 8 at $4. With P = MC, it sells 10 at $2, where ATC is $3.60. The rectangle between $3.60 and $2 up to 10 units is the loss.",
          [0, 13],
          [0, 13],
          {
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "Quantity", y: "Price ($)" },
            height: 320,
            functions: [
              {
                expr: "12 - x",
                domain: [0, 12],
                label: "D",
                labelAt: 2,
                labelPosition: "ne",
              },
              {
                expr: "2 + 0x",
                domain: [0, 12.4],
                label: "MC",
                labelAt: 1.2,
                labelPosition: "s",
                color: 2,
              },
              {
                expr: "2 + 16/x",
                domain: [1.5, 12.4],
                label: "ATC",
                labelAt: 12,
                labelPosition: "n",
                color: 4,
              },
            ],
            regions: [{ expr: "3.6", base: "2", from: 0, to: 10, color: 3 }],
            points: [
              { at: [5, 7], label: "Unregulated", position: "ne" },
              { at: [8, 4], label: "Fair return", position: "ne" },
              { at: [10, 2], label: "Efficient", position: "ne" },
            ],
            interactive: false,
          },
        ),
        table(
          "Choose a rule",
          ["Rule", "Price", "Quantity", "Profit"],
          [
            ["None", "$7", "5", "5 × (7 − 5.20) = $9"],
            ["Fair return: P = ATC", "$4", "8", "$0"],
            ["Socially optimal: P = MC", "$2", "10", "10 × (2 − 3.60) = −$16"],
          ],
        ),
        "At the efficient price, the company loses $16. To keep it in business, the government must give it a lump-sum subsidy of $16. It has to be a lump sum, because the quantity is already right and must not change.",
      ],
      "P = MC needs a lump-sum subsidy.",
    ),
    section(
      "antitrust",
      "Laws against market power",
      [
        "Antitrust laws try to keep markets competitive in the first place. They forbid price-fixing, and they can stop two large rivals from merging or break up a firm that shuts others out.",
        "Policies can fail too. A regulator may not know the firm’s real costs. A subsidy costs tax money. A ceiling in a market that was already efficient creates a loss where there was none. Ask first: is there a failure, and does this policy change the incentive behind it?",
      ],
      "Fix the incentive, not the symptom.",
    ),
  ],
  terms: {
    "Lump-sum tax": "A tax of a fixed amount that does not depend on output.",
    "Per-unit tax": "A tax that is paid on each unit.",
    "Fair-return price":
      "A regulated price that equals average total cost, so that economic profit is zero.",
    "Socially optimal price": "A regulated price that equals marginal cost.",
    "Antitrust policy":
      "Laws that limit monopoly power, such as rules against price-fixing and against some mergers.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Ask about the margin",
      body: "For every policy, ask whether marginal cost or marginal revenue changes. If neither does, the quantity stays.",
      transferQuestion:
        "A town pays the ferry a yearly lump-sum subsidy in the hope of lower prices. What will happen to the price?",
      feedback:
        "Nothing. MR and MC are what they were, so the ferry still runs 8 trips at $12. It simply keeps the subsidy.",
    },
  ],
  sourceIds: ["khan", "fiveable-6", "albert-6"],
});
