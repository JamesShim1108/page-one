import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "The benefits that people get from ecosystems, and what it costs when they are lost.",
  minutes: 9,
  learningGoals: [
    "ERT-2.B Describe ecosystem services.",
    "ERT-2.C Describe the results of human disruptions to ecosystem services.",
  ],
  bigIdea:
    "Ecosystems do work that people depend on. When that work stops, someone has to pay for a replacement or live without it.",
  context:
    "Topic 2.1 explained why biodiversity helps ecosystems. This topic explains what ecosystems do for people.",
  sections: [
    section(
      "four-categories",
      "There are four kinds of ecosystem services.",
      [
        table(
          "Ecosystem services",
          ["Category", "What it does", "Examples"],
          [
            [
              "Provisioning",
              "Gives products that you can take and use",
              "Food, timber, fresh water, medicines",
            ],
            [
              "Regulating",
              "Keeps conditions steady",
              "Water purification, flood control, climate control, pollination",
            ],
            [
              "Cultural",
              "Gives experiences and meaning",
              "Recreation, tourism, spiritual value",
            ],
            [
              "Supporting",
              "Makes the other services possible",
              "Soil formation, nutrient cycling, primary production",
            ],
          ],
        ),
        sort(
          "Sort the services",
          "Choose the category for each benefit.",
          ["Provisioning", "Regulating", "Cultural", "Supporting"],
          [
            [
              "A family harvests fish from a lake.",
              0,
              "Fish are a product that people take.",
            ],
            [
              "Wetland plants filter pollutants out of water.",
              1,
              "The process keeps water quality steady. The clean water that you then drink is the product.",
            ],
            [
              "Hikers visit a canyon to enjoy the view.",
              2,
              "The benefit is an experience.",
            ],
            [
              "Decomposers turn dead leaves into nutrients for new plants.",
              3,
              "Nutrient cycling makes the other services possible.",
            ],
            [
              "Mangroves weaken storm waves before they reach a town.",
              1,
              "The trees reduce the effect of an extreme event.",
            ],
          ],
        ),
        [
          "Two that are easy to confuse",
          "Water purification is regulating, because it is a process. Fresh water itself is provisioning. Soil formation is supporting, not regulating.",
        ],
      ],
      "Products are provisioning, processes that steady conditions are regulating, experiences are cultural, and foundations are supporting.",
    ),
    section(
      "disruptions",
      "Losing a service has two kinds of cost.",
      [
        "Human activities can disrupt ecosystem services, with ecological and economic consequences. A strong answer names both.",
        table(
          "One action, two consequences",
          ["Action", "Ecological consequence", "Economic consequence"],
          [
            [
              "Filling a coastal wetland",
              "Young fish lose their nursery habitat",
              "Towns pay more for flood damage",
            ],
            [
              "Heavy use of insecticides",
              "Bee populations fall",
              "Farmers pay to bring in hives, or harvest less fruit",
            ],
            [
              "Clearing a forested slope",
              "Soil erodes into streams",
              "A city pays more to treat its drinking water",
            ],
          ],
        ),
        "New York City gives a well-known example. In the 1990s it chose to protect the land around its reservoirs in the Catskill Mountains, where forests and soils filter the water. That cost far less than building and running a large filtration plant.",
      ],
      "Name the service, the ecological effect, and the economic effect.",
    ),
  ],
  terms: {
    "Ecosystem services": "The benefits that people get from ecosystems.",
    "Provisioning services":
      "Products taken from ecosystems, such as food, timber, and fresh water.",
    "Regulating services":
      "Benefits from natural processes that control conditions, such as flood control.",
    "Cultural services": "Benefits from experiences in nature, such as recreation.",
    "Supporting services":
      "Processes that make other services possible, such as soil formation.",
    Anthropogenic: "Caused by human activity.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Put a price on a service",
      body: "Economists estimate the value of a service by asking what it would cost to replace. If bees disappeared from an orchard, the value of pollination would include the cost of paying people to pollinate by hand.",
      transferQuestion:
        "A city plans to drain a marsh for parking. Give one ecological and one economic consequence.",
      feedback:
        "Ecological: birds and fish lose habitat, or polluted runoff is no longer filtered. Economic: the city may pay more for flood damage or water treatment.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
