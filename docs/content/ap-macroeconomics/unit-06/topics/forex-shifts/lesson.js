import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "Four things move a currency: tastes, incomes, prices, and interest rates. The last one moves it fastest.",
  minutes: 11,
  learningGoals: [
    "MKT-5.E Explain what shifts the demand for and the supply of a currency, and what this does to the exchange rate, including the effects of fiscal and monetary policy.",
  ],
  bigIdea:
    "Whatever makes foreigners want more of a country’s goods or assets makes its currency appreciate, and whatever makes its people buy more abroad makes it depreciate.",
  context: "The curves are ready. Now see what moves them.",
  sections: [
    section(
      "reasons",
      "What moves a currency",
      [
        table(
          "The market for dollars",
          ["Change", "Curve", "The dollar"],
          [
            ["U.S. goods become popular abroad", "Demand right", "Appreciates"],
            ["Incomes rise in Europe", "Demand right", "Appreciates"],
            [
              "Incomes rise in the United States",
              "Supply right (more imports)",
              "Depreciates",
            ],
            [
              "U.S. prices rise faster than prices abroad",
              "Demand left, supply right",
              "Depreciates",
            ],
            ["U.S. real interest rates rise", "Demand right, supply left", "Appreciates"],
            [
              "The U.S. puts a tariff on imports",
              "Supply left (fewer imports)",
              "Appreciates",
            ],
          ],
        ),
        sort(
          "What happens to the dollar?",
          "Ask who now wants more of whose goods or assets.",
          ["Appreciates", "Depreciates"],
          [
            [
              "American movies become more popular in Europe.",
              0,
              "Europeans need dollars to buy them.",
            ],
            [
              "U.S. incomes rise, and Americans buy more imports.",
              1,
              "They offer more dollars.",
            ],
            [
              "U.S. interest rates rise compared with those in Europe.",
              0,
              "Investors want U.S. bonds, so they want dollars.",
            ],
            [
              "Inflation in the United States is much higher than in Europe.",
              1,
              "U.S. goods look expensive, so fewer people want dollars.",
            ],
            [
              "The U.S. limits imports of steel with a quota.",
              0,
              "Americans buy fewer foreign goods and offer fewer dollars.",
            ],
          ],
        ),
      ],
      "Tastes, incomes, prices, interest rates.",
    ),
    section(
      "rates",
      "Interest rates come first",
      [
        "Investors can move billions in seconds, and they look for the best real return. If U.S. rates rise while rates in Europe stay the same, Europeans buy more U.S. bonds, and Americans buy fewer European ones. Demand for dollars rises, and supply falls. The dollar appreciates.",
        sketch(
          "Higher U.S. interest rates: the dollar appreciates",
          "Demand for dollars shifts right from D₁ to D₂. The exchange rate rises from e₁ to e₂.",
          ["Quantity of dollars", "Euros per dollar"],
          [
            ["S", "up", 0],
            ["D₁", "down", 7.5],
            ["D₂", "down", 11, { color: 2, dashed: true }],
          ],
          [
            ["S", "D₁", "", "Q₁", "e₁"],
            ["S", "D₂", "", "Q₂", "e₂"],
          ],
        ),
      ],
      "Capital goes where the return is higher.",
    ),
    section(
      "policy",
      "Policy and the currency",
      [
        "Both policies change interest rates, so both change the exchange rate.",
        table(
          "From policy to currency",
          ["Policy", "Interest rates", "Currency"],
          [
            ["Expansionary monetary", "Fall", "Depreciates"],
            ["Contractionary monetary", "Rise", "Appreciates"],
            ["Expansionary fiscal", "Rise", "Appreciates"],
            ["Contractionary fiscal", "Fall", "Depreciates"],
          ],
        ),
        order(
          "From the central bank to the dollar",
          "The Federal Reserve raises interest rates.",
          [
            "U.S. interest rates rise compared with rates abroad.",
            "Foreign investors want more U.S. bonds.",
            "Demand for dollars shifts right.",
            "The dollar appreciates.",
          ],
          "The next topic adds two more steps: net exports and AD.",
        ),
        [
          "Expansionary does not mean one thing here",
          "Expansionary monetary policy weakens the currency, and expansionary fiscal policy strengthens it. The difference is what each one does to interest rates.",
        ],
      ],
      "Find the interest rate, and you find the currency.",
    ),
  ],
  terms: {
    Tariff: "A tax on imports.",
    Quota: "A limit on the quantity of a good that may be imported.",
    "Capital flow": "The movement of money across a border to buy assets.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Income or interest?",
      body: "Two changes that sound alike push the currency in opposite directions.",
      transferQuestion:
        "U.S. incomes rise in one case, and U.S. interest rates rise in another. What happens to the dollar in each, and why?",
      feedback:
        "Higher incomes make Americans buy more imports, so the supply of dollars rises, and the dollar depreciates. Higher interest rates draw in foreign investors, so the demand for dollars rises, and the dollar appreciates.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
