import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("7.6", {
  summary:
    "How comparative advantage, trade agreements, and tariffs affect the global economy.",
  minutes: 8,
  learningGoals: [
    "PSO-7.A Explain causes and geographic consequences of recent economic changes such as the increase in international trade, deindustrialization, and growing interdependence in the world economy.",
  ],
  bigIdea:
    "Trade lets countries specialize and gain. It also ties them together, so trouble travels.",
  context:
    "You met supranational organizations in Unit 4. Several of them exist mostly for trade.",
  sections: [
    section(
      "why",
      "Why countries trade",
      [
        "Two ideas form the basis. Complementarity means that one place has what another needs. Australia has iron ore, and Japan has steel mills.",
        "Comparative advantage means that a country can make something at a lower opportunity cost than others. Suppose that a lawyer types faster than her assistant. She should still hire the assistant, because an hour of typing costs her an hour of law. Countries gain in the same way when each specializes and trades.",
        [
          "Not “the best at it”",
          "Being the best producer is absolute advantage. Comparative advantage is about what you give up. Even a country that is worse at everything has a comparative advantage in something.",
        ],
      ],
      "Need meets supply, at the lowest opportunity cost.",
    ),
    section(
      "rules",
      "Open or protected?",
      [
        "Neoliberal policies favor open markets, private companies, and few limits on trade. Since the 1980s, many countries have moved in this direction. Tariffs do the reverse. A tariff is a tax on imports. It protects local producers and makes prices higher for everyone who buys the product.",
        table(
          "One country before and after a tariff on foreign steel (hypothetical data)",
          ["Measure", "Before", "After"],
          [
            ["Price of a ton of steel", "$700", "$880"],
            ["Jobs in steel mills", "80,000", "86,000"],
            ["Jobs in car factories", "400,000", "388,000"],
          ],
        ),
        "Steel towns gained 6,000 jobs, and car towns lost 12,000. Any trade policy has winners and losers, and they often live in different places. This is what makes it geography.",
      ],
      "Find the winners and the losers, and where they live.",
    ),
    section(
      "groups",
      "Four organizations",
      [
        table(
          "Who does what",
          ["Group", "Purpose"],
          [
            [
              "European Union",
              "free movement of goods, money, and people among its members",
            ],
            ["World Trade Organization", "sets rules for trade and settles disputes"],
            [
              "Mercosur",
              "trade among countries in South America, such as Brazil and Argentina",
            ],
            [
              "OPEC",
              "oil exporters who agree on how much to produce, to influence the price",
            ],
          ],
        ),
      ],
      "Know one sentence on each.",
    ),
    section(
      "crises",
      "When it goes wrong",
      [
        order(
          "How a debt crisis unfolds",
          "Put the events in order.",
          [
            "A country borrows heavily when interest rates are low.",
            "Interest rates rise, and the price of its exports falls.",
            "It can no longer make its payments.",
            "It asks the International Monetary Fund for a loan.",
            "The IMF asks it to cut spending and open its markets.",
            "Schools and clinics have less money, and prices may rise.",
          ],
          "Many countries in Latin America went through this in the 1980s.",
        ),
        "Lending happens at every scale. The IMF lends billions to governments. A microlender lends $100 to a woman with a market stall. Both show how closely economies are now linked.",
      ],
      "Connected economies share their crises.",
    ),
  ],
  terms: {
    "Comparative advantage":
      "The ability to produce a good at a lower opportunity cost than others.",
    Complementarity: "A relationship in which one place has what another place needs.",
    Neoliberalism:
      "Support for free trade, private business, and limited government control of the economy.",
    Tariff: "A tax on goods that come from another country.",
    "International Monetary Fund":
      "An international organization that lends money to countries in financial trouble, usually with conditions.",
    "World Trade Organization":
      "An international organization that sets rules for trade and settles disputes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two groups, two effects",
      body: "Two countries sign a free trade agreement. One grows corn with large machines, and in the other, corn is grown by small farmers.",
      transferQuestion:
        "Explain one likely benefit and one likely cost for the second country.",
      feedback:
        "Benefit: people in its cities can buy cheaper corn. Cost: small farmers cannot match the low price, so many may leave the land and move to cities or abroad. This happened to many Mexican corn farmers after 1994, when the North American Free Trade Agreement began.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
