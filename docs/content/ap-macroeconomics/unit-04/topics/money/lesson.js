import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "Shells, silver, cigarettes, and numbers on a screen have all been money. What do they share?",
  minutes: 7,
  learningGoals: [
    "MEA-3.C Define money and its functions, and calculate measures of money.",
  ],
  bigIdea:
    "Money is whatever people accept as payment, and it is counted in circles: the monetary base, M1, and M2.",
  context: "You have compared money with other assets. Now define it, and count it.",
  sections: [
    section(
      "jobs",
      "Three jobs",
      [
        "Anything that does three jobs well can be money.",
        table(
          "The functions of money",
          ["Function", "What it means", "Without it"],
          [
            [
              "Medium of exchange",
              "People accept it as payment",
              "You would have to barter: find a baker who wants a haircut",
            ],
            [
              "Unit of account",
              "Prices are stated in it",
              "Every good would have a price in every other good",
            ],
            [
              "Store of value",
              "It keeps its value until you need it",
              "You would have to spend it today",
            ],
          ],
        ),
        sort(
          "Which job is money doing?",
          "One function stands out in each sentence.",
          ["Medium of exchange", "Unit of account", "Store of value"],
          [
            ["You pay $3 for a coffee.", 0, "Money changes hands for a good."],
            [
              "You compare two phones: one is $400, and the other is $650.",
              1,
              "Nothing has been bought. Money is the measuring stick.",
            ],
            [
              "You put $200 in a jar for next summer.",
              2,
              "You are moving buying power into the future.",
            ],
            ["A company reports sales of $2 billion.", 1, "Money is used to measure."],
            [
              "A farmer sells wheat for cash and buys shoes with it.",
              0,
              "Money stands between the two trades.",
            ],
          ],
        ),
        "Today’s dollar is fiat money. It has no value of its own, and you cannot trade it for gold. It works because people accept it and expect others to.",
      ],
      "Exchange, account, store.",
    ),
    section(
      "measures",
      "How much is there?",
      [
        table(
          "From narrow to wide",
          ["Measure", "What it includes"],
          [
            [
              "Monetary base (M0 or MB)",
              "Currency in circulation, and the reserves of banks",
            ],
            ["M1", "Currency in circulation, checkable deposits, and savings deposits"],
            ["M2", "M1, small time deposits, and shares in retail money market funds"],
          ],
        ),
        "The most liquid forms are in M1. Everything in M1 is also in M2. Savings deposits used to be in M2 only. The Federal Reserve has counted them in M1 since May 2020, so an older book may say something else.",
        [
          "Not money",
          "A credit card is a way to borrow. You pay with money later. Stocks and bonds are not money either, because a shop will not take them.",
        ],
      ],
      "Base, M1, M2.",
    ),
    section(
      "change",
      "Moving money around",
      [
        "If you take $100 out of your checking account in cash, M1 does not change. Deposits fall by $100, and currency in circulation rises by $100. Both are in M1. Only its makeup has changed.",
        "Cash in a bank’s vault is not counted in M1. It is part of the bank’s reserves.",
      ],
      "A withdrawal changes the form, not the total.",
    ),
  ],
  terms: {
    Money: "Any asset that people accept as a means of payment.",
    "Medium of exchange": "The function of money as something accepted in payment.",
    "Unit of account": "The function of money as a measure of value.",
    "Store of value": "The function of money as a way to keep buying power for later.",
    "Monetary base": "Currency in circulation plus bank reserves.",
    M1: "Currency in circulation, checkable deposits, and savings deposits.",
    M2: "M1 plus small time deposits and shares in retail money market funds.",
    "Fiat money": "Money with no value of its own that works because people accept it.",
  },
  connections: [
    {
      type: "Think again",
      title: "When money fails",
      body: "In a very high inflation, prices may double every few weeks.",
      transferQuestion: "Which function does money lose first? What might people do?",
      feedback:
        "It loses its value as a store first. People spend it the day they get it, or they change it into goods or a foreign currency. If it goes on, shops begin to set prices in the foreign currency, and the money stops being a unit of account as well.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "fed-money"],
});
