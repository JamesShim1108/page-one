import { bank as build, question } from "../../../kit.js";

export const bank = build("2.5", [
  question(
    "surprise",
    2,
    "easy",
    "Inflation is higher than anyone expected. Who gains?",
    [
      ["People with a fixed pension", "Their dollars buy less than they had planned."],
      ["People who owe money at a fixed rate", null],
      ["People who keep their savings in cash", "Cash loses its value as prices rise."],
      [
        "Banks that have made loans at a fixed rate",
        "They are repaid in dollars that buy less.",
      ],
    ],
    "D",
    "They repay the same number of dollars, and each dollar is worth less.",
    "Who is glad to pay with money that has lost value?",
  ),
  question(
    "costs",
    1,
    "easy",
    "A restaurant must print new menus every month because prices keep rising. What is this cost called?",
    [
      ["A shoe-leather cost", "This is the effort of avoiding cash."],
      ["A sunk cost", "This is a cost that cannot be recovered, whatever its cause."],
      ["A transfer payment", "This is a payment from the government."],
      ["A menu cost", null],
    ],
    "A",
    "Changing prices takes time and money, and firms must do it more often when prices rise quickly.",
    "The name comes from this very example.",
  ),
  question(
    "deflation",
    2,
    "easy",
    "What does unexpected deflation do to people who have borrowed at a fixed rate?",
    [
      ["It hurts them, because they repay in dollars worth more.", null],
      [
        "It does not change anything, because the rate is fixed.",
        "The dollars that they pay are worth more.",
      ],
      [
        "It allows them to repay less than they borrowed.",
        "The number of dollars is set.",
      ],
      [
        "It helps them, because goods cost less.",
        "Their debt does not shrink, and their incomes may.",
      ],
    ],
    "C",
    "When prices fall, each dollar buys more, so the real burden of the debt grows.",
    "Turn the story of inflation around.",
  ),
  question(
    "surprise",
    3,
    "medium",
    "A bank lends at 6%, expecting inflation of 2%. Actual inflation is 7%. What is the result?",
    [
      [
        "The bank gains, because it receives 6%.",
        "After inflation, it earns less than nothing.",
      ],
      [
        "Neither side gains, because the rate was agreed.",
        "The rate was based on 2%, and inflation was 7%.",
      ],
      ["The borrower gains at the bank’s expense.", null],
      ["Both lose, because prices rose.", "What one side loses here, the other gains."],
    ],
    "A",
    "The bank wanted 4% after inflation and actually earns 6 − 7 = −1%. Wealth has moved to the borrower.",
    "What does the bank earn after inflation?",
  ),
  question(
    "surprise",
    2,
    "medium",
    "Everyone expected inflation of 5%, and inflation was 5%. Why does it move little wealth from lenders to borrowers?",
    [
      [
        "Lenders do not care about inflation of less than 10%.",
        "Any inflation cuts the value of a payment.",
      ],
      ["The government repays lenders for inflation.", "There is no such rule."],
      ["Borrowers repaid their loans early.", "Nothing says so."],
      ["Interest rates already allowed for it.", null],
    ],
    "A",
    "Lenders who expect 5% inflation ask for a higher rate, so they lose nothing when it comes.",
    "What do lenders do when they see inflation coming?",
  ),
  question(
    "surprise",
    3,
    "medium",
    "Which person is best protected against a sudden rise in inflation?",
    [
      [
        "A teacher whose contract sets her pay for three years",
        "Her pay cannot rise until the contract ends.",
      ],
      ["A retiree whose pension goes up with the CPI", null],
      [
        "A landlord whose tenants have ten-year leases at a set rent",
        "The rent remains the same while his costs rise.",
      ],
      [
        "A man who lives on interest from old bonds",
        "He receives a fixed number of dollars.",
      ],
    ],
    "D",
    "A cost-of-living adjustment raises the payment as prices rise, so it keeps its real value.",
    "Whose income is not fixed?",
  ),
  question(
    "costs",
    2,
    "medium",
    "Inflation jumps between 2% and 15% from year to year. How might this hurt long-run growth?",
    [
      [
        "People save more than they can use.",
        "Uncertain inflation makes saving less attractive.",
      ],
      ["Firms must cut their prices each year.", "Prices are rising."],
      ["Firms put off long-term investment.", null],
      ["Workers leave the labor force.", "This is not the usual effect."],
    ],
    "A",
    "If no one can tell what money will be worth, a project that pays off in ten years looks risky.",
    "Which decisions depend most on knowing the future?",
  ),
  question(
    "surprise",
    3,
    "hard",
    "A government owes a large debt at fixed rates. What would an unexpected burst of inflation do to the real value of that debt?",
    [
      ["Lower it, at the cost of the people who hold the debt", null],
      [
        "Leave it unchanged, because the number of dollars is the same",
        "The number is the same, and each dollar is worth less.",
      ],
      [
        "Raise it, because interest is added to the debt",
        "The interest was set before the inflation.",
      ],
      [
        "Raise it, because the government pays more for everything",
        "Its costs rise, but the question concerns the debt.",
      ],
    ],
    "B",
    "The government is a borrower. It repays in dollars that buy less, so those who lent to it lose.",
    "Is the government a borrower or a lender here?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "deflation",
    1,
    "medium",
    "Who gains when deflation is unexpected?",
    [
      [
        "A student who owes money on a fixed-rate loan",
        "The student repays in dollars that are worth more, so this hurts.",
      ],
      ["A bank that made loans at a fixed rate", null],
      [
        "A firm that borrowed to build a factory",
        "Its debt becomes harder to repay as its own prices fall.",
      ],
      [
        "A government with a large debt at a fixed rate",
        "The real value of its debt rises.",
      ],
    ],
    "A",
    "Lenders are repaid in dollars that buy more than they expected.",
    "Deflation reverses the effects of inflation on borrowers and lenders.",
    { bookOnly: true },
  ),
]);
