import { bank as build, question, stimulus, table } from "../../../kit.js";

const plots = stimulus(
  table(
    "Soil lost from test plots on the same slope during one year (data made up for practice)",
    ["Cover", "Soil lost (tons per hectare)"],
    [
      ["Forest", "0.2"],
      ["Grass", "0.8"],
      ["Corn, with stems left after harvest", "6"],
      ["Bare, plowed soil", "48"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "horizons",
    1,
    "easy",
    "Which soil horizon is known as topsoil and holds much of the humus and nutrients that crops need?",
    [
      ["The A horizon", null],
      ["The B horizon", "This is subsoil, where minerals from above collect."],
      ["The C horizon", "This is made of pieces of parent material."],
      ["The E horizon", "Minerals have been washed out of this layer."],
    ],
    "B",
    "The A horizon is a mix of minerals and decayed organic matter near the surface.",
    "Minerals collect in B, but most organic matter and roots are in A.",
  ),
  question(
    "from-rock-to-soil",
    1,
    "easy",
    "Water seeps into a crack in a rock, freezes, and splits the rock. Of which concept is this an example?",
    [
      ["Erosion", "Nothing has been carried away yet."],
      ["Leaching", "This is the washing of minerals down through soil."],
      ["Chemical weathering", "The minerals in the rock did not change."],
      ["Physical weathering", null],
    ],
    "A",
    "The rock breaks into smaller pieces of the same rock.",
    "Weathering breaks. Erosion moves.",
  ),
  question(
    "erosion",
    1,
    "easy",
    "How do plants reduce soil erosion?",
    [
      [
        "They use up the minerals in the soil.",
        "Taking up minerals does not hold the soil in place.",
      ],
      ["They make the soil dry out more quickly.", "Dry soil blows away more easily."],
      ["Their roots hold the soil in place.", null],
      [
        "Their leaves make rain more acidic.",
        "Leaves break the force of the rain. Acid would not help.",
      ],
    ],
    "A",
    "Roots bind the soil, and leaves soften the impact of raindrops.",
    "Consider what happens to a hillside after its trees are cut.",
  ),
  question(
    "erosion",
    6,
    "medium",
    "Based on the table, how many times as much soil was lost from bare soil as from grass?",
    [
      ["38.4", "This multiplies 48 by 0.8."],
      ["60", null],
      ["47.2", "This is the difference rather than the ratio."],
      ["240", "This compares bare soil with forest."],
    ],
    "D",
    "48 ÷ 0.8 = 60.",
    "“How many times as much” asks for a division.",
    plots,
  ),
  question(
    "erosion",
    7,
    "medium",
    "A corn farmer wants to reduce soil loss but must continue growing corn. Based on the table, what should the farmer do?",
    [
      [
        "Plow the field after harvest and leave it bare until spring.",
        "Bare soil lost by far the most.",
      ],
      [
        "Turn the field into a forest.",
        "This would save the most soil, but the farmer could not grow corn.",
      ],
      [
        "Plant the corn in rows that run straight down the slope.",
        "Water would flow quickly down the rows and carry soil with it.",
      ],
      ["Leave the corn stems on the field after harvest.", null],
    ],
    "B",
    "With the stems left, corn lost 6 tons per hectare, compared with 48 for bare soil.",
    "The solution must fit the condition in the question, which is to go on growing corn.",
    plots,
  ),
  question(
    "horizons",
    1,
    "medium",
    "Why is the E horizon often paler than the layers above and below it?",
    [
      ["Water has washed minerals and organic matter down from it.", null],
      [
        "Leaves and other organic matter collect in it first.",
        "This describes the O horizon.",
      ],
      [
        "It is made of solid bedrock that has not been weathered.",
        "Bedrock is below the C horizon.",
      ],
      [
        "Minerals from the layers above it collect there.",
        "This describes the B horizon.",
      ],
    ],
    "D",
    "Iron and other minerals give soil much of its color. In E they have been leached out.",
    "E loses minerals, and B gains them.",
  ),
  question(
    "from-rock-to-soil",
    1,
    "medium",
    "Two areas have the same parent rock. Area 1 is warm and rainy and flat, and area 2 is cold and dry and steep. What is the best prediction?",
    [
      [
        "Area 2 has deeper soil, because cold air keeps it from blowing away.",
        "Soil forms slowly in the cold and washes off a steep slope.",
      ],
      [
        "Both have the same soil, because the parent rock is the same.",
        "Climate and slope also affect how soil forms.",
      ],
      [
        "Area 1 has deeper soil, because rock weathers faster and soil remains in place.",
        null,
      ],
      [
        "Area 1 has no soil, because the rain washes all of it away.",
        "On flat land with plants, most of the soil stays.",
      ],
    ],
    "B",
    "Warmth and water speed up weathering and plant growth, and flat land loses less soil to erosion.",
    "Parent material is only one of five factors.",
  ),
  question(
    "erosion",
    4,
    "hard",
    "Students test whether roots reduce erosion. They pour water on a tray of soil with grass and on a tray of bare soil, and they weigh the soil that washes off. Which step is most important for a fair test?",
    [
      [
        "Use a different slope for each tray so that more conditions are tested.",
        "Then a difference could come from the slope.",
      ],
      ["Use the same amount of water, slope, and type of soil for both trays.", null],
      [
        "Pour more water on the tray with grass, because the grass needs it to grow.",
        "The amount of water must be the same in both.",
      ],
      [
        "Weigh only the soil from the bare tray, because it will lose the most.",
        "Both trays must be measured to compare them.",
      ],
    ],
    "A",
    "Only one thing, the grass, should differ between the trays. Then any difference in the soil lost comes from the grass.",
    "Keep every variable constant except the one that you are testing.",
  ),
]);
