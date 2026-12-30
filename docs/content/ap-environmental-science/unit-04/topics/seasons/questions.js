import { bank as build, question, stimulus, table } from "../../../kit.js";

const cities = stimulus(
  table(
    "Hours of daylight on two days of the year",
    ["City", "June 21", "December 21"],
    [
      ["F", "12.1", "12.1"],
      ["G", "15.0", "9.3"],
      ["H", "9.9", "14.4"],
      ["I", "18.9", "5.9"],
    ],
  ),
);

export const bank = build("4.7", [
  question(
    "tilt",
    1,
    "easy",
    "What causes Earth’s seasons?",
    [
      [
        "The changing distance between Earth and the sun",
        "Earth is closest to the sun in January, during northern winter.",
      ],
      ["The tilt of Earth’s axis", null],
      ["The rotation of Earth once each day", "Rotation causes day and night."],
      ["The phases of the moon", "The moon has no effect on the seasons."],
    ],
    "A",
    "Because of the tilt, each hemisphere leans toward the sun for part of the year.",
    "If distance were the cause, both hemispheres would have the same season.",
  ),
  question(
    "angle",
    1,
    "easy",
    "Why does the equator receive more energy per square meter than the poles do?",
    [
      [
        "The equator is much closer to the sun.",
        "The difference in distance is far too small to matter.",
      ],
      [
        "The equator has less atmosphere above it.",
        "The light passes through less air because it comes straight down, but the atmosphere is not thinner.",
      ],
      [
        "The equator turns more slowly than the poles.",
        "The equator moves faster, and speed does not affect the light.",
      ],
      ["Sunlight strikes the equator more directly.", null],
    ],
    "A",
    "Direct light is concentrated on a small area. At the poles, the same light is spread out.",
    "Consider a flashlight that points straight down and one that is tilted.",
  ),
  question(
    "tilt",
    1,
    "easy",
    "When it is summer in the Northern Hemisphere, what season is it in the Southern Hemisphere?",
    [
      ["Winter", null],
      ["Summer", "The two hemispheres lean in opposite ways."],
      ["Spring", "Spring in the south is fall in the north."],
      ["Fall", "Fall in the south is spring in the north."],
    ],
    "B",
    "When one hemisphere leans toward the sun, the other leans away.",
    "Summer in Texas is winter in Chile.",
  ),
  question(
    "tilt",
    5,
    "medium",
    "Based on the hours of daylight, which city is in the Southern Hemisphere?",
    [
      ["City F", "Its days are equal all year, so it is close to the equator."],
      ["City G", "It has more daylight in June, so it is in the north."],
      ["City H", null],
      ["City I", "It has much more daylight in June, so it is far to the north."],
    ],
    "A",
    "City H has its long days in December, which is summer in the Southern Hemisphere.",
    "Compare the two dates. More light in December means south.",
    cities,
  ),
  question(
    "tilt",
    5,
    "medium",
    "Which city is farthest from the equator?",
    [
      ["City F", "It has no change in daylight, so it is closest to the equator."],
      ["City I", null],
      ["City G", "Its difference is 5.7 hours, which is less than that of city I."],
      ["City H", "Its difference is 4.5 hours."],
    ],
    "C",
    "The difference between the two days grows with latitude. City I has the greatest difference, 13.0 hours.",
    "Subtract the two values for each city, and compare.",
    cities,
  ),
  question(
    "angle",
    1,
    "medium",
    "On which day does a place at 23.5° N receive its greatest insolation at noon?",
    [
      ["The March equinox", "The sun is directly above the equator on this day."],
      ["The December solstice", "The sun is directly above 23.5° S on this day."],
      ["The September equinox", "The sun is directly above the equator on this day."],
      ["The June solstice", null],
    ],
    "A",
    "On about June 21, the sun is directly above 23.5° N, so its light arrives straight down there.",
    "Find the day when the sun is directly overhead at that latitude.",
  ),
  question(
    "tilt",
    1,
    "medium",
    "Suppose that Earth’s axis were not tilted at all. What would be true?",
    [
      ["Every place would have about 12 hours of daylight all year.", null],
      [
        "Every place on Earth would have the same temperature.",
        "The equator would still receive more direct light than the poles.",
      ],
      [
        "The Northern Hemisphere would always have summer.",
        "Neither hemisphere would lean toward the sun.",
      ],
      [
        "Day and night would no longer happen.",
        "Day and night come from rotation rather than from tilt.",
      ],
    ],
    "B",
    "Without a tilt, neither pole would ever lean toward the sun, so day length and seasons would not change.",
    "The tilt causes changes during the year. The curve of Earth causes differences by latitude.",
  ),
  question(
    "angle",
    4,
    "hard",
    "Students shine a lamp on two equal squares of dark paper for 10 minutes. One faces the lamp directly, and the other is tilted by 60°. Which result would support the explanation of why the poles are cold?",
    [
      [
        "Both squares reach the same temperature.",
        "This would suggest that the angle does not matter.",
      ],
      [
        "The tilted square is warmer, because its light comes from the side.",
        "The tilted square catches less light.",
      ],
      ["The square that faces the lamp is warmer.", null],
      [
        "Both squares cool down while the lamp is on.",
        "They absorb light, so they become warmer.",
      ],
    ],
    "B",
    "The square that faces the lamp receives more light on each square centimeter, as the equator does.",
    "Decide which square stands for the equator and which stands for the poles.",
  ),
]);
