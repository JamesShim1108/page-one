import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "Add up everything that a country makes in a year. The hard part is to count each thing only once.",
  minutes: 11,
  learningGoals: [
    "MEA-1.A Define GDP and its components with the circular flow diagram, and calculate nominal GDP.",
  ],
  bigIdea:
    "GDP counts final goods and services once, and spending, income, and value added all give the same total.",
  context:
    "Unit 1 looked at one market. To study a whole economy, you first need a way to measure it.",
  sections: [
    section(
      "definition",
      "What counts",
      [
        "Gross domestic product, or GDP, is the market value of all final goods and services produced within a country in a period, usually a year.",
        "Each word leaves something out. A final good is bought by its last user. The flour that a bakery buys is an intermediate good, and its value is already in the price of the bread. Domestic means inside the borders: a car made in Ohio by a Japanese company is part of U.S. GDP.",
        sort(
          "Is it part of this year’s U.S. GDP?",
          "Ask whether it is final, new, and made in the country.",
          ["Counted", "Not counted"],
          [
            ["A haircut in Texas", 0, "It is a final service, produced this year."],
            [
              "The tires that a car maker buys for new cars",
              1,
              "They are intermediate goods. The price of the car includes them.",
            ],
            [
              "A used bicycle that you sell to a friend",
              1,
              "It was counted in the year in which it was made.",
            ],
            ["A new house", 0, "New homes count as investment."],
            [
              "100 shares of a company’s stock",
              1,
              "You bought a piece of paper, and nothing was produced.",
            ],
            [
              "A monthly Social Security check",
              1,
              "It is a transfer payment. No one made anything in return.",
            ],
            [
              "A phone that was made this year but has not been sold",
              0,
              "It counts as an addition to inventories, which is part of investment.",
            ],
          ],
        ),
      ],
      "Final, new, and made here.",
    ),
    section(
      "spending",
      "Four kinds of spending",
      [
        "GDP = C + I + G + Xn. This is the expenditures approach, and you will use these four letters for the rest of the course.",
        table(
          "The parts of GDP",
          ["Letter", "Name", "What it includes", "Watch out"],
          [
            ["C", "Consumption", "What households buy", "New homes are not here"],
            [
              "I",
              "Investment",
              "Machines and buildings for business, new homes, changes in inventories",
              "Stocks and bonds are not investment",
            ],
            [
              "G",
              "Government purchases",
              "Roads, schools, soldiers’ pay",
              "Transfer payments are not here",
            ],
            ["Xn", "Net exports", "Exports minus imports", "It can be negative"],
          ],
        ),
        "Why subtract imports? When you buy a French cheese, it is part of C. It was not made here, so it has to be taken out again.",
        order(
          "Find GDP from a list",
          "C = 700, business machines = 90, new homes = 40, change in inventories = −10, government purchases = 200, transfer payments = 80, exports = 60, imports = 100.",
          [
            "Leave out the transfer payments.",
            "Add up investment: 90 + 40 − 10 = 120.",
            "Find net exports: 60 − 100 = −40.",
            "Add the four parts: 700 + 120 + 200 − 40.",
            "GDP = 980.",
          ],
          "Two traps were in the list: transfer payments and a fall in inventories.",
        ),
      ],
      "GDP = C + I + G + Xn.",
    ),
    section(
      "flow",
      "Round and round",
      [
        "Your spending is someone else’s income. The circular flow diagram shows this. Households sell labor and other resources to firms and receive wages, rent, interest, and profit. Then they spend that income on what the firms make.",
        table(
          "Two markets, two directions",
          ["Market", "Households", "Firms"],
          [
            [
              "Factor market",
              "sell labor, land, and capital",
              "buy them, and pay income",
            ],
            [
              "Product market",
              "buy goods and services",
              "sell them, and receive revenue",
            ],
          ],
        ),
        "So you can measure the same flow at two points. Add all of the spending, or add all of the income: wages, rent, interest, and profit. The totals are equal.",
      ],
      "One person’s spending is another’s income.",
    ),
    section(
      "value",
      "Count the value added",
      [
        "There is a third way. At each step, count only what that step adds.",
        table(
          "From field to table",
          ["Step", "Sells for", "Paid for materials", "Value added"],
          [
            ["Farmer: wheat", "$1.00", "$0", "$1.00"],
            ["Miller: flour", "$1.80", "$1.00", "$0.80"],
            ["Baker: bread", "$4.50", "$1.80", "$2.70"],
          ],
        ),
        "The values added are 1.00 + 0.80 + 2.70 = $4.50, exactly the price of the bread. If you added all three prices, you would get $7.30 and count the wheat three times.",
      ],
      "Add what each step adds.",
    ),
  ],
  terms: {
    "Gross domestic product (GDP)":
      "The market value of all final goods and services produced within a country in a period.",
    "Final good":
      "A good bought by its last user, and not to be made into something else for sale.",
    "Intermediate good":
      "A good used up in making another good. It is left out of GDP so that nothing is counted twice.",
    "Transfer payment":
      "A payment for which nothing is produced in return, such as Social Security or unemployment benefits.",
    Investment:
      "Spending on new capital, new homes, and changes in inventories. Stocks and bonds do not count.",
    "Net exports": "The value of exports minus the value of imports.",
    "Circular flow":
      "A model that shows how spending and income move between households and firms.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say which letter changes",
      body: "Many questions describe a purchase and ask which part of GDP it belongs to.",
      transferQuestion:
        "An American airline buys a plane made in France. What happens to U.S. investment, imports, and GDP?",
      feedback:
        "Investment rises by the price of the plane, and imports rise by the same amount, so net exports fall. The two cancel, and U.S. GDP does not change. Nothing was made in the United States.",
    },
  ],
  sourceIds: ["princeton", "fiveable-2", "albert-2"],
});
