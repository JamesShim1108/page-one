import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "How changes in supply and demand affect equilibrium price, quantity, and surplus.",
  minutes: 11,
  learningGoals: [
    "MKT-4.B Explain and calculate how changes in market conditions affect price, quantity, and surplus.",
  ],
  bigIdea:
    "Find the curve that moves, move it, and read the new price, quantity, and surplus.",
  context: "Markets do not sit still. This is the most common graph on the exam.",
  sections: [
    section(
      "gap",
      "Out of balance",
      [
        "Suppose that hats sell for $10 for a while. Buyers want 4, and sellers bring 8. The extra 4 hats are a surplus, and sellers cut the price to get rid of them. If hats sell for $5, buyers want 9, and sellers bring 3. The shortage is 6 hats, and the price climbs.",
        table(
          "Two kinds of gap at a price that is not $8",
          ["Price", "Quantity demanded", "Quantity supplied", "Gap", "Price then"],
          [
            ["$10", "4", "8", "Surplus of 4", "Falls"],
            ["$5", "9", "3", "Shortage of 6", "Rises"],
          ],
        ),
        [
          "Two meanings of surplus",
          "A surplus of hats is a pile of unsold hats. Consumer surplus is a gain in dollars. The exam uses both, sometimes in one question.",
        ],
      ],
      "Too high: surplus. Too low: shortage.",
    ),
    section(
      "steps",
      "Three steps for every story",
      [
        order(
          "A frost destroys part of the orange crop",
          "What happens in the market for oranges?",
          [
            "Ask who is affected first: the growers.",
            "Supply shifts left, because less can be offered at each price.",
            "At the old price, there is now a shortage.",
            "The price rises, and buyers move up along demand.",
            "The new equilibrium has a higher price and a smaller quantity.",
          ],
          "Demand never shifted. Buyers only moved along it.",
        ),
        sort(
          "What happens to the price and the quantity?",
          "One curve shifts in each story.",
          [
            "Price up, quantity up",
            "Price up, quantity down",
            "Price down, quantity up",
            "Price down, quantity down",
          ],
          [
            [
              "A film makes chess popular. Look at chess sets.",
              0,
              "Demand shifts right.",
            ],
            ["Leather gets more expensive. Look at boots.", 1, "Supply shifts left."],
            [
              "Robots halve the cost of making lamps. Look at lamps.",
              2,
              "Supply shifts right.",
            ],
            [
              "Buses become free. Look at taxi rides.",
              3,
              "Demand shifts left, because a substitute is cheaper.",
            ],
          ],
        ),
      ],
      "Which curve, which way, then read.",
    ),
    section(
      "size",
      "How much does it move?",
      [
        "The same shift can do very different things. If a frost hits a good with inelastic demand, buyers will not give it up, so the price jumps and the quantity hardly falls. If demand is elastic, buyers leave, so the quantity falls and the price hardly moves.",
        sketch(
          "One shift, two demand curves",
          "A supply curve shifts left. With a steep demand line, the price rises a lot. With a flat demand line, the price does not change and the quantity falls a lot.",
          ["Quantity", "Price"],
          [
            ["S₁", "up", 0, 2],
            ["S₂", "up", 3, { color: 2, dashed: true }],
            ["Inelastic D", "vertical", 5, { color: 1, position: "w" }],
            ["Elastic D", "flat", 5, { color: 3 }],
          ],
          [
            ["S₁", "Elastic D", "", "Q₁", "P₁"],
            ["S₂", "Elastic D", "", "Q₂"],
            ["Inelastic D", "S₂", "", "", "P₂"],
          ],
        ),
      ],
      "Inelastic: price moves. Elastic: quantity moves.",
    ),
    section(
      "both",
      "Two shifts at once",
      [
        "If demand and supply both increase, the quantity must rise. The price is indeterminate, because the two shifts push it in opposite directions. The rule for any pair: one of price and quantity is certain, and the other depends on which shift is larger.",
        "Surplus changes too. A larger supply lowers the price for buyers who were already there and brings in new ones, so consumer surplus rises for sure. To find the change in dollars, work out the triangle before and after, and subtract.",
      ],
      "One certain, one indeterminate.",
    ),
  ],
  terms: {
    Shortage:
      "The amount by which quantity demanded exceeds quantity supplied at a price below equilibrium.",
    "Surplus of a good":
      "The amount by which quantity supplied exceeds quantity demanded at a price above equilibrium.",
    Indeterminate: "Impossible to know without the sizes of the shifts.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the curve and the direction",
      body: "“The market adjusts” earns nothing. “Supply shifts left, so the price rises and the quantity falls” does.",
      transferQuestion:
        "Coffee beans become more expensive. What happens to consumer surplus in the market for coffee drinks, and why?",
      feedback:
        "Supply shifts left, the price rises, and fewer drinks are sold. Consumer surplus falls, because the buyers who stay pay more and some buyers leave.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
