import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const market = stimulus(
  sketch(
    "The money market in Ulm",
    "Money demand, MD, slopes down. Money supply is vertical and has shifted right from MS₁ to MS₂.",
    ["Quantity of money", "Nominal interest rate"],
    [
      ["MD", "down", 9.5],
      ["MS₁", "vertical", 3.6],
      ["MS₂", "vertical", 5.8, { color: 2, dashed: true }],
    ],
    [
      ["MD", "MS₁", "", "Q₁", "i₁"],
      ["MD", "MS₂", "", "Q₂", "i₂"],
    ],
  ),
);

export const bank = build("4.5", [
  question(
    "curves",
    2,
    "easy",
    "Why does the money demand curve slope downward?",
    [
      [
        "People need less money when prices are high.",
        "They need more, and this shifts the curve.",
      ],
      ["At a high rate, holding money costs more interest.", null],
      ["The central bank sets the quantity.", "This explains the shape of money supply."],
      ["Banks lend less when rates are low.", "This concerns supply."],
    ],
    "A",
    "At a high interest rate, holding money costs a lot of lost interest.",
    "What is the opportunity cost of holding money?",
  ),
  question(
    "curves",
    4,
    "easy",
    "Which curve in the money market is vertical, and why?",
    [
      [
        "Demand, because everyone always needs some money",
        "People hold more or less of it as the rate changes.",
      ],
      ["Demand, because prices are fixed", "Prices can change."],
      ["Supply, because banks never lend", "Banks do lend."],
      ["Supply, because it is set by the central bank", null],
    ],
    "B",
    "The amount of money does not depend on the interest rate.",
    "Who decides how much money there is?",
  ),
  question(
    "shifts",
    4,
    "easy",
    "What could have caused the change shown for Ulm?",
    [
      ["The central bank bought bonds.", null],
      ["The price level rose.", "This shifts demand to the right."],
      ["Real GDP fell.", "This shifts demand to the left."],
      ["The central bank sold bonds.", "This shifts supply to the left."],
    ],
    "D",
    "Buying bonds adds reserves, and the money supply shifts right.",
    "Which curve moved, and who controls it?",
    market,
  ),
  question(
    "shifts",
    3,
    "medium",
    "The price level rises, and the central bank does nothing. What happens in the money market?",
    [
      [
        "Supply shifts right, and the rate falls.",
        "Only the central bank shifts supply.",
      ],
      [
        "Demand shifts left, and the rate falls.",
        "At higher prices, people need more money.",
      ],
      ["Demand shifts right, and the rate rises.", null],
      [
        "Supply shifts left, and the rate rises.",
        "The result is correct, but the incorrect curve is moving.",
      ],
    ],
    "A",
    "The same shopping takes more money, so people want to hold more at every rate.",
    "Do people need more money or less?",
  ),
  question(
    "balance",
    2,
    "medium",
    "The nominal interest rate is above its equilibrium. What brings it down?",
    [
      ["The central bank prints less money.", "No action by the central bank is needed."],
      [
        "People sell bonds in order to hold more money.",
        "At a high rate, they hold too much money already.",
      ],
      ["Money demand shifts to the left.", "The curve does not move."],
      ["People use extra money to buy bonds.", null],
    ],
    "C",
    "Buying bonds raises their price, which lowers the interest rate.",
    "At a high rate, do people hold more money than they want, or less?",
  ),
  question(
    "shifts",
    3,
    "medium",
    "An economy enters a recession, and the money supply remains the same. What happens to the nominal interest rate?",
    [
      [
        "It rises, because banks are afraid to lend.",
        "This model shows only the demand for money and its supply.",
      ],
      ["It falls, because people need less money.", null],
      ["It falls to zero at once.", "Demand shifts by some amount, not without limit."],
      ["It remains the same, because supply is fixed.", "Demand has shifted."],
    ],
    "D",
    "Lower real GDP shifts money demand to the left.",
    "What happens to money demand when people buy less?",
  ),
  question(
    "shifts",
    1,
    "medium",
    "Which change moves people along the money demand curve and does not shift it?",
    [
      ["A rise in real GDP", "This shifts it right."],
      ["A fall in the price level", "This shifts it left."],
      ["A fall in the nominal interest rate", null],
      [
        "New phone payments that replace cash",
        "This changes how much money people want at every rate.",
      ],
    ],
    "A",
    "The rate is on the axis, so a change in it is a move along the curve.",
    "Which one is on an axis of the graph?",
  ),
  question(
    "shifts",
    3,
    "hard",
    "The central bank wants to keep the nominal interest rate the same while real GDP grows. What must it do in an economy with limited reserves?",
    [
      ["Buy bonds, so that supply grows too", null],
      [
        "Raise the reserve requirement",
        "This lowers the money supply and raises the rate.",
      ],
      [
        "Nothing, because supply is vertical",
        "Growing GDP shifts demand right, and the rate rises.",
      ],
      ["Sell bonds, to hold back growth", "This would push the rate up even more."],
    ],
    "B",
    "Money demand shifts right as GDP grows. If supply shifts right by the same amount, the rate remains where it is.",
    "Demand is moving right. What must supply do?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "balance",
    3,
    "medium",
    "The nominal interest rate is below its equilibrium. What happens next?",
    [
      [
        "Nothing happens until the central bank acts.",
        "The market moves by itself as people trade money for bonds.",
      ],
      [
        "People buy bonds, bond prices rise, and the rate falls further.",
        "This happens when the rate is above equilibrium.",
      ],
      ["People sell bonds, bond prices fall, and the rate rises.", null],
      [
        "People sell bonds, bond prices rise, and the rate falls.",
        "When more people sell bonds, bond prices fall, and the rate moves the other way.",
      ],
    ],
    "B",
    "People want more money than there is, so they sell bonds to get it.",
    "Bond prices and interest rates move in opposite directions.",
    { bookOnly: true },
  ),
]);
