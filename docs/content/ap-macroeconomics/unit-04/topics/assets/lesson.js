import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "Cash, bonds, and stocks are three ways to hold wealth. Each one gives you something and takes something away.",
  minutes: 9,
  learningGoals: [
    "MEA-3.A Define liquidity, rate of return, and risk, and explain how the price of existing bonds is related to interest rates.",
  ],
  bigIdea:
    "Money is the most liquid asset and earns little, and when interest rates rise, the price of existing bonds falls.",
  context:
    "Unit 3 had two kinds of buyers who borrow: households and firms. This unit is about where the money comes from.",
  sections: [
    section(
      "choose",
      "Three things to compare",
      [
        "A financial asset is a claim to future payments. To choose one, compare three things. Liquidity is how quickly you can turn it into money without losing value. The rate of return is what it earns. Risk is the chance that you get back less than you expect.",
        table(
          "What each one offers",
          ["Asset", "Liquidity", "Usual return", "Risk"],
          [
            [
              "Cash and checking accounts",
              "Highest",
              "None or very low",
              "Low, but inflation eats it",
            ],
            ["Bonds", "Medium", "Interest", "Medium"],
            ["Stocks", "Medium", "Share of the profits, and a changing price", "High"],
          ],
        ),
        "A bond is a loan. You lend money to a government or a company, and it pays you interest until it pays you back. A stock is a small piece of a company. You own it, for better or worse.",
        sort(
          "Loan or ownership?",
          "Decide what the investor holds.",
          ["Bond", "Stock", "Money"],
          [
            [
              "It pays $50 a year for ten years and then $1,000.",
              0,
              "Fixed interest and a date for repayment are the marks of a loan.",
            ],
            [
              "It gives you a vote at the company’s yearly meeting.",
              1,
              "Owners vote. Lenders do not.",
            ],
            [
              "You can use it to buy lunch today.",
              2,
              "It is accepted as payment, so it is fully liquid.",
            ],
            [
              "It is worth nothing if the company fails, and there is no limit to what it may earn.",
              1,
              "Owners take the most risk.",
            ],
          ],
        ),
      ],
      "Liquidity, return, risk.",
    ),
    section(
      "bonds",
      "Bond prices and interest rates",
      [
        "You own a bond that pays $50 a year. When you bought it for $1,000, new bonds paid 5% too. Now rates go up, and new bonds pay $80 a year for $1,000. Who would give you $1,000 for yours? No one. To sell it, you have to cut the price.",
        table(
          "A bond that pays $50 a year and never ends",
          ["Interest rate in the market", "Price at which it earns that rate"],
          [
            ["4%", "$1,250"],
            ["5%", "$1,000"],
            ["8%", "$625"],
            ["10%", "$500"],
          ],
        ),
        "The payment is fixed, so the price has to do the moving. When interest rates rise, the prices of bonds that were issued earlier fall. When rates fall, those prices rise.",
        [
          "Only the old ones",
          "A new bond simply offers the new rate. It is the previously issued bonds whose prices change.",
        ],
      ],
      "Rates up, old bond prices down.",
    ),
    section(
      "cost",
      "What it costs to hold money",
      [
        "Cash earns nothing. If you keep $1,000 in a drawer while bonds pay 5%, you give up $50 a year. This is the opportunity cost of holding money, and it is the interest rate. When rates rise, people want to hold less money. Keep this in mind for the money market in 4.5.",
      ],
      "The interest rate is the price of holding money.",
    ),
  ],
  terms: {
    Liquidity: "How quickly an asset can be turned into money without a loss of value.",
    "Rate of return": "What an asset earns in a year as a percentage of its price.",
    Risk: "The chance that an asset will pay less than expected.",
    Bond: "A loan to a government or a company that pays interest and is repaid on a set date.",
    Stock: "A share in the ownership of a company.",
    "Opportunity cost of holding money":
      "The interest that you could have earned by holding another asset.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "The same fact from the other side",
      body: "In 4.6, a central bank will buy a large number of bonds.",
      transferQuestion:
        "What does this do to the price of bonds? What does it do to interest rates?",
      feedback:
        "More buyers raise the price of bonds. A higher price for the same fixed payment means a lower rate of return, so interest rates fall.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
