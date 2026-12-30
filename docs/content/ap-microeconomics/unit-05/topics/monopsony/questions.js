import { bank as build, question, stimulus, table, market } from "../../../kit.js";

const mill = stimulus(
  table(
    "The only mill in a town (invented numbers)",
    ["Workers", "Hourly wage", "MRP"],
    [
      ["1", "$8", "$30"],
      ["2", "$9", "$26"],
      ["3", "$10", "$20"],
      ["4", "$11", "$14"],
      ["5", "$12", "$9"],
    ],
  ),
);
const mono = stimulus(
  market(
    "A labor market with one employer (invented numbers)",
    "MRP falls from $26. Labor supply rises from $2, and MFC rises from $2 twice as fast. MFC meets MRP at 8 workers and $18. Supply is $10 at 8 workers. MRP and supply cross at 12 workers and $14.",
    {
      demand: [26, 1],
      supply: [2, 1],
      names: { D: "MRP" },
      window: [18, 28],
      ticks: [2, 4],
      more: {
        axisLabels: { x: "Workers", y: "Wage ($)" },
        functions: [
          {
            expr: "2 + 2*x",
            domain: [0, 12.4],
            label: "MFC",
            labelAt: 12.4,
            labelPosition: "w",
            color: 3,
          },
        ],
      },
    },
  ),
);

export const bank = build("5.4", [
  question(
    "raise",
    1,
    "easy",
    "What is a monopsony?",
    [
      ["A market with one seller", "This is a monopoly."],
      ["A market with one buyer", null],
      ["A market in which the wage is fixed by law", "This is a minimum wage."],
      ["A market with a few large firms", "This is an oligopoly."],
    ],
    "A",
    "In a labor market, it is a single employer.",
    "“Mono” means one. Which side is it?",
  ),
  question(
    "raise",
    1,
    "easy",
    "Why is marginal factor cost higher than the wage in a monopsony?",
    [
      ["The firm must pay taxes on each worker.", "Taxes are not the reason here."],
      ["The firm must train each new worker.", "Training is not needed for this result."],
      ["Each new worker makes less than the one before.", "This concerns MRP."],
      ["The firm must raise the pay of all its workers to hire one more.", null],
    ],
    "B",
    "The cost of one more is the new wage plus the raises for the others.",
    "What do the first three miners get when the fourth is hired?",
  ),
  question(
    "raise",
    2,
    "medium",
    "What is the marginal factor cost of the third worker?",
    [
      ["$12", null],
      ["$30", "This is the total cost of three workers."],
      ["$1", "This is the change in the wage."],
      ["$10", "This is the wage. The first two receive a raise as well."],
    ],
    "D",
    "3 × 10 − 2 × 9 = 30 − 18 = $12.",
    "Find the total labor cost for two and for three workers.",
    mill,
  ),
  question(
    "graph",
    2,
    "medium",
    "How many workers does the mill hire, and what does it pay?",
    [
      ["3 workers at $10", "The fourth adds $14 and costs $14."],
      ["4 workers at $14", "This is the MRP. The mill pays less."],
      ["4 workers at $11", null],
      ["5 workers at $12", "The fifth adds $9 and costs $16."],
    ],
    "D",
    "The fourth worker’s MFC is 44 − 30 = $14, equal to the MRP, and the wage for four is $11.",
    "Find MFC for each worker, and stop where it equals MRP. Then examine the wage column.",
    mill,
  ),
  question(
    "graph",
    4,
    "medium",
    "How many workers does this employer hire, and at what wage?",
    [
      ["8 workers at $18", "This wage is on the MFC curve. Workers accept less."],
      ["12 workers at $14", "This is the competitive result."],
      [
        "10 workers at $12",
        "This point is on supply, but MFC and MRP do not meet there.",
      ],
      ["8 workers at $10", null],
    ],
    "B",
    "MRP meets MFC at 8 workers, and the supply curve shows that 8 people will work for $10.",
    "Which curve gives the number, and which gives the wage?",
    mono,
  ),
  question(
    "graph",
    2,
    "medium",
    "What is the deadweight loss in this market?",
    [
      ["$32", "The area is a triangle, so take half."],
      ["$16", null],
      ["$4", "This is the number of workers who are missing."],
      ["$8", "This is the distance between $18 and $10."],
    ],
    "A",
    "½ × (12 − 8) × (18 − 10) = 16.",
    "Find the triangle between MRP and supply from 8 to 12 workers.",
    mono,
  ),
  question(
    "floor",
    3,
    "medium",
    "The government sets a minimum wage of $14. What happens?",
    [
      [
        "The wage rises, and fewer than 8 people have jobs.",
        "This would happen in a competitive market or with a much higher minimum.",
      ],
      ["Nothing, because the minimum is below $18.", "The employer pays $10 now."],
      ["The wage rises, and 12 people have jobs.", null],
      [
        "The wage rises, and 8 people have jobs.",
        "MFC is now flat at $14, so more hiring pays.",
      ],
    ],
    "D",
    "At $14, the employer hires until MRP is $14, and that is at 12 workers.",
    "With a legal wage, what does one more worker cost the employer?",
    mono,
  ),
  question(
    "floor",
    3,
    "hard",
    "What is the highest minimum wage at which this employer still hires at least 8 workers?",
    [
      ["$18", null],
      ["$14", "At this wage, it hires 12."],
      ["$26", "At this wage, MRP is too low for even one worker."],
      ["$10", "It hires 8 at this wage without any law."],
    ],
    "B",
    "It hires until MRP equals the minimum wage, and MRP is $18 at 8 workers.",
    "At what wage is the eighth worker just worth hiring?",
    mono,
  ),
]);
