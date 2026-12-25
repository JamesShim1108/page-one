import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.9", {
  summary: "How a change in the winds over one ocean moves rain around the world.",
  minutes: 9,
  learningGoals: [
    "ENG-2.C Describe the environmental changes and effects that result from El Niño or La Niña events (El Niño–Southern Oscillation).",
  ],
  bigIdea:
    "Warm water moves across the Pacific, and the rain goes with it. When the trade winds weaken, the pattern turns around.",
  context:
    "This topic brings the unit together: solar heating, winds, ocean currents, and geography all play a part.",
  sections: [
    section(
      "normal-year",
      "Start with a normal year.",
      [
        "In most years, the trade winds blow strongly from east to west across the tropical Pacific. They push warm surface water toward Australia and Southeast Asia. The warm water heats the air, which rises, and rain falls there.",
        "Near South America, cold water rises from below to replace the water that was pushed away. This is upwelling. It brings nutrients to the surface, so plankton grow, and fish are plentiful. The cool water also keeps the coast of Peru dry.",
        [
          "Warm water attracts rain",
          "Remember this one rule, and you can work out the rest. Wherever the warm water is, air rises and rain falls.",
        ],
      ],
      "Normal: warm water and rain in the west, cold water and fish in the east.",
    ),
    section(
      "el-nino",
      "El Niño: the winds weaken.",
      [
        order(
          "What happens during El Niño",
          "Put the steps in order.",
          [
            "The trade winds become weak",
            "Warm water flows back toward South America",
            "Upwelling near Peru slows down",
            "Fewer nutrients reach the surface, so there are fewer fish",
            "Rain moves east with the warm water",
          ],
          "Everything starts with the wind. The water and the rain follow.",
        ),
        "Now Peru may have floods, while Australia and Indonesia have drought and wildfires. In North America, winters are often wetter in the south and milder in the north. El Niño usually suppresses hurricanes in the Atlantic.",
      ],
      "El Niño: weak trade winds, and warm water in the east.",
    ),
    section(
      "la-nina",
      "La Niña: the normal pattern, but stronger.",
      [
        "In La Niña, the trade winds are stronger than usual. Even more warm water is pushed west, and upwelling near South America increases. Australia and Southeast Asia become wetter, and Peru becomes cooler and drier.",
        table(
          "Compare the two",
          ["Feature", "El Niño", "La Niña"],
          [
            ["Trade winds", "Weak", "Strong"],
            ["Water near South America", "Warmer than normal", "Colder than normal"],
            ["Upwelling and fish near Peru", "Decrease", "Increase"],
            ["Rain in Australia and Indonesia", "Less", "More"],
            ["Rain on the coast of Peru", "More", "Less"],
          ],
        ),
        sort(
          "El Niño or La Niña?",
          "Decide which event each report describes.",
          ["El Niño", "La Niña"],
          [
            [
              "Fishing boats in Peru return almost empty.",
              0,
              "Upwelling is weak, so there is less food for fish.",
            ],
            [
              "Heavy floods strike eastern Australia.",
              1,
              "More warm water and rain are in the west.",
            ],
            [
              "Trade winds over the Pacific are unusually strong.",
              1,
              "Strong winds push warm water to the west.",
            ],
            [
              "Drought leads to forest fires in Indonesia.",
              0,
              "The rain has moved east with the warm water.",
            ],
          ],
        ),
        "Together the two are called the El Niño–Southern Oscillation, or ENSO. The events come every two to seven years. They are natural, and they do not affect every place in the same way.",
      ],
      "La Niña: strong trade winds, and cold water in the east.",
    ),
  ],
  terms: {
    "El Niño":
      "A period when trade winds are weak and the eastern tropical Pacific is unusually warm.",
    "La Niña":
      "A period when trade winds are strong and the eastern tropical Pacific is unusually cool.",
    Upwelling: "The rise of cold, nutrient-rich water from below to the surface.",
    ENSO: "El Niño–Southern Oscillation, the change between warm and cool periods in the tropical Pacific.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Do not reverse the regions",
      body: "Start from the warm water. In El Niño it moves east, toward South America, so Peru is wet and Australia is dry. In La Niña it is piled up in the west, so Australia is wet and Peru is dry.",
      transferQuestion:
        "Scientists see warm water spreading toward Peru. What should fishers in Peru and farmers in Indonesia prepare for?",
      feedback:
        "This is El Niño. Fishers in Peru should expect fewer fish, and farmers in Indonesia should expect drought.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
