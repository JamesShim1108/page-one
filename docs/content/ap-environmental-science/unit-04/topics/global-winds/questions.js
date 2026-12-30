import { bank as build, question, stimulus, table } from "../../../kit.js";

const rain = stimulus(
  table(
    "Mean yearly precipitation at four stations at sea level (data made up for practice)",
    ["Station", "Precipitation (cm)"],
    [
      ["1", "240"],
      ["2", "18"],
      ["3", "95"],
      ["4", "9"],
    ],
  ),
);

export const bank = build("4.5", [
  question(
    "hadley-cell",
    1,
    "easy",
    "What happens to warm air near the equator?",
    [
      ["It sinks, because it is dense.", "Warm air is less dense than cool air."],
      [
        "It remains near the ground and flows toward the poles.",
        "It rises first and flows toward the poles high up.",
      ],
      ["It rises, because it is less dense.", null],
      ["It becomes warmer as it moves upward.", "Rising air cools."],
    ],
    "A",
    "Heated air expands, becomes less dense, and rises.",
    "Warm air goes up. Cool air comes down.",
  ),
  question(
    "coriolis",
    1,
    "easy",
    "What causes the Coriolis effect?",
    [
      ["The rotation of Earth", null],
      ["The tilt of Earth’s axis", "The tilt causes the seasons."],
      ["The pull of the moon", "The moon’s gravity causes tides."],
      [
        "The orbit of Earth around the sun",
        "The orbit takes a year and does not bend winds.",
      ],
    ],
    "B",
    "Because Earth turns, air that moves over it seems to curve.",
    "Rotation bends the winds. Tilt makes the seasons.",
  ),
  question(
    "three-cells",
    1,
    "easy",
    "Near which latitude are many of the world’s large deserts found?",
    [
      ["0°", "Warm air rises here and brings heavy rain."],
      ["60° N", "Air rises here, so it is fairly rainy."],
      ["45° N", "This is between the sinking air at 30° and the rising air at 60°."],
      ["30° N and S", null],
    ],
    "B",
    "Dry air sinks near 30°, which prevents clouds and rain.",
    "Identify sinking air. It sinks at 30° and 90°.",
  ),
  question(
    "three-cells",
    5,
    "medium",
    "The stations are at 0°, 30° N, 60° N, and 90° N, but not in that order. Which station is most likely at 0°?",
    [
      ["Station 2", "With 18 cm, this fits dry air sinking at 30°."],
      ["Station 1", null],
      ["Station 3", "With 95 cm, this fits 60° N."],
      ["Station 4", "With 9 cm, this fits the very cold and dry air at the pole."],
    ],
    "C",
    "Rising warm, moist air makes the equator the wettest of the four, with 240 cm per year.",
    "Rank the latitudes from wet to dry first, and then match them with the numbers.",
    rain,
  ),
  question(
    "hadley-cell",
    1,
    "medium",
    "Why is the air that sinks at about 30° latitude dry?",
    [
      [
        "It has passed over deserts, which took its water.",
        "This reverses cause and effect. The dry air makes the deserts.",
      ],
      [
        "It comes from the poles, where there is no water.",
        "In the Hadley cell, the air comes from the equator.",
      ],
      [
        "It is cold, so it can hold a large amount of water vapor.",
        "Cold air holds less water vapor.",
      ],
      ["It lost its water as rain when it rose near the equator.", null],
    ],
    "A",
    "Rising air cools, and its water vapor condenses and falls. Only dry air is left to move toward 30°.",
    "Go back one step in the loop: what happened to the air before it reached 30°?",
  ),
  question(
    "coriolis",
    1,
    "medium",
    "Air moves toward the equator along the ground in the Northern Hemisphere. In which direction is it turned?",
    [
      ["To the right, so it blows from the northeast", null],
      [
        "To the left, so it blows from the northwest",
        "Air is turned to the left in the Southern Hemisphere.",
      ],
      [
        "Straight south, because it moves along the ground",
        "The effect acts on air at any height.",
      ],
      ["Straight up, because the air is warm", "This occurs at the equator."],
    ],
    "B",
    "Facing south, right is toward the west. Therefore, the wind blows from the northeast to the southwest. These are the trade winds.",
    "Face the way the wind is going, and then turn to its right.",
  ),
  question(
    "coriolis",
    7,
    "medium",
    "A city at 40° N has one factory that produces smoke. In which direction will the smoke most often travel, and how should planners respond?",
    [
      [
        "West, so homes should be built to the east of the factory",
        "Winds at 40° N usually blow from the west, so the smoke goes east.",
      ],
      [
        "Toward the equator, so homes should be built to the north of it",
        "The main winds at this latitude are the westerlies.",
      ],
      ["East, so homes should be built to the west of the factory", null],
      [
        "Straight up, so homes can be built anywhere around the factory",
        "Winds carry smoke sideways as well.",
      ],
    ],
    "A",
    "At 40° N the westerlies blow from west to east. Homes on the west side are upwind.",
    "Winds are named for where they come from. A westerly goes toward the east.",
  ),
  question(
    "hadley-cell",
    1,
    "hard",
    "Suppose that Earth’s equator received much less sunlight than it does now. What would most likely happen to the Hadley cells and to rain at the equator?",
    [
      [
        "The cells would be stronger, and there would be more rain.",
        "Less heating would make less air rise.",
      ],
      ["The cells would be weaker, and there would be less rain.", null],
      [
        "The cells would not change, because Earth’s rotation drives them.",
        "Rotation bends the winds, but uneven heating drives them.",
      ],
      [
        "The cells would be weaker, but there would be more rain.",
        "Less rising air means less cooling and condensation.",
      ],
    ],
    "C",
    "Heating at the equator is what makes air rise. With less heating, less air rises, so less water condenses.",
    "Begin with the cause, sunlight, and follow the chain to the rain.",
  ),
]);
