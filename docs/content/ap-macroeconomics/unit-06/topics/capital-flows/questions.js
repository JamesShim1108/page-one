import { bank as build, question } from "../../../kit.js";

export const bank = build("6.6", [
  question(
    "flow",
    1,
    "easy",
    "Where does financial capital tend to flow?",
    [
      ["To the country with the lower price level", "This matters for goods."],
      ["To the country with the higher real interest rate", null],
      [
        "To the country that has the larger trade surplus",
        "This is not a return on savings.",
      ],
      [
        "To the country with the larger population",
        "Size is not what investors look for.",
      ],
    ],
    "A",
    "Investors look for the best real return.",
    "What do savers want?",
  ),
  question(
    "flow",
    3,
    "easy",
    "Real interest rates are 4% in Canada and 1% in Japan, and the risk is the same. What will happen?",
    [
      [
        "Capital flows to Japan, and the yen appreciates.",
        "Returns are higher in Canada.",
      ],
      [
        "Capital flows to Canada, and its dollar depreciates.",
        "Investors need Canadian dollars, so the currency appreciates.",
      ],
      [
        "No capital flows, because the risk is the same.",
        "With the same risk, the return decides.",
      ],
      ["Capital flows to Canada, and its dollar appreciates.", null],
    ],
    "B",
    "Japanese savers buy Canadian bonds, and for this they need Canadian dollars.",
    "Follow the savers, and then the currency that they need.",
  ),
  question(
    "graphs",
    3,
    "easy",
    "Foreign savings flow into a country. What happens in its loanable funds market?",
    [
      ["Supply shifts right, and the real rate falls.", null],
      [
        "Supply shifts left, and the real rate rises.",
        "There are more funds, not fewer.",
      ],
      ["Demand shifts left, and the real rate falls.", "Borrowers have not changed."],
      [
        "Demand shifts right, and the real rate rises.",
        "Foreign savers are lenders rather than borrowers.",
      ],
    ],
    "D",
    "Foreign savings add to the funds that can be lent.",
    "Are foreign savers on the side of supply or demand?",
  ),
  question(
    "flow",
    3,
    "medium",
    "Country X pays 12% on its bonds, with inflation of 11%. Country Y pays 5%, with inflation of 2%. Where does capital flow, if the risk is the same?",
    [
      ["To X, because 12% is more than 5%", "These are nominal rates."],
      ["To X, because its inflation is higher", "Inflation lowers the real return."],
      ["To Y, because its real rate is higher", null],
      ["Nowhere, because the real rates are equal", "They are 1% and 3%."],
    ],
    "A",
    "X: 12 − 11 = 1%. Y: 5 − 2 = 3%.",
    "Find the real rates first.",
  ),
  question(
    "graphs",
    2,
    "medium",
    "A government runs a large deficit in an open economy. How do capital inflows change crowding out?",
    [
      [
        "They make it stronger, because rates rise further.",
        "More funds hold the rate down.",
      ],
      ["They end the deficit.", "The government still borrows."],
      ["They have no effect, because foreigners do not lend.", "They do lend."],
      ["They make it weaker by adding to supply.", null],
    ],
    "B",
    "With more funds to lend, the real interest rate rises by less, and private investment falls by less.",
    "What does an inflow do to the supply of funds?",
  ),
  question(
    "graphs",
    3,
    "medium",
    "An economy has investment of $900 billion and national savings of $760 billion. What is true of its accounts with the rest of the world?",
    [
      [
        "A net capital outflow of $140 billion and a current account surplus",
        "Investment is larger than national savings, so funds came in.",
      ],
      ["A net capital inflow of $140 billion and a current account deficit", null],
      ["Balanced accounts, because savings equal investment", "They are not equal here."],
      [
        "A net capital inflow of $140 billion and a current account surplus",
        "The two accounts must have opposite signs.",
      ],
    ],
    "A",
    "900 − 760 = $140 billion came from abroad, and CA + CFA = 0.",
    "Where did the extra funds come from?",
  ),
  question(
    "bank",
    3,
    "medium",
    "The European Central Bank lowers its interest rates, and the Federal Reserve does not. What happens?",
    [
      [
        "Capital flows from the U.S. to Europe, and the euro appreciates.",
        "Returns are now lower in Europe.",
      ],
      [
        "Capital flows from Europe to the U.S., and the euro appreciates.",
        "The euro loses value as savers sell it.",
      ],
      ["Capital flows from Europe to the U.S., and the dollar appreciates.", null],
      [
        "No capital flows, because the Fed did nothing.",
        "It is the difference between the rates that matters.",
      ],
    ],
    "D",
    "U.S. assets now pay more by comparison, so the demand for dollars rises.",
    "Where is the return higher now?",
  ),
  question(
    "bank",
    2,
    "hard",
    "A small country wants a weaker currency to help its exporters, and it also wants high interest rates to fight inflation. Why is this difficult to achieve?",
    [
      ["High interest rates draw in capital, which makes its currency stronger.", null],
      [
        "Exporters do better when a currency is strong.",
        "They do better when it is weak.",
      ],
      ["Inflation always makes exports cheaper.", "It makes them more expensive."],
      [
        "High interest rates raise the supply of its currency.",
        "They raise the demand for it.",
      ],
    ],
    "D",
    "The policy against inflation raises real rates, so foreign savers buy the currency. The two goals pull in opposite directions.",
    "What do high interest rates do to the currency?",
  ),
]);
