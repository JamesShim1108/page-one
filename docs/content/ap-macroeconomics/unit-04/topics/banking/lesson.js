import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "A bank lends out most of what you deposit, and that is how most money is made.",
  minutes: 12,
  learningGoals: [
    "POL-2.A Define key terms of banking, explain how banks expand the money supply, and calculate the effect with balance sheets.",
  ],
  bigIdea:
    "A bank can lend its excess reserves, the loan becomes a new deposit somewhere else, and the total can grow by up to excess reserves times 1 ÷ the reserve requirement.",
  context: "You know what money is. This topic shows where it comes from.",
  sections: [
    section(
      "sheet",
      "Read a balance sheet",
      [
        "A bank’s balance sheet has two sides that always match. Assets are what the bank owns or is owed: reserves and loans. Liabilities are what it owes to others: your deposit is one.",
        table(
          "First Bank, with a reserve requirement of 10%",
          ["Assets", "Amount", "Liabilities", "Amount"],
          [
            ["Required reserves", "$10,000", "Demand deposits", "$100,000"],
            ["Excess reserves", "$5,000", "Owner’s equity", "$20,000"],
            ["Loans", "$75,000", "—", "—"],
            ["Treasury bonds", "$30,000", "—", "—"],
          ],
        ),
        "Required reserves = the required reserve ratio × demand deposits. Here, 10% of $100,000 is $10,000. The bank holds $15,000 in reserves, so $5,000 is excess. It can lend the $5,000, and no more.",
        "This is fractional reserve banking. The bank keeps a fraction of deposits and lends the rest.",
        [
          "In the United States today",
          "The Federal Reserve cut the reserve requirement to zero in March 2020. Exam questions about limited reserves still give you a ratio, so learn the method.",
        ],
      ],
      "Excess = total reserves − required reserves.",
    ),
    section(
      "rounds",
      "One deposit, many loans",
      [
        "You put $1,000 in cash into First Bank. It keeps $100 and lends $900 to a woman who buys a used car. The seller puts the $900 into Second Bank, which keeps $90 and lends $810. And so on.",
        table(
          "Money from a $1,000 deposit",
          ["Bank", "New deposit", "Kept", "Lent"],
          [
            ["First", "$1,000", "$100", "$900"],
            ["Second", "$900", "$90", "$810"],
            ["Third", "$810", "$81", "$729"],
            ["All banks", "$10,000", "$1,000", "$9,000"],
          ],
        ),
        "Your $1,000 was money before, as cash. Now there are $10,000 in deposits. The banks have made $9,000 of new money.",
        graph(
          "Slide the reserve requirement, and watch the multiplier",
          "A curve that falls steeply from 20 at a requirement of 5 percent to 10 at 10 percent, 5 at 20 percent, and 2.5 at 40 percent.",
          [0, 0.5],
          [0, 22],
          {
            ticks: { x: 0.1, y: 5 },
            axisLabels: { x: "Reserve requirement", y: "Multiplier" },
            sliders: [
              {
                name: "r",
                label: "Reserve requirement",
                min: 0.05,
                max: 0.4,
                step: 0.05,
                value: 0.1,
              },
            ],
            functions: [{ expr: "1/x", domain: [0.046, 0.5] }],
            points: [{ at: ["r", "1/r"], label: "Requirement {r}", position: "ne" }],
          },
        ),
      ],
      "Loans become deposits.",
    ),
    section(
      "multiplier",
      "The money multiplier",
      [
        "The largest possible multiplier is 1 ÷ the required reserve ratio. With 10%, it is 10.",
        order(
          "Find the largest change in the money supply",
          "Someone deposits $500 in cash. The reserve requirement is 20%.",
          [
            "Required reserves: 20% of 500 = $100.",
            "Excess reserves: 500 − 100 = $400.",
            "Multiplier: 1 ÷ 0.20 = 5.",
            "New loans, and so new money: 400 × 5 = $2,000.",
            "Total deposits rise by 500 + 2,000 = $2,500.",
          ],
          "The $500 was already money, so it is not part of the change in the money supply.",
        ),
        [
          "Cash or the central bank?",
          "If the $500 comes from a customer’s pocket, the money supply rises by up to $2,000. If the central bank pays the bank for a $500 bond, all $500 is excess reserves, and the money supply rises by up to 500 × 5 = $2,500.",
        ],
      ],
      "Excess reserves × 1 ÷ rr.",
    ),
    section(
      "less",
      "Why it is less in real life",
      [
        sort(
          "What does it do to the real expansion?",
          "Compare it with the largest possible one.",
          ["Makes it smaller", "Allows the maximum"],
          [
            [
              "Banks keep some excess reserves.",
              0,
              "Money that is not lent does not become a new deposit.",
            ],
            [
              "People keep part of their loans as cash.",
              0,
              "Cash in a drawer is not a deposit, so no bank can lend it.",
            ],
            [
              "Every loan is deposited in full, and banks lend all that they can.",
              1,
              "These are the assumptions behind the formula.",
            ],
            [
              "Few firms want to borrow in a recession.",
              0,
              "No borrower means no loan and no new deposit.",
            ],
          ],
        ),
        "The money multiplier can also be measured. It is the money supply divided by the monetary base.",
      ],
      "The formula gives a maximum.",
    ),
  ],
  terms: {
    "Fractional reserve banking":
      "A system in which banks keep only part of their deposits as reserves and lend the rest.",
    "Demand deposit":
      "Money in a checking account, which the owner can take out at any time.",
    "Required reserves":
      "The reserves that a bank must hold: the required reserve ratio times demand deposits.",
    "Excess reserves": "Reserves above the required amount, which a bank can lend.",
    "Balance sheet":
      "A table of what a bank owns (assets) and what it owes (liabilities).",
    "Money multiplier":
      "The money supply divided by the monetary base. Its largest value is 1 ÷ the required reserve ratio.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One bank or all banks?",
      body: "Read the question twice. A single bank can lend only its excess reserves. The whole system can lend a multiple of them.",
      transferQuestion:
        "A bank has $200,000 in demand deposits and $50,000 in reserves. The requirement is 10%. How much can this bank lend now? How much could the whole system lend?",
      feedback:
        "Required reserves are $20,000, so excess reserves are $30,000. This bank can lend $30,000. The system could lend up to 30,000 × 10 = $300,000.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "fed-reserves"],
});
