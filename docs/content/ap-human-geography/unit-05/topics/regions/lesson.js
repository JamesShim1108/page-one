import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "Why does a strawberry field near Los Angeles look like a factory, while a ranch in Wyoming looks like the sky?",
  minutes: 7,
  learningGoals: [
    "PSO-5.C Explain how economic forces influence agricultural practices.",
  ],
  bigIdea:
    "Ask who the crop is for and what the land costs. The two answers explain most of what you see on a farm.",
  context: "Topic 5.1 looked at climate. This one looks at money.",
  sections: [
    section(
      "purpose",
      "For the table or for the market",
      [
        "Subsistence farmers grow food mainly for their own families. Commercial farmers grow crops to sell. Few farmers in North America are of the first kind, and many in rural Africa and Asia are, at least in part.",
        "Commercial farms often grow only one crop. This is monocropping, or monoculture. One crop needs one set of machines and one buyer. But it takes the same nutrients from the soil each year, and a single disease can destroy everything. Ireland learned this with its potatoes in the 1840s.",
        [
          "Two different questions",
          "Intensive or extensive is about inputs. Subsistence or commercial is about purpose. A rice paddy can be intensive and subsistence. A cattle ranch is extensive and commercial. Never treat “intensive” as another word for “commercial.”",
        ],
        sort(
          "Two questions at once",
          "Choose the pair that fits each farm.",
          [
            "Intensive, subsistence",
            "Intensive, commercial",
            "Extensive, subsistence",
            "Extensive, commercial",
          ],
          [
            [
              "A family in Bangladesh plants rice by hand and eats it.",
              0,
              "Much labor, and the food stays at home.",
            ],
            [
              "A flower farm in Kenya ships roses to London.",
              1,
              "Much labor, and the roses are sold.",
            ],
            [
              "Herders in Mongolia live on the milk and meat of their animals.",
              2,
              "Much land, and the food is their own.",
            ],
            [
              "A wheat farm in Saskatchewan fills trains with grain.",
              3,
              "Little labor per acre, and the grain is sold.",
            ],
          ],
        ),
      ],
      "Who eats it? How much goes into each acre?",
    ),
    section(
      "rent",
      "Bid-rent: what the land costs",
      [
        "Bid-rent theory says that people pay more for land that is closer to a market. Near a city, builders, shops, and vegetable growers all want the same acre, so its price goes up.",
        table(
          "The most that each farmer would pay for an acre (made up for practice)",
          ["Distance from the city", "Vegetables", "Grain", "Ranching"],
          [
            ["2 miles", "$900", "$300", "$120"],
            ["10 miles", "$200", "$240", "$110"],
            ["40 miles", "$0", "$60", "$90"],
          ],
        ),
        "In each row, the highest bid wins. Vegetables win near the city, grain in the middle, and ranching far away. Expensive land has to earn its price, so farming there is intensive. On cheap land, a farmer can afford to spread out.",
        "When a city grows, its bids move outward. This is why dairies turn into neighborhoods with names like Old Mill Farm.",
      ],
      "Costly land, intensive farming. Cheap land, extensive.",
    ),
  ],
  terms: {
    "Subsistence agriculture":
      "Farming to feed one’s own family, with little or nothing left to sell.",
    "Commercial agriculture": "Farming to sell crops or animals for money.",
    Monocropping: "The growing of a single crop on the same land year after year.",
    "Bid-rent theory":
      "The idea that the price of land falls with distance from a central market, because fewer users bid for it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the theory",
      body: "A farmer 5 miles from a growing city sells her cornfield. The buyer builds greenhouses for salad greens on it.",
      transferQuestion: "Use bid-rent theory to explain the change.",
      feedback:
        "As the city grew closer, more people bid for the land, and its price rose. Corn earns too little per acre to pay for such land. Salad greens earn much more per acre, so the greenhouse owner could outbid others. Mention distance, price, and earnings per acre.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
