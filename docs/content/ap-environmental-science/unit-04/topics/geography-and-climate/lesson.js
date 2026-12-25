import { image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.8", {
  summary: "How mountains and oceans give neighbors very different weather.",
  minutes: 8,
  learningGoals: [
    "ENG-2.B Describe how the Earth’s geography affects weather and climate.",
  ],
  bigIdea: "Latitude sets the general climate. Mountains and water decide the details.",
  context:
    "Seattle and the dry land just 200 km east of it are at the same latitude. The Hadley cell cannot explain the difference. A mountain range can.",
  sections: [
    section(
      "rain-shadow",
      "One mountain, two climates.",
      [
        image(
          "rain-shadow",
          "A mountain beside an ocean. At 1, an arrow of moist air moves from the ocean up the near slope. At 2, a cloud drops rain on that slope, where trees grow. At 3, an arrow of air goes down the far slope. At 4, the land is flat with a few cactus plants.",
          "How a mountain makes a dry side, drawn by Page One.",
          [
            "What happens to the air at each number?",
            "1: Moist air is pushed up the mountain. 2: It cools, and its water condenses and falls as rain. 3: The dry air sinks and warms. 4: Warm, dry air makes a desert or grassland, the rain shadow.",
          ],
        ),
        order(
          "How a rain shadow forms",
          "Put the steps in order.",
          [
            "Wind carries moist air from the ocean to the mountain",
            "The air is pushed up the windward side",
            "The air cools as it rises, and its water condenses",
            "Rain or snow falls on the windward side",
            "Dry air goes down the leeward side and becomes warmer",
            "The leeward side is dry",
          ],
          "It is the same chain as in a Hadley cell: rise, cool, rain, sink, dry.",
        ),
        "Windward is the side that faces the wind. Leeward is the side that is sheltered from it. Death Valley is on the leeward side of several mountain ranges, and it is the driest place in North America.",
      ],
      "Windward is wet. Leeward is dry.",
    ),
    section(
      "water-and-height",
      "Oceans, currents, and height.",
      [
        "Water warms and cools much more slowly than land does. So the sea keeps coasts cooler in summer and warmer in winter. Places far inland have hotter summers and colder winters.",
        "Ocean currents carry heat. The Gulf Stream brings warm water from the tropics toward Europe, so the winters of Ireland are far milder than those of Canada at the same latitude. A cold current does the opposite, and it can make a coast dry, because cool air holds little water.",
        "Height matters, too. The air is colder higher up, so a tall mountain near the equator can have snow on its top all year.",
        sort(
          "What explains it?",
          "Match each fact with its main cause.",
          ["Rain shadow", "Ocean nearby", "Height"],
          [
            [
              "San Francisco has cool summers and mild winters.",
              1,
              "The sea warms and cools slowly.",
            ],
            [
              "Mount Kilimanjaro, near the equator, has ice at the top.",
              2,
              "The air gets colder with height.",
            ],
            [
              "Eastern Washington is much drier than Seattle.",
              0,
              "The Cascade Range stands between them.",
            ],
            [
              "The dry plains of Patagonia lie east of the Andes.",
              0,
              "Winds from the west lose their water on the other side.",
            ],
          ],
        ),
      ],
      "Water evens out temperature. Height lowers it.",
    ),
  ],
  terms: {
    "Rain shadow": "A dry area on the leeward side of high land, which blocks rain.",
    Windward: "Facing the wind.",
    Leeward: "Sheltered from the wind.",
    Weather: "The condition of the air over a short time.",
    Climate: "The usual weather of a place over many years.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Find the wind first",
      body: "On a map with mountains, look for an arrow that shows the wind. The slope that the wind reaches first is windward and wet. If no arrow is given, use the latitude: westerlies at 30° to 60°, and trade winds from the east at 0° to 30°.",
      transferQuestion:
        "A mountain range runs north to south at 15° N. Which side is likely to be dry?",
      feedback:
        "The west side. At 15° N the trade winds blow from the east, so the east side is windward and wet.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
