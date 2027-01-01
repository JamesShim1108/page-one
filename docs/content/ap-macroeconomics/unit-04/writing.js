// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A central bank and a small bank",
    headline:
      "Interpret a balance sheet, calculate the monetary expansion, and trace a policy to the price level.",
    kind: "Long question",
    prompt:
      "The country of Tessin has limited reserves and a required reserve ratio of 10%. Its economy has a recessionary gap. The table shows the balance sheet of Alder Bank. (The country, the bank, and the numbers are made up for practice.)",
    blocks: [
      table(
        "Alder Bank",
        ["Assets", "Amount", "Liabilities", "Amount"],
        [
          ["Total reserves", "$90,000", "Demand deposits", "$500,000"],
          ["Loans", "$380,000", "Owner’s equity", "$70,000"],
          ["Treasury bonds", "$100,000", "—", "—"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate Alder Bank’s required reserves. Show your work.",
        points: [
          [
            "Required reserves",
            "Earn the point for $50,000, with the work shown: 0.10 × 500,000.",
          ],
        ],
        answer: "0.10 × $500,000 = $50,000.",
        review: ["4.4", "sheet", "Read a balance sheet"],
      },
      {
        id: "a2",
        ask: "What is the largest amount that Alder Bank can lend now?",
        points: [
          [
            "Excess reserves",
            "Earn the point for $40,000, from 90,000 − 50,000, or the answer that fits (a) (i).",
          ],
        ],
        answer: "Its excess reserves: 90,000 − 50,000 = $40,000.",
        review: ["4.4", "sheet", "Read a balance sheet"],
      },
      {
        id: "a3",
        ask: "A customer deposits $10,000 in cash. Calculate the largest possible change in the money supply that results. Show your work.",
        points: [
          [
            "Change in the money supply",
            "Earn the point for $90,000, with the work shown: 9,000 × 10.",
          ],
        ],
        answer:
          "The bank must keep $1,000 of the deposit, so excess reserves rise by $9,000. 9,000 × (1 ÷ 0.10) = $90,000. The $10,000 was already money.",
        review: ["4.4", "multiplier", "The money multiplier"],
      },
      {
        id: "b1",
        ask: "To close the recessionary gap, should the central bank of Tessin buy or sell bonds?",
        points: [["Action", "Earn the point for buy bonds."]],
        answer: "It should buy bonds.",
        review: ["4.6", "limited", "The classic tools: limited reserves"],
      },
      {
        id: "b2",
        ask: "Describe a correctly labeled graph of the money market that shows the effect of this action on the nominal interest rate.",
        points: [
          [
            "Graph",
            "Earn the point for the nominal interest rate on the vertical axis, the quantity of money on the horizontal axis, a downward-sloping money demand, and a vertical money supply.",
          ],
          [
            "Shift",
            "Earn the point for money supply shifts right, and the nominal interest rate falls.",
          ],
        ],
        answer:
          "The vertical axis is the nominal interest rate, and the horizontal axis is the quantity of money. Money demand slopes down, and money supply is vertical. Money supply shifts right, and the nominal interest rate falls from i₁ to i₂.",
        review: ["4.5", "shifts", "What shifts each curve"],
      },
      {
        id: "c1",
        ask: "Explain how the change in the interest rate affects real GDP and the price level in the short run.",
        points: [
          [
            "Investment",
            "Earn the point for stating that a lower rate raises investment, or other spending that people borrow for.",
          ],
          ["Aggregate demand", "Earn the point for stating that AD shifts right."],
          [
            "Results",
            "Earn the point for stating that real GDP and the price level both rise.",
          ],
        ],
        answer:
          "Borrowing is cheaper, so firms invest more, and households buy more homes and cars. AD shifts right, and real GDP and the price level both rise.",
        review: ["4.6", "chain", "The chain"],
      },
      {
        id: "d1",
        ask: "The central bank bought $2 billion in bonds from banks, and the money supply rose by only $11 billion. Is this more or less than the largest possible change? Give one reason for the difference.",
        points: [
          [
            "Comparison with a reason",
            "Earn the point for less than $20 billion, because banks held excess reserves or people held cash.",
          ],
        ],
        answer:
          "It is less than the largest possible change, 2 × 10 = $20 billion. Banks may have kept some excess reserves, or people may have held part of their loans as cash.",
        review: ["4.4", "less", "Why it is less in real life"],
      },
    ],
    alternate:
      "In (c), you may begin with consumption that depends on interest, such as cars, in place of investment.",
    errors: [
      "Giving $100,000 in (a) (iii). The first $10,000 was already part of the money supply.",
      "Putting the real interest rate on the money market graph.",
      "Jumping from “rates fall” to “GDP rises” in (c). The link is investment and AD.",
      "Writing in (d) that the multiplier is wrong. It gives the largest change, not the usual one.",
    ],
  }),
  frq(4, 2, {
    title: "Ample reserves in Norden",
    headline: "Select the appropriate policy tool, and calculate a real interest rate.",
    kind: "Short question",
    prompt:
      "The banking system of Norden has ample reserves. Inflation is higher than the central bank wants. Lenders and borrowers expect inflation of 4% next year, and lenders want a real return of 2%. (The country is made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Name an action that the central bank should take to bring inflation down, given its banking system.",
        points: [
          [
            "Action",
            "Earn the point for raise interest on reserves, or raise its administered rates.",
          ],
        ],
        answer: "It should raise the interest rate that it pays on reserves.",
        review: ["4.6", "ample", "What the Fed does now: ample reserves"],
      },
      {
        id: "b1",
        ask: "Would selling a small amount of bonds have the same effect on interest rates? Explain.",
        points: [
          [
            "Judgment with a reason",
            "Earn the point for no, because banks have so many reserves that a small change in the quantity does not change the rate.",
          ],
        ],
        answer:
          "No. Banks already hold more reserves than they need, so a small change in the quantity of reserves does not move the rate.",
        review: ["4.6", "ample", "What the Fed does now: ample reserves"],
      },
      {
        id: "c1",
        ask: "Calculate the nominal interest rate on new one-year loans. Show your work.",
        points: [["Nominal rate", "Earn the point for 6%, with the work shown: 2 + 4."]],
        answer: "Expected real rate + expected inflation = 2 + 4 = 6%.",
        review: ["4.2", "expect", "Before and after"],
      },
      {
        id: "d1",
        ask: "The policy works faster than anyone expected, and actual inflation is 1%. Calculate the actual real interest rate on these loans.",
        points: [
          [
            "Actual real rate",
            "Earn the point for 5%, from 6 − 1, or the answer that fits (c).",
          ],
        ],
        answer: "6 − 1 = 5%.",
        review: ["4.2", "expect", "Before and after"],
      },
      {
        id: "d2",
        ask: "Who gains from this surprise, borrowers or lenders? Explain.",
        points: [
          [
            "Who gains with a reason",
            "Earn the point for lenders, because the real rate that they earn, 5%, is higher than the 2% that they expected.",
          ],
        ],
        answer:
          "Lenders. They expected a real return of 2% and earned 5%. Borrowers repay in money that buys more than anyone had expected.",
        review: ["4.2", "expect", "Before and after"],
      },
    ],
    alternate:
      "In (a), “raise the discount rate” can also be accepted, because it is an administered rate, but interest on reserves is the main tool.",
    errors: [
      "Answering (a) with “sell bonds” or “raise the reserve requirement.” These are tools for limited reserves.",
      "Subtracting in (c). Lenders add expected inflation to the return that they want.",
      "Using expected inflation in (d) (i). The question asks what happened.",
    ],
  }),
];
