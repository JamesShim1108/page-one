import { bank as build, question } from "../../../kit.js";

export const bank = build("4.6", [
  question(
    "chain",
    1,
    "easy",
    "Who carries out monetary policy in the United States?",
    [
      ["Congress", "Congress decides on taxes and spending."],
      ["The Federal Reserve", null],
      ["The Treasury", "The Treasury borrows and pays the government’s bills."],
      ["The president", "The president does not set interest rates."],
    ],
    "A",
    "The Federal Reserve is the central bank of the United States.",
    "Which one is a central bank?",
  ),
  question(
    "limited",
    1,
    "easy",
    "A country has limited reserves. Which action lowers interest rates?",
    [
      ["Selling bonds", "This takes reserves out of banks."],
      ["Raising the reserve requirement", "Banks can then lend less."],
      [
        "Raising the discount rate",
        "This makes borrowing from the central bank more expensive.",
      ],
      ["Buying bonds", null],
    ],
    "B",
    "The central bank pays with new reserves, and the money supply grows.",
    "Which action puts more money into banks?",
  ),
  question(
    "ample",
    1,
    "easy",
    "A country has ample reserves. What is the central bank’s main tool for changing interest rates?",
    [
      ["Interest on reserves", null],
      ["Income tax rates", "These are fiscal policy."],
      ["Printing more currency", "More money does not move the rate in this system."],
      [
        "The required reserve ratio",
        "With ample reserves, requirements do not hold banks back.",
      ],
    ],
    "C",
    "It sets this rate directly, and other rates follow it.",
    "Which tool is a rate that the central bank simply sets?",
  ),
  question(
    "chain",
    3,
    "medium",
    "The central bank raises interest rates to fight inflation. What happens in the short run?",
    [
      ["Investment rises, and AD shifts right.", "Borrowing is now more expensive."],
      ["SRAS shifts right, and prices fall.", "Monetary policy works through AD."],
      ["Investment falls, and AD shifts left.", null],
      [
        "Investment falls, and LRAS shifts left.",
        "In the short run, capacity does not change.",
      ],
    ],
    "A",
    "Higher rates make borrowing more expensive, so firms and households buy less.",
    "Which part of spending depends most on borrowing?",
  ),
  question(
    "limited",
    3,
    "medium",
    "In a system with limited reserves, the reserve requirement is 25%. The central bank buys $6 billion in bonds from banks. By how much can the money supply grow at most?",
    [
      ["$6 billion", "This is the growth in reserves."],
      ["$1.5 billion", "This multiplies by the ratio. Divide."],
      ["$150 billion", "This multiplies by 25."],
      ["$24 billion", null],
    ],
    "B",
    "The multiplier is 1 ÷ 0.25 = 4. 6 × 4 = $24 billion.",
    "Purchase × multiplier.",
  ),
  question(
    "ample",
    2,
    "medium",
    "Why does buying a few more bonds fail to lower the policy rate when reserves are ample?",
    [
      ["Banks refuse to sell their bonds.", "They would sell at the right price."],
      ["Banks already have all the reserves that they want.", null],
      [
        "The reserve requirement is too high.",
        "With ample reserves, it does not matter.",
      ],
      ["Bond purchases are fiscal policy.", "They are monetary policy."],
    ],
    "A",
    "The supply of reserves crosses the flat part of demand, so more of them does not change the rate.",
    "What is one more glass of water worth to someone who has a lake?",
  ),
  question(
    "lags",
    1,
    "medium",
    "How do the lags of monetary policy differ from those of fiscal policy?",
    [
      ["Monetary policy has no lags.", "Its effect on output can take a year or more."],
      [
        "Monetary policy takes longer to decide, because Congress must vote.",
        "Congress does not vote on it.",
      ],
      ["It is decided more quickly, but its effect on spending takes time.", null],
      ["Both take the same time at each step.", "The steps differ."],
    ],
    "D",
    "A central bank can act within days. Firms and households change their plans slowly.",
    "Which part is fast, and which part is slow?",
  ),
  question(
    "ample",
    3,
    "hard",
    "A country with ample reserves has a recessionary gap. Which policy and chain of effects is correct?",
    [
      ["Lower interest on reserves → rates fall → investment rises → AD rises", null],
      [
        "Buy bonds → the money supply grows → rates fall → AD rises",
        "This is the chain for limited reserves.",
      ],
      [
        "Lower interest on reserves → rates fall → saving rises → AD falls",
        "Lower rates make people borrow and spend more.",
      ],
      [
        "Raise interest on reserves → banks earn more → they lend more → AD rises",
        "A higher rate at the central bank makes banks less willing to lend.",
      ],
    ],
    "B",
    "Banks earn less at the central bank, so other rates fall too, and borrowing grows.",
    "Which tool belongs to ample reserves, and which way should it move?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "lags",
    1,
    "medium",
    "A central bank cuts interest rates in the middle of a short recession. Why might the cut come too late to help?",
    [
      ["Firms need time to plan new projects, so spending rises slowly.", null],
      [
        "Monetary policy cannot change output in the short run.",
        "It can change output in the short run, but with a delay.",
      ],
      [
        "Congress must approve the cut before it takes effect.",
        "A central bank can act without a vote in Congress.",
      ],
      [
        "A lower interest rate reduces investment at first.",
        "A lower rate makes borrowing cheaper and raises investment.",
      ],
    ],
    "C",
    "The decision is quick, but the full effect on output can take a year or longer.",
    "Separate the time to decide from the time to work.",
    { bookOnly: true },
  ),
]);
