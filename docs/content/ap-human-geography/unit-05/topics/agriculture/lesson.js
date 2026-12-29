import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "Why does Italy grow olives, Kansas grow wheat, and Mongolia raise horses? Start with the weather, and then ask how much work goes into each acre.",
  minutes: 8,
  learningGoals: [
    "PSO-5.A Explain the connection between physical geography and agricultural practices.",
  ],
  bigIdea:
    "Climate limits what can grow. People decide what will grow and how hard to work the land.",
  context:
    "More than a third of the world’s ice-free land is used for farming and grazing. No other human activity shapes so much of the earth’s surface.",
  sections: [
    section(
      "climate",
      "What the weather allows",
      [
        table(
          "Climate and crops",
          ["Climate", "What it is like", "What grows well"],
          [
            [
              "Mediterranean",
              "hot, dry summers; mild, wet winters",
              "olives, grapes, citrus, wheat",
            ],
            [
              "Tropical",
              "hot all year, with heavy rain",
              "cacao, bananas, sugarcane, rubber",
            ],
            [
              "Cool and wet",
              "mild summers, rain all year",
              "grass for dairy cows, root crops",
            ],
            [
              "Dry",
              "too little rain for most crops",
              "grazing animals, or crops with irrigation",
            ],
          ],
        ),
        "The Mediterranean climate is not only found around the Mediterranean. It also occurs in California, central Chile, southwestern Australia, and the tip of South Africa. All of them make wine.",
        "Climate does not decide everything. Two places with the same weather can grow different things because of taste, religion, money, or law.",
      ],
      "Climate sets the limits. People choose within them.",
    ),
    section(
      "inputs",
      "Intensive or extensive?",
      [
        "This is the most tested idea in the unit. Look at one acre. If much labor, money, or machinery goes into it, the farming is intensive. If little does, it is extensive.",
        [
          "It is not about size",
          "A wheat farm of 5,000 acres that three people run is extensive. A rice paddy the size of a classroom, where a family plants every stalk by hand, is intensive. Divide the inputs by the acres.",
        ],
      ],
      "Inputs per acre, not acres.",
    ),
    section(
      "types",
      "Six ways to farm",
      [
        table(
          "The six in the course description",
          ["Type", "What happens", "Class"],
          [
            [
              "Market gardening",
              "vegetables, fruit, and flowers for nearby cities",
              "intensive",
            ],
            ["Plantation", "one crop for export, with many workers", "intensive"],
            [
              "Mixed crop and livestock",
              "corn feeds the animals, and manure feeds the corn",
              "intensive",
            ],
            ["Shifting cultivation", "clear a plot, farm it, and move on", "extensive"],
            ["Nomadic herding", "move animals to where the grass is", "extensive"],
            ["Ranching", "cattle or sheep on large areas of dry land", "extensive"],
          ],
        ),
        sort(
          "How much goes into each acre?",
          "Sort each farm.",
          ["Intensive", "Extensive"],
          [
            [
              "A greenhouse in the Netherlands that grows tomatoes all year",
              0,
              "Heat, light, and labor go into every square foot.",
            ],
            [
              "Sheep on dry hills in Australia, with one shepherd for thousands",
              1,
              "Little is spent on each acre.",
            ],
            [
              "A family that moves its goats between wells in the Sahara",
              1,
              "The herd needs a great deal of land.",
            ],
            [
              "A sugar plantation with 800 workers",
              0,
              "Plantations use much labor per acre.",
            ],
            [
              "A farmer who burns a plot, plants it, and leaves it to rest for 15 years",
              1,
              "At any time, most of the land is resting.",
            ],
          ],
        ),
      ],
      "Plantations are intensive, though they are often large.",
    ),
  ],
  terms: {
    "Intensive farming": "Farming that uses much labor or money on each unit of land.",
    "Extensive farming":
      "Farming that uses little labor or money on each unit of land, usually over a large area.",
    "Shifting cultivation":
      "Farming a plot for a few years and then moving to another so that the first can recover.",
    "Market gardening":
      "The growing of vegetables, fruit, and flowers for sale in nearby cities.",
    Plantation:
      "A large farm that grows one or two crops, usually for export, with many workers.",
    "Pastoral nomadism":
      "The herding of animals from place to place to find grass and water.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Classify and prove it",
      body: "“A cattle ranch in Argentina covers 20,000 acres and has six workers.”",
      transferQuestion: "Is it intensive or extensive? Use the numbers in your answer.",
      feedback:
        "It is extensive. Each worker looks after more than 3,000 acres, so very little labor goes into each acre. An answer that says “extensive, because it is large” does not show that you know the definition.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
