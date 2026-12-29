import { bank as build, question, stimulus, table } from "../../../kit.js";

const budget = stimulus(
  table(
    "The budget of Isla (billions of dollars)",
    ["Item", "Year 1", "Year 2"],
    [
      ["Tax revenue", "200", "210"],
      ["Government purchases", "150", "150"],
      ["Transfer payments", "80", "75"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "define",
    1,
    "easy",
    "What is the national debt?",
    [
      ["The amount that a government borrows in one year", "This is the deficit."],
      ["The total that a government owes from past borrowing", null],
      ["The value of a country’s imports", "This belongs to trade."],
      ["The amount that a country’s households owe", "This is private debt."],
    ],
    "A",
    "Every deficit adds to it.",
    "One year, or all years?",
  ),
  question(
    "define",
    3,
    "easy",
    "What was Isla’s budget balance in year 1?",
    [
      ["A surplus of $50 billion", "This leaves out the transfer payments."],
      ["A surplus of $30 billion", "Spending was greater than revenue."],
      ["A deficit of $80 billion", "This is the amount of the transfers."],
      ["A deficit of $30 billion", null],
    ],
    "B",
    "200 − (150 + 80) = −$30 billion.",
    "Count transfer payments as spending here.",
    budget,
  ),
  question(
    "burden",
    2,
    "easy",
    "Why can interest on a national debt be a problem?",
    [
      ["It leaves less for other uses.", null],
      [
        "It raises GDP too quickly.",
        "Interest payments are not counted in GDP as purchases.",
      ],
      ["It has to be paid in gold.", "It is paid in money."],
      ["It is paid only to people in other countries.", "Many bonds are held at home."],
    ],
    "D",
    "Each dollar of interest is a dollar that cannot go to schools, roads, or lower taxes.",
    "What is the opportunity cost?",
  ),
  question(
    "define",
    3,
    "medium",
    "What happened to Isla’s debt in year 2?",
    [
      [
        "It fell by $15 billion, because the deficit was smaller.",
        "A smaller deficit still adds to the debt.",
      ],
      [
        "It did not change, because purchases were the same.",
        "There was still a deficit.",
      ],
      ["It rose by $15 billion, because there was still a deficit.", null],
      [
        "It fell by $210 billion, because taxes paid it off.",
        "The taxes did not cover the year’s spending.",
      ],
    ],
    "A",
    "210 − (150 + 75) = −$15 billion, which is added to the debt.",
    "Is there a surplus or a deficit in year 2?",
    budget,
  ),
  question(
    "define",
    1,
    "medium",
    "In which case does the national debt fall?",
    [
      [
        "The deficit is smaller than it was in the year before.",
        "The debt grows by less, but it grows.",
      ],
      [
        "Real GDP grows faster than the debt does.",
        "The debt becomes smaller compared with GDP, but it does not fall in dollars.",
      ],
      [
        "Interest rates fall on new government bonds.",
        "Interest costs less, and the debt remains.",
      ],
      ["The government has a budget surplus.", null],
    ],
    "B",
    "With a surplus, the government can pay back some of its bonds.",
    "What fills the tub, and what empties it?",
  ),
  question(
    "burden",
    3,
    "medium",
    "Country X owes $2 trillion and has a GDP of $10 trillion. Country Y owes $1 trillion and has a GDP of $2 trillion. Whose debt is heavier compared with the size of its economy?",
    [
      ["X, because it owes more dollars", "Its economy is five times as large as Y’s."],
      ["Y, because its GDP is smaller", null],
      ["They are equal.", "X’s debt is 20% of GDP."],
      ["X, because it has a larger GDP", "A larger GDP makes a debt lighter."],
    ],
    "A",
    "X: 2 ÷ 10 = 20%. Y: 1 ÷ 2 = 50%.",
    "Divide each debt by GDP.",
  ),
  question(
    "burden",
    2,
    "medium",
    "A government with a balanced budget, apart from interest, borrows each year to pay the interest on its debt. What happens to the debt?",
    [
      [
        "It stays the same, because the money is used for the debt.",
        "Paying interest does not repay the debt itself.",
      ],
      ["It falls, because the interest is paid.", "New borrowing is added."],
      ["It grows, and so do the interest payments.", null],
      ["It disappears after a few years.", "Nothing is being repaid."],
    ],
    "D",
    "Each year’s borrowing is added to the debt, so next year’s interest is larger.",
    "Where does the money for the interest come from?",
  ),
  question(
    "define",
    2,
    "hard",
    "A recession begins, and the government changes no law. A year later, its debt is larger. Why?",
    [
      ["Revenue fell, and transfers rose.", null],
      [
        "The central bank raised the debt.",
        "The central bank does not decide on the budget.",
      ],
      [
        "Prices rose, so the debt is worth more.",
        "Inflation makes a debt worth less in real terms.",
      ],
      ["The government chose to stimulate the economy.", "No law changed."],
    ],
    "D",
    "Automatic stabilizers push the budget into deficit in a recession.",
    "What happens to taxes and benefits when people lose jobs?",
  ),
]);
