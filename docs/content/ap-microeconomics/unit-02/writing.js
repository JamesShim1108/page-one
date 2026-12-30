// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, market } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "A tax on phone cases",
    headline: "Calculate surplus before and after a tax, and account for the difference.",
    kind: "Long question",
    prompt:
      "The graph shows a competitive market for phone cases with no externalities. (The numbers are hypothetical.)",
    blocks: [
      market(
        "The market for phone cases",
        "Demand falls from $24 and supply rises from $4. They cross at 10 cases and $14.",
        { demand: [24, 1], supply: [4, 1], window: [22, 26], ticks: [2, 2] },
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate consumer surplus at equilibrium. Show your work.",
        points: [
          [
            "Consumer surplus",
            "Earn the point for $50, with the work shown: ½ × 10 × (24 − 14).",
          ],
        ],
        answer: "½ × 10 × (24 − 14) = $50.",
        review: ["2.6", "surplus", "Who gains, and how much"],
      },
      {
        id: "b1",
        ask: "The government collects a tax of $6 from sellers on each case. Find the new quantity, the price that buyers pay, and the price that sellers keep.",
        points: [
          ["Quantity", "Earn the point for 7 cases."],
          [
            "Both prices",
            "Earn the point for stating that buyers pay $17 and that sellers keep $11.",
          ],
        ],
        answer:
          "With the tax, supply is P = 10 + Q. 24 − Q = 10 + Q gives Q = 7. Buyers pay 24 − 7 = $17, and sellers keep 17 − 6 = $11.",
        review: ["2.8", "tax", "A tax is a wedge"],
      },
      {
        id: "b2",
        ask: "Calculate the tax revenue. Show your work.",
        points: [["Revenue", "Earn the point for $42, with the work shown: 6 × 7."]],
        answer: "$6 × 7 = $42.",
        review: ["2.8", "tax", "A tax is a wedge"],
      },
      {
        id: "b3",
        ask: "Calculate the deadweight loss. Show your work.",
        points: [
          [
            "Deadweight loss",
            "Earn the point for $9, with the work shown: ½ × (10 − 7) × 6.",
          ],
        ],
        answer: "½ × (10 − 7) × 6 = $9.",
        review: ["2.8", "tax", "A tax is a wedge"],
      },
      {
        id: "c1",
        ask: "How is the burden of the tax divided between buyers and sellers? Use numbers.",
        points: [
          [
            "Incidence",
            "Earn the point for stating that each side carries $3 of the $6, because buyers pay $3 more and sellers keep $3 less.",
          ],
        ],
        answer:
          "Buyers pay 17 − 14 = $3 more. Sellers keep 14 − 11 = $3 less. Each side carries half.",
        review: ["2.8", "burden", "Who actually pays"],
      },
      {
        id: "c2",
        ask: "Suppose that demand were more inelastic at the original equilibrium. Would buyers carry more or less of the burden? Explain.",
        points: [
          [
            "Elasticity and burden",
            "Earn the point for more, because buyers would respond less to a higher price.",
          ],
        ],
        answer:
          "More. They would not cut back much when the price rises, so sellers could pass on a larger part of the tax.",
        review: ["2.8", "burden", "Who actually pays"],
      },
      {
        id: "d1",
        ask: "Before the tax, the price of phones, a complement of phone cases, falls. What happens to the equilibrium price and quantity of cases? Explain.",
        points: [
          [
            "Demand",
            "Earn the point for stating that demand for cases shifts right, because more phones are bought.",
          ],
          ["Price and quantity", "Earn the point for both rise."],
        ],
        answer:
          "More phones are bought, so demand for cases shifts right. The equilibrium price and quantity of cases both rise.",
        review: ["2.7", "steps", "Three steps for every story"],
      },
      {
        id: "e1",
        ask: "In place of the tax, the government sets a price ceiling of $16. What happens to the quantity that is sold? Explain.",
        points: [
          [
            "Nonbinding ceiling",
            "Earn the point for it does not change, because $16 is above the equilibrium price of $14.",
          ],
        ],
        answer:
          "Nothing changes. The equilibrium price is $14, so the ceiling of $16 is not binding, and 10 cases are sold.",
        review: ["2.8", "controls", "Ceilings and floors"],
      },
    ],
    alternate:
      "In (b) (i), you can also draw the tax as a downward shift of demand to P = 18 − Q. The quantity and both prices are the same.",
    errors: [
      "Using the old quantity, 10, for the tax revenue.",
      "Counting the $42 of revenue as a part of the deadweight loss.",
      "Stating that sellers carry the entire tax because they send it to the government.",
      "Finding a shortage in (e). A ceiling above equilibrium does nothing.",
    ],
  }),
  frq(2, 2, {
    title: "Cheaper boots from abroad",
    headline: "Open a market to trade, restrict it, and measure the gains and losses.",
    kind: "Short question",
    prompt:
      "In a small country, the domestic demand for boots is P = 60 − Q, and the domestic supply is P = 20 + Q, where P is in dollars and Q is in thousands of pairs. The world price is $30. (The numbers are hypothetical.)",
    parts: [
      {
        id: "a1",
        ask: "How many pairs does the country import with free trade? Show your work.",
        points: [
          [
            "Imports",
            "Earn the point for 20 thousand pairs, with the work shown: 30 − 10.",
          ],
        ],
        answer:
          "At $30, buyers want 60 − 30 = 30 thousand pairs, and home firms make 30 − 20 = 10 thousand. The country imports 20 thousand.",
        review: ["2.9", "open", "The world price"],
      },
      {
        id: "b1",
        ask: "Does the producer surplus of home firms rise, fall, or remain the same when the country opens to trade? Explain.",
        points: [
          [
            "Producer surplus",
            "Earn the point for it falls, because the price falls from $40 to $30 and home firms sell less.",
          ],
        ],
        answer:
          "It falls. Without trade, the price is $40. With trade, home firms receive only $30 and sell 10 thousand pairs in place of 20 thousand.",
        review: ["2.9", "open", "The world price"],
      },
      {
        id: "c1",
        ask: "The government sets a tariff of $5 per pair. Calculate the tariff revenue. Show your work.",
        points: [
          [
            "Tariff revenue",
            "Earn the point for $50 thousand, with the work shown: 5 × (25 − 15).",
          ],
        ],
        answer:
          "The price is $35. Buyers want 25 thousand pairs, and home firms make 15 thousand, so 10 thousand are imported. $5 × 10 thousand = $50 thousand.",
        review: ["2.9", "tariff", "A tariff"],
      },
      {
        id: "c2",
        ask: "Calculate the deadweight loss of the tariff. Show your work.",
        points: [
          [
            "Deadweight loss",
            "Earn the point for $25 thousand, with the work shown: two triangles of ½ × 5 × 5.",
          ],
        ],
        answer:
          "Home output rises by 5 thousand, and purchases fall by 5 thousand. Each triangle is ½ × 5 × $5 = $12.5 thousand, so the loss is $25 thousand.",
        review: ["2.9", "tariff", "A tariff"],
      },
      {
        id: "d1",
        ask: "A quota that allows 10 thousand imported pairs replaces the tariff. Compare its effect on the domestic price with the effect of the tariff. Explain.",
        points: [
          [
            "Same price",
            "Earn the point for it is the same, $35, because the same number of imports leaves the same gap between home demand and home supply.",
          ],
        ],
        answer:
          "It is the same, $35. With 10 thousand imports, the price must be where home demand is 10 thousand more than home supply, and that is at $35.",
        review: ["2.9", "quota", "A quota"],
      },
    ],
    alternate:
      "In (c) (ii), you can also subtract: consumer surplus falls by $137.5 thousand, producer surplus rises by $62.5 thousand, and revenue is $50 thousand, which leaves a loss of $25 thousand.",
    errors: [
      "Charging the tariff on all 25 thousand pairs.",
      "Omitting one of the two triangles.",
      "Using the domestic equilibrium price, $40, as the price with free trade.",
      "Forgetting that Q is in thousands.",
    ],
  }),
];
