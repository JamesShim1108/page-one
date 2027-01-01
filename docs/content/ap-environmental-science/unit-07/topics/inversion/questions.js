import { bank as build, question, stimulus, table } from "../../../kit.js";

const heights = stimulus(
  table(
    "Air temperature above a valley at 7 a.m. (made up for practice)",
    ["Height (m)", "Monday (°C)", "Tuesday (°C)"],
    [
      ["0", "12", "2"],
      ["200", "10", "5"],
      ["400", "8", "9"],
      ["600", "6", "7"],
    ],
  ),
);

export const bank = build("7.3", [
  question(
    "lid",
    1,
    "easy",
    "What happens during a thermal inversion?",
    [
      ["Warm air at the ground rises quickly.", "This is a normal day."],
      ["A layer of warm air lies above cooler air.", null],
      [
        "The air has the same temperature at every height.",
        "Temperature differs with height.",
      ],
      ["Cold air from space falls to the ground.", "This does not happen."],
    ],
    "C",
    "The normal order is turned over, or inverted: cooler air is at the ground.",
    "“Invert” means to turn upside down.",
  ),
  question(
    "lid",
    1,
    "easy",
    "Why does pollution collect near the ground during an inversion?",
    [
      [
        "The warm layer produces more pollution.",
        "An inversion does not make pollution.",
      ],
      [
        "Rain washes pollution down from the clouds.",
        "Rain is not part of an inversion.",
      ],
      ["Gravity becomes stronger in cold air.", "Gravity does not change."],
      ["The cool air below is dense and does not rise.", null],
    ],
    "A",
    "Without rising air, smoke has no way to leave.",
    "What does cool, dense air do?",
  ),
  question(
    "lid",
    2,
    "medium",
    "On which day was there an inversion, and what evidence supports this conclusion?",
    [
      ["Tuesday, because the air at 400 m was warmer than at the ground", null],
      [
        "Tuesday, because the ground was cold",
        "Cold ground is not enough. Compare it with the air above.",
      ],
      [
        "Monday, because the air was warmest at the ground",
        "This is the normal pattern.",
      ],
      [
        "Neither, because the air was cooler at 600 m than at 400 m",
        "The warm layer at 400 m is what matters.",
      ],
    ],
    "B",
    "On Tuesday, the air went from 2°C at the ground to 9°C at 400 m. On Monday, it cooled steadily with height.",
    "Identify a place where it becomes warmer as you go up.",
    heights,
  ),
  question(
    "lid",
    5,
    "medium",
    "A factory in the valley released the same amount of smoke on both days. What conditions are expected at ground level on Tuesday?",
    [
      ["Less smoke than on Monday", "The warm layer keeps smoke from rising."],
      [
        "The same amount as on Monday",
        "The release was the same, but the mixing was not.",
      ],
      ["More smoke than on Monday", null],
      ["No smoke at all", "The factory was running."],
    ],
    "A",
    "The smoke remained under the warm layer at about 400 m.",
    "Could the smoke rise on Tuesday?",
    heights,
  ),
  question(
    "when",
    1,
    "medium",
    "Which place is most likely to have frequent inversions?",
    [
      ["A windy island far from land", "Wind mixes the air."],
      ["A flat plain with strong afternoon winds", "Wind and heating mix the air."],
      ["The top of a high mountain", "Cold air flows down from it."],
      ["A city in a valley between mountains", null],
    ],
    "A",
    "Cold air sinks into the valley, and the mountains block the wind.",
    "Where does cold air collect?",
  ),
  question(
    "when",
    1,
    "medium",
    "Which weather helps an inversion to form overnight?",
    [
      ["A warm, windy night", "Wind mixes the layers."],
      ["A clear, calm night", null],
      [
        "A cloudy night with a strong breeze",
        "Clouds keep the ground warm, and wind mixes the air.",
      ],
      ["A stormy night with heavy rain", "Storms mix the air."],
    ],
    "C",
    "With no clouds, the ground loses heat quickly and cools the air next to it. With no wind, that air remains in place.",
    "When does the ground cool fastest?",
  ),
  question(
    "when",
    1,
    "medium",
    "What usually ends an inversion?",
    [
      ["More smoke from factories", "This adds pollution but does not lift it."],
      ["A second layer of warm air", "This would not help the air below to rise."],
      ["Sunlight that warms the ground, or a strong wind", null],
      ["Darkness after sunset", "The ground cools further after sunset."],
    ],
    "A",
    "When the air at the ground becomes warmer than the air above, it rises again.",
    "What would make the lower air rise?",
  ),
  question(
    "when",
    7,
    "hard",
    "A valley city has inversions on many winter mornings. Which rule would do the most to protect health on those days?",
    [
      ["Ban wood fires when an inversion is forecast", null],
      [
        "Build a wall across the end of the valley",
        "This would block the wind even more.",
      ],
      [
        "Turn on large lights to warm the air",
        "This would take a great deal of energy and do little.",
      ],
      [
        "Ask people to open their windows in the morning",
        "This would bring dirty air indoors.",
      ],
    ],
    "D",
    "No one can stop an inversion, but people can put less smoke into the trapped air.",
    "Which part of the problem can people control?",
  ),
]);
