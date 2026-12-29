import { graph, lesson as build, market, section, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "You would have paid $11, and you paid $8. That $3 is real, and it can be measured.",
  minutes: 12,
  learningGoals: [
    "MKT-4.A Define equilibrium, consumer surplus, and producer surplus, and calculate them from a graph or a table.",
  ],
  bigIdea:
    "A competitive market with no market failures settles where total surplus is as large as it can be.",
  context:
    "Put marginal benefit and marginal cost on one graph, and it shows not only a price but also who gains.",
  sections: [
    section(
      "find",
      "Find the balance",
      [
        market(
          "The market for hats",
          "A demand line falls from $14 to $4 at 10 hats, and a supply line rises from $2. They cross at 6 hats and $8.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            more: {
              points: [{ at: [6, 8], label: "E", position: "n" }],
              segments: [
                { from: [0, 8], to: [6, 8], dashed: true, color: 4 },
                { from: [6, 0], to: [6, 8], dashed: true, color: 4 },
              ],
            },
          },
        ),
        "At $8, buyers want 6 hats, and sellers offer 6. Nobody who will pay the price leaves without a hat, and no hat stays on the shelf. The market clears. That is equilibrium.",
      ],
      "Quantity demanded equals quantity supplied.",
    ),
    section(
      "surplus",
      "Who gains, and how much",
      [
        "The first buyer would have paid almost $14 and pays $8. The gap is her consumer surplus. The first seller would have accepted a little more than $2 and gets $8. That gap is his producer surplus. Add the gaps for every hat, and you get two triangles.",
        market(
          "Consumer and producer surplus",
          "The same market. The triangle between demand and the price of $8 is labeled CS. The triangle between the price and supply is labeled PS.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            shade: ["CS", "PS"],
          },
        ),
        table(
          "Area = ½ × base × height",
          ["Surplus", "Base", "Height", "Area"],
          [
            ["Consumer", "6 hats", "14 − 8 = $6", "½ × 6 × 6 = $18"],
            ["Producer", "6 hats", "8 − 2 = $6", "½ × 6 × 6 = $18"],
            ["Total", "—", "—", "$36"],
          ],
        ),
        [
          "Above or below the price",
          "Consumer surplus is below demand and above the price. Producer surplus is above supply and below the price.",
        ],
      ],
      "Triangles between the curve and the price.",
    ),
    section(
      "best",
      "Why the crossing is best",
      [
        "Slide the quantity. For every hat before the sixth, some buyer values it more than it costs, so making it adds to total surplus. For every hat after the sixth, the cost is higher than the value.",
        graph(
          "Total surplus at each quantity",
          "Demand and supply cross at 6 hats. A slider sets the quantity, and the area between the curves up to this quantity is filled. The area is 36 at 6 hats.",
          [0, 12],
          [0, 16],
          {
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "Hats", y: "Price ($)" },
            sliders: [
              { name: "q", label: "Hats made", min: 1, max: 6, step: 1, value: 3 },
            ],
            functions: [
              { expr: "14 - x", domain: [0, 11], label: "D", labelPosition: "ne" },
              {
                expr: "2 + x",
                domain: [0, 11],
                label: "S",
                labelPosition: "nw",
                color: 2,
              },
            ],
            regions: [{ expr: "14 - x", base: "2 + x", from: 0, to: "q", color: 1 }],
            points: [{ at: ["q", 0], label: "Surplus ${12*q - q^2}", position: "ne" }],
            height: 320,
          },
        ),
        "A quantity is allocatively efficient when the last unit’s marginal benefit equals its marginal cost. A competitive market finds it without anyone in charge, as long as there is no market failure. Unit 6 is about the cases where there is.",
      ],
      "Total surplus peaks at equilibrium.",
    ),
  ],
  terms: {
    "Market equilibrium":
      "The price and quantity at which quantity demanded equals quantity supplied.",
    "Consumer surplus":
      "The difference between what buyers are willing to pay and what they pay.",
    "Producer surplus":
      "The difference between what sellers receive and the lowest amount that they would accept.",
    "Total surplus":
      "Consumer surplus plus producer surplus. It is also called economic surplus.",
    "Allocative efficiency":
      "Producing the quantity at which marginal benefit equals marginal cost, so that total surplus is at its maximum.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "Surplus from a list",
      body: "Without a graph, add the gaps one buyer at a time.",
      transferQuestion:
        "Four buyers would pay $12, $9, $7, and $4 for a cap that costs $6. What is their consumer surplus?",
      feedback:
        "Three of them buy. The surplus is (12 − 6) + (9 − 6) + (7 − 6) = 6 + 3 + 1 = $10. The fourth buyer adds nothing.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
