// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "A year in Marlow",
    headline:
      "Calculate GDP, two rates, and a real wage, and evaluate the state of the economy.",
    kind: "Long question",
    prompt:
      "The tables describe the country of Marlow in 2030. The base year for prices is 2029, when real GDP was $1,000 billion. (The country and the numbers are made up for practice.)",
    blocks: [
      table(
        "Spending in 2030 (billions of dollars)",
        ["Item", "Amount"],
        [
          ["Consumption", "700"],
          ["Investment", "180"],
          ["Government purchases", "210"],
          ["Transfer payments", "90"],
          ["Exports", "100"],
          ["Imports", "140"],
        ],
      ),
      table(
        "People and prices in 2030",
        ["Measure", "Value"],
        [
          ["Adult population", "80 million"],
          ["Employed", "45 million"],
          ["Unemployed", "5 million"],
          ["Natural rate of unemployment", "6%"],
          ["GDP deflator (2029 = 100)", "105"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate nominal GDP in 2030. Show your work.",
        points: [
          [
            "Nominal GDP",
            "Earn the point for $1,050 billion, with the work shown: 700 + 180 + 210 + (100 − 140).",
          ],
        ],
        answer:
          "700 + 180 + 210 + (100 − 140) = $1,050 billion. Transfer payments are excluded.",
        review: ["2.1", "spending", "Four types of spending"],
      },
      {
        id: "a2",
        ask: "Calculate real GDP in 2030. Show your work.",
        points: [
          [
            "Real GDP",
            "Earn the point for $1,000 billion, with the work shown: 1,050 ÷ 105 × 100.",
          ],
        ],
        answer: "1,050 ÷ 105 × 100 = $1,000 billion.",
        review: ["2.6", "deflator", "The GDP deflator"],
      },
      {
        id: "a3",
        ask: "Did Marlow produce more in 2030 than in 2029? Explain.",
        points: [
          [
            "Judgment with a reason",
            "Earn the point for no, because real GDP was $1,000 billion in both years.",
          ],
        ],
        answer:
          "No. Real GDP was $1,000 billion in both years. All of the growth in nominal GDP came from higher prices.",
        review: ["2.6", "two", "Same pizzas, new prices"],
      },
      {
        id: "b1",
        ask: "Calculate the unemployment rate. Show your work.",
        points: [
          ["Unemployment rate", "Earn the point for 10%, with the work shown: 5 ÷ 50."],
        ],
        answer: "The labor force is 45 + 5 = 50 million. 5 ÷ 50 = 10%.",
        review: ["2.3", "rates", "Two rates"],
      },
      {
        id: "b2",
        ask: "Calculate the labor force participation rate. Show your work.",
        points: [
          [
            "Participation rate",
            "Earn the point for 62.5%, with the work shown: 50 ÷ 80.",
          ],
        ],
        answer: "50 ÷ 80 = 62.5%.",
        review: ["2.3", "rates", "Two rates"],
      },
      {
        id: "b3",
        ask: "Calculate cyclical unemployment.",
        points: [
          [
            "Cyclical unemployment",
            "Earn the point for 4%, from 10 − 6, or the answer that fits your rate in (b) (i).",
          ],
        ],
        answer: "10% − 6% = 4%.",
        review: ["2.3", "types", "Three types of unemployment"],
      },
      {
        id: "c1",
        ask: "Is actual output above, below, or equal to potential output? Explain.",
        points: [
          [
            "Judgment with a reason",
            "Earn the point for below, because unemployment is higher than the natural rate.",
          ],
        ],
        answer:
          "Below. Unemployment is 10%, above the natural rate of 6%, so the economy is not at full employment.",
        review: ["2.7", "gap", "The output gap"],
      },
      {
        id: "d1",
        ask: "A worker in Marlow earned $20 an hour in 2029 and earns $20.60 in 2030. Did his real wage rise, fall, or remain the same? Explain with numbers.",
        points: [
          [
            "Real wage",
            "Earn the point for it fell, because his pay rose by 3% and prices rose by 5%, or because 20.60 ÷ 105 × 100 = $19.62.",
          ],
        ],
        answer:
          "It fell. His nominal wage rose by 3%, and prices rose by 5%. In 2029 dollars, he earns 20.60 ÷ 105 × 100 = $19.62.",
        review: ["2.4", "real", "What your pay can buy"],
      },
      {
        id: "e1",
        ask: "The inflation of 5% was higher than anyone had expected. Who gains, people who borrowed at a fixed rate or people who lent to them? Explain.",
        points: [
          ["Who gains", "Earn the point for the borrowers."],
          [
            "Reason",
            "Earn the point for stating that they repay in dollars that buy less than expected.",
          ],
        ],
        answer:
          "The borrowers gain. They repay the agreed number of dollars, and each of these dollars buys less than either side had expected.",
        review: ["2.5", "surprise", "Winners and losers"],
      },
    ],
    alternate:
      "In (a) (iii), you may write that nominal GDP and the price level both grew by 5%, so output did not grow.",
    errors: [
      "Adding the transfer payments to GDP. This gives $1,140 billion.",
      "Dividing the unemployed by the adult population in (b) (i).",
      "Answering (c) with “it is in a recession.” The numbers show a level and not a direction.",
      "Writing in (e) that the borrowers gain “because prices went up.” Say what happens to the value of their payments.",
    ],
  }),
  frq(2, 2, {
    title: "A basket for a student",
    headline: "Construct a price index, and explain its limitations.",
    kind: "Short question",
    prompt:
      "A typical student buys 10 lunches and 2 books each month. The base year is 2028. (The numbers are hypothetical.)",
    blocks: [
      table(
        "Prices",
        ["Year", "Lunch", "Book"],
        [
          ["2028", "$8", "$60"],
          ["2029", "$9", "$63"],
          ["2030", "$9", "$72"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate the price index for 2029. Show your work.",
        points: [
          ["Index", "Earn the point for 108, with the work shown: $216 ÷ $200 × 100."],
        ],
        answer:
          "In 2028, the basket costs 10 × 8 + 2 × 60 = $200. In 2029, it costs 10 × 9 + 2 × 63 = $216. 216 ÷ 200 × 100 = 108.",
        review: ["2.4", "basket", "One basket, many years"],
      },
      {
        id: "b1",
        ask: "Calculate the inflation rate from 2029 to 2030. Show your work.",
        points: [
          [
            "Inflation rate",
            "Earn the point for 8.3%, with the work shown: (234 − 216) ÷ 216, or the same with index numbers.",
          ],
        ],
        answer: "In 2030, the basket costs 90 + 144 = $234. (234 − 216) ÷ 216 = 8.3%.",
        review: ["2.4", "rate", "The inflation rate"],
      },
      {
        id: "c1",
        ask: "In 2030, many students begin to rent books for $30 in place of buying them. Will the index overstate or understate the rise in their cost of living? Explain.",
        points: [
          ["Direction", "Earn the point for it overstates the rise."],
          [
            "Reason",
            "Earn the point for stating that the basket is fixed and does not count the switch to a cheaper substitute.",
          ],
        ],
        answer:
          "It overstates the rise. The basket still contains two new books, and students now use a cheaper substitute.",
        review: ["2.4", "bias", "Where the CPI goes wrong"],
      },
      {
        id: "d1",
        ask: "A student’s allowance was $400 in 2028 and $450 in 2030. Did its real value rise or fall? Explain with numbers.",
        points: [
          [
            "Real value",
            "Earn the point for it fell, because the index is 117 and 450 ÷ 117 × 100 is about $385, or because 12.5% is less than 17%.",
          ],
        ],
        answer:
          "It fell. The index in 2030 is 234 ÷ 200 × 100 = 117. 450 ÷ 117 × 100 is about $385, less than $400.",
        review: ["2.4", "real", "What your pay can buy"],
      },
    ],
    alternate: "In (b), you may use the index numbers: (117 − 108) ÷ 108 = 8.3%.",
    errors: [
      "Dividing by the cost in the base year in (b). This gives 9%.",
      "Averaging the two prices without the quantities in the basket.",
      "Writing in (c) only that students “spend less.” Say what the index assumes.",
    ],
  }),
];
