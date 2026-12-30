import { bank as build, question, stimulus, table } from "../../../kit.js";

const storms = stimulus(
  table(
    "Two watersheds of equal area during the same 5 cm rainfall (data made up for practice)",
    ["Measure", "Watershed J", "Watershed K"],
    [
      ["Land covered by pavement and roofs", "4%", "46%"],
      ["Rain that became runoff", "15%", "60%"],
      ["Time until the river was highest", "19 hours", "4 hours"],
    ],
  ),
);

export const bank = build("4.6", [
  question(
    "what-it-is",
    1,
    "easy",
    "What is a watershed?",
    [
      [
        "A river and all the streams that flow into it",
        "These are the waters. A watershed is the land that they drain.",
      ],
      ["An underground layer that holds water", "This is an aquifer."],
      ["A place where a river flows into the sea", "This is a mouth or an estuary."],
      ["All the land that drains into one body of water", null],
    ],
    "A",
    "A watershed is an area of land with a common outlet for its water.",
    "The key word is land. Rivers are only the channels.",
  ),
  question(
    "what-it-is",
    1,
    "easy",
    "What separates one watershed from the next?",
    [
      ["A line of high ground", null],
      ["The nearest coastline", "The coast is where water leaves a watershed."],
      ["The border between two states", "Water does not follow political borders."],
      [
        "The deepest part of a river",
        "The river is in the middle of a watershed rather than at its edge.",
      ],
    ],
    "C",
    "Water flows downhill on each side of a ridge, or divide.",
    "Imagine a roof. The ridge at the top decides which side the rain runs down.",
  ),
  question(
    "runoff-or-infiltration",
    1,
    "easy",
    "Which change would increase infiltration in a city?",
    [
      ["Widening the main roads", "More pavement means less infiltration."],
      [
        "Straightening a stream into a concrete channel",
        "Concrete does not let water through.",
      ],
      ["Replacing a parking lot with a garden", null],
      ["Cutting down the trees along the streets", "Trees and soil help water soak in."],
    ],
    "B",
    "Water can soak into the soil of a garden but not into pavement.",
    "Infiltration needs open soil.",
  ),
  question(
    "runoff-or-infiltration",
    5,
    "medium",
    "Which of the following statements is best supported by the data for the two watersheds?",
    [
      [
        "Watershed J is more likely to flood quickly after a storm.",
        "Its river took 19 hours to rise, and only 15% of the rain ran off.",
      ],
      ["Watershed K sent more water to its river in less time.", null],
      [
        "Watershed K received four times as much rain as watershed J did.",
        "Both received 5 cm. K had four times as much runoff.",
      ],
      [
        "Watershed J has more pavement, so more of its rain soaked in.",
        "J has less pavement.",
      ],
    ],
    "C",
    "In K, 60% of the rain ran off, and the river was highest after only 4 hours.",
    "Rain and runoff are different columns of the story. The rain was equal.",
    storms,
  ),
  question(
    "runoff-or-infiltration",
    6,
    "medium",
    "Watershed K covers 20,000,000 m². What volume of runoff did the 5 cm (0.05 m) rainfall produce?",
    [
      ["1,000,000 m³", "This is all the rain. Only 60% became runoff."],
      ["150,000 m³", "This uses the 15% of watershed J."],
      ["60,000,000 m³", "This uses 5 as the depth in meters and then takes 60%."],
      ["600,000 m³", null],
    ],
    "A",
    "Rain: 20,000,000 × 0.05 = 1,000,000 m³. Runoff: 60% of this is 600,000 m³.",
    "Two steps: volume of rain first, and then the share that ran off.",
    storms,
  ),
  question(
    "what-it-is",
    1,
    "medium",
    "Two watersheds have the same area, soil, and rainfall. Watershed 1 is steep, and watershed 2 is nearly flat. What is most likely?",
    [
      ["Watershed 1 has more erosion and faster runoff.", null],
      [
        "Watershed 1 has more infiltration and less runoff.",
        "On a steep slope, water has less time to soak in.",
      ],
      [
        "Watershed 2 has more erosion, because water remains there longer.",
        "Slow water carries less soil.",
      ],
      [
        "There is no difference, because the rainfall is the same.",
        "Slope affects how fast the water moves.",
      ],
    ],
    "B",
    "Water moves faster down a steep slope, so it soaks in less and carries more soil.",
    "Determine how much time the water has to soak in.",
  ),
  question(
    "runoff-or-infiltration",
    7,
    "medium",
    "A lake is polluted by fertilizer from farms upstream. Which plan would best solve the problem at its source?",
    [
      [
        "Remove the algae from the lake each summer.",
        "This treats a result rather than the source.",
      ],
      [
        "Build a taller dam at the outlet of the lake.",
        "This keeps the fertilizer in the lake.",
      ],
      [
        "Pay farmers to test their soil and use only the fertilizer that is needed.",
        null,
      ],
      [
        "Move the swimming beach to the other side of the lake.",
        "This avoids the problem and does not solve it.",
      ],
    ],
    "A",
    "Less extra fertilizer on the fields means that less of it washes into the streams that feed the lake.",
    "“At its source” means on the farms and before the water reaches the lake.",
  ),
  question(
    "runoff-or-infiltration",
    4,
    "hard",
    "Scientists want to know whether trees along streams reduce nitrogen in the water. Which study gives the best evidence?",
    [
      [
        "Measure nitrogen once in a stream that has trees along it.",
        "There is nothing to compare it with.",
      ],
      [
        "Compare streams with and without trees in similar farm areas, before and after planting.",
        null,
      ],
      [
        "Compare a forest stream in the mountains with a city stream near the coast.",
        "These differ in many ways besides the trees.",
      ],
      [
        "Ask farmers whether the water looks cleaner since the trees were planted.",
        "Nitrogen cannot be seen, and opinions are not measurements.",
      ],
    ],
    "C",
    "Similar areas act as controls, and measurements before planting show how each stream was at the start.",
    "A good comparison changes one thing. The mountain and the city differ in almost everything.",
  ),
]);
