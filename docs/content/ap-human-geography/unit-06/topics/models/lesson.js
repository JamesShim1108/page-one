import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "How models such as concentric zone, sector, multiple nuclei, and galactic city explain urban structure.",
  minutes: 11,
  learningGoals: [
    "PSO-6.D Explain the internal structure of cities using various models and theories.",
  ],
  bigIdea: "Learn the force behind each model, and not only its picture.",
  context:
    "You have seen how cities relate to one another. Now go inside one. Bid-rent theory, from Topic 5.6, comes with you.",
  sections: [
    section(
      "bidrent",
      "Why the middle is tall",
      [
        "The center of a city is the easiest place for everyone to reach, so shops and offices bid the most for land there. When an acre costs millions, it pays to build upward. Farther out, land is cheaper, and people buy space and not height.",
        "Keep this in mind as you read the models. Most of them are bid-rent theory with something added.",
      ],
      "Most access, highest price, tallest buildings.",
    ),
    section(
      "american",
      "Four models from the United States",
      [
        image(
          "city-models",
          "Four drawings of a city. A, the concentric zone model of Burgess, has five rings. B, the sector model of Hoyt, has wedges around a center. C, the multiple-nuclei model of Harris and Ullman, has many separate areas with several centers. D, the galactic city model, has a center, a ring road, and small centers along the road.",
          "Four models of a city in the United States. Original drawing by Page One.",
          [
            "What would you look for on a real map to decide between A and B?",
            "Follow one kind of land use. If it goes around the center at the same distance, it fits A. If it runs outward from the center in a strip, perhaps beside a railway, it fits B.",
          ],
        ),
        table(
          "The idea behind each picture",
          ["Model", "What shapes the city", "Weak point"],
          [
            [
              "Concentric zone (Burgess, 1920s)",
              "Newcomers settle near the center, and families move outward as they earn more.",
              "Based on Chicago, before most people had cars",
            ],
            [
              "Sector (Hoyt, 1939)",
              "Railways, roads, and rivers pull land uses outward in wedges.",
              "Still assumes one center",
            ],
            [
              "Multiple nuclei (Harris and Ullman, 1945)",
              "Airports, universities, and ports form centers of their own.",
              "Does not say where the centers will be",
            ],
            [
              "Galactic city",
              "Cars and highways move jobs and shops to the edge.",
              "Fits cities that depend on cars",
            ],
          ],
        ),
      ],
      "Income, routes, many centers, cars.",
    ),
    section(
      "regions",
      "Cities elsewhere",
      [
        image(
          "latin-city",
          "A circle with three rings. In the center are the central business district and a market. A wide strip called the spine leads up to a mall. The inner ring has good homes, the middle ring is mixed, and the outer ring has squatter areas. One wedge is industry, and another is a disamenity zone.",
          "A simple version of the Latin American city model, after Griffin and Ford. Original drawing by Page One.",
          [
            "Where do the richest and the poorest people live, compared with the Burgess model?",
            "In Latin America, the richest live near the center and along the spine, and the poorest at the edge. In the Burgess model, incomes rise as you move outward.",
          ],
        ),
        "In Southeast Asia, the center of the model is the old port that colonial powers used. There is no single downtown. Around it are a government zone, areas for foreign merchants, and mixed zones where factories stand beside homes.",
        "Models of African cities often have three centers: a colonial one with a grid of streets, an older one with traditional shops, and an open-air market. Many of the poorest people live in informal settlements at the edge.",
        sort(
          "Which model?",
          "Choose the best match for each city.",
          ["Concentric zone", "Sector", "Multiple nuclei", "Latin American", "African"],
          [
            [
              "Wealthy homes line an avenue from downtown to a new mall. The poorest live on hills at the edge.",
              3,
              "The avenue is the spine.",
            ],
            [
              "Factories follow the railway from the center to the city limits.",
              1,
              "Land use spreads along a route.",
            ],
            [
              "Homes become newer and more expensive in every direction as you leave the center.",
              0,
              "Income rises ring by ring.",
            ],
            [
              "There are three downtowns: a colonial grid, old market streets, and an open-air market.",
              4,
              "Three centers show three histories.",
            ],
            [
              "Hotels surround the airport, and bookshops surround the university.",
              2,
              "Each activity has its own center.",
            ],
          ],
        ),
      ],
      "Spine, port, or three centers.",
    ),
  ],
  terms: {
    "Central business district":
      "The commercial center of a city, where land costs the most.",
    "Concentric-zone model": "Burgess’s model of a city as rings around a center.",
    "Sector model":
      "Hoyt’s model of a city as wedges that spread outward along transport routes.",
    "Multiple-nuclei model":
      "Harris and Ullman’s model of a city with several separate centers.",
    "Galactic city model":
      "A model of a city with small centers along a ring road around the old downtown.",
    "Disamenity zone":
      "An area with few services and unsafe or unpleasant land, where some of the poorest people live.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Strength and weakness",
      body: "A question asks you to explain one strength and one limitation of the sector model.",
      transferQuestion: "Write one sentence for each.",
      feedback:
        "Strength: “It explains why industry and wealthy neighborhoods often stretch outward along railways and main roads.” Limitation: “It assumes one center, so it does not explain cities where many jobs are in edge cities near highways.” A limitation should name something that the model leaves out.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
