import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "When a currency climbs, a country’s goods get more expensive for everyone else.",
  minutes: 7,
  learningGoals: [
    "MKT-5.F Explain how changes in the value of a currency change net exports and aggregate demand.",
  ],
  bigIdea:
    "Appreciation lowers net exports and shifts AD left, and depreciation does the opposite.",
  context:
    "You can follow a policy as far as the exchange rate. This topic carries it back to jobs and prices.",
  sections: [
    section(
      "chain",
      "From the currency to AD",
      [
        "If the dollar appreciates, American goods cost more in other currencies, so exports fall. Foreign goods cost less in dollars, so imports rise. Net exports fall, and AD shifts left. Real GDP, employment, and the price level fall in the short run.",
        table(
          "Two directions",
          ["What changes", "Currency appreciates", "Currency depreciates"],
          [
            ["Exports", "Fall", "Rise"],
            ["Imports", "Rise", "Fall"],
            ["Net exports", "Fall", "Rise"],
            ["AD", "Left", "Right"],
          ],
        ),
        sort(
          "Do net exports rise or fall?",
          "These are changes for Mexico, whose currency is the peso.",
          ["Net exports rise", "Net exports fall"],
          [
            [
              "The peso depreciates against the dollar.",
              0,
              "Mexican goods become cheaper for Americans.",
            ],
            [
              "The peso appreciates against the euro.",
              1,
              "Mexican goods become more expensive for Europeans.",
            ],
            [
              "One dollar buys more pesos than last year.",
              0,
              "The peso has depreciated.",
            ],
            [
              "Mexico’s interest rates rise sharply.",
              1,
              "The peso appreciates, and exports fall.",
            ],
          ],
        ),
      ],
      "Appreciation: net exports down.",
    ),
    section(
      "policy",
      "What it does to policy",
      [
        "Look at monetary policy again. In a recession, the central bank lowers interest rates. Investment rises, and that shifts AD right. The currency also depreciates, so net exports rise, and AD shifts right even more. An open economy gives monetary policy a second push.",
        "Fiscal policy has less luck. When the government borrows and spends, interest rates rise, and the currency appreciates. Net exports fall, and this takes back part of the gain.",
        order(
          "The long chain",
          "The central bank raises interest rates to fight inflation.",
          [
            "Interest rates rise.",
            "Foreign investors want more of the country’s bonds.",
            "Demand for the currency rises, and it appreciates.",
            "Exports fall, and imports rise.",
            "Net exports fall, and AD shifts left.",
            "The price level and real GDP fall.",
          ],
          "At the same time, higher rates cut investment, which also shifts AD left.",
        ),
      ],
      "It helps monetary policy and weakens fiscal policy.",
    ),
  ],
  terms: {
    "Net export effect":
      "The change in net exports that follows when a policy changes interest rates and the value of the currency.",
  },
  connections: [
    {
      type: "Link back",
      title: "The third effect",
      body: "In 3.1, the exchange rate effect was one of three reasons that AD slopes down.",
      transferQuestion:
        "You now have every step. Write the chain that begins with a higher price level.",
      feedback:
        "A higher price level → people need more money → interest rates rise → foreign investors want the currency → it appreciates → exports fall and imports rise → less real GDP is demanded.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
