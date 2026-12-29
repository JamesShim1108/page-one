import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "Every purchase that crosses a border is written down twice, and in the end the two columns match.",
  minutes: 9,
  learningGoals: [
    "MEA-4.A Define the current account, the capital and financial account, and the balance of payments, and calculate each one.",
  ],
  bigIdea:
    "The current account records trade and income, the capital and financial account records assets, and together they add up to zero.",
  context:
    "So far, the country in the model has mostly kept to itself. Open the border, and start by counting what goes through.",
  sections: [
    section(
      "accounts",
      "Two accounts",
      [
        "The balance of payments is a record of a country’s transactions with the rest of the world over a year. It has two parts.",
        table(
          "What goes where",
          ["Account", "What it records", "Examples"],
          [
            [
              "Current account (CA)",
              "Trade in goods and services, income from abroad, and gifts",
              "Exports and imports, dividends from foreign stocks, money sent to family",
            ],
            [
              "Capital and financial account (CFA)",
              "Purchases and sales of assets",
              "Stocks, bonds, factories, land",
            ],
          ],
        ),
        "A quick test: did someone buy a thing to use, or a thing to own that pays later? A thing to use goes in the current account. An asset goes in the capital and financial account.",
        sort(
          "Which account is it?",
          "These are transactions of the United States.",
          ["Current account", "Capital and financial account"],
          [
            ["An American buys a Japanese car.", 0, "It is an import of a good."],
            ["A Japanese firm buys a factory in Ohio.", 1, "A factory is an asset."],
            [
              "A nurse in Texas sends $200 to her parents in the Philippines.",
              0,
              "It is a gift, called a unilateral transfer.",
            ],
            [
              "A German investor buys U.S. government bonds.",
              1,
              "Bonds are financial assets.",
            ],
            [
              "An American receives dividends from a British company.",
              0,
              "Income from an asset is in the current account. The purchase of the asset was not.",
            ],
          ],
        ),
      ],
      "Goods, income, and gifts in one. Assets in the other.",
    ),
    section(
      "signs",
      "Credits and debits",
      [
        "Money that comes into the country is a credit, with a plus sign. Money that goes out is a debit, with a minus sign. An export is a credit. So is the sale of a building to a foreigner.",
        "The current account = net exports + net income from abroad + net transfers.",
        order(
          "Find both accounts",
          "Exports are 250, imports are 320, net income from abroad is 20, and net transfers are −10, all in billions of dollars.",
          [
            "Net exports: 250 − 320 = −70.",
            "Add net income: −70 + 20 = −50.",
            "Add net transfers: −50 − 10 = −60.",
            "The current account has a deficit of $60 billion.",
            "So the capital and financial account has a surplus of $60 billion.",
          ],
          "The last step needs no other data, because the two accounts add up to zero.",
        ),
      ],
      "Money in: plus. Money out: minus.",
    ),
    section(
      "zero",
      "Why the sum is zero",
      [
        "Suppose that Americans buy $60 billion more from other countries than they sell. Foreigners now hold $60 billion. What can they do with dollars? Buy American goods, which would be exports, or American assets. If they do not buy goods, they buy assets, and that is the capital and financial account.",
        "CA + CFA = 0. A country with a current account deficit has a surplus of the same size in its capital and financial account.",
        [
          "A deficit is not a grade",
          "A current account deficit means that foreign savings are flowing in. This can pay for new investment, and it can also build up what the country owes to others.",
        ],
      ],
      "CA + CFA = 0.",
    ),
  ],
  terms: {
    "Balance of payments":
      "A record of all of a country’s transactions with the rest of the world in a period.",
    "Current account":
      "The part of the balance of payments for net exports, net income from abroad, and net transfers.",
    "Capital and financial account":
      "The part of the balance of payments for the purchase and sale of assets across borders.",
    "Balance of trade": "Net exports: the value of exports minus the value of imports.",
    "Unilateral transfer":
      "Money sent across a border as a gift, with nothing given in return.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow one purchase",
      body: "Many questions describe one transaction and ask what it does to each account.",
      transferQuestion:
        "A Canadian pension fund buys $50 million of stock in a U.S. company. What happens to the U.S. capital and financial account?",
      feedback:
        "Money flows in to buy an asset, so it is a credit: the account moves toward a surplus by $50 million. The current account does not change with the purchase. Later, the dividends that the fund receives will be a debit in the U.S. current account.",
    },
  ],
  sourceIds: ["princeton", "fiveable-6", "albert-6"],
});
