import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How temperature and rainfall sort the land into nine major biomes, and how to identify one from its climate.",
  minutes: 10,
  learningGoals: [
    "ERT-1.B Describe the global distribution and principal environmental aspects of terrestrial biomes.",
  ],
  bigIdea:
    "Climate decides which plants can grow, and the plants decide much of the rest. Give an ecologist the temperature and rainfall, and they can guess the biome.",
  context:
    "Topic 1.1 was about interactions in one place. Now you zoom out to see why places differ.",
  sections: [
    section(
      "climate-sorts-land",
      "Two numbers do most of the work.",
      [
        "A biome is a large area with a characteristic climate and the communities of plants and animals adapted to it. The same biome can appear on different continents, wherever the climate is similar.",
        table(
          "The nine major terrestrial biomes",
          ["Biome", "Climate", "Typical plants"],
          [
            [
              "Tundra",
              "Very cold and dry, with permafrost",
              "Mosses, lichens, low shrubs",
            ],
            ["Taiga", "Long, cold winters", "Conifers such as spruce"],
            ["Temperate rainforest", "Mild and very wet", "Tall conifers and ferns"],
            [
              "Temperate seasonal forest",
              "Warm summers, cold winters, steady rain",
              "Broadleaf trees that drop their leaves",
            ],
            [
              "Temperate grassland",
              "Hot summers, cold winters, moderate to low rain",
              "Grasses with deep roots",
            ],
            [
              "Shrubland",
              "Hot, dry summers and mild, wet winters",
              "Shrubs that survive fire",
            ],
            [
              "Savanna",
              "Warm all year, with wet and dry seasons",
              "Grasses with scattered trees",
            ],
            [
              "Tropical rainforest",
              "Warm and wet all year",
              "Dense layers of broadleaf trees",
            ],
            [
              "Desert",
              "Very dry, less than about 25 cm of rain a year",
              "Cacti and other plants that store water",
            ],
          ],
        ),
        "Latitude and altitude both matter. Going up a mountain is a little like traveling toward a pole, because it gets colder.",
      ],
      "Temperature and precipitation, and how they change with the seasons, define a terrestrial biome.",
    ),
    section(
      "soil-and-adaptation",
      "Soil and adaptations follow the climate.",
      [
        "In a tropical rainforest, warmth and moisture make dead matter decompose quickly, and plants take up the nutrients almost at once. Heavy rain washes out what is left. So the soil is poor, even though the forest is rich.",
        "Temperate grasslands have deep, fertile soil. Grass roots die and decay slowly underground, and there is not enough rain to wash the nutrients away. That is why many have become farmland.",
        image(
          "tundra",
          "Green, treeless slopes in front of brown mountains with streaks of snow.",
          "Tundra slopes in Denali National Park, Alaska.",
          [
            "What is missing from these slopes that you would expect on a warmer mountain? What might explain it?",
            "Trees. In tundra the growing season is short, and permafrost, which is soil that stays frozen, stops deep roots and drainage.",
          ],
        ),
        "Adaptations match the climate. Cacti store water, spruce trees are shaped to shed snow, and trees in seasonal forests drop their leaves before winter.",
      ],
      "Poor soil under a rainforest and rich soil under grassland both come from climate and decomposition.",
    ),
    section(
      "shifting-biomes",
      "Biome boundaries move.",
      [
        "Biomes are not fixed. After the last ice age, forests spread into land that had been tundra. As the climate warms today, boundaries are shifting toward the poles and up mountains.",
        sort(
          "Which biome is it?",
          "Use temperature, rainfall, and seasons.",
          ["Tundra", "Savanna", "Shrubland", "Tropical rainforest"],
          [
            [
              "Average of 26°C in every month, and over 250 cm of rain a year",
              3,
              "It is warm and wet all year.",
            ],
            [
              "Below freezing for 9 months, with less than 25 cm of precipitation",
              0,
              "It is very cold and dry.",
            ],
            [
              "Warm all year, with 5 rainy months and 7 dry ones",
              1,
              "It is warm, with a wet and a dry season.",
            ],
            [
              "Hot, dry summers, mild, rainy winters, and frequent fires",
              2,
              "This is a Mediterranean climate.",
            ],
            [
              "Permanently frozen soil a short distance below the surface",
              0,
              "Permafrost is a sign of tundra.",
            ],
          ],
        ),
      ],
      "Change the climate, and over time you change where each biome is found.",
    ),
  ],
  terms: {
    Biome:
      "A large region with a characteristic climate and the communities adapted to it.",
    Permafrost: "Soil that stays frozen all year.",
    Adaptation:
      "An inherited trait that helps an organism survive and reproduce in its environment.",
    Precipitation: "Water that falls as rain, snow, sleet, or hail.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a climate graph",
      body: "Exam questions often show monthly temperature as a line and precipitation as bars. Check two things: how much the line moves during the year, and whether the bars have a dry season.",
      transferQuestion:
        "A graph shows a flat temperature line near 27°C and tall bars for only half of the year. Which biome is it?",
      feedback:
        "Savanna. The flat, high line means it is warm all year, and the uneven bars show a wet and a dry season.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
