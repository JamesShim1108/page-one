import { bank as build, question, stimulus, table } from "../../../kit.js";

const creek = stimulus(
  table(
    "A creek before and after a town was built beside it (made up for practice)",
    ["Measure", "1970", "2020"],
    [
      ["Land covered by impervious surfaces", "4%", "38%"],
      ["Highest flow after a 5 cm storm (m³/s)", "6", "21"],
      ["Time from the storm to the highest flow (h)", "14", "4"],
      ["Depth to the water table (m)", "5", "11"],
    ],
  ),
);

export const bank = build("5.10", [
  question(
    "water",
    1,
    "easy",
    "Which is an impervious surface?",
    [
      ["A lawn", "Water can soak into soil."],
      ["A parking lot", null],
      ["A sandy beach", "Sand lets water through easily."],
      ["A wetland", "Wetlands hold and absorb water."],
    ],
    "A",
    "Asphalt does not let water pass through, so rain runs off.",
    "Which one would stop water from reaching the soil?",
  ),
  question(
    "water",
    1,
    "medium",
    "Why does urbanization reduce the amount of groundwater?",
    [
      ["Buildings pull rain out of the clouds.", "They do not do this."],
      ["Pavement lets more water sink in.", "It blocks the water."],
      ["Cities use only water from the sea.", "Many cities pump groundwater."],
      ["Less rain can soak in.", null],
    ],
    "C",
    "Water that runs off pavement goes to drains and streams. It does not reach the aquifer.",
    "How does water get into an aquifer?",
  ),
  question(
    "salt",
    1,
    "medium",
    "What causes saltwater intrusion?",
    [
      ["Pumping too much groundwater near a coast", null],
      ["Water that evaporates from a farm and leaves its salt", "This is salinization."],
      [
        "Salt that is spread on icy roads",
        "This can pollute streams, but it is not intrusion from the sea.",
      ],
      ["Rain that becomes salty as it falls", "Rain is fresh water."],
    ],
    "B",
    "Fresh groundwater normally pushes back against the sea. When its level falls, salt water takes its place.",
    "Where does it happen, and what were people taking out?",
  ),
  question(
    "sprawl",
    1,
    "easy",
    "What is urban sprawl?",
    [
      [
        "The building of taller towers in a city center",
        "This is the reverse of sprawl.",
      ],
      [
        "The return of people to old city neighborhoods",
        "This brings people into the center.",
      ],
      ["The spread of low-density suburbs into rural land", null],
      ["The planting of parks in a city", "This adds green space."],
    ],
    "A",
    "People move from dense areas to spread-out ones, which cover farms and habitats.",
    "Which way does the city grow, up or out?",
  ),
  question(
    "water",
    5,
    "medium",
    "Which of the following statements is supported by the data?",
    [
      [
        "Floods became less likely after the town was built.",
        "The highest flow rose from 6 to 21 m³/s.",
      ],
      [
        "The water table rose.",
        "It went from 5 m to 11 m below the surface, so it fell.",
      ],
      [
        "The creek took longer to reach its highest flow.",
        "The time fell from 14 hours to 4.",
      ],
      ["Storm water reached the creek faster in 2020.", null],
    ],
    "A",
    "The highest flow came after 4 hours in 2020 and after 14 hours in 1970. Pavement and drains carried the water quickly.",
    "Read the third row carefully.",
    creek,
  ),
  question(
    "water",
    6,
    "medium",
    "How many times as large was the highest flow in 2020 as in 1970?",
    [
      ["0.29 times", "This is 6 ÷ 21. Turn the division around."],
      ["3.5 times", null],
      ["15 times", "This is the difference, 21 − 6."],
      ["9.5 times", "This compares the shares of impervious land, 38 ÷ 4."],
    ],
    "C",
    "21 ÷ 6 = 3.5.",
    "Divide the later value by the earlier one.",
    creek,
  ),
  question(
    "sprawl",
    1,
    "medium",
    "How does urban sprawl increase emissions of carbon dioxide?",
    [
      ["It lets more people walk to work and school.", "This would lower emissions."],
      ["It puts homes closer to one another.", "Sprawl spreads them apart."],
      ["It makes people drive farther.", null],
      ["It replaces roads with forest.", "It replaces forests and farms with roads."],
    ],
    "B",
    "Longer drives burn more gasoline. Larger separate houses also take more energy to heat and cool.",
    "How do people get around in a spread-out suburb?",
  ),
  question(
    "sprawl",
    7,
    "hard",
    "A city wants to house 50,000 more people with the least harm to the farms around it. Which plan fits this goal best?",
    [
      ["Build apartments near train stations inside the city", null],
      ["Build a new highway through the farms", "A highway would invite more sprawl."],
      [
        "Pave the river banks for parking",
        "This would increase floods and house no one.",
      ],
      [
        "Build large houses on one-hectare lots at the edge of the city",
        "This would cover a great deal of farmland.",
      ],
    ],
    "D",
    "Building up, close to transport, uses little new land and reduces driving.",
    "Which plan uses the least new land for each person?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "salt",
    1,
    "medium",
    "How does saltwater intrusion differ from salinization?",
    [
      [
        "Intrusion is caused by rain, and salinization is caused by melting ice.",
        "Pumping causes the first, and evaporating irrigation water causes the second.",
      ],
      [
        "Intrusion leaves salt in farm soil, and salinization brings seawater into an aquifer.",
        "The two definitions are switched.",
      ],
      [
        "Intrusion brings seawater into an aquifer, and salinization leaves salt in farm soil.",
        null,
      ],
      [
        "Intrusion happens in rivers, and salinization happens in the ocean.",
        "Intrusion affects groundwater near a coast, and salinization affects irrigated soil.",
      ],
    ],
    "B",
    "Pumping near a coast pulls seawater into the aquifer. Irrigation water that evaporates leaves its salt behind.",
    "Ask where the salt ends up.",
    { bookOnly: true },
  ),
]);
