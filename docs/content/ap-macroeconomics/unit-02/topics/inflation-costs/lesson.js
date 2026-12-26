import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "When inflation surprises people, money moves from one pocket to another, and no one voted for it.",
  minutes: 7,
  learningGoals: [
    "MEA-1.H Explain the costs that unexpected inflation or deflation places on people and on the economy.",
  ],
  bigIdea:
    "Unexpected inflation helps those who owe a fixed amount of money and hurts those who are owed it.",
  context: "You can measure inflation. This topic asks who should worry about it.",
  sections: [
    section(
      "surprise",
      "Winners and losers",
      [
        "Suppose that you lend a friend $100 for a year at 5% interest, and you both expect prices to rise by 2%. Then prices rise by 8%. You get $105 back, and it buys less than your $100 did. Your friend wins, and you lose.",
        "Unexpected inflation moves wealth from lenders to borrowers. The word unexpected matters. If you had known, you would have asked for more interest.",
        sort(
          "Inflation is much higher than anyone expected. Who gains?",
          "All of the amounts were fixed before.",
          ["Gains", "Loses"],
          [
            [
              "A family with a 30-year home loan at a fixed rate",
              0,
              "They repay in dollars that are worth less.",
            ],
            ["The bank that made the loan", 1, "The payments that it receives buy less."],
            [
              "A retired woman whose pension is $2,000 a month",
              1,
              "Her income is fixed, and prices are not.",
            ],
            [
              "A government with a large debt at a fixed rate",
              0,
              "It is a borrower too.",
            ],
            [
              "A worker whose two-year contract sets a raise of 2% a year",
              1,
              "Her real wage falls.",
            ],
            ["A saver with cash under the mattress", 1, "The cash buys less each year."],
          ],
        ),
      ],
      "Borrowers gain, lenders lose.",
    ),
    section(
      "costs",
      "Costs for everyone",
      [
        table(
          "Even expected inflation has costs",
          ["Cost", "What happens"],
          [
            [
              "Shoe-leather costs",
              "People waste time keeping as little cash as possible",
            ],
            ["Menu costs", "Firms spend money to change prices, menus, and websites"],
            [
              "Uncertainty",
              "Firms and families put off long-term plans, because they cannot tell what money will be worth",
            ],
          ],
        ),
        "Some contracts protect people with a cost-of-living adjustment, which raises a payment along with the CPI. U.S. Social Security payments work this way.",
      ],
      "Time, menus, and doubt.",
    ),
    section(
      "deflation",
      "Falling prices are no gift",
      [
        "Unexpected deflation turns the story around. Borrowers have to repay in dollars that are worth more, so lenders gain. Buyers may wait for prices to fall further, and firms that cannot sell lay off workers.",
      ],
      "Deflation: lenders gain, borrowers lose.",
    ),
  ],
  terms: {
    "Unexpected inflation":
      "Inflation that is higher than people had planned for when they made their agreements.",
    "Fixed income":
      "An income that stays the same number of dollars, whatever happens to prices.",
    "Menu costs": "The cost to firms of changing their prices.",
    "Shoe-leather costs":
      "The time and effort that people spend to avoid holding cash when prices rise.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "How lenders protect themselves",
      body: "Lenders are not foolish. If they expect inflation, they add it to the interest rate.",
      transferQuestion:
        "A bank wants to earn 3% after inflation, and it expects prices to rise by 4%. What rate should it charge? What if inflation turns out to be 6%?",
      feedback:
        "It should charge about 3 + 4 = 7%. If inflation is 6%, the bank really earns only 7 − 6 = 1%. You will meet this in Unit 4 as nominal and real interest rates.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
