import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "How theories such as Rostow’s stages of growth and world system theory explain development.",
  minutes: 9,
  learningGoals: [
    "SPS-7.E Explain different theories of economic and social development.",
  ],
  bigIdea:
    "Rostow looks inside each country. Wallerstein and the dependency theorists look at the links between countries.",
  context:
    "Four theories, and one question that separates them: where does the cause of poverty lie?",
  sections: [
    section(
      "rostow",
      "Rostow: climb the stairs",
      [
        image(
          "rostow",
          "A staircase with five steps. 1, traditional society: farming, little change. 2, preconditions for takeoff: roads, schools, new leaders. 3, takeoff: a few industries grow fast. 4, drive to maturity: technology spreads everywhere. 5, high mass consumption: services, cars, appliances.",
          "Rostow’s stages of economic growth. Original drawing by Page One.",
          [
            "At which step would you place a country that has just built its first large textile factories, which are growing quickly?",
            "Stage 3, takeoff. A few industries grow fast, but most people may still farm.",
          ],
        ),
        "W. W. Rostow, an American economist, published his model in 1960. Every country, he said, can climb the same five steps if it saves, invests, and trades. South Korea is often given as proof.",
        "His critics answer that the first countries to climb had no rich rivals above them, and that some of them had colonies. The path may not be open to all.",
      ],
      "Every country can climb. Is the staircase the same for all?",
    ),
    section(
      "wallerstein",
      "Wallerstein: one system, three places",
      [
        image(
          "world-system",
          "Three boxes in a column: core, semiperiphery, and periphery. Raw materials and cheap goods move up. Costly goods and loans move down.",
          "World system theory in a simple form. Original drawing by Page One.",
          [
            "Which way do the more valuable goods move?",
            "Down, from the core to the others. The core sells what is hard to make and buys what is cheap, so it gains more from each exchange.",
          ],
        ),
        "Immanuel Wallerstein said that the world has one economy with three positions. The core has high wages, banks, and advanced industry. The periphery supplies raw materials and cheap labor. The semiperiphery, such as Brazil, Mexico, and India, has some of both and acts as a buffer.",
        "A country can move. South Korea did. But the system as a whole always has a core and a periphery.",
      ],
      "Position in the system matters.",
    ),
    section(
      "dependency",
      "Dependency: kept poor",
      [
        "Dependency theory goes further. Rich countries are rich partly because others are poor. Colonies were set up to send out raw materials, and many are still doing so. They sell cheap cacao and buy costly machines, and the profits flow outward.",
        "Commodity dependence is one way in which this happens. If more than 60 percent of a country’s exports come from raw materials, the UN counts it as commodity dependent. When the price falls, schools and clinics lose their money.",
        sort(
          "Who would say it?",
          "Match each statement to a theory.",
          ["Rostow", "Wallerstein", "Dependency theory"],
          [
            [
              "“Build roads and schools, attract investment, and industry will take off.”",
              0,
              "The country prepares for the next stage.",
            ],
            [
              "“The world economy has a core, a periphery, and something in between.”",
              1,
              "These are his three positions.",
            ],
            [
              "“They took our copper as a colony, and they still set the price.”",
              2,
              "Unequal ties keep the country poor.",
            ],
            [
              "“In time, every country will reach high mass consumption.”",
              0,
              "This is his fifth stage.",
            ],
            [
              "“A country can move up, but the pyramid stays.”",
              1,
              "The system remains, although members change places.",
            ],
          ],
        ),
      ],
      "Unequal ties, with roots in empire.",
    ),
  ],
  terms: {
    "Rostow’s stages of economic growth":
      "A model in which countries pass through five stages, from traditional society to high mass consumption.",
    "World system theory":
      "Wallerstein’s theory that the world economy has a core, a semiperiphery, and a periphery.",
    Core: "The rich countries that dominate the world economy.",
    Periphery: "The poorer countries that supply raw materials and cheap labor.",
    Semiperiphery: "Countries with features of both the core and the periphery.",
    "Dependency theory":
      "The theory that poor countries stay poor because of unequal ties with rich ones.",
    "Commodity dependence":
      "The reliance of a country on raw materials for most of its export income.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One country, two explanations",
      body: "Zambia exports mostly copper. It was a British colony until 1964.",
      transferQuestion:
        "How would Rostow and a dependency theorist each explain why its income is low?",
      feedback:
        "Rostow: Zambia is at an early stage and needs more investment, schools, and new industries in order to take off. Dependency: colonial rule built an economy to export copper, and foreign buyers and companies still take much of the profit. The first looks inside the country, and the second looks at its ties.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
