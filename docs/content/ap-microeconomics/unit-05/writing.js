// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, market, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Hiring at the chair factory",
    headline: "Derive labor demand from output and price, and then change the price.",
    kind: "Long question",
    prompt:
      "Oakline makes chairs with labor as its only variable input. It sells all of its chairs in a perfectly competitive market at $25 each and hires workers in a perfectly competitive labor market at $120 a day. (The company and the numbers are made up for practice.)",
    blocks: [
      table(
        "Chairs made in a day",
        ["Workers", "Chairs"],
        [
          ["1", "8"],
          ["2", "18"],
          ["3", "26"],
          ["4", "32"],
          ["5", "36"],
          ["6", "38"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate the marginal product of the third worker.",
        points: [["Marginal product", "Earn the point for 8 chairs: 26 − 18."]],
        answer: "26 − 18 = 8 chairs.",
        review: ["5.1", "mrp", "What is one more worker worth?"],
      },
      {
        id: "a2",
        ask: "With which worker do diminishing marginal returns begin? Explain.",
        points: [
          [
            "Diminishing returns",
            "Earn the point for the third, because the marginal product falls from 10 to 8.",
          ],
        ],
        answer:
          "The third. The marginal products are 8, 10, 8, 6, 4, and 2, so the third is the first one to add less than the worker before.",
        review: ["3.1", "diminish", "Why the numbers fall"],
      },
      {
        id: "b1",
        ask: "Calculate the marginal revenue product of the fourth worker. Show your work.",
        points: [
          [
            "Marginal revenue product",
            "Earn the point for $150, with the work shown: 6 × 25.",
          ],
        ],
        answer: "The fourth worker adds 32 − 26 = 6 chairs. 6 × $25 = $150.",
        review: ["5.1", "mrp", "What is one more worker worth?"],
      },
      {
        id: "b2",
        ask: "How many workers should Oakline hire? Explain with numbers.",
        points: [
          ["Number of workers", "Earn the point for 4 workers."],
          [
            "Marginal reasoning",
            "Earn the point for stating that the fourth worker’s MRP, $150, is more than the wage of $120, and that the fifth worker’s MRP, $100, is less.",
          ],
        ],
        answer:
          "4 workers. The fourth adds $150 and costs $120. The fifth would add 4 × 25 = $100 and cost $120.",
        review: ["5.3", "rule", "MRP = MRC"],
      },
      {
        id: "c1",
        ask: "Draw correctly labeled side-by-side graphs of the labor market and of Oakline. Show the market wage, W, and the number of workers that Oakline hires, Lf. Describe your graphs here.",
        points: [
          [
            "Labor market",
            "Earn the point for a downward-sloping demand and an upward-sloping supply that set the wage W.",
          ],
          [
            "Oakline",
            "Earn the point for a flat supply line at W, equal to MRC, and a downward-sloping MRP that crosses it at Lf.",
          ],
        ],
        answer:
          "Market: labor demand slopes down, labor supply slopes up, and they cross at W and Lm. Oakline: a flat line at W is labeled S = MRC, and a downward-sloping MRP crosses it at Lf.",
        review: ["5.3", "taker", "One small employer"],
      },
      {
        id: "d1",
        ask: "The price of chairs falls to $14. How many workers does Oakline hire now? Show your work.",
        points: [
          [
            "New number",
            "Earn the point for 2 workers, with the work shown: the second worker’s MRP is 10 × 14 = $140, and the third’s is 8 × 14 = $112.",
          ],
        ],
        answer:
          "2 workers. The marginal revenue products are now $112, $140, $112, $84, $56, and $28. The second worker adds more than the wage of $120, and together the first two add $252 for $240. The third would add only $112.",
        review: ["5.3", "rule", "MRP = MRC"],
      },
      {
        id: "e1",
        ask: "Many other factories close, and their workers look for jobs in this labor market. What happens to the wage? Explain.",
        points: [
          [
            "Supply shift",
            "Earn the point for stating that the supply of labor shifts right.",
          ],
          ["Wage", "Earn the point for stating that the wage falls."],
        ],
        answer:
          "More people offer to work at each wage, so labor supply shifts right. The market wage falls.",
        review: ["5.2", "supply", "What shifts labor supply"],
      },
    ],
    alternate:
      "In (b) (ii), a table with all six marginal revenue products, $200, $250, $200, $150, $100, and $50, and the answer 4 also earns both points.",
    errors: [
      "Using total product, 32, in place of marginal product in (b) (i).",
      "Drawing an upward-sloping supply curve for Oakline. It is a wage taker.",
      "Shifting labor demand in (e). Nothing has changed for the firms.",
      "Writing the marginal revenue product without dollars.",
    ],
  }),
  frq(5, 2, {
    title: "One resort on the island",
    headline: "Interpret a monopsony graph, and test a minimum wage.",
    kind: "Short question",
    prompt:
      "A resort is the only employer on a small island. The graph shows its labor market. (The numbers are hypothetical.)",
    blocks: [
      market(
        "The labor market on the island",
        "MRP falls from $30. Labor supply rises from $6, and MFC rises from $6 twice as fast. MFC meets MRP at 8 workers and $22. Supply is $14 at 8 workers. MRP and supply cross at 12 workers and $18.",
        {
          demand: [30, 1],
          supply: [6, 1],
          names: { D: "MRP" },
          window: [18, 32],
          ticks: [2, 4],
          more: {
            axisLabels: { x: "Workers", y: "Wage ($)" },
            functions: [
              {
                expr: "6 + 2*x",
                domain: [0, 12.6],
                label: "MFC",
                labelAt: 12.6,
                labelPosition: "w",
                color: 3,
              },
            ],
          },
        },
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "How many workers does the resort hire, and what wage does it pay?",
        points: [["Both numbers", "Earn the point for 8 workers and $14."]],
        answer:
          "MRP equals MFC at 8 workers. The supply curve shows that 8 people will work for $14.",
        review: ["5.4", "graph", "Two readings, two curves"],
      },
      {
        id: "b1",
        ask: "Why is the marginal factor cost above the wage?",
        points: [
          [
            "Reason",
            "Earn the point for stating that the resort must raise the wage of all its workers to attract one more.",
          ],
        ],
        answer:
          "To attract one more worker, the resort must offer a higher wage, and it must pay it to everyone.",
        review: ["5.4", "raise", "The hidden cost of one more"],
      },
      {
        id: "b2",
        ask: "Calculate the deadweight loss. Show your work.",
        points: [
          [
            "Deadweight loss",
            "Earn the point for $16, with the work shown: ½ × (12 − 8) × (22 − 14).",
          ],
        ],
        answer: "½ × (12 − 8) × (22 − 14) = ½ × 4 × 8 = $16.",
        review: ["5.4", "graph", "Two readings, two curves"],
      },
      {
        id: "c1",
        ask: "The government sets a minimum wage of $18. How many workers does the resort hire now? Explain.",
        points: [
          [
            "Number with a reason",
            "Earn the point for 12 workers, because its MFC is now $18 and MRP is $18 at 12 workers.",
          ],
        ],
        answer:
          "12 workers. One more worker now costs $18, so the resort hires until MRP is $18.",
        review: ["5.4", "floor", "A surprise about minimum wages"],
      },
      {
        id: "d1",
        ask: "In place of this, suppose that the resort were one of many employers and that the wage were $18 in equilibrium. What would a minimum wage of $22 do to the number of jobs? Explain.",
        points: [
          [
            "Competitive market",
            "Earn the point for it would fall, because firms hire fewer workers at a higher wage.",
          ],
        ],
        answer:
          "It would fall from 12 to 8. In a competitive labor market, a wage above equilibrium lowers the quantity of labor demanded.",
        review: ["2.8", "controls", "Ceilings and floors"],
      },
    ],
    alternate:
      "In (b) (i), an example with numbers earns the point: if the wage rises from $10 to $11 for the fifth worker, the other four get $4 more in total.",
    errors: [
      "Reading the wage, $22, at the crossing of MRP and MFC.",
      "Using the competitive number of workers in (a).",
      "Stating that a minimum wage always reduces jobs.",
    ],
  }),
];
