import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary: "How much is a dollar worth? You can answer only in someone else’s money.",
  minutes: 8,
  learningGoals: [
    "MKT-5.A Define the exchange rate, appreciation, and depreciation, and calculate the value of one currency in another.",
  ],
  bigIdea:
    "An exchange rate is a price, and when one currency gains value, the other one loses it.",
  context:
    "People who trade across a border need the other side’s money. This topic is about its price.",
  sections: [
    section(
      "price",
      "The price of money",
      [
        "An exchange rate is the price of one currency in terms of another. If $1 costs 150 yen, then the price of a dollar is 150 yen, and the price of a yen is 1/150 of a dollar, less than one cent.",
        "The two prices are reciprocals. If you know one, you know the other.",
        order(
          "What does it cost in dollars?",
          "A camera costs 45,000 yen, and $1 = 150 yen.",
          [
            "Write the rate as a fraction: $1 / 150 yen.",
            "Multiply: 45,000 yen × $1 / 150 yen.",
            "Cancel the yen.",
            "45,000 ÷ 150 = $300.",
          ],
          "If the unit that you do not want is still there, turn the fraction over.",
        ),
      ],
      "Write the units, and cancel.",
    ),
    section(
      "change",
      "Up for one, down for the other",
      [
        "A currency appreciates when it gains value: it buys more of another currency. It depreciates when it loses value. If the dollar goes from 150 yen to 160 yen, the dollar has appreciated against the yen, and the yen has depreciated against the dollar.",
        table(
          "The same camera and the same shirt at two rates",
          ["Good", "$1 = 150 yen", "$1 = 160 yen"],
          [
            ["A camera for 45,000 yen, in dollars", "$300", "$281"],
            ["A shirt for $30, in yen", "4,500 yen", "4,800 yen"],
          ],
        ),
        "When the dollar appreciates, Japanese cameras become cheaper for Americans, and American shirts become more expensive for the Japanese.",
        sort(
          "Did the U.S. dollar appreciate or depreciate?",
          "Look at how much foreign money one dollar buys.",
          ["Appreciated", "Depreciated"],
          [
            ["$1 went from 0.90 euros to 0.95 euros.", 0, "A dollar buys more euros."],
            [
              "1 euro went from $1.05 to $1.15.",
              1,
              "The euro costs more dollars, so the dollar is worth less.",
            ],
            ["$1 went from 20 pesos to 17 pesos.", 1, "A dollar buys fewer pesos."],
            ["1 pound went from $1.30 to $1.20.", 0, "A pound costs fewer dollars."],
          ],
        ),
      ],
      "Always ask: which currency?",
    ),
    section(
      "who",
      "Who is glad?",
      [
        "A strong dollar helps Americans who travel abroad and firms that import. It hurts firms that export and hotels that need foreign visitors. A weak dollar does the opposite. “Strong” is a word for a price, and not for a healthy economy.",
      ],
      "Strong dollar: good for buyers abroad, bad for sellers abroad.",
    ),
  ],
  terms: {
    "Exchange rate": "The price of one currency in terms of another.",
    Appreciation: "A rise in the value of a currency compared with another.",
    Depreciation: "A fall in the value of a currency compared with another.",
  },
  connections: [
    {
      type: "Try it",
      title: "Two trips",
      body: "An American family plans a trip to Italy. A hotel costs 200 euros a night.",
      transferQuestion:
        "The rate goes from 1 euro = $1.10 to 1 euro = $1.25. What does a night cost before and after? Did the dollar appreciate?",
      feedback:
        "It cost 200 × 1.10 = $220, and now it costs 200 × 1.25 = $250. The dollar has depreciated: it takes more of them to buy one euro.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
