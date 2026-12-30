import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "How differences in real interest rates affect international capital flows and other markets.",
  minutes: 9,
  learningGoals: [
    "MKT-5.G Explain how differences in real interest rates affect capital flows, foreign exchange markets, and loanable funds markets.",
  ],
  bigIdea:
    "Financial capital flows to the country with the higher real interest rate, which raises that country’s currency and adds to its supply of loanable funds.",
  context:
    "This is the last topic of the course, and it joins the market for currencies to the market for loanable funds.",
  sections: [
    section(
      "flow",
      "Water runs downhill, and capital runs up",
      [
        "Suppose that bonds pay a real 5% in Country A and 2% in Country B, and that both are equally safe. Investors in B will move their savings to A. This is a capital inflow for A and a capital outflow for B.",
        table(
          "What the flow does in each country",
          ["Market", "Country A (higher rate)", "Country B (lower rate)"],
          [
            ["Capital", "Flows in", "Flows out"],
            ["Currency", "Appreciates", "Depreciates"],
            ["Supply of loanable funds", "Rises", "Falls"],
            ["Real interest rate", "Comes down a little", "Goes up a little"],
            ["Net exports", "Fall", "Rise"],
          ],
        ),
        "The two rates move toward each other. If nothing stood in the way, the flow would go on until they were equal.",
      ],
      "To the higher real rate.",
    ),
    section(
      "graphs",
      "Join the graphs",
      [
        sketch(
          "Capital flows into Country A",
          "In A’s loanable funds market, supply shifts right from S₁ to S₂. The real interest rate falls from r₁ to r₂, and the quantity of funds rises.",
          ["Quantity of loanable funds", "Real interest rate"],
          [
            ["S₁", "up", 1.5],
            ["S₂", "up", -1.5, { color: 2, dashed: true }],
            ["D", "down", 9.2],
          ],
          [
            ["S₁", "D", "", "Q₁", "r₁"],
            ["S₂", "D", "", "Q₂", "r₂"],
          ],
        ),
        order(
          "A deficit in an open economy",
          "Country A’s government begins to borrow a great deal.",
          [
            "Demand for loanable funds shifts right in A.",
            "A’s real interest rate rises above rates abroad.",
            "Foreign savings flow into A.",
            "Demand for A’s currency rises, and it appreciates.",
            "A’s net exports fall.",
          ],
          "Foreign savings make crowding out weaker, because they add to supply. But exporters now carry part of the cost.",
        ),
        "Remember from 4.7: investment = national savings + net capital inflow. A country that draws in foreign savings can invest more than it saves. And since CA + CFA = 0, it has a current account deficit of the same size.",
      ],
      "Loanable funds → currency → net exports.",
    ),
    section(
      "bank",
      "The central bank’s hand",
      [
        "In the short run, a central bank can move the country’s interest rate, and so it can move capital. If it raises rates while others do not, funds flow in, and the currency appreciates. If it lowers them, funds flow out.",
        sort(
          "Which way does capital flow?",
          "Compare the real interest rates of the two countries.",
          ["Into Canada", "Out of Canada"],
          [
            [
              "Canada’s central bank raises rates, and others do nothing.",
              0,
              "Canadian bonds now pay more.",
            ],
            [
              "Real rates rise in the United States and not in Canada.",
              1,
              "U.S. bonds look better.",
            ],
            [
              "Canada’s inflation rises, while its nominal rates stay the same.",
              1,
              "The real rate in Canada has fallen.",
            ],
            [
              "Canada’s government runs a large deficit, and real rates rise there.",
              0,
              "A higher real rate draws in savings.",
            ],
          ],
        ),
        [
          "Real, not nominal",
          "A country may offer 20% on its bonds. If its prices rise by 25% a year, the real return is −5%, and capital leaves.",
        ],
      ],
      "Compare real rates.",
    ),
  ],
  terms: {
    "Capital inflow": "Foreign money that comes into a country to buy its assets.",
    "Capital outflow": "A country’s money that leaves to buy assets in other countries.",
  },
  connections: [
    {
      type: "The whole course",
      title: "One decision, six units",
      body: "You have reached the end of the course. Try to follow one decision through all of it.",
      transferQuestion:
        "In a recession, a central bank with ample reserves lowers interest on reserves. Name what happens to investment, the currency, net exports, AD, unemployment, and the price level.",
      feedback:
        "Interest rates fall. Investment rises. Capital flows out, the currency depreciates, and net exports rise. AD shifts right. Real GDP rises, unemployment falls, and the price level rises. If the central bank goes too far, wages adjust, and only the higher prices remain.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
