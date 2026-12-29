import { lesson as build, order, section } from "../../../kit.js";

export const lesson = build("5.7", {
  summary:
    "Follow a chocolate bar backward, and you will meet a store, a factory, a ship, a buyer, and a farmer who may never have tasted it.",
  minutes: 6,
  learningGoals: [
    "PSO-5.C Explain how economic forces influence agricultural practices.",
  ],
  bigIdea:
    "Farms are fewer and larger, and each is one link in a chain that can cross several continents.",
  context:
    "The last lesson looked at one farm and its land. Now step back and look at the whole business.",
  sections: [
    section(
      "size",
      "Fewer farms, larger farms",
      [
        "The United States had more than 6 million farms in 1935. Today it has fewer than 2 million, on only a little less land. The average farm is about three times as large.",
        "One reason is economies of scale. A combine can cost more than a house. If it harvests 200 acres, each bushel has to carry a large share of that cost. If it harvests 3,000 acres, the share is small. Another reason is policy, since payments from the government often depend on how much a farm produces.",
        "Agribusiness is the name for the whole system of large companies that sell seeds and machines, own or hire farms, and process, ship, and sell food.",
        [
          "Give two kinds of reason",
          "If a question asks why family farms are disappearing, give one economic reason, such as the cost of machines, and one political reason, such as subsidies that favor large producers.",
        ],
      ],
      "The more you grow, the less each unit costs.",
    ),
    section(
      "chains",
      "From bean to bar",
      [
        order(
          "A commodity chain for chocolate",
          "Put the links in order.",
          [
            "A farmer in Ghana cuts the cacao pods and dries the beans.",
            "A buyer collects beans from many farms.",
            "A ship carries them to a port in the Netherlands.",
            "A factory grinds the beans and makes chocolate.",
            "A company wraps it, puts its name on it, and advertises it.",
            "You buy it in a shop.",
          ],
          "Most of the money is made in the last three steps, and these are usually far from the farm.",
        ),
        "A commodity chain links production and consumption. When you study one, ask two things. Who does each step? Who keeps most of the money?",
      ],
      "Production at one end, you at the other.",
    ),
    section(
      "technology",
      "More from the same land",
      [
        "Carrying capacity is the number of people that an area can support. Better seeds, irrigation, and machines have raised it again and again. An American farm today feeds many times as many people as it did a century ago.",
        "Think about scale when you judge a new machine. For shoppers across the country, food may cost less. For a town whose people picked tomatoes by hand, it may mean the loss of most of its jobs.",
      ],
      "Technology raises carrying capacity, and somebody pays.",
    ),
  ],
  terms: {
    Agribusiness: "The large companies that supply, produce, process, and sell food.",
    "Economies of scale":
      "The lower cost of each item when goods are made in larger amounts.",
    "Commodity chain":
      "The steps that link the production of a good to the people who buy it.",
    "Carrying capacity": "The number of people that an area can support.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Same change, two scales",
      body: "Large dairies with thousands of cows have replaced many small ones.",
      transferQuestion:
        "Give one effect at the local scale and one at the national scale.",
      feedback:
        "Local: small dairies close, and towns nearby lose customers and pupils, or a large dairy’s waste pollutes a nearby stream. National: milk costs less because of economies of scale. Label each effect with its scale.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
