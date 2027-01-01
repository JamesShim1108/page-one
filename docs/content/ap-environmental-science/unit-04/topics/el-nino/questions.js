import { bank as build, question, stimulus, table } from "../../../kit.js";

const catches = stimulus(
  table(
    "Conditions near the coast of Peru (data made up for practice)",
    [
      "Year",
      "Sea surface temperature compared with normal",
      "Anchovy catch (millions of tons)",
    ],
    [
      ["1", "+0.1°C", "8.0"],
      ["2", "+2.6°C", "2.2"],
      ["3", "−1.2°C", "9.6"],
      ["4", "−0.2°C", "8.3"],
    ],
  ),
);

export const bank = build("4.9", [
  question(
    "el-nino",
    1,
    "easy",
    "What happens to the trade winds over the Pacific during El Niño?",
    [
      ["They become stronger.", "This occurs during La Niña."],
      ["They become weaker.", null],
      [
        "They remain the same as in other years.",
        "A change in the winds is what starts the event.",
      ],
      ["They move to the Atlantic Ocean.", "The Atlantic has its own trade winds."],
    ],
    "A",
    "When the trade winds weaken, warm water is no longer pushed to the west and flows back toward South America.",
    "Weak winds: El Niño. Strong winds: La Niña.",
  ),
  question(
    "normal-year",
    1,
    "easy",
    "What is upwelling?",
    [
      ["Warm water that spreads over the surface", "Upwelling brings cold water."],
      ["Air that rises over a warm ocean", "This is convection in the air."],
      ["Rain that falls on the ocean near a coast", "Rain comes down rather than up."],
      ["Cold, nutrient-rich water that rises from below", null],
    ],
    "A",
    "When wind pushes the surface water away, deep water comes up and brings nutrients.",
    "The word indicates the direction: water wells up.",
  ),
  question(
    "la-nina",
    1,
    "easy",
    "During La Niña, what is the weather usually like in Australia and Indonesia?",
    [
      ["Wetter than normal", null],
      ["Drier than normal", "This occurs during El Niño."],
      ["The same as normal", "ENSO affects this region strongly."],
      [
        "Too cold for rain to form",
        "The region is tropical, and the water near it is very warm.",
      ],
    ],
    "B",
    "Strong trade winds pile up warm water in the western Pacific, and rain falls where the water is warm.",
    "Find the warm water first. The rain is there.",
  ),
  question(
    "el-nino",
    5,
    "medium",
    "In which year was there most likely an El Niño, and what is the evidence?",
    [
      [
        "Year 1, because the catch was close to 8 million tons",
        "The temperature was almost normal.",
      ],
      [
        "Year 3, because the water was colder than normal",
        "Cold water near Peru is a sign of La Niña.",
      ],
      ["Year 2, because the water was much warmer and the catch was small", null],
      [
        "Year 4, because both values were close to normal",
        "This describes a normal year.",
      ],
    ],
    "B",
    "Warm water near Peru and a small catch both point to El Niño. Upwelling had slowed.",
    "Two lines of evidence, temperature and fish, should agree.",
    catches,
  ),
  question(
    "el-nino",
    6,
    "medium",
    "By what percent did the anchovy catch fall from year 1 to year 2?",
    [
      [
        "27.5%",
        "Year 2 had 27.5% of the catch of year 1. The question asks for the decrease.",
      ],
      ["72.5%", null],
      ["5.8%", "This is the decrease in millions of tons."],
      ["264%", "This divides the decrease by the catch in year 2."],
    ],
    "A",
    "(8.0 − 2.2) ÷ 8.0 = 0.725, or 72.5%.",
    "Divide the drop of 5.8 million tons by the catch in year 1 rather than by the catch in year 2.",
    catches,
  ),
  question(
    "el-nino",
    1,
    "medium",
    "Why are there fewer fish near Peru during El Niño?",
    [
      [
        "Fishers catch more fish than in other years, because the sea is calm.",
        "Catches are small because there are fewer fish.",
      ],
      [
        "Fish cannot swim in water that is warmer than normal.",
        "Some fish move or die, but the primary cause is a lack of food.",
      ],
      [
        "Heavy rain makes the ocean too fresh for fish to live in.",
        "Rain has little effect on the saltiness of an ocean this large.",
      ],
      ["Less upwelling means fewer nutrients, less plankton, and less food.", null],
    ],
    "B",
    "Nutrients from deep water feed plankton, and plankton feed the fish. Without upwelling, the food chain has less at its base.",
    "Trace the food chain back to its beginning.",
  ),
  question(
    "la-nina",
    7,
    "medium",
    "Forecasters predict a strong El Niño. Which action would best help farmers in Indonesia?",
    [
      ["Store water and plant crops that need less of it.", null],
      [
        "Build higher walls along the rivers to stop floods.",
        "Indonesia is usually dry during El Niño.",
      ],
      [
        "Drain the rice fields before the heavy rain arrives.",
        "The rain moves east, away from Indonesia.",
      ],
      [
        "Plant earlier than usual, because the winter will be colder.",
        "The main change in Indonesia is in rainfall.",
      ],
    ],
    "B",
    "El Niño usually brings drought to Indonesia, so farmers need to save water.",
    "First decide whether the region will be wet or dry, and then choose the plan.",
  ),
  question(
    "normal-year",
    1,
    "hard",
    "Why is the coast of Peru very dry in a normal year, although it is beside an ocean in the tropics?",
    [
      [
        "Warm water near the coast causes the air to rise and lose its rain at sea.",
        "The water near Peru is cold in a normal year.",
      ],
      [
        "The trade winds blow warm, wet air from the ocean onto the coast.",
        "The trade winds blow from east to west, from the land toward the sea.",
      ],
      [
        "Cold water from upwelling cools the air, so little water evaporates and the air does not rise.",
        null,
      ],
      [
        "The coast is at 60° S, where dry air sinks from high in the atmosphere.",
        "Peru is in the tropics, and air rises near 60°.",
      ],
    ],
    "A",
    "Rain needs warm, moist, rising air. Cold water gives cool, stable air with little water in it. The Andes also block moist air from the east.",
    "Test each choice against the facts: which way do the winds blow, and how warm is the water?",
  ),
]);
