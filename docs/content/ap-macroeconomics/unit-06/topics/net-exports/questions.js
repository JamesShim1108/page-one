import { bank as build, question } from "../../../kit.js";

export const bank = build("6.5", [
  question(
    "chain",
    2,
    "easy",
    "A country’s currency appreciates. What happens to its exports, and why?",
    [
      [
        "They rise, because the country is richer.",
        "The price of its goods is what matters here.",
      ],
      ["They fall, because its goods become more expensive abroad.", null],
      [
        "They stay the same, because prices at home are the same.",
        "Foreign buyers pay in their own money.",
      ],
      [
        "They rise, because its goods become cheaper abroad.",
        "They become more expensive.",
      ],
    ],
    "A",
    "Foreigners have to pay more of their own money for the same goods.",
    "Think of a buyer in another country.",
  ),
  question(
    "chain",
    3,
    "easy",
    "Net exports rise. What happens to aggregate demand?",
    [
      ["AD shifts left.", "Net exports are part of AD, so more of them raise it."],
      [
        "The economy moves down along AD.",
        "The change did not come from the price level.",
      ],
      ["LRAS shifts left.", "Trade does not change what the country is able to make."],
      ["AD shifts right.", null],
    ],
    "B",
    "AD = C + I + G + Xn.",
    "Which letter has changed?",
  ),
  question(
    "chain",
    3,
    "easy",
    "The peso depreciates against the dollar. What happens to Mexico’s imports from the United States?",
    [
      ["They fall, because American goods cost more pesos.", null],
      ["They rise, because dollars are cheaper.", "Dollars now cost more pesos."],
      [
        "They do not change, because prices in dollars are the same.",
        "Mexicans pay in pesos.",
      ],
      [
        "They rise, because Mexican goods are cheaper.",
        "This is about Mexico’s exports.",
      ],
    ],
    "D",
    "Each dollar costs more pesos, so American goods are more expensive in Mexico.",
    "What does a Mexican buyer have to pay?",
  ),
  question(
    "policy",
    2,
    "medium",
    "Why is monetary policy stronger in an economy that is open to trade?",
    [
      [
        "Central banks cooperate with one another.",
        "No agreement is needed for this effect.",
      ],
      ["Foreigners pay taxes to the central bank.", "They do not."],
      [
        "The change in the currency moves net exports in the same direction as investment.",
        null,
      ],
      [
        "Interest rates have no effect on investment.",
        "They do, in open and closed economies.",
      ],
    ],
    "A",
    "Lower rates raise investment. They also make the currency depreciate, which raises net exports.",
    "What does a lower interest rate do to the currency?",
  ),
  question(
    "policy",
    3,
    "medium",
    "The government cuts taxes to raise AD. How can the exchange rate weaken this policy?",
    [
      [
        "The currency depreciates, and net exports rise.",
        "This would make the policy stronger.",
      ],
      [
        "The currency depreciates, and imports become cheaper.",
        "Imports become more expensive when a currency depreciates.",
      ],
      [
        "The currency does not matter to fiscal policy.",
        "It does, through interest rates.",
      ],
      ["The currency appreciates, and net exports fall.", null],
    ],
    "B",
    "The deficit raises interest rates, which draw in foreign investors.",
    "What does a larger deficit do to interest rates?",
  ),
  question(
    "chain",
    3,
    "medium",
    "Japan’s currency depreciates sharply. What happens to Japan’s real GDP and price level in the short run, if nothing else changes?",
    [
      ["Both fall.", "Net exports rise, so AD shifts right."],
      ["Both rise.", null],
      [
        "Real GDP falls, and the price level rises.",
        "This follows from a leftward shift of SRAS.",
      ],
      [
        "Real GDP rises, and the price level falls.",
        "This follows from a rightward shift of SRAS.",
      ],
    ],
    "A",
    "Japanese goods are cheaper abroad, net exports rise, and AD shifts right.",
    "Net exports first, and then AD.",
  ),
  question(
    "policy",
    3,
    "medium",
    "A central bank wants to lower inflation. Which chain describes the part that works through trade?",
    [
      [
        "Lower rates → depreciation → net exports rise → AD left",
        "A rise in net exports shifts AD right.",
      ],
      [
        "Higher rates → depreciation → net exports fall → AD left",
        "Higher rates make the currency appreciate.",
      ],
      ["Higher rates → appreciation → net exports fall → AD left", null],
      [
        "Lower rates → appreciation → net exports fall → AD left",
        "Lower rates make the currency depreciate.",
      ],
    ],
    "D",
    "Each link follows from the one before, and AD ends lower.",
    "Check each arrow by itself.",
  ),
  question(
    "chain",
    2,
    "hard",
    "A country’s currency appreciates, and its exports rise in the same year. How can this happen?",
    [
      [
        "Foreign incomes rose, which raised exports and the demand for its currency.",
        null,
      ],
      ["Exports are not part of AD.", "They are."],
      ["The exchange rate has no effect on trade.", "It does."],
      ["Appreciation always raises exports.", "By itself, it lowers them."],
    ],
    "D",
    "The rise in demand for the country’s goods came first, and it caused the appreciation. The order of cause and effect matters.",
    "What could raise both at once?",
  ),
]);
