import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "Savers on one side, borrowers on the other, and one real interest rate between them.",
  minutes: 10,
  learningGoals: [
    "MKT-4.A Define the loanable funds market.",
    "MKT-4.B Define national savings in a closed and in an open economy.",
    "MKT-4.C–E Explain equilibrium, what shifts the curves, and what this does to the real interest rate.",
  ],
  bigIdea:
    "Saving supplies funds, borrowing demands them, and the real interest rate brings them together.",
  context:
    "The money market is about holding money for this week. This market is about saving and borrowing for years.",
  sections: [
    section(
      "curves",
      "Who saves, and who borrows",
      [
        sketch(
          "The loanable funds market",
          "Supply, S, slopes up. Demand, D, slopes down. They cross at the real interest rate r₁ and the quantity Q₁.",
          ["Quantity of loanable funds", "Real interest rate"],
          [
            ["S", "up", 0],
            ["D", "down", 9],
          ],
          [["S", "D", "", "Q₁", "r₁"]],
        ),
        "The supply comes from savers: households, foreigners, and a government with a surplus. A higher real rate makes saving more attractive, so supply slopes up. The demand comes from borrowers: firms that want to invest, families that want homes, and a government with a deficit. A higher real rate makes borrowing less attractive, so demand slopes down.",
        table(
          "Two markets that look alike",
          ["Feature", "Money market", "Loanable funds"],
          [
            ["Vertical axis", "Nominal interest rate", "Real interest rate"],
            ["Supply", "Vertical", "Slopes up"],
            ["Who supplies", "The central bank", "Savers"],
            ["Used for", "Monetary policy", "Saving, investment, and deficits"],
          ],
        ),
      ],
      "Savers supply. Borrowers demand.",
    ),
    section(
      "saving",
      "National savings",
      [
        "National savings = private savings + public savings. Public savings are the government’s budget surplus. If there is a deficit, they are negative.",
        "In a closed economy, with no trade or foreign lending, investment has to equal national savings. In an open economy, foreigners can lend too: investment = national savings + net capital inflow.",
        order(
          "Find investment in an open economy",
          "Private savings are $500 billion, the government has a deficit of $120 billion, and net capital inflow is $90 billion.",
          [
            "Public savings: −$120 billion.",
            "National savings: 500 − 120 = $380 billion.",
            "Add the capital from abroad: 380 + 90.",
            "Investment: $470 billion.",
          ],
          "Without the foreign savings, investment would have been only $380 billion.",
        ),
      ],
      "Investment = national savings + net capital inflow.",
    ),
    section(
      "shifts",
      "What shifts each curve",
      [
        sort(
          "What happens to the real interest rate?",
          "Decide first who is acting: savers or borrowers.",
          ["Rises", "Falls"],
          [
            [
              "The government begins to run a large deficit.",
              0,
              "It borrows, so demand shifts right.",
            ],
            ["Families decide to save more for old age.", 1, "Supply shifts right."],
            [
              "A tax credit makes it cheaper for firms to invest.",
              0,
              "Firms borrow more, so demand shifts right.",
            ],
            [
              "Foreign savers move their money into the country.",
              1,
              "Supply shifts right.",
            ],
            ["Firms expect a bad year and cancel their plans.", 1, "Demand shifts left."],
          ],
        ),
        [
          "Two ways to draw a deficit",
          "Some books show a government deficit as more demand, and others show it as less supply, because public savings fall. Either way, the real interest rate rises and private investment falls. This is crowding out, which returns in Unit 5.",
        ],
      ],
      "More saving: lower rate. More borrowing: higher rate.",
    ),
  ],
  terms: {
    "Loanable funds market":
      "A model in which saving and borrowing set the real interest rate.",
    "National savings": "Private savings plus public savings.",
    "Public savings":
      "The government’s budget balance: positive in a surplus, negative in a deficit.",
    "Net capital inflow":
      "Foreign money that comes in to buy a country’s assets minus the country’s own money that goes out.",
    "Investment tax credit": "A cut in taxes for firms that buy new capital.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the rate",
      body: "One point on many free-response questions is for the label on the vertical axis.",
      transferQuestion:
        "A question asks for the effect of a government deficit on interest rates. Which market do you draw, and what do you write on the vertical axis?",
      feedback:
        "The loanable funds market, with the real interest rate on the vertical axis. If the question asks what a central bank’s bond purchase does, draw the money market with the nominal rate.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
