import { bank as build, graph, question, stimulus } from "../../../kit.js";

const sea = stimulus(
  graph(
    "Simplified sea level compared with today (illustrative)",
    "A curve of sea level in meters against thousands of years before the present. It is about −120 at 20 thousand years ago, rises steeply between 15 and 8 thousand years ago, and is close to 0 for the last 6 thousand years.",
    [0, 24],
    [-140, 20],
    {
      axisLabels: { x: "thousand years ago", y: "m" },
      ticks: { x: 4, y: 20 },
      curves: [
        {
          through: [
            [0, 0],
            [3, -1],
            [6, -4],
            [8, -15],
            [10, -45],
            [12, -68],
            [15, -102],
            [18, -118],
            [20, -120],
            [24, -116],
          ],
        },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("2.5", [
  question(
    "time-scales",
    1,
    "easy",
    "Which natural disruption is periodic?",
    [
      ["A volcanic eruption", "Eruptions have no regular schedule."],
      ["An asteroid impact", "Impacts are random."],
      ["A drought", "Droughts return at irregular intervals, so they are episodic."],
      ["The daily tides", null],
    ],
    "C",
    "Tides rise and fall at regular intervals.",
    "Periodic events can be put on a calendar. Droughts cannot.",
  ),
  question(
    "climate-and-sea-level",
    1,
    "easy",
    "Why was sea level lower during the last ice age?",
    [
      ["More water was stored on land as ice", null],
      ["Ocean water escaped into space", "Almost no water is lost to space."],
      ["Rivers carried more water to the oceans", "This would raise sea level."],
      [
        "Warmer water took up less space",
        "The water was colder, and warm water takes up more space.",
      ],
    ],
    "D",
    "Water that fell as snow built up in glaciers and did not flow back to the sea.",
    "Colder water does shrink slightly, but ice on land accounts for most of the difference.",
  ),
  question(
    "climate-and-sea-level",
    2,
    "medium",
    "Based on the graph, what happened between 15,000 and 8,000 years ago?",
    [
      [
        "Sea level fell by about 90 meters",
        "The graph is read from right to left in time. The level was rising.",
      ],
      ["Sea level remained about the same", "This describes the last 6,000 years."],
      ["Sea level rose by about 90 meters", null],
      ["Sea level rose above its present height", "The curve remains below 0."],
    ],
    "A",
    "The level went from about −102 meters to about −15 meters, a rise of about 87 meters.",
    "The axis counts years ago, so time moves forward from right to left.",
    sea,
  ),
  question(
    "climate-and-sea-level",
    6,
    "medium",
    "Sea level rose about 87 meters in 7,000 years. What was the average rate, in millimeters per year?",
    [
      ["0.012", "This is the rate in meters per year. Multiply by 1,000."],
      ["12", null],
      ["80", "This divides the years by the meters."],
      ["1.2", "Check the conversion: 1 meter is 1,000 millimeters."],
    ],
    "A",
    "87 m = 87,000 mm. 87,000 ÷ 7,000 ≈ 12 mm per year.",
    "Convert meters to millimeters before you divide.",
  ),
  question(
    "habitat-and-migration",
    1,
    "medium",
    "As a climate warms over thousands of years, a species of spruce tree is found farther and farther north. What does this demonstrate?",
    [
      ["A long-term shift in the species’ range", null],
      ["Seasonal migration of individual trees", "Trees do not move with the seasons."],
      [
        "Primary succession on bare rock",
        "Nothing suggests that the ground had no soil.",
      ],
      [
        "A random disruption with no lasting effect",
        "The change is gradual and lasting.",
      ],
    ],
    "D",
    "Seeds that land to the north survive better as the climate warms, so the range of the species moves over generations.",
    "No single tree moves. The population shifts because of where its seeds succeed.",
  ),
  question(
    "time-scales",
    1,
    "medium",
    "Some pine cones open only in the heat of a fire. What does this suggest about the pines’ environment?",
    [
      ["Fires have never happened there", "The trait would then have no advantage."],
      [
        "Fires are caused only by people there",
        "The trait took far longer to evolve than people have been managing the land.",
      ],
      [
        "The pines cannot survive in any soil",
        "The trait concerns when seeds are released.",
      ],
      ["Fires have been part of it for a very long time", null],
    ],
    "B",
    "An adaptation to fire can become common only if fires have affected survival over many generations.",
    "Traits like this evolve slowly, so the disruption must be a natural and recurring one.",
  ),
  question(
    "habitat-and-migration",
    3,
    "hard",
    "A student writes, “Human activity always harms ecosystems more than natural events do.” Which evidence best challenges this statement?",
    [
      [
        "Some cities have planted trees along their streets.",
        "This shows a human benefit and does not compare the two.",
      ],
      ["A volcanic eruption destroyed 600 square kilometers of forest.", null],
      [
        "Farmers use fertilizers that can pollute rivers.",
        "This supports the student’s statement.",
      ],
      [
        "Tides change the height of the water twice a day.",
        "This is natural, but its effect is small.",
      ],
    ],
    "D",
    "Natural disruptions can be as large as, or larger than, many that people cause.",
    "The word “always” can be challenged by a single large natural event.",
  ),
  question(
    "climate-and-sea-level",
    1,
    "hard",
    "During an ice age, animals walked between two land masses that are now separated by a shallow sea. As the climate warmed, how did this most likely affect the animals?",
    [
      [
        "The populations mixed more, because the sea froze.",
        "Warming would melt sea ice and raise the water.",
      ],
      [
        "Nothing changed, because sea level does not affect land animals.",
        "The rising sea covered the land that they had crossed.",
      ],
      ["The populations were separated and could evolve differently.", null],
      [
        "All of the animals died, because no land was left.",
        "Only the low land between the two masses was covered.",
      ],
    ],
    "A",
    "Rising water cut the connection. The separated populations could no longer breed with each other.",
    "Follow the chain: warming, melting, rising seas, and then isolation.",
  ),
]);
