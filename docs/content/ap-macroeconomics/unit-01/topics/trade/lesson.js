import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary: "How to determine comparative advantage and calculate the gains from trade.",
  minutes: 11,
  learningGoals: [
    "MKT-1.A Define absolute and comparative advantage, and find each one from a table or a graph.",
    "MKT-1.B Explain how specialization and trade create gains, and calculate terms of trade that help both sides.",
  ],
  bigIdea:
    "Specialize where your opportunity cost is lower, and trade at a price between the two costs.",
  context:
    "You can now calculate an opportunity cost. Compare two of them, and you know who should make what.",
  sections: [
    section(
      "advantage",
      "Two kinds of advantage",
      [
        "You have an absolute advantage if you can make more of a good with the same resources. You have a comparative advantage if you can make it at a lower opportunity cost. Trade depends on the second kind.",
        table(
          "What each country can make in one day with all of its workers",
          ["Country", "Shirts", "Phones"],
          [
            ["Avala", "60", "30"],
            ["Borin", "40", "10"],
          ],
        ),
        "Avala can make more shirts and more phones, so it has the absolute advantage in both. Now find the costs.",
      ],
      "Absolute: more. Comparative: cheaper to give up.",
    ),
    section(
      "calculate",
      "Find the comparative advantage",
      [
        "In an output table, the cost of one unit is the other good divided by this good.",
        table(
          "Opportunity costs",
          ["Country", "1 shirt costs", "1 phone costs"],
          [
            ["Avala", "30 ÷ 60 = 1/2 phone", "60 ÷ 30 = 2 shirts"],
            ["Borin", "10 ÷ 40 = 1/4 phone", "40 ÷ 10 = 4 shirts"],
          ],
        ),
        "Borin gives up less for a shirt: 1/4 of a phone against 1/2. So Borin has the comparative advantage in shirts, and Avala has it in phones. Unless the costs are equal, each country has the comparative advantage in exactly one of the two goods.",
        order(
          "Find who should make shirts",
          "Put the steps in order.",
          [
            "Write down what each country can make with all of its resources.",
            "For each country, divide phones by shirts to get the cost of one shirt.",
            "Compare the two costs.",
            "Give shirts to the country with the lower cost.",
            "Check: the other country should have the lower cost for phones.",
          ],
          "Never skip the division. The country with the bigger numbers is not always the answer.",
        ),
        [
          "Watch for input tables",
          "Some tables give hours for each unit and not units for each day. Then the cost of a good is its own hours divided by the hours for the other good. If a chair takes 6 hours and a table takes 3, one chair costs 2 tables.",
        ],
      ],
      "Lower opportunity cost wins.",
    ),
    section(
      "gains",
      "A price that helps both",
      [
        "Suppose that Avala makes phones, Borin makes shirts, and they trade. How many shirts should one phone cost? Avala can get 2 shirts for a phone at home, so it wants more than 2. Borin has to give up 4 shirts to make a phone, so it wants to pay fewer than 4.",
        "Any price between 2 and 4 shirts for a phone helps both. These are mutually beneficial terms of trade.",
        sort(
          "Do both countries gain?",
          "One phone costs Avala 2 shirts at home and costs Borin 4.",
          ["Both gain", "Only one gains"],
          [
            ["1 phone for 3 shirts", 0, "3 is between 2 and 4."],
            [
              "1 phone for 5 shirts",
              1,
              "Borin could make the phone itself for 4 shirts.",
            ],
            ["1 phone for 1 shirt", 1, "Avala could get 2 shirts at home."],
            [
              "2 phones for 7 shirts",
              0,
              "That is 3.5 shirts for each phone, between 2 and 4.",
            ],
          ],
        ),
        "With trade, each country can consume a combination that lies outside its own PPC. It still cannot produce there. That is the gain from trade.",
      ],
      "The price must fall between the two costs.",
    ),
  ],
  terms: {
    "Absolute advantage":
      "The ability to make more of a good than another producer with the same resources.",
    "Comparative advantage":
      "The ability to make a good at a lower opportunity cost than another producer.",
    Specialization: "Making mostly the good in which you have a comparative advantage.",
    "Terms of trade": "The rate at which one good is traded for another.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the division",
      body: "On the exam, “Borin, because it can make shirts more cheaply” does not earn the point if the question asks for a calculation.",
      transferQuestion:
        "In one hour, Kim can write 6 pages or file 12 reports. Lee can write 2 pages or file 8 reports. Who has the comparative advantage in filing?",
      feedback:
        "Lee. One report costs Kim 6/12 = 1/2 page and costs Lee 2/8 = 1/4 page. Lee gives up less.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
