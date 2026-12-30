import { bank as build, question, stimulus, table } from "../../../kit.js";

const sheet = stimulus(
  table(
    "River Bank. The required reserve ratio is 20%.",
    ["Assets", "Amount", "Liabilities", "Amount"],
    [
      ["Total reserves", "$60,000", "Demand deposits", "$200,000"],
      ["Loans", "$120,000", "Owner’s equity", "$30,000"],
      ["Treasury bonds", "$50,000", "—", "—"],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "sheet",
    1,
    "easy",
    "In a bank’s balance sheet, what is a customer’s checking account?",
    [
      [
        "An asset, because the bank holds the money",
        "The bank owes this money to the customer.",
      ],
      ["A liability, because the bank owes it to the customer", null],
      ["A loan, because the bank lent it out", "Loans are what others owe the bank."],
      ["Owner’s equity, because it belongs to the bank", "It belongs to the customer."],
    ],
    "A",
    "The customer can ask for the money at any time.",
    "Who owes whom?",
  ),
  question(
    "multiplier",
    3,
    "easy",
    "The required reserve ratio is 5%. What is the largest possible money multiplier?",
    [
      ["5", "Divide 1 by the ratio."],
      ["0.05", "This is the ratio itself."],
      ["95", "This is the percentage that can be lent."],
      ["20", null],
    ],
    "B",
    "1 ÷ 0.05 = 20.",
    "1 ÷ the ratio.",
  ),
  question(
    "rounds",
    2,
    "easy",
    "How does a bank create money?",
    [
      ["It makes loans, which become new deposits.", null],
      ["It raises its interest rates.", "This does not add deposits."],
      ["It keeps all of its deposits as reserves.", "Then it would lend nothing."],
      ["It prints currency.", "Only the central bank issues currency."],
    ],
    "C",
    "The borrower spends the loan, and the seller deposits it. The first deposit is still there.",
    "Where does the money from a loan end up?",
  ),
  question(
    "sheet",
    3,
    "medium",
    "What are River Bank’s excess reserves?",
    [
      ["$60,000", "These are its total reserves."],
      ["$40,000", "These are its required reserves."],
      ["$20,000", null],
      ["$140,000", "This subtracts reserves from deposits."],
    ],
    "A",
    "Required: 20% of $200,000 = $40,000. Excess: 60,000 − 40,000 = $20,000.",
    "First find what it must keep.",
    sheet,
  ),
  question(
    "multiplier",
    3,
    "medium",
    "If River Bank lends all of its excess reserves, what is the largest possible change in the money supply?",
    [
      ["$20,000", "This is only the first loan."],
      ["$300,000", "This multiplies all of the reserves."],
      ["$1,000,000", "This multiplies the deposits."],
      ["$100,000", null],
    ],
    "B",
    "20,000 × (1 ÷ 0.20) = $100,000.",
    "Excess reserves × the multiplier.",
    sheet,
  ),
  question(
    "multiplier",
    3,
    "medium",
    "A man deposits $2,000 in cash that he had kept at home. The required reserve ratio is 10%. What is the largest possible increase in the money supply?",
    [
      ["$20,000", "This multiplies the entire deposit. The $2,000 was already money."],
      ["$18,000", null],
      ["$1,800", "This is only the first loan."],
      ["$2,000", "The deposit itself is not new money."],
    ],
    "A",
    "Excess reserves are 90% of $2,000 = $1,800. 1,800 × 10 = $18,000.",
    "How much of the deposit can be lent?",
  ),
  question(
    "less",
    2,
    "medium",
    "The money supply grew by much less than the money multiplier predicted. What is a possible reason?",
    [
      [
        "The reserve ratio was lower than people thought.",
        "This would make the growth larger.",
      ],
      ["People deposited every loan in full.", "This is what the formula assumes."],
      ["Banks held on to some excess reserves.", null],
      [
        "Banks lent all that they could.",
        "This is an assumption of the formula as well.",
      ],
    ],
    "D",
    "Reserves that are not lent do not become new deposits.",
    "Which one breaks the chain of loans and deposits?",
  ),
  question(
    "multiplier",
    3,
    "hard",
    "The central bank buys a $1 million bond from a bank. The required reserve ratio is 10%. How does the largest possible change in the money supply compare with that of a $1 million cash deposit by a customer?",
    [
      ["It is larger, because all $1 million is excess reserves.", null],
      [
        "It is the same, because the amounts are equal.",
        "Part of a customer’s deposit must be kept as required reserves.",
      ],
      [
        "It is zero, because no one made a deposit.",
        "The bank’s new reserves can be lent.",
      ],
      [
        "It is smaller, because the bank gives up a bond.",
        "The bank has more reserves to lend, not fewer.",
      ],
    ],
    "D",
    "The sale of a bond adds no deposits, so no new reserves are required: 1 × 10 = $10 million. The cash deposit gives 0.9 × 10 = $9 million.",
    "In which case must the bank keep part of the money?",
  ),
]);
