import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "The ecological functions of wetlands and mangroves, and the threats they face.",
  minutes: 5,
  learningGoals: [
    "STB-3.E Describe the impacts of human activity on wetlands and mangroves.",
  ],
  bigIdea:
    "Wetlands clean water, soak up floods, and shelter young animals. When they are drained, people have to pay for the same services or go without.",
  context:
    "Match each threat to the service that is lost. A general answer, such as “it harms the wetland,” earns little.",
  sections: [
    section(
      "services",
      "What a wetland does",
      [
        "A wetland is an area where water covers the soil for all or part of the year. Marshes, swamps, and bogs are wetlands. Mangroves are trees that grow in salt water along warm coasts. Their tangled roots stand in the mud.",
        table(
          "Four services",
          ["Service", "How it works"],
          [
            ["Water purification", "plants and mud take up nutrients and trap sediment"],
            [
              "Flood protection",
              "the soil holds water like a sponge and lets it go slowly",
            ],
            ["Shelter from storms", "roots and stems slow waves"],
            ["Habitat", "young fish and birds hide and feed there"],
          ],
        ),
      ],
      "Filter, sponge, shield, nursery.",
    ),
    section(
      "threats",
      "What threatens them",
      [
        sort(
          "Which threat is it?",
          "Match each case.",
          ["Development", "Dams", "Pollution", "Overfishing"],
          [
            [
              "Mangroves are cut to build a hotel on the beach.",
              0,
              "The land is used for buildings.",
            ],
            [
              "A river brings less water and mud to its delta marshes.",
              1,
              "The reservoir upstream holds them back.",
            ],
            [
              "Fertilizer from farms makes one plant crowd out the rest.",
              2,
              "The marsh has more nutrients than it can filter.",
            ],
            [
              "Too many crabs are taken, so the food web of the swamp changes.",
              3,
              "Harvests are larger than the crabs can replace.",
            ],
          ],
        ),
        "Shrimp farms are another cause of loss. In parts of Asia and Latin America, mangroves have been cleared for ponds that are used for only a few years.",
        [
          "The bill comes later",
          "After mangroves are cut, waves from the next big storm reach the houses behind them. When a question asks for an economic effect, this is a good one: the town must build a wall or repair the damage.",
        ],
      ],
      "Buildings, dams, waste, and overuse.",
    ),
  ],
  terms: {
    Wetland: "An area where water covers the soil for all or part of the year.",
    Mangrove: "A tree that grows in salt water along warm coasts.",
    Marsh: "A wetland with grasses and other soft-stemmed plants.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Pair a service with a cost",
      body: "A city wants to fill a marsh beside a river in order to build a parking lot.",
      transferQuestion: "Give one ecological effect and one economic effect.",
      feedback:
        "Ecological: young fish and birds that use the marsh would lose their habitat. Economic: the marsh would no longer hold flood water, so the city could pay more for flood damage or for walls along the river.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
