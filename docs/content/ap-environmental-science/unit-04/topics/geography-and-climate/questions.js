import { bank as build, question, stimulus, table } from "../../../kit.js";

const stations = stimulus(
  table(
    "Four weather stations in a line across a mountain range, from west to east (data made up for practice)",
    ["Station", "Height (m)", "Yearly precipitation (cm)"],
    [
      ["1", "50", "90"],
      ["2", "1,400", "210"],
      ["3", "1,300", "40"],
      ["4", "300", "18"],
    ],
  ),
);

export const bank = build("4.8", [
  question(
    "rain-shadow",
    1,
    "easy",
    "What is a rain shadow?",
    [
      [
        "A dark cloud that brings rain to a mountain",
        "The word “shadow” here means a sheltered area rather than a cloud.",
      ],
      [
        "A wet area on the side of a mountain that faces the wind",
        "This is the windward side.",
      ],
      ["A dry area on the sheltered side of a mountain", null],
      ["A cool area under the trees of a rain forest", "This is ordinary shade."],
    ],
    "B",
    "The mountain blocks the rain, so the leeward side is dry.",
    "The rain falls on one side, and the other side is in its “shadow.”",
  ),
  question(
    "rain-shadow",
    1,
    "easy",
    "Why does rain fall on the windward side of a mountain?",
    [
      ["Air cools as it is pushed up, and its water condenses.", null],
      ["Air warms as it is pushed up, and it can hold less water.", "Rising air cools."],
      [
        "Air loses its water when it hits the solid rock.",
        "Water condenses because of the lower temperature.",
      ],
      [
        "Air sinks there, and sinking air always brings rain.",
        "Air rises on the windward side, and sinking air is dry.",
      ],
    ],
    "B",
    "Cool air holds less water vapor, so clouds and rain form.",
    "Rise, cool, condense, rain. The order is the same as at the equator.",
  ),
  question(
    "water-and-height",
    1,
    "easy",
    "Why do coastal cities often have milder winters than cities far inland at the same latitude?",
    [
      [
        "Coastal cities are closer to the sun.",
        "Being on the coast does not change the distance in any way that matters.",
      ],
      ["Land holds heat longer than water does.", "Water holds heat longer than land."],
      [
        "Coastal cities receive more hours of daylight.",
        "Hours of daylight depend on latitude.",
      ],
      ["The ocean cools down slowly and warms the air.", null],
    ],
    "B",
    "Water releases its stored heat slowly during the winter.",
    "Water changes temperature slowly, and this works in summer as well as in winter.",
  ),
  question(
    "rain-shadow",
    5,
    "medium",
    "Based on the table, from which direction does the wind usually blow?",
    [
      [
        "From the east, because station 4 is the lowest on that side",
        "Station 1 is even lower. Height does not show the wind.",
      ],
      ["From the west, because station 2 gets far more rain than station 3", null],
      [
        "From the east, because station 4 gets the least rain",
        "The windward side receives the most rain.",
      ],
      [
        "The direction cannot be found from rainfall.",
        "The wet side of a mountain faces the wind.",
      ],
    ],
    "C",
    "Stations 2 and 3 are at nearly the same height on opposite sides. The west side is wet, so it is windward.",
    "Compare two stations that differ only in their side of the mountain.",
    stations,
  ),
  question(
    "rain-shadow",
    6,
    "medium",
    "By what percent is the precipitation at station 4 lower than at station 1?",
    [
      [
        "20%",
        "Station 4 has 20% of the precipitation of station 1. The question asks how much lower it is.",
      ],
      ["72%", "This is the difference in centimeters."],
      ["80%", null],
      ["400%", "This divides the difference by the value at station 4."],
    ],
    "A",
    "(90 − 18) ÷ 90 = 0.80, or 80%.",
    "Divide the change by the value that you compare with, 90.",
    stations,
  ),
  question(
    "water-and-height",
    1,
    "medium",
    "London (51° N) has much warmer winters than Calgary, Canada (51° N). What is the best explanation?",
    [
      [
        "London receives more direct sunlight in winter.",
        "The two cities are at the same latitude.",
      ],
      ["London is near an ocean that is warmed by a current from the tropics.", null],
      [
        "London is higher above sea level than Calgary.",
        "Calgary is much higher, which makes it colder.",
      ],
      [
        "London is in the rain shadow of a high mountain range.",
        "This would affect rain more than winter temperature.",
      ],
    ],
    "A",
    "The Gulf Stream and its extension carry warm water toward Europe, and the sea keeps the winters mild. Calgary is far inland and high.",
    "The latitude is the same, so look for something other than sunlight.",
  ),
  question(
    "rain-shadow",
    7,
    "medium",
    "A company wants to build a large solar farm near a mountain range. The wind usually blows from the west. Which place is the best choice?",
    [
      [
        "The west side, because it receives more rain to clean the panels",
        "More rain means more clouds and less sunlight.",
      ],
      [
        "The top of the range, because it is the closest to the sun",
        "The distance does not matter, and clouds often cover the top.",
      ],
      [
        "The west side, because the air there is always rising",
        "Rising air makes clouds.",
      ],
      ["The east side, because it is dry and has few clouds", null],
    ],
    "B",
    "The east side is leeward. Air sinks there, so skies are often clear.",
    "Find the leeward side first. Then ask what a solar farm needs.",
  ),
  question(
    "rain-shadow",
    1,
    "hard",
    "Over millions of years, a mountain range between an ocean and a grassland is worn down to low hills. What is the most likely effect on the grassland?",
    [
      ["It receives more rain, because less water is lost on the way.", null],
      [
        "It receives less rain, because mountains produce water.",
        "Mountains make air rise. They do not make water.",
      ],
      [
        "Nothing changes, because the latitude is the same.",
        "Latitude is not the only factor. The rain shadow depends on the mountains.",
      ],
      [
        "It becomes colder, because it is closer to the ocean.",
        "Its distance from the ocean does not change.",
      ],
    ],
    "C",
    "Low hills do not push the air up as far, so less rain falls on the windward side and more moisture reaches the grassland.",
    "Take the mountain out of the chain, and ask which steps still happen.",
  ),
]);
