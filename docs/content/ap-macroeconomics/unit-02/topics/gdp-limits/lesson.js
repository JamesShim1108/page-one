import { lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("2.2", {
  summary: "GDP is good at counting what is sold. A lot of life is not for sale.",
  minutes: 6,
  learningGoals: ["MEA-1.B Define the limitations of GDP."],
  bigIdea:
    "GDP leaves out work without pay and hidden sales, and it says nothing about who gets the income or what is lost in making it.",
  context: "You know what GDP counts. Now look at what it misses.",
  sections: [
    section(
      "missing",
      "What it does not see",
      [
        "If you pay someone $80 to clean your home, GDP rises by $80. If you clean it yourself, GDP does not change, although the home is just as clean. GDP counts market transactions, so nonmarket work is missing: cooking at home, caring for a parent, volunteering.",
        "It also misses the underground economy, which is work that is hidden from the government to avoid taxes or the law. Where many people grow their own food or work for cash, GDP is too low by a lot.",
        sort(
          "Does GDP catch it?",
          "Each one makes someone better off or worse off.",
          ["In GDP", "Missing from GDP"],
          [
            ["A mother stays at home to care for a baby.", 1, "No money changes hands."],
            [
              "A family pays a day care center.",
              0,
              "It is a service that is bought and sold.",
            ],
            [
              "A builder is paid in cash and does not report it.",
              1,
              "This is part of the underground economy.",
            ],
            [
              "A town spends $2 million to clean up an oil spill.",
              0,
              "GDP rises, even though the town is no better off than before the spill.",
            ],
            [
              "People decide to work less and enjoy more free time.",
              1,
              "Leisure has value, and GDP does not count it.",
            ],
          ],
        ),
      ],
      "No market, no record.",
    ),
    section(
      "welfare",
      "Not a measure of happiness",
      [
        "GDP does not say how income is shared. Two countries can have the same GDP per person, and in one of them a few families may own nearly everything.",
        "It does not subtract costs such as dirty air or forests that are gone. A disaster can even raise GDP, because rebuilding is production.",
        [
          "Per person, please",
          "To compare how people live, use real GDP per capita, which is real GDP divided by the population. A large country can have a huge GDP and still be poor.",
        ],
      ],
      "Useful, and incomplete.",
    ),
  ],
  terms: {
    "Nonmarket transaction":
      "Useful work that is not bought or sold, such as cooking for your own family.",
    "Underground economy": "Buying and selling that is hidden from the government.",
    "GDP per capita": "GDP divided by the number of people in the country.",
  },
  connections: [
    {
      type: "Think again",
      title: "A change that is not a change",
      body: "Over the last hundred years, many tasks moved from the home to the market.",
      transferQuestion:
        "In a country, more people begin to eat in restaurants and fewer cook at home. They eat the same amount. What happens to GDP, and is the country better off?",
      feedback:
        "GDP rises, because a nonmarket activity has become a market one. The amount of food has not changed. Part of the growth in GDP is only a change in what gets counted.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
