import { bank as build, question, stimulus, table } from "../../../kit.js";

const climates = stimulus(
  table(
    "Invented climate data for practice",
    ["Site", "Coldest month (°C)", "Warmest month (°C)", "Precipitation (cm per year)"],
    [
      ["W", "−28", "9", "18"],
      ["X", "25", "27", "290"],
      ["Y", "−4", "24", "105"],
      ["Z", "11", "33", "12"],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "climate-sorts-land",
    5,
    "easy",
    "Based on the table, which site is most likely a tropical rainforest?",
    [
      ["Site W", "It is very cold and dry, like tundra."],
      ["Site X", null],
      [
        "Site Y",
        "It has cold winters and moderate rain, like a temperate seasonal forest.",
      ],
      ["Site Z", "It is hot, but it receives very little rain, like a desert."],
    ],
    "C",
    "Site X is warm in every month and receives a great deal of rain.",
    "A tropical rainforest has almost no change in temperature during the year.",
    climates,
  ),
  question(
    "soil-and-adaptation",
    1,
    "easy",
    "Which adaptation would be most useful in a desert?",
    [
      ["Broad, thin leaves", "Broad leaves lose a large amount of water."],
      [
        "Leaves that drop before a cold, snowy winter",
        "This helps in temperate seasonal forests.",
      ],
      ["Shallow roots that spread out in soggy soil", "Desert soil is rarely soggy."],
      ["Thick stems that store water", null],
    ],
    "A",
    "Water is the scarce resource in a desert, so storing it helps a plant survive between rains.",
    "Start with the biome’s limiting factor, and look for the trait that deals with it.",
  ),
  question(
    "soil-and-adaptation",
    1,
    "medium",
    "Why are the soils of tropical rainforests often low in nutrients?",
    [
      [
        "Rapid decomposition and uptake by plants, along with heavy rain, leave few nutrients in the soil.",
        null,
      ],
      [
        "Cold temperatures prevent dead leaves from decomposing.",
        "Tropical rainforests are warm, and decomposition is fast.",
      ],
      [
        "Few plants live there, so little organic matter falls to the ground and decomposes into new soil.",
        "There are many plants and a great deal of leaf litter.",
      ],
      [
        "Permafrost stops nutrients from reaching the surface.",
        "Permafrost is found in tundra.",
      ],
    ],
    "C",
    "Most of the nutrients are in living plants. What is released is taken up again or washed away.",
    "A rich forest does not need rich soil if nutrients are recycled quickly.",
  ),
  question(
    "climate-sorts-land",
    5,
    "medium",
    "Based on the table, which description best fits site Y?",
    [
      [
        "Permafrost covered with mosses, lichens, and low shrubs",
        "Site Y is far too warm in summer for permafrost.",
      ],
      [
        "Scattered trees in a grassland that is warm all year",
        "Savannas do not have months below freezing.",
      ],
      ["Broadleaf trees that lose their leaves in autumn", null],
      [
        "Cacti and very little ground cover",
        "105 cm of precipitation is far too much for a desert.",
      ],
    ],
    "B",
    "Cold winters, warm summers, and about 100 cm of precipitation describe a temperate seasonal forest.",
    "Consider the coldest month. It is what rules out the savanna.",
    climates,
  ),
  question(
    "climate-sorts-land",
    1,
    "medium",
    "On a tall mountain near the equator, plant communities change with elevation from rainforest to vegetation that resembles tundra. What explains this pattern?",
    [
      [
        "Sunlight disappears at high altitude, so few plants can grow.",
        "High places receive ample sunlight.",
      ],
      [
        "The soil becomes richer with altitude.",
        "Soils near mountaintops are often thin and poor.",
      ],
      [
        "Gravity is much weaker near the top, which keeps plants from growing tall.",
        "The change in gravity is very small and does not affect plants.",
      ],
      ["Temperature falls with altitude, much as it does with latitude.", null],
    ],
    "B",
    "Air is colder at higher altitudes, so climbing has an effect like moving toward a pole.",
    "Of the factors listed, temperature is the one that separates rainforest from tundra.",
  ),
  question(
    "soil-and-adaptation",
    1,
    "medium",
    "Many temperate grasslands have been turned into farms. Which feature best explains this?",
    [
      [
        "Year-round warmth that allows constant harvests",
        "Temperate grasslands have cold winters.",
      ],
      ["Deep, nutrient-rich soil", null],
      ["Very heavy rainfall", "Heavy rain would support a forest instead of grass."],
      [
        "The absence of any dry periods",
        "These regions often have dry spells and fires.",
      ],
    ],
    "C",
    "Decaying roots build fertile soil, and modest rainfall does not wash the nutrients away.",
    "More rain is not always better for soil, because it can carry nutrients away.",
  ),
  question(
    "shifting-biomes",
    5,
    "hard",
    "Researchers find that spruce seedlings now grow 5 km north of where they grew 40 years ago, in an area that was tundra. Which of the following conclusions is best supported?",
    [
      ["The boundary between taiga and tundra has moved north.", null],
      [
        "The boundary between taiga and tundra has moved south.",
        "Trees have spread north, so taiga is gaining ground there.",
      ],
      [
        "Tundra plants have evolved into spruce trees.",
        "Evolution does not turn one living species into another in 40 years.",
      ],
      [
        "The amount of sunlight reaching the area has doubled.",
        "The finding gives no evidence about sunlight.",
      ],
    ],
    "B",
    "Spruce is typical of taiga. Its spread into tundra shows that the taiga’s edge is moving, which fits a warming climate.",
    "Decide which biome the trees belong to, and then which way they moved.",
  ),
  question(
    "shifting-biomes",
    7,
    "hard",
    "A reserve was created to protect a rare plant that lives in cool conditions near the top of a mountain. Which concern about climate change is most serious for this plan?",
    [
      [
        "The plant may spread downhill into warmer areas.",
        "The plant needs cool conditions, so warmer areas would not suit it.",
      ],
      [
        "The reserve may receive too many visitors.",
        "This could be a problem, but it is not caused by climate change.",
      ],
      [
        "As it warms, suitable conditions may move above the mountaintop, and the plant would have nowhere to go.",
        null,
      ],
      [
        "Mountains may become shorter, and that would leave less room for the plant to grow.",
        "Mountains do not shrink noticeably over this time.",
      ],
    ],
    "A",
    "Biomes shift uphill as the climate warms. A species near the top may have no space remaining.",
    "Follow the climate that the plant needs. It moves up rather than down.",
  ),
]);
