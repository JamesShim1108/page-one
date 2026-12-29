import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary:
    "A restaurant that loses money every night may still be right to open tonight.",
  minutes: 11,
  learningGoals: [
    "PRD-2.A Explain when a firm should produce in the short run, and when it should enter or leave a market in the long run.",
  ],
  bigIdea:
    "In the short run, compare price with average variable cost. In the long run, compare it with average total cost.",
  context: "MR = MC finds the best quantity. But is the best quantity better than zero?",
  sections: [
    section(
      "tonight",
      "Open tonight?",
      [
        "The bakery pays $40 of rent whether it bakes or not. If it closes for the day, it loses $40. So the question is not “Do we make a profit?” It is “Do we lose less than $40?”",
        table(
          "Three different prices",
          ["Price", "Best Q", "Revenue", "Variable cost", "Profit", "Decision"],
          [
            ["$31", "5", "$155", "$95", "$20", "Bake"],
            ["$20", "4", "$80", "$64", "−$24", "Bake at a loss"],
            ["$14", "3", "$42", "$44", "−$42", "Shut down"],
          ],
        ),
        "At $20, sales cover the flour and the wages and leave $16 for the rent. At $14, sales do not even cover the flour and the wages, so each hour of baking makes things worse.",
        [
          "The shutdown rule",
          "Produce if total revenue is at least total variable cost. Per unit, that is: produce if price is at least AVC. Leave fixed costs out of it, because you pay them either way.",
        ],
      ],
      "Price at least AVC: open.",
    ),
    section(
      "graph",
      "On the graph",
      [
        graph(
          "Slide the price",
          "Cost curves MC, ATC, and AVC with a flat price line. A slider sets the price from 2.8 to 9. The point where the price meets MC gives the quantity, and a shaded rectangle between the price and ATC shows the profit or loss.",
          [0, 10],
          [0, 10],
          {
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "Quantity", y: "Price, cost" },
            sliders: [
              { name: "p", label: "Price", min: 2.8, max: 9, step: 0.1, value: 4 },
            ],
            functions: [
              {
                expr: "(x-3)^2/4 + 2.2",
                domain: [0.4, 8.5],
                label: "MC",
                labelAt: 8,
                labelPosition: "nw",
              },
              {
                expr: "((x-3)^3 + 27)/(12*x) + 2.2 + 14/x",
                domain: [2.5, 9.6],
                label: "ATC",
                labelAt: 3.2,
                labelPosition: "ne",
                color: 3,
              },
              {
                expr: "((x-3)^3 + 27)/(12*x) + 2.2",
                domain: [0.5, 9.6],
                label: "AVC",
                labelAt: 9.2,
                labelPosition: "s",
                color: 4,
              },
              {
                expr: "p + 0x",
                domain: [0, 9.6],
                label: "P = MR",
                labelAt: 0.6,
                labelPosition: "ne",
                color: 2,
              },
            ],
            regions: [
              {
                expr: "p",
                base: "((2*sqrt(p - 2.2))^3 + 27)/(12*(3 + 2*sqrt(p - 2.2))) + 2.2 + 14/(3 + 2*sqrt(p - 2.2))",
                from: 0,
                to: "3 + 2*sqrt(p - 2.2)",
                color: 1,
              },
            ],
            points: [{ at: ["3 + 2*sqrt(p - 2.2)", "p"] }],
            height: 340,
          },
        ),
        table(
          "Three zones",
          ["The price is", "The firm", "Because"],
          [
            [
              "Above the lowest ATC",
              "Makes a profit",
              "Price is more than the average cost",
            ],
            [
              "Between the lowest AVC and the lowest ATC",
              "Loses money and stays open",
              "It covers some of the fixed cost",
            ],
            [
              "Below the lowest AVC",
              "Shuts down",
              "It cannot cover even the variable cost",
            ],
          ],
        ),
        "In a competitive market, the part of the MC curve above AVC tells how much the firm offers at each price. So it is the firm’s short-run supply curve.",
      ],
      "MC above AVC is the supply curve.",
    ),
    section(
      "exit",
      "Leaving for good",
      [
        "Shutting down is for the short run. The rent is still due. Exit is for the long run, when the lease ends and all costs can be avoided. Then losing even a little money is a reason to go. Firms exit if the price is below ATC. They enter if the price is above it.",
        sort(
          "Produce, shut down, or exit?",
          "The lowest AVC is $6, and the lowest ATC is $9.",
          ["Keep producing", "Shut down for now", "Exit"],
          [
            ["Short run, price $7", 0, "$7 covers the AVC and a part of the fixed cost."],
            ["Short run, price $5", 1, "$5 does not cover the AVC."],
            ["Long run, price $7", 2, "In the long run, the price must cover ATC."],
            [
              "Long run, price $9",
              0,
              "Economic profit is zero, which is as good as anything else.",
            ],
          ],
        ),
      ],
      "Long run: compare with ATC.",
    ),
  ],
  terms: {
    "Shutdown rule":
      "In the short run, stop producing if price is below average variable cost at every output.",
    Exit: "To leave a market for good in the long run, because the firm expects economic losses.",
    Entry: "To join a market in the long run, because of positive economic profit.",
    "Short-run supply curve of a firm":
      "The part of a competitive firm’s marginal cost curve that lies above average variable cost.",
  },
  connections: [
    {
      type: "In the world",
      title: "An empty hotel in January",
      body: "Beach hotels sell rooms in winter for less than the average cost of a room.",
      transferQuestion:
        "Why might a hotel rent a room for $50 when its average total cost is $120?",
      feedback:
        "The building is paid for either way. If cleaning and heating the room cost $30, each guest leaves $20 toward the fixed cost. An empty room leaves nothing.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
