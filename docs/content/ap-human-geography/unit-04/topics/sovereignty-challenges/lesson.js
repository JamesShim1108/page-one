import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.9", {
  summary:
    "Power leaks out of the modern state in two directions: down to its regions, and up to groups of states.",
  minutes: 8,
  learningGoals: [
    "SPS-4.B Explain how political, economic, cultural, and technological changes challenge state sovereignty.",
  ],
  bigIdea:
    "Devolution and supranationalism are not opposites. Both take power from the state.",
  context:
    "In Topic 4.2, sovereignty meant that no one could tell a state what to do. In practice, more and more people can.",
  sections: [
    section(
      "down",
      "Down, to the regions",
      [
        image(
          "up-and-down",
          "Three boxes in a column. In the middle is the state, with its sovereignty. An arrow goes up from it to a group of states, such as the EU, NATO, and ASEAN, and is labeled supranationalism. An arrow goes down from it to its regions, such as Scotland, Flanders, and Catalonia, and is labeled devolution.",
          "Two ways that a state can lose some of its power. Original drawing by Page One.",
          [
            "Can both arrows be true of one country at the same time?",
            "Yes. Belgium has handed much of its power to its regions, and it is a member of the EU and NATO. Its national government has lost power in both directions.",
          ],
        ),
        table(
          "How far does it go?",
          ["Result", "Example"],
          [
            [
              "Regions with more power of their own",
              "Catalonia and the Basque Country in Spain; Flanders and Wallonia in Belgium; Nunavut and Quebec in Canada",
            ],
            ["More units, to share power among groups", "Nigeria’s 36 states"],
            ["The state breaks up", "the Soviet Union in 1991; Sudan in 2011"],
          ],
        ),
      ],
      "From more autonomy to a new flag.",
    ),
    section(
      "up",
      "Up, to groups of states",
      [
        "Why would a state give up any of its power? It gets something in return. A small country can sell to a huge market, share the cost of defense, or deal with a problem that crosses borders.",
        table(
          "Six organizations",
          ["Organization", "Mainly about", "What members give up or accept"],
          [
            [
              "United Nations",
              "peace and cooperation",
              "decisions of the Security Council",
            ],
            ["NATO", "defense", "a promise to defend the others"],
            [
              "European Union",
              "economy, and much more",
              "common rules on trade, competition, and the environment",
            ],
            [
              "ASEAN",
              "trade and cooperation in Southeast Asia",
              "lower tariffs among members",
            ],
            [
              "African Union",
              "peace and development in Africa",
              "shared missions and goals",
            ],
            [
              "Arctic Council",
              "the environment and peoples of the Arctic",
              "little; it works by agreement",
            ],
          ],
        ),
        "The EU goes furthest. Goods, money, and people move freely among its members, and most of them share a currency. A country with the euro cannot print more money when times are hard. In 2016, voters in the United Kingdom chose to leave, and many said that they wanted to “take back control.” This is sovereignty in three words.",
      ],
      "More strength together, less freedom alone.",
    ),
    section(
      "tools",
      "Phones and borders",
      [
        "New technology pushes in every direction. Social media helped people to organize against their governments in the Arab Spring. It helps separatist groups to reach supporters. It also lets people in 27 countries work together in the EU, and it lets a government watch its citizens.",
        sort(
          "Up, down, or toward democracy?",
          "What does each change show?",
          ["Devolution", "Supranationalism", "Democratization"],
          [
            [
              "Ten countries drop their tariffs on one another.",
              1,
              "They gain a larger market and economies of scale.",
            ],
            [
              "A region gets its own parliament and police.",
              0,
              "Power moves from the center to the region.",
            ],
            [
              "Protests planned online lead to the first free election in 30 years.",
              2,
              "Citizens gain a say in who governs.",
            ],
            [
              "Countries around a polluted sea agree on limits that all must follow.",
              1,
              "They accept a common rule to solve a shared problem.",
            ],
          ],
        ),
      ],
      "Technology helps whoever learns to use it.",
    ),
  ],
  terms: {
    Supranationalism:
      "Cooperation in which states give up some of their power to a group in return for shared benefits.",
    "Supranational organization":
      "A group of three or more states that work together and accept common rules, such as the EU.",
    "Economies of scale":
      "The lower cost of each item when goods are made or sold in larger amounts.",
    Democratization:
      "The change to a government that is chosen by, and answers to, its citizens.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say what is limited",
      body: "A question asks how membership in the European Union can challenge the sovereignty of a member state.",
      transferQuestion:
        "Why is “it has to work with other countries” not enough, and what would you add?",
      feedback:
        "It does not say which power the state loses. Add a specific limit: “Members must follow EU rules on trade and cannot set their own tariffs, so a national government cannot protect an industry as it might wish.”",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
