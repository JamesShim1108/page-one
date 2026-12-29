import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const euro = stimulus(
  sketch(
    "The market for euros",
    "Supply, S, slopes up. Demand has shifted right from D₁ to D₂. The exchange rate, in dollars per euro, rises from e₁ to e₂.",
    ["Quantity of euros", "Dollars per euro"],
    [
      ["S", "up", 0],
      ["D₁", "down", 7.5],
      ["D₂", "down", 11, { color: 2, dashed: true }],
    ],
    [
      ["S", "D₁", "", "Q₁", "e₁"],
      ["S", "D₂", "", "Q₂", "e₂"],
    ],
  ),
);

export const bank = build("6.3", [
  question(
    "curves",
    1,
    "easy",
    "Who demands U.S. dollars in the foreign exchange market?",
    [
      ["Americans who want to buy foreign goods", "They supply dollars."],
      ["Foreigners who want American goods or assets", null],
      ["Americans who want to travel abroad", "They give up dollars."],
      [
        "The government, to pay its workers",
        "This has nothing to do with foreign exchange.",
      ],
    ],
    "A",
    "They have to pay in dollars, so they buy dollars first.",
    "Who has foreign money and needs dollars?",
  ),
  question(
    "curves",
    2,
    "easy",
    "Why does the demand curve for a currency slope downward?",
    [
      [
        "People like cheap currencies better.",
        "It is the goods and assets that they want.",
      ],
      [
        "The central bank limits how much is sold.",
        "With a floating rate, the market sets the quantity.",
      ],
      ["Banks charge more when they sell more.", "Bank fees do not give the slope."],
      [
        "A higher price for the currency makes the country’s goods cost more abroad.",
        null,
      ],
    ],
    "B",
    "Foreigners buy less, so they need less of the currency.",
    "Think of a buyer in another country.",
  ),
  question(
    "adjust",
    2,
    "easy",
    "The price of a currency is above its equilibrium. What happens?",
    [
      ["There is a surplus, and it depreciates.", null],
      ["There is a surplus, and it appreciates.", "A surplus pushes the price down."],
      ["There is a shortage, and it depreciates.", "A shortage pushes the price up."],
      ["There is a shortage, and it appreciates.", "This happens below equilibrium."],
    ],
    "D",
    "More of the currency is offered than wanted, so its price falls.",
    "It works like any other market with a price that is too high.",
  ),
  question(
    "curves",
    4,
    "medium",
    "What could have caused the change in the graph?",
    [
      ["Europeans want more American goods.", "This adds to the supply of euros."],
      ["Americans buy fewer European cars.", "This lowers the demand for euros."],
      ["Americans want more European goods.", null],
      ["European investors buy more U.S. bonds.", "This adds to the supply of euros."],
    ],
    "A",
    "To pay for them, Americans need euros, so demand for euros shifts right.",
    "Who demands euros?",
    euro,
  ),
  question(
    "two",
    3,
    "medium",
    "What happened in the market for dollars at the same time?",
    [
      [
        "Demand for dollars rose, and the dollar appreciated.",
        "The euro gained value against the dollar.",
      ],
      [
        "Supply of dollars fell, and the dollar appreciated.",
        "Americans offered more dollars, not fewer.",
      ],
      [
        "Nothing, because the graph shows only euros",
        "Each trade takes place in both markets.",
      ],
      ["Supply of dollars rose, and the dollar depreciated.", null],
    ],
    "B",
    "Americans sold dollars in order to buy euros.",
    "What did Americans give up to get the euros?",
    euro,
  ),
  question(
    "curves",
    4,
    "medium",
    "How should the vertical axis be labeled in a graph of the market for Mexican pesos?",
    [
      ["Pesos per dollar", "This is the price of a dollar."],
      ["Dollars per peso", null],
      ["Interest rate", "This belongs to other graphs."],
      ["Quantity of pesos", "This is the horizontal axis."],
    ],
    "C",
    "The vertical axis shows the price of the currency whose market it is.",
    "What is the price of a peso measured in?",
  ),
  question(
    "two",
    1,
    "medium",
    "A Brazilian company buys an American software license and pays in dollars. What does this add to?",
    [
      [
        "The demand for Brazil’s currency and the supply of dollars",
        "This is the wrong way around.",
      ],
      ["The supply of both currencies", "It is a purchase of dollars."],
      ["The supply of Brazil’s currency and the demand for dollars", null],
      ["The demand for both currencies", "The company gives up its own currency."],
    ],
    "A",
    "The company sells its own money and buys dollars.",
    "Which money is sold, and which is bought?",
  ),
  question(
    "adjust",
    3,
    "hard",
    "At today’s exchange rate, foreigners want 40 billion dollars, and Americans offer 65 billion. What will happen to American exports as the market adjusts?",
    [
      ["They rise, because the dollar depreciates.", null],
      [
        "They fall, because the dollar depreciates.",
        "A weaker dollar makes American goods cheaper abroad.",
      ],
      [
        "They rise, because the dollar appreciates.",
        "The dollar does not appreciate here.",
      ],
      [
        "They fall, because the dollar appreciates.",
        "There is a surplus of dollars, so the dollar loses value.",
      ],
    ],
    "B",
    "There is a surplus of 25 billion dollars. The dollar falls, and American goods become cheaper for foreigners.",
    "First decide whether there is a surplus or a shortage.",
  ),
]);
