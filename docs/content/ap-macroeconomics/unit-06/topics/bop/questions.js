import { bank as build, question, stimulus, table } from "../../../kit.js";

const year = stimulus(
  table(
    "Transactions of Palma with other countries (billions of dollars)",
    ["Item", "Amount"],
    [
      ["Exports", "180"],
      ["Imports", "230"],
      ["Net income from abroad", "15"],
      ["Net unilateral transfers", "−5"],
    ],
  ),
);

export const bank = build("6.1", [
  question(
    "accounts",
    1,
    "easy",
    "Which transaction is recorded in a country’s capital and financial account?",
    [
      ["An import of coffee", "Trade in goods is in the current account."],
      ["A foreigner’s purchase of an office building", null],
      ["Interest received on a foreign bond", "This is income, in the current account."],
      [
        "Money sent home by a worker abroad",
        "This is a transfer, in the current account.",
      ],
    ],
    "D",
    "A building is an asset, and purchases of assets are in this account.",
    "Which one is an asset that changes hands?",
  ),
  question(
    "accounts",
    1,
    "easy",
    "What is the balance of trade?",
    [
      [
        "Income from abroad minus income paid abroad",
        "This is net income, another part of the current account.",
      ],
      ["The value of a country’s currency", "This is the exchange rate."],
      ["The sum of all accounts", "This is always zero."],
      ["Exports minus imports", null],
    ],
    "A",
    "It is also called net exports, and it is the largest part of the current account in most countries.",
    "Which two flows does trade have?",
  ),
  question(
    "signs",
    3,
    "easy",
    "An American company sells a machine to a firm in Chile. How is this recorded in the U.S. balance of payments?",
    [
      ["As a credit in the current account", null],
      [
        "As a credit in the capital and financial account",
        "A machine is a good rather than a financial asset.",
      ],
      [
        "As a debit in the capital and financial account",
        "It is a sale of a good, and money comes in.",
      ],
      ["As a debit in the current account", "Money comes in, so it is a credit."],
    ],
    "C",
    "It is an export, and money flows into the United States.",
    "Which way does the money go?",
  ),
  question(
    "signs",
    3,
    "medium",
    "What is Palma’s current account balance?",
    [
      ["−$50 billion", "This is only the balance of trade."],
      ["−$30 billion", "Transfers of −5 are subtracted, not added."],
      ["−$40 billion", null],
      ["$40 billion", "Imports must be subtracted."],
    ],
    "A",
    "(180 − 230) + 15 − 5 = −$40 billion.",
    "Net exports, then income, then transfers.",
    year,
  ),
  question(
    "zero",
    3,
    "medium",
    "What is the balance of Palma’s capital and financial account?",
    [
      ["−$40 billion", "The two accounts have opposite signs."],
      ["$0", "The sum of the two accounts is zero, but each one alone is not."],
      ["$50 billion", "This is the trade deficit with its sign changed."],
      ["$40 billion", null],
    ],
    "B",
    "CA + CFA = 0, so CFA = −(−40) = $40 billion.",
    "What do the two accounts add up to?",
    year,
  ),
  question(
    "zero",
    2,
    "medium",
    "A country has a current account deficit. What else must be true?",
    [
      ["Its government has a budget deficit.", "This is a different balance."],
      ["It is a net seller of assets.", null],
      [
        "It has a deficit in its other account as well.",
        "Then the two could not add up to zero.",
      ],
      [
        "Its currency has no value in other countries.",
        "Foreigners hold it and use it to buy assets.",
      ],
    ],
    "A",
    "It sells more assets to foreigners than it buys from them, so its capital and financial account has a surplus.",
    "What can foreigners do with the money that they earn?",
  ),
  question(
    "accounts",
    3,
    "medium",
    "An American buys shares in a German company, and a year later she receives dividends. In which U.S. accounts are the purchase and the dividends?",
    [
      ["Both are in the current account.", "Shares are assets."],
      ["Both are in the capital and financial account.", "Dividends are income."],
      [
        "The purchase is in the capital and financial account. The dividends are not.",
        null,
      ],
      [
        "The dividends are in the capital and financial account, and the purchase is not.",
        "This is the wrong way around.",
      ],
    ],
    "D",
    "Buying an asset is one thing. The income that it brings later is another.",
    "Which one is an asset, and which one is income?",
  ),
  question(
    "zero",
    2,
    "hard",
    "“Our current account deficit rose this year, so we must be sending more savings abroad.” What is the error in this statement?",
    [
      ["A larger deficit means that more foreign savings are coming in.", null],
      [
        "Savings are not part of the balance of payments.",
        "They cross borders as purchases of assets.",
      ],
      ["A deficit means that both accounts fell.", "One falls, and the other rises."],
      ["A current account deficit cannot rise.", "It can."],
    ],
    "D",
    "CA + CFA = 0. If the current account falls, the capital and financial account rises, which is a net capital inflow.",
    "In which direction does capital flow when the CFA has a surplus?",
  ),
]);
