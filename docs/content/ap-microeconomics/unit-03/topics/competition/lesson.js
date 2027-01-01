import { firm, lesson as build, order, section, sketch, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary:
    "How perfectly competitive firms and markets behave in the short run and the long run.",
  minutes: 14,
  learningGoals: [
    "PRD-3.A Define the characteristics of perfect competition, explain how firms and the market reach equilibrium, and calculate profit or loss.",
  ],
  bigIdea:
    "Profit brings firms in, losses push them out, and in the long run the price settles at the lowest average total cost.",
  context: "Everything in this unit meets here, on two graphs drawn side by side.",
  sections: [
    section(
      "traits",
      "Too small to matter",
      [
        "Perfect competition has many small buyers and sellers, identical products, free entry and exit, and no firm with market power. One wheat farm can sell all of its crop at the market price and nothing at a cent more. It is a price taker.",
        "So the farm’s demand curve is a flat line at the market price. Every bushel brings in the same amount, and therefore price = marginal revenue = average revenue = demand. The market’s demand curve still slopes down.",
      ],
      "Price takers: P = MR.",
    ),
    section(
      "side",
      "Two graphs, one price",
      [
        sketch(
          "The market",
          "Demand slopes down and supply slopes up. They cross at price P and quantity Q.",
          ["Quantity (millions)", "Price"],
          [
            ["D", "down", 10],
            ["S", "up", 0, 2],
          ],
          [["D", "S", "", "Q", "P"]],
        ),
        firm(
          "One firm, with a profit",
          "A flat line at the market price, P. It meets MC at quantity q. ATC at that quantity is lower than P, and the rectangle between them is shaded as profit.",
          {
            price: 7.2,
            names: { quantity: "q", price: "P", line: "P = MR" },
            shade: "profit",
          },
        ),
        "Always work in this order. Take the price from the market. Carry it to the firm as a flat line. Find q where MR = MC. Go up or down to ATC at q. The rectangle between P and ATC, with a width of q, is the profit.",
        order(
          "Find the profit",
          "The market price is $12. At q = 50, MC = $12, ATC = $9, and AVC = $7.",
          [
            "Check that MR = MC: 12 = 12, so q = 50.",
            "Check that P is at least AVC: 12 is more than 7, so produce.",
            "Profit per unit: 12 − 9 = $3.",
            "Multiply by the quantity: 3 × 50 = $150.",
          ],
          "Use ATC for the profit and AVC only for the shutdown decision.",
        ),
      ],
      "Market sets P. Firm chooses q.",
    ),
    section(
      "long",
      "The long run pulls to zero",
      [
        "Profit attracts new farms. Market supply shifts right, the price falls, and each farm’s profit shrinks. It stops when economic profit is zero. Losses do the opposite: farms leave, supply shifts left, and the price climbs back.",
        firm(
          "One firm in the long run",
          "The flat price line just touches the lowest point of ATC, where MC crosses it. There is no space for a profit.",
          { price: "break-even", names: { quantity: "q", price: "P", line: "P = MR" } },
        ),
        order(
          "Demand for wheat rises",
          "The market was in long-run equilibrium. Follow it to the next one.",
          [
            "Demand shifts right, and the price rises.",
            "Each farm moves up along its MC and produces more.",
            "The price is above ATC, so farms earn a profit.",
            "New farms enter, and market supply shifts right.",
            "The price falls until economic profit is zero again.",
          ],
          "If input prices do not change, the price ends exactly where it began.",
        ),
        table(
          "Where does the price end?",
          ["Industry", "As firms enter, input prices", "Long-run supply curve"],
          [
            ["Constant-cost", "Stay the same", "Flat"],
            ["Increasing-cost", "Rise", "Slopes up"],
            ["Decreasing-cost", "Fall", "Slopes down"],
          ],
        ),
      ],
      "Entry and exit end at P = lowest ATC.",
    ),
    section(
      "efficient",
      "Two kinds of efficient",
      [
        "In long-run equilibrium, P = MC. The last bushel is worth to its buyer exactly what it cost to grow, so nothing would be gained by growing more or less. That is allocative efficiency. And P = the lowest ATC, so nobody can make it more cheaply. That is productive efficiency.",
        [
          "Say which one",
          "P = MC is allocative. P = minimum ATC is productive. Remember that Unit 4’s firms will miss both.",
        ],
      ],
      "P = MC, and P = minimum ATC.",
    ),
  ],
  terms: {
    "Perfect competition":
      "A market with many small firms, identical products, free entry and exit, and no market power.",
    "Price taker": "A firm that must accept the market price.",
    "Productive efficiency (firm)":
      "Producing at the lowest possible average total cost.",
    "Long-run equilibrium":
      "The situation in which price equals marginal cost and the lowest average total cost, so that economic profit is zero.",
    "Constant-cost industry":
      "An industry in which entry does not change the prices of inputs, so its long-run supply curve is flat.",
  },
  connections: [
    {
      type: "Draw it",
      title: "Now with a loss",
      body: "Close the lesson, and draw the two graphs for a market in which firms lose money but keep producing.",
      transferQuestion:
        "Where should the price line be, compared with the lowest points of ATC and AVC? What happens in the long run?",
      feedback:
        "Below the lowest ATC and above the lowest AVC. In the long run, some firms exit, market supply shifts left, and the price rises to the lowest ATC.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
