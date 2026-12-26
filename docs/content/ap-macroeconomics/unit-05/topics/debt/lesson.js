import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary: "A deficit is this year’s gap. The debt is every gap so far, added up.",
  minutes: 7,
  learningGoals: [
    "POL-3.B Define the budget surplus, the budget deficit, and the national debt, and explain the burden of the debt.",
  ],
  bigIdea:
    "Each year’s deficit adds to the debt, and interest on the debt takes money from other uses.",
  context: "Expansionary fiscal policy has a bill. This topic is about who gets it.",
  sections: [
    section(
      "define",
      "One year, and all years",
      [
        "Budget balance = tax revenue − (government purchases + transfer payments). If it is positive, the government has a surplus. If it is negative, it has a deficit. A deficit is paid for by borrowing, mostly by selling bonds.",
        "The national debt is all of that borrowing that has not been paid back. Think of a bathtub. The deficit is the water that runs in this year. The debt is the water in the tub.",
        table(
          "Five years in a small country (billions of dollars)",
          ["Year", "Revenue", "Spending", "Balance", "Debt at the end of the year"],
          [
            ["1", "100", "120", "−20", "20"],
            ["2", "105", "120", "−15", "35"],
            ["3", "110", "115", "−5", "40"],
            ["4", "118", "115", "+3", "37"],
            ["5", "115", "125", "−10", "47"],
          ],
        ),
        "Look at years 2 and 3. The deficit became smaller, and the debt still grew. The debt falls only in a year with a surplus.",
        sort(
          "Deficit or debt?",
          "Is it about one year or about the total?",
          ["Deficit", "Debt"],
          [
            [
              "This year, the government spent $30 billion more than it collected.",
              0,
              "It is one year’s gap.",
            ],
            [
              "The government owes $2 trillion.",
              1,
              "This is the total of past borrowing.",
            ],
            [
              "It grows even in years when the government borrows less than the year before.",
              1,
              "Any borrowing adds to the total.",
            ],
            [
              "It got larger in the recession, because tax revenue fell.",
              0,
              "The gap for the year became wider.",
            ],
          ],
        ),
      ],
      "Deficit: a flow. Debt: a stock.",
    ),
    section(
      "burden",
      "What the debt costs",
      [
        "The government pays interest on the debt. That money cannot be used for schools or roads, and if the government borrows to pay it, the debt grows by itself.",
        "How heavy a debt is depends on the size of the economy. A debt of $1 trillion means one thing to a country with a GDP of $20 trillion and another to a country with a GDP of $1 trillion. That is why people often give the debt as a percentage of GDP.",
        [
          "Two sides of a debate",
          "Some economists worry most about interest payments and lost investment. Others point out that borrowing in a deep recession, or for things such as roads that help the economy grow, can be worth its cost. The exam asks you to explain effects and not to choose a side.",
        ],
      ],
      "Interest uses up money, and it can feed the debt.",
    ),
  ],
  terms: {
    "Budget deficit":
      "The amount by which a government’s spending and transfers are greater than its tax revenue in a year.",
    "Budget surplus":
      "The amount by which tax revenue is greater than spending and transfers in a year.",
    "National debt": "The total that a government owes from its past borrowing.",
  },
  connections: [
    {
      type: "Link back",
      title: "A deficit without a decision",
      body: "In 3.9, you learned about automatic stabilizers.",
      transferQuestion:
        "A country’s budget is balanced. Then a recession begins, and no law changes. What happens to the budget and to the debt?",
      feedback:
        "Tax revenue falls and benefit payments rise, so the budget goes into deficit. The government borrows, and the debt grows.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
