import { bank as build, question, stimulus, table } from "../../../kit.js";

const islands = stimulus(
  table(
    "A chain of volcanic islands in the middle of a plate (data made up for practice)",
    [
      "Island",
      "Distance from the active volcano (km)",
      "Age of the rock (millions of years)",
    ],
    [
      ["K", "0", "0"],
      ["L", "160", "2"],
      ["M", "400", "5"],
      ["N", "640", "8"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "three-boundaries",
    1,
    "easy",
    "At which type of boundary do two plates slide past each other?",
    [
      ["Convergent", "Here the plates move toward each other."],
      ["Transform", null],
      ["Divergent", "Here the plates move apart."],
      ["Subduction", "This is the sinking of one plate at a convergent boundary."],
    ],
    "C",
    "At a transform boundary, the plates move sideways in opposite directions.",
    "“Divergent” is about separating. No gap opens at a transform boundary.",
  ),
  question(
    "three-boundaries",
    1,
    "easy",
    "Which feature forms where two plates under the ocean move apart?",
    [
      ["A deep ocean trench", "A trench forms where a plate sinks."],
      ["A high range of folded mountains", "This forms where two continents collide."],
      ["An island arc", "This forms where one ocean plate sinks under another."],
      ["New seafloor", null],
    ],
    "C",
    "Hot rock rises into the gap, cools, and becomes new ocean floor.",
    "Both an island arc and new seafloor involve volcanoes, but the plates move in opposite ways.",
  ),
  question(
    "quakes-and-maps",
    1,
    "easy",
    "What causes most earthquakes?",
    [
      ["Stress that overcomes a locked fault", null],
      [
        "Heavy rain that fills cracks in the rock",
        "Rain is not what drives the movement of plates.",
      ],
      ["Air pressure that changes with the weather", "Weather does not move plates."],
      ["Volcanic ash that settles on the ground", "Ash is a result of an eruption."],
    ],
    "B",
    "Plates keep moving while the fault is locked. When it slips, the stored energy is released.",
    "Consider energy stored in the rock and let go all at once.",
  ),
  question(
    "three-boundaries",
    1,
    "medium",
    "Why does an ocean plate sink under a continental plate when the two meet?",
    [
      ["The ocean plate is thicker.", "Continental plates are thicker."],
      ["The ocean plate moves faster.", "Speed does not decide which plate sinks."],
      ["The ocean plate is denser.", null],
      [
        "The ocean plate is younger and warmer.",
        "Warm rock is less dense, so this would help it stay up.",
      ],
    ],
    "A",
    "Oceanic rock has more mass in the same volume than continental rock does, so it goes down.",
    "Sinking depends on density rather than on size.",
  ),
  question(
    "quakes-and-maps",
    2,
    "medium",
    "A map shows many earthquakes along a line but no volcanoes. Which type of boundary is most likely there?",
    [
      [
        "Convergent, between an ocean plate and a continent",
        "This would have volcanoes as well.",
      ],
      [
        "Divergent, in the middle of an ocean",
        "Hot rock rises here, so there would be volcanic activity.",
      ],
      ["A hot spot in the middle of a plate", "A hot spot has volcanoes."],
      ["Transform", null],
    ],
    "B",
    "Plates that slide past each other cause earthquakes, but no rock melts and rises.",
    "Earthquakes happen at all three. The missing volcanoes are the clue.",
  ),
  question(
    "quakes-and-maps",
    6,
    "medium",
    "Based on the table, how fast is the plate moving over the hot spot?",
    [
      ["8 cm per year", null],
      [
        "80 cm per year",
        "Check the change of units. 80 km per million years is 8 cm per year.",
      ],
      ["0.8 cm per year", "160 km is 16,000,000 cm. Divide by 2,000,000 years."],
      ["12.5 cm per year", "This divides time by distance."],
    ],
    "B",
    "160 km in 2 million years is 80 km per million years. 80 km = 8,000,000 cm, and 8,000,000 ÷ 1,000,000 = 8 cm per year.",
    "1 km is 100,000 cm. Write the units in every step.",
    islands,
  ),
  question(
    "quakes-and-maps",
    5,
    "medium",
    "Which of the following conclusions about the island chain in the table is best supported?",
    [
      [
        "Each island was formed by a different hot spot.",
        "The steady pattern of age and distance points to one hot spot.",
      ],
      ["The islands formed one after another as the plate moved.", null],
      [
        "The islands formed at the same time at a divergent boundary.",
        "Their ages range from 0 to 8 million years.",
      ],
      [
        "The oldest island is the one closest to the active volcano.",
        "The closest island has the youngest rock.",
      ],
    ],
    "A",
    "The farther an island is from the active volcano, the older it is. This fits a plate that moves over a hot spot.",
    "Consider how age changes with distance.",
    islands,
  ),
  question(
    "three-boundaries",
    7,
    "hard",
    "A city lies on a transform boundary. Which plan would best reduce the harm from the hazard that this boundary causes?",
    [
      [
        "Build walls to stop lava from reaching the city.",
        "Transform boundaries do not produce volcanoes.",
      ],
      [
        "Move the city’s airport because of volcanic ash.",
        "There is no volcanic ash from a transform boundary.",
      ],
      ["Require buildings that can bend and sway without falling.", null],
      [
        "Drill into the fault to let hot rock escape.",
        "Earthquakes here are caused by stress rather than by rising hot rock.",
      ],
    ],
    "A",
    "The hazard is earthquakes. Most deaths come from falling buildings, so stronger building rules save lives.",
    "First name the hazard at this type of boundary. Then look for a plan that fits it.",
  ),
]);
