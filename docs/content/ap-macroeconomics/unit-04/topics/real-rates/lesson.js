import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "A loan at 7% may cost you 7%, or 2%, or nothing. It depends on inflation.",
  minutes: 7,
  learningGoals: [
    "MEA-3.B Define nominal and real interest rates, explain how they are related to expected inflation, and calculate them.",
  ],
  bigIdea:
    "The nominal rate is the expected real rate plus expected inflation, and the real rate that you end up with is the nominal rate minus actual inflation.",
  context:
    "Unit 2 showed who wins and loses from surprise inflation. This topic turns that into an equation.",
  sections: [
    section(
      "two",
      "Two rates",
      [
        "The nominal interest rate is the one in the contract. It says how many extra dollars you will pay. The real interest rate says how much extra buying power you will pay.",
        "Real interest rate = nominal interest rate − inflation rate.",
        "You lend $100 at 6%. A year later, you have $106. If prices rose by 4%, it takes $104 to buy what $100 used to buy. You are ahead by about 2%, and this is the real rate.",
      ],
      "Real = nominal − inflation.",
    ),
    section(
      "expect",
      "Before and after",
      [
        "When a loan is made, no one knows what inflation will be. Both sides have to guess. So the nominal rate is set like this: nominal rate = expected real rate + expected inflation.",
        "After the loan is repaid, you know what inflation really was. The actual real rate = nominal rate − actual inflation.",
        order(
          "Who won?",
          "A bank wants a real return of 3% and expects inflation of 2%. Inflation turns out to be 6%.",
          [
            "Set the nominal rate: 3 + 2 = 5%.",
            "Wait a year, and learn that inflation was 6%.",
            "Find the actual real rate: 5 − 6 = −1%.",
            "Compare it with the 3% that the bank wanted.",
            "Inflation was higher than expected, so the borrower won.",
          ],
          "The nominal rate never changed. What changed was what the money could buy.",
        ),
        sort(
          "What does the actual real rate turn out to be?",
          "The nominal rate comes first, and then actual inflation.",
          ["Positive", "Zero", "Negative"],
          [
            ["7% and 4%", 0, "7 − 4 = 3%."],
            ["3% and 5%", 2, "3 − 5 = −2%. The lender lost buying power."],
            ["4% and 4%", 1, "4 − 4 = 0."],
            ["1% and −2%", 0, "1 − (−2) = 3%. Deflation raises the real rate."],
          ],
        ),
      ],
      "Expected inflation sets the rate. Actual inflation decides who gains.",
    ),
    section(
      "which",
      "Which rate goes where",
      [
        "Two markets are coming. The money market uses the nominal rate, because it is about holding money, which loses both the real return and inflation. The loanable funds market uses the real rate, because savers and investors look years ahead and care about buying power.",
        [
          "A mnemonic",
          "Money market: nominal. Loanable funds: real. Write it at the top of your scratch paper on exam day.",
        ],
      ],
      "Money: nominal. Loanable funds: real.",
    ),
  ],
  terms: {
    "Nominal interest rate":
      "The rate in the loan contract, not corrected for inflation.",
    "Real interest rate":
      "The interest rate corrected for inflation: nominal rate minus inflation.",
    "Expected inflation":
      "The inflation that people think will happen, which they build into interest rates and wages.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Watch the word expected",
      body: "Many questions give both expected and actual inflation, and only one of them belongs in the answer.",
      transferQuestion:
        "The nominal rate is 8%. Expected inflation was 3%, and actual inflation was 5%. What was the expected real rate, and what is the actual real rate?",
      feedback:
        "Expected: 8 − 3 = 5%. Actual: 8 − 5 = 3%. Borrowers gained, because they paid less in real terms than they had agreed to.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
