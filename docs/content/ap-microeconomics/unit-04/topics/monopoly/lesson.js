import {
  firm,
  graph,
  lesson as build,
  market,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "How a monopoly sets price and quantity, and why the outcome is inefficient.",
  minutes: 15,
  learningGoals: [
    "PRD-3.B Explain and calculate the price, output, profit, and deadweight loss of a monopoly.",
    "PRD-3.B Define a natural monopoly.",
  ],
  bigIdea:
    "A monopoly chooses its quantity where MR = MC and then reads its price off the demand curve.",
  context:
    "The theater’s falling marginal revenue is now the whole market’s problem, because there is only one theater.",
  sections: [
    section(
      "numbers",
      "Follow one monopolist",
      [
        "Bridgeport has one ferry company. Demand is P = 20 − Q. Each trip costs $4, and the boat costs $20 a day whether it runs or not.",
        table(
          "The ferry’s choices",
          ["Q", "P", "TR", "MR", "MC", "Profit"],
          [
            ["2", "$18", "$36", "$16", "$4", "$8"],
            ["4", "$16", "$64", "$12", "$4", "$28"],
            ["6", "$14", "$84", "$8", "$4", "$40"],
            ["8", "$12", "$96", "$4", "$4", "$44"],
            ["10", "$10", "$100", "$0", "$4", "$40"],
            ["12", "$8", "$96", "−$4", "$4", "$28"],
          ],
        ),
        "Profit is largest at 8 trips, where MR = MC = $4. The price is not $4. It is what people will pay for the eighth trip: $12. Notice that revenue peaks at 10, where MR is zero. The company does not want the most revenue. It wants the most profit.",
        [
          "A line that is twice as steep",
          "If demand is P = a − bQ, marginal revenue is MR = a − 2bQ. Here, MR = 20 − 2Q. It starts at the same place and falls twice as fast.",
        ],
      ],
      "MR = MC gives Q. Demand gives P.",
    ),
    section(
      "graph",
      "Draw it for points",
      [
        firm(
          "A monopoly with a profit",
          "Demand slopes down, and marginal revenue slopes down more steeply below it. MR crosses MC at quantity Qm. The price Pm is read above, on demand. ATC at Qm is lower than Pm, and the rectangle between them is shaded.",
          {
            demand: [10, 0.75],
            fixed: 7,
            names: { quantity: "Qm", price: "Pm", cost: "Cm" },
            shade: "profit",
          },
        ),
        order(
          "Draw a monopoly in this order",
          "The sequence keeps you from reading the price in the wrong place.",
          [
            "Draw demand, and draw MR below it from the same starting point.",
            "Draw MC rising through MR.",
            "Drop a line from MR = MC to the quantity axis: Qm.",
            "Go up from Qm to demand, and then left to the price axis: Pm.",
            "Draw ATC with its lowest point on MC, and shade from ATC to Pm.",
          ],
          "The price comes from demand, never from the crossing of MR and MC.",
        ),
      ],
      "Down for quantity, up for price.",
    ),
    section(
      "loss",
      "What the town loses",
      [
        "If ferries were competitive, the price would fall to the marginal cost, $4, and 16 trips would run. The monopoly runs 8. The other 8 trips were worth more than $4 to someone.",
        market(
          "The cost of one seller",
          "Demand falls from $20. Marginal cost is flat at $4. Marginal revenue falls from $20 to $4 at 8 trips. The price is $12. The triangle above the price is CS, and the triangle between demand and marginal cost from 8 to 16 trips is DWL.",
          {
            demand: [20, 1],
            supply: [4, 0],
            names: { S: "MC" },
            window: [22, 22],
            ticks: [4, 4],
            q: 8,
            buyers: 12,
            sellers: 4,
            shade: ["CS", "DWL"],
            more: {
              functions: [
                {
                  expr: "20 - 2*x",
                  domain: [0, 10],
                  label: "MR",
                  labelAt: 9.4,
                  labelPosition: "ne",
                  color: 3,
                },
              ],
              segments: [
                { from: [8, 0], to: [8, 12], dashed: true, color: 4 },
                { from: [0, 12], to: [8, 12], dashed: true, color: 4 },
              ],
            },
          },
        ),
        table(
          "Monopoly and competition",
          ["Measure", "Competition", "Monopoly"],
          [
            ["Price", "$4", "$12"],
            ["Trips", "16", "8"],
            ["Consumer surplus", "½ × 16 × 16 = $128", "½ × 8 × 8 = $32"],
            ["Gain to the seller above MC", "$0", "8 × 8 = $64"],
            ["Deadweight loss", "$0", "½ × 8 × 8 = $32"],
          ],
        ),
        "Of the $96 that riders lose, $64 goes to the company, and $32 goes to nobody.",
      ],
      "Too few units, at too high a price.",
    ),
    section(
      "elastic",
      "It never sells where demand is inelastic",
      [
        "On the lower half of the demand curve, a higher price would raise revenue and cut costs at the same time. So a monopoly always moves up out of that part. It produces where demand is elastic and MR is positive.",
        sort(
          "True of a monopoly?",
          "Check each claim against the graph.",
          ["True", "False"],
          [
            [
              "It can charge any price and sell any amount.",
              1,
              "Demand limits it. A higher price means fewer sales.",
            ],
            [
              "Its price is above its marginal cost.",
              0,
              "It reads P on demand, above the crossing of MR and MC.",
            ],
            [
              "It always makes an economic profit.",
              1,
              "If ATC lies above demand, even a monopoly loses money.",
            ],
            ["It can keep a profit in the long run.", 0, "Barriers keep new firms out."],
          ],
        ),
      ],
      "Only the elastic part.",
    ),
    section(
      "natural",
      "When one firm is cheapest",
      [
        "Water pipes cost a fortune to lay, and one more home costs almost nothing. If average total cost is still falling when it meets demand, one firm can serve everyone at a lower cost than two could. This is a natural monopoly.",
        graph(
          "A natural monopoly",
          "Average total cost falls over the whole range. Marginal cost is flat at $2. Demand falls from $12 to zero at 12 units. Marginal revenue falls from $12 to zero at 6 units.",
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
                expr: "12 - 2*x",
                domain: [0, 6],
                label: "MR",
                labelAt: 5.2,
                labelPosition: "sw",
                color: 3,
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
            points: [
              { at: [5, 7], label: "Monopoly", position: "ne" },
              { at: [8, 4], label: "P = ATC", position: "ne" },
              { at: [10, 2], label: "P = MC", position: "ne" },
            ],
            interactive: false,
          },
        ),
        "Left alone, it sells 5 units at $7. At the efficient quantity, 10, the price would be $2, which is below its average cost. It would lose money. Topic 6.4 comes back to this problem.",
      ],
      "ATC still falling at demand.",
    ),
  ],
  terms: {
    Monopoly: "A market with one seller of a good that has no close substitutes.",
    "Price maker":
      "A firm that can choose its price, because its demand curve slopes down.",
    "Natural monopoly":
      "A market in which one firm has economies of scale over the whole range of demand.",
    "Marginal revenue of a monopoly":
      "The change in revenue from one more unit. It is below the price, because the price falls for all units.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "A new cost",
      body: "Work through the ferry once more with a different number.",
      transferQuestion:
        "Fuel gets more expensive, and each trip now costs $8. Find the new quantity and price.",
      feedback:
        "MR = MC: 20 − 2Q = 8, so Q = 6. The price is 20 − 6 = $14. The cost rose by $4, and the price by only $2.",
    },
  ],
  sourceIds: ["khan", "fiveable-4", "albert-4"],
});
