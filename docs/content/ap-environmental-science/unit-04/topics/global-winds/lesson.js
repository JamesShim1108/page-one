import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How solar energy and Earth’s rotation produce global wind patterns, rain forests, and deserts.",
  minutes: 10,
  learningGoals: [
    "ERT-4.E Explain how environmental factors can result in atmospheric circulation.",
  ],
  bigIdea:
    "Warm air rises at the equator and sinks at about 30°. This simple loop explains where it rains and where it does not.",
  context:
    "In Unit 1 you learned where rain forests and deserts are. Now you will see why they are there.",
  sections: [
    section(
      "hadley-cell",
      "Rise, cool, rain, sink.",
      [
        "Sunlight is strongest near the equator. It warms the air, and warm air is less dense, so it rises. As it rises it cools. Cool air cannot hold as much water vapor, so the water condenses and falls as rain.",
        order(
          "Follow the air in a Hadley cell",
          "Put the steps in order, starting at the equator.",
          [
            "Strong sunlight warms moist air at the equator",
            "The warm air rises, because it is less dense",
            "The air cools, and heavy rain falls",
            "The dry air moves toward the poles, high up",
            "At about 30° the air sinks and becomes warmer",
            "The air flows back to the equator along the ground",
          ],
          "This is why tropical rain forests are near 0° and many great deserts are near 30° north and south.",
        ),
        "Sinking air at 30° has already lost its water. As it comes down it warms, so it can take up more water, and it dries the land.",
        [
          "Three facts to connect",
          "Warm air rises. Rising air cools. Cool air holds less water. Almost every question about rain can be answered with these three.",
        ],
      ],
      "Rising air brings rain. Sinking air brings dry weather.",
    ),
    section(
      "three-cells",
      "Three cells on each side of the equator.",
      [
        table(
          "Air at different latitudes",
          ["Latitude", "Air is", "Climate"],
          [
            ["0°", "Rising", "Warm and very rainy"],
            ["30° N and S", "Sinking", "Dry, with many deserts"],
            ["60° N and S", "Rising", "Cool and rainy"],
            ["90° N and S", "Sinking", "Very cold and dry"],
          ],
        ),
        "Air circulates in three loops in each hemisphere: the Hadley cell (0° to 30°), the Ferrel cell (30° to 60°), and the polar cell (60° to 90°).",
        sort(
          "Wet or dry?",
          "Use only the latitude to predict the climate.",
          ["Usually wet", "Usually dry"],
          [
            ["Near 0°", 0, "Warm air rises and cools."],
            ["Near 30° N", 1, "Dry air sinks. The Sahara is close to this latitude."],
            ["Near 60° N", 0, "Air rises where cold and mild air meet."],
            ["Near 90° S", 1, "Cold, dry air sinks. Antarctica is a desert."],
          ],
        ),
      ],
      "Up at 0° and 60°: wet. Down at 30° and 90°: dry.",
    ),
    section(
      "coriolis",
      "The spin that bends the wind.",
      [
        "If Earth did not turn, wind would blow straight from high pressure to low pressure. But Earth does turn, and places near the equator move faster than places near the poles. So moving air seems to curve. This is the Coriolis effect.",
        "Moving air is turned to the right in the Northern Hemisphere and to the left in the Southern Hemisphere. That is why the trade winds, between 0° and 30°, blow from the east toward the west. The westerlies, between 30° and 60°, blow from the west toward the east.",
        [
          "Winds are named for where they come from",
          "A west wind comes from the west and blows toward the east. Weather in most of the United States moves from west to east, because the country lies in the westerlies.",
        ],
      ],
      "Right in the north, left in the south. Trade winds from the east, and westerlies from the west.",
    ),
  ],
  terms: {
    "Hadley cell":
      "A loop of air that rises near the equator and sinks near 30° latitude.",
    "Coriolis effect":
      "The apparent curve of moving air and water caused by Earth’s rotation.",
    "Trade winds": "Steady winds between 0° and 30° that blow from the east.",
    Westerlies: "Winds between 30° and 60° that blow from the west.",
    Condensation: "The change of water vapor into liquid water as air cools.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write the chain and not only the result",
      body: "To explain a desert at 30°, connect each step: warm air rises at the equator, cools, loses its water as rain, moves toward 30°, and sinks as dry air. “Because it is at 30°” does not explain anything.",
      transferQuestion:
        "Explain why it rains so much near the equator. Use the words density, cools, and condenses.",
      feedback:
        "Strong sunlight warms the air, which lowers its density, so it rises. As it rises it cools, and its water vapor condenses and falls as rain.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
