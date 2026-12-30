import { lesson as build, market, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "How trade, tariffs, and quotas affect domestic prices, quantities, and surplus.",
  minutes: 11,
  learningGoals: [
    "POL-1.B Define tariffs and quotas, and explain and calculate how trade policy affects a market.",
  ],
  bigIdea:
    "Free trade raises total surplus, but not everyone’s surplus. A tariff gives part of the gain back.",
  context: "The hat country has been closed. The rest of the world sells hats for $4.",
  sections: [
    section(
      "open",
      "The world price",
      [
        "A country that buys only from itself is in autarky. When it opens, a small country can buy or sell any amount at the world price. Here the world price, $4, is below the home price of $8, so the country imports.",
        market(
          "Open to trade at $4",
          "Demand and supply with a flat line at the world price of $4. Home sellers offer 2 hats, buyers want 10, and the gap of 8 is imported. Consumer surplus is the large triangle under demand and above $4.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            flat: [["World price", 4, { labelAt: 5.6, labelPosition: "s" }]],
            more: {
              regions: [
                { expr: "14 - x", base: "4", from: 0, to: 10, color: 1 },
                { expr: "4", base: "2 + x", from: 0, to: 2, color: 2 },
              ],
              points: [{ at: [3, 7.2], mark: false, label: "CS", position: "c" }],
              segments: [
                { from: [2, 0], to: [2, 4], dashed: true, color: 4 },
                { from: [10, 0], to: [10, 4], dashed: true, color: 4 },
              ],
            },
          },
        ),
        table(
          "Before and after",
          ["Measure", "Closed", "Open"],
          [
            ["Price", "$8", "$4"],
            ["Hats bought", "6", "10"],
            ["Hats made at home", "6", "2"],
            ["Imports", "0", "8"],
            ["Consumer surplus", "$18", "½ × 10 × 10 = $50"],
            ["Producer surplus", "$18", "½ × 2 × 2 = $2"],
            ["Total surplus", "$36", "$52"],
          ],
        ),
        "Buyers gain $32, and home hat makers lose $16. The country as a whole is $16 better off. This is why trade can be good for a country and still have angry opponents.",
      ],
      "Imports fill the gap at the world price.",
    ),
    section(
      "export",
      "When the world pays more",
      [
        "If the world price is above the home price, the story turns around. Sellers export, the home price rises to the world price, home buyers pay more, and home producers gain. Total surplus rises again.",
        sort(
          "Who gains when the country opens?",
          "Compare the world price with the home price.",
          ["Home buyers", "Home producers"],
          [
            [
              "Home price of rice $9, world price $6",
              0,
              "The country imports, and the price falls.",
            ],
            [
              "Home price of copper $3, world price $5",
              1,
              "The country exports, and the price rises.",
            ],
            [
              "The country starts to import shoes.",
              0,
              "Imports mean that the world price was lower.",
            ],
            [
              "The country starts to export wine.",
              1,
              "Exports mean that the world price was higher.",
            ],
          ],
        ),
      ],
      "Import: buyers gain. Export: sellers gain.",
    ),
    section(
      "tariff",
      "A tariff",
      [
        "A tariff is a tax on imports. With a tariff of $2, foreign hats cost $6. Home sellers can charge $6 as well. They make 4 hats, buyers want 8, and only 4 are imported.",
        market(
          "A tariff of $2",
          "Two flat lines at $4 and $6. With the tariff, home output rises from 2 to 4 and purchases fall from 10 to 8. The rectangle between the lines from 4 to 8 hats is tariff revenue. The triangles on either side of it are deadweight loss.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            flat: [
              ["World price", 4, { labelAt: 5.6, labelPosition: "s" }],
              ["With tariff", 6, { labelAt: 10.4, labelPosition: "n" }],
            ],
            more: {
              regions: [
                { expr: "6", base: "4", from: 4, to: 8, color: 4 },
                { expr: "2 + x", base: "4", from: 2, to: 4, color: 3 },
                { expr: "14 - x", base: "4", from: 8, to: 10, color: 3 },
              ],
              points: [{ at: [6, 5], mark: false, label: "Tax", position: "c" }],
            },
          },
        ),
        table(
          "Who gets what",
          ["Measure", "Free trade", "Tariff of $2", "Change"],
          [
            ["Consumer surplus", "$50", "½ × 8 × 8 = $32", "−$18"],
            ["Producer surplus", "$2", "½ × 4 × 4 = $8", "+$6"],
            ["Tariff revenue", "$0", "$2 × 4 = $8", "+$8"],
            ["Total", "$52", "$48", "−$4"],
          ],
        ),
        "The missing $4 is the deadweight loss, in two triangles of ½ × 2 × 2 = $2. The left one is waste in making hats at home that the world sells for less. The right one is hats that buyers wanted at $4 and gave up at $6.",
      ],
      "Buyers lose more than others gain.",
    ),
    section(
      "quota",
      "A quota",
      [
        "An import quota limits how many hats may come in. If the limit is 4 hats, the price rises until the gap between home demand and home supply is 4, and that happens at $6. Buyers lose just as much as with the tariff. But the government gets no revenue. Whoever is allowed to bring in the hats keeps the difference.",
      ],
      "Same price effect, no revenue.",
    ),
  ],
  terms: {
    Autarky: "The situation of a country that does not trade with others.",
    "World price": "The price at which a good is traded between countries.",
    Tariff: "A tax on imported goods.",
    "Import quota": "A limit on the quantity of a good that may be imported.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "How high is too high?",
      body: "A large enough tariff stops trade completely.",
      transferQuestion:
        "The world price of hats is $4, and the home equilibrium is $8. What would a tariff of $5 do?",
      feedback:
        "Foreign hats would cost $9, more than the home price of $8. Nobody would import any. The market would return to $8 and 6 hats, and the tariff would raise no revenue.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
