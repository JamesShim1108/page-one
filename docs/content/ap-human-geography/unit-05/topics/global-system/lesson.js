import { lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.9", {
  summary:
    "A dry spring in Brazil, a war on the Black Sea, or a ban on exports in India can change what you pay for breakfast.",
  minutes: 6,
  learningGoals: [
    "PSO-5.E Explain the interdependence among regions of agricultural production and consumption.",
  ],
  bigIdea:
    "Food moves through a global network. The network makes places depend on one another.",
  context: "Topic 5.7 followed one product. This one looks at the whole web.",
  sections: [
    section(
      "dependence",
      "One crop, one risk",
      [
        "Some countries earn a large share of their export money from one or two products. Cacao plays this part in the Ivory Coast, and coffee does in Ethiopia. In a good year, this brings in money for schools and roads. In a bad year, when the price falls or a disease strikes, the whole country suffers.",
        "This dependence often has a colonial past. Empires set up plantations to supply their own markets and built railways from the plantation to the port. After independence, the plantations and the railways were still there.",
      ],
      "Specializing pays, until the price falls.",
    ),
    section(
      "networks",
      "What moves the food",
      [
        sort(
          "What is the main factor?",
          "Choose the factor that each story shows.",
          ["Political relationships", "Infrastructure", "World trade"],
          [
            [
              "Half of a mango harvest rots because the road floods.",
              1,
              "The food exists but cannot reach the buyers.",
            ],
            [
              "A government stops exports of rice before an election.",
              0,
              "Leaders want low prices at home.",
            ],
            [
              "Demand for pork in China raises the price of soybeans in Brazil.",
              2,
              "Buyers and sellers are linked by a market.",
            ],
            [
              "A new deepwater port cuts the time to Europe by a week.",
              1,
              "Ports, roads, and cold storage are infrastructure.",
            ],
            [
              "Two countries sign an agreement and drop their tariffs on fruit.",
              0,
              "A political decision opens a market.",
            ],
          ],
        ),
        "In 2022, war closed the ports of Ukraine, one of the largest exporters of wheat. Egypt, Lebanon, and Somalia had bought much of their wheat from the region. The price of bread rose in places that had nothing to do with the war.",
      ],
      "Politics, infrastructure, and trade.",
    ),
  ],
  terms: {
    "Global supply chain":
      "The network that moves a product across the world from its producers to its buyers.",
    Commodity:
      "A basic good, such as wheat or coffee, that is bought and sold in large amounts.",
    "Export commodity dependence":
      "The reliance of a country on one or a few raw products for most of its export income.",
    Infrastructure:
      "The roads, ports, power lines, and other systems that an economy needs.",
    Interdependence: "A relationship in which places rely on one another.",
  },
  connections: [
    {
      type: "Course link",
      title: "An old empire in a new market",
      body: "Topic 4.3 defined neocolonialism as control of an independent country through its economy.",
      transferQuestion:
        "How could dependence on one export crop be linked to neocolonialism?",
      feedback:
        "If a country sells mostly cacao, and a few foreign companies buy and process nearly all of it, those companies can influence the price and the country’s decisions. The country is independent, but it may have few choices.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
