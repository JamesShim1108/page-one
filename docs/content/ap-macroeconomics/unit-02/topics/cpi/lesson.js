import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "To measure inflation, buy the same basket of goods every year, and keep the receipts.",
  minutes: 11,
  learningGoals: [
    "MEA-1.F Define the CPI and inflation, and calculate the CPI, the inflation rate, and changes in real variables.",
    "MEA-1.G Define the shortcomings of the CPI.",
  ],
  bigIdea:
    "A price index compares the cost of one basket in different years, and the inflation rate is the percentage change in the index.",
  context:
    "One price is easy to follow. This topic is about following all of them at once.",
  sections: [
    section(
      "basket",
      "One basket, many years",
      [
        "The consumer price index, or CPI, follows the cost of a fixed basket of goods and services. CPI = cost of the basket in a given year ÷ cost of the same basket in the base year × 100. In the base year, the CPI is always 100.",
        table(
          "A very small basket: 10 meals and 4 bus rides",
          ["Year", "Meal", "Ride", "Cost of the basket", "CPI"],
          [
            ["1 (base)", "$8.00", "$5.00", "$100", "100"],
            ["2", "$8.60", "$4.75", "$105", "105"],
            ["3", "$9.24", "$5.25", "$113.40", "113.4"],
          ],
        ),
        "Notice that the bus became cheaper in year 2, and the CPI still rose. The index is about the whole basket.",
      ],
      "Same basket, new prices.",
    ),
    section(
      "rate",
      "The inflation rate",
      [
        "Inflation rate = (new CPI − old CPI) ÷ old CPI × 100.",
        order(
          "Find inflation in year 3",
          "The CPI is 105 in year 2 and 113.4 in year 3.",
          [
            "Subtract: 113.4 − 105 = 8.4.",
            "Divide by the old CPI: 8.4 ÷ 105 = 0.08.",
            "Multiply by 100: 8%.",
          ],
          "The change is 8.4 points and 8%. Only in the year after the base year are the two the same.",
        ),
        sort(
          "Which word fits?",
          "The numbers are inflation rates for two years in a row.",
          ["Inflation is speeding up", "Disinflation", "Deflation"],
          [
            ["2%, then 5%", 0, "Prices rise faster than before."],
            ["9%, then 4%", 1, "Prices still rise, but more slowly."],
            ["1%, then −2%", 2, "The price level itself falls."],
            ["6%, then 3%", 1, "Things still get more expensive every year."],
          ],
        ),
      ],
      "Divide by the old number.",
    ),
    section(
      "real",
      "What your pay can buy",
      [
        "A nominal value is in the money of its own time. A real value is corrected for the price level: real value = nominal value ÷ CPI × 100.",
        "Suppose that you earn $20 an hour when the CPI is 100. Five years later, you earn $22, and the CPI is 125. Your real wage is 22 ÷ 125 × 100 = $17.60 in base-year dollars. You got a raise, and you can buy less.",
        [
          "A quick test",
          "If your pay goes up by 3% and prices go up by 5%, your real pay falls by about 2%.",
        ],
      ],
      "Real = nominal ÷ index × 100.",
    ),
    section(
      "bias",
      "Where the CPI goes wrong",
      [
        "The basket is fixed, and people are not. If beef becomes expensive, they buy more chicken. The CPI goes on counting the beef, so it says that the cost of living has gone up by more than it has. This is substitution bias, and it makes the CPI overstate inflation.",
        "The CPI also has trouble with new products and with better quality. A phone may cost 10% more and be twice as good.",
      ],
      "The fixed basket overstates inflation.",
    ),
  ],
  terms: {
    "Consumer price index (CPI)":
      "The cost of a fixed basket of goods in one year, compared with its cost in a base year, times 100.",
    "Base year": "The year with which other years are compared. Its index is 100.",
    Inflation: "A rise in the general level of prices.",
    Deflation: "A fall in the general level of prices.",
    Disinflation: "A fall in the rate of inflation. Prices still rise, but more slowly.",
    "Real wage": "A wage corrected for the price level: what it can buy.",
    "Substitution bias":
      "The error that arises because the CPI’s fixed basket ignores people’s switch to cheaper goods.",
  },
  connections: [
    {
      type: "Try it",
      title: "Was it really cheaper?",
      body: "Your grandmother says that a movie ticket cost $2 when she was young.",
      transferQuestion:
        "The CPI was 40 then, and it is 320 now. What would her $2 ticket cost in today’s money?",
      feedback: "2 × 320 ÷ 40 = $16. In real terms, the movies were not cheaper.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
