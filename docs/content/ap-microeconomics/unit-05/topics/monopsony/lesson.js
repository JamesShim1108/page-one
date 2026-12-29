import { lesson as build, market, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "One mine, one town, and one payday. What happens to the wage when there is only one employer?",
  minutes: 12,
  learningGoals: [
    "PRD-4.D Define a monopsonistic market, and explain and calculate how many workers a monopsony hires and what it pays them.",
  ],
  bigIdea:
    "To hire one more worker, a monopsony must raise everyone’s pay, so it hires fewer people and pays them less than a competitive market would.",
  context: "A monopoly is the only seller. Now meet the only buyer.",
  sections: [
    section(
      "raise",
      "The hidden cost of one more",
      [
        "Coaldale has one employer, a mine. To attract more people, it has to offer more, and it has to pay the new wage to everyone.",
        table(
          "Hiring in Coaldale",
          ["Workers", "Hourly wage", "Total labor cost", "Marginal factor cost"],
          [
            ["1", "$10", "$10", "$10"],
            ["2", "$12", "$24", "$14"],
            ["3", "$14", "$42", "$18"],
            ["4", "$16", "$64", "$22"],
            ["5", "$18", "$90", "$26"],
          ],
        ),
        "The fourth worker earns $16 an hour. But the first three each get a raise of $2, and that adds $6. So the fourth worker costs the mine 16 + 6 = $22. For a monopsony, marginal factor cost, MFC, is above the wage.",
      ],
      "The new wage plus everyone’s raise.",
    ),
    section(
      "graph",
      "Two readings, two curves",
      [
        market(
          "A monopsony",
          "MRP falls from $22. Labor supply rises from $4, and MFC rises from $4 twice as fast. MFC crosses MRP at 6 workers and $16. The wage on the supply curve at 6 workers is $10. The triangle between MRP and supply from 6 to 9 workers is deadweight loss.",
          {
            demand: [22, 1],
            supply: [4, 1],
            names: { D: "MRP" },
            window: [14, 24],
            ticks: [2, 4],
            q: 6,
            buyers: 16,
            sellers: 10,
            more: {
              axisLabels: { x: "Workers", y: "Wage ($)" },
              functions: [
                {
                  expr: "4 + 2*x",
                  domain: [0, 9.6],
                  label: "MFC",
                  labelAt: 9.6,
                  labelPosition: "w",
                  color: 3,
                },
              ],
              regions: [{ expr: "22 - x", base: "4 + x", from: 6, to: 9, color: 3 }],
              segments: [
                { from: [6, 0], to: [6, 16], dashed: true, color: 4 },
                { from: [0, 10], to: [6, 10], dashed: true, color: 4 },
              ],
              points: [
                { at: [6, 16] },
                { at: [8.5, 16.4], mark: false, label: "hire here", position: "c" },
                { at: [6, 10], label: "pay here", position: "se" },
                { at: [7, 13], mark: false, label: "DWL", position: "c" },
              ],
            },
          },
        ),
        order(
          "Read a monopsony graph",
          "The order is the same as for a monopoly, but the last step goes down.",
          [
            "Find where MRP crosses MFC.",
            "Drop a line to the horizontal axis: 6 workers.",
            "From 6 workers, go to the supply curve.",
            "Go left to the vertical axis: a wage of $10.",
          ],
          "The mine would be willing to pay $16, but it does not have to.",
        ),
        table(
          "Monopsony and competition",
          ["Measure", "Competition", "Monopsony"],
          [
            ["Workers", "9", "6"],
            ["Wage", "$13", "$10"],
            ["Deadweight loss", "$0", "½ × 3 × 6 = $9"],
          ],
        ),
      ],
      "Hire at MRP = MFC. Pay on supply.",
    ),
    section(
      "floor",
      "A surprise about minimum wages",
      [
        "In a competitive labor market, a minimum wage above equilibrium cuts jobs. In a monopsony, it can do the opposite. Suppose that the law sets a wage of $13. The mine can no longer save money by hiring few people, because everyone gets $13 in any case. So its MFC is flat at $13. It hires until MRP is $13, and that is 9 workers. The wage and the number of jobs both rise.",
        sort(
          "Jobs after a minimum wage",
          "Start from the Coaldale graph.",
          ["More jobs than before", "Fewer jobs than before", "No change"],
          [
            [
              "A minimum of $12",
              0,
              "Eight people want to work, and MRP at 8 is $14, so all 8 are hired.",
            ],
            ["A minimum of $13", 0, "This gives 9 jobs, the competitive number."],
            ["A minimum of $8", 2, "The mine already pays $10."],
            ["A minimum of $18", 1, "MRP is $18 at 4 workers, so the mine hires only 4."],
          ],
        ),
        "A minimum wage helps with jobs only up to a point. Above $16, the mine hires fewer than 6.",
      ],
      "It can raise pay and jobs together.",
    ),
  ],
  terms: {
    Monopsony: "A market with only one buyer, such as a town with one employer.",
    "Marginal factor cost (MFC)":
      "The additional cost of one more worker. In a monopsony, it is the new wage plus the raise for everyone else.",
  },
  connections: [
    {
      type: "Draw it",
      title: "Mirror images",
      body: "Put a monopoly graph and a monopsony graph next to each other.",
      transferQuestion:
        "Complete this sentence twice: “A ___ has a marginal curve that lies ___ the curve that sets its price.”",
      feedback:
        "A monopoly has a marginal revenue curve that lies below demand, which sets its price. A monopsony has a marginal factor cost curve that lies above supply, which sets its wage.",
    },
  ],
  sourceIds: ["khan", "fiveable-5", "albert-5"],
});
