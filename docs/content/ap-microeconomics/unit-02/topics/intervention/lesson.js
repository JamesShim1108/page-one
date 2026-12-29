import { lesson as build, market, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "Governments can hold a price down, prop it up, or put a wedge into it. Someone always pays.",
  minutes: 15,
  learningGoals: [
    "POL-1.A Define price controls, quantity controls, taxes, and subsidies, and explain and calculate their effects.",
  ],
  bigIdea:
    "In a market that is already efficient, any policy that changes the quantity creates deadweight loss.",
  context:
    "The hat market settled at 6 hats and $8. Now a government steps in. Every number in this lesson comes from that same market.",
  sections: [
    section(
      "controls",
      "Ceilings and floors",
      [
        "A price ceiling is a legal maximum. To have any effect, it must be below equilibrium. A price floor is a legal minimum, and it matters only above equilibrium. A control that changes nothing is called nonbinding.",
        market(
          "A price ceiling of $5",
          "The hat market with a price line at $5. Three hats are sold. Consumer surplus is the area between demand and $5 up to 3 hats, producer surplus is a small triangle below, and deadweight loss is the triangle between the curves from 3 to 6 hats.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            q: 3,
            buyers: 5,
            sellers: 5,
            shade: ["CS", "PS", "DWL"],
            flat: [["Ceiling", 5]],
          },
        ),
        table(
          "What the ceiling does",
          ["Measure", "At $8", "At a ceiling of $5"],
          [
            ["Hats sold", "6", "3 (sellers offer no more)"],
            ["Shortage", "0", "9 − 3 = 6"],
            ["Consumer surplus", "$18", "$22.50"],
            ["Producer surplus", "$18", "$4.50"],
            ["Total surplus", "$36", "$27"],
            ["Deadweight loss", "$0", "½ × 3 × (11 − 5) = $9"],
          ],
        ),
        "Some buyers win: they pay $3 less. Others would gladly pay $10 and find nothing. A floor works the other way. At $11, buyers take only 3 hats, 9 are offered, and there is a surplus of 6.",
        [
          "The short side decides",
          "At any controlled price, the quantity traded is the smaller of quantity demanded and quantity supplied.",
        ],
      ],
      "Ceilings bind below, and floors bind above.",
    ),
    section(
      "tax",
      "A tax is a wedge",
      [
        "The government charges sellers $4 for every hat. Each hat now costs $4 more to sell, so supply shifts up by $4. The new crossing is at 4 hats. Buyers pay $10. Sellers get $10, hand over $4, and keep $6.",
        market(
          "A tax of $4 per hat",
          "Demand and supply with a dashed curve S plus tax $4 above supply. Four hats are sold. Buyers pay $10, and sellers keep $6. The rectangle between is tax revenue, and the small triangle is deadweight loss.",
          {
            demand: [14, 1],
            supply: [2, 1],
            window: [12, 16],
            ticks: [2, 2],
            q: 4,
            buyers: 10,
            sellers: 6,
            shade: ["CS", "Tax", "PS", "DWL"],
            more: {
              functions: [
                {
                  expr: "6 + x",
                  domain: [0, 9.6],
                  label: "S + tax",
                  labelPosition: "nw",
                  dashed: true,
                  color: 2,
                },
              ],
            },
          },
        ),
        table(
          "Count every dollar",
          ["Measure", "Before", "With the tax"],
          [
            ["Consumer surplus", "$18", "½ × 4 × 4 = $8"],
            ["Producer surplus", "$18", "½ × 4 × 4 = $8"],
            ["Tax revenue", "$0", "$4 × 4 = $16"],
            ["Deadweight loss", "$0", "½ × (6 − 4) × 4 = $4"],
          ],
        ),
        "Tax revenue is not a loss. It moves from buyers and sellers to the government. The deadweight loss is different: it belongs to 2 hats that were worth more than they cost and are no longer made. Nobody gets that money.",
      ],
      "Revenue moves. Deadweight loss vanishes.",
    ),
    section(
      "burden",
      "Who really pays",
      [
        "The law said that sellers must pay. But the price rose from $8 to $10, so buyers carry $2 of the $4, and sellers carry the other $2. If the law had charged buyers, the result would be the same.",
        "The split depends on elasticity. The side that is less elastic cannot leave, so it carries more of the tax. A tax on insulin falls on patients. A tax on one stall’s apples falls on the stall.",
        sort(
          "Who carries more of the tax?",
          "Compare the elasticities of the two sides.",
          ["Buyers", "Sellers"],
          [
            ["Demand is 0.2, and supply is 1.5.", 0, "Buyers are less elastic."],
            ["Demand is 2.4, and supply is 0.3.", 1, "Sellers are less elastic."],
            ["Beach land, whose amount is fixed", 1, "Supply is perfectly inelastic."],
            ["A medicine with no substitute", 0, "Patients cannot walk away."],
          ],
        ),
      ],
      "The less elastic side pays more.",
    ),
    section(
      "subsidy",
      "A subsidy is a wedge too",
      [
        "Now the government pays sellers $4 for every hat. Supply shifts down, and 8 hats are sold. Buyers pay $6, and sellers collect $6 + $4 = $10. The program costs $4 × 8 = $32.",
        "Buyers and sellers gain, but by less than $32. The seventh and eighth hats cost more to make than anyone would pay for them. The deadweight loss is ½ × 2 × 4 = $4. Too many can be as wasteful as too few.",
        [
          "Quantity controls",
          "A government can also limit the quantity directly, for example with a fixed number of taxi licenses. At 4 hats, the price would rise to $10, just as with the tax, but no revenue would come in unless the government sold the licenses.",
        ],
      ],
      "Too much is also a loss.",
    ),
  ],
  terms: {
    "Price ceiling":
      "A legal maximum price. It is binding only below the equilibrium price.",
    "Price floor":
      "A legal minimum price. It is binding only above the equilibrium price.",
    "Deadweight loss":
      "The total surplus that is lost when the quantity is not the efficient one.",
    "Excise tax": "A tax on each unit of a good that is sold.",
    "Tax incidence":
      "The way in which the burden of a tax is divided between buyers and sellers.",
    Quota: "A limit on the quantity that may be sold or imported.",
  },
  connections: [
    {
      type: "Draw it",
      title: "Same tax, new curves",
      body: "Taxes raise more money and waste less when people cannot change what they do.",
      transferQuestion:
        "A city wants revenue with little deadweight loss. Should it tax a good with elastic demand or one with inelastic demand? Is there a problem with your answer?",
      feedback:
        "Inelastic demand. The quantity hardly changes, so the deadweight loss is small and the revenue is large. The problem is fairness: such goods are often necessities, and buyers carry most of the tax.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
