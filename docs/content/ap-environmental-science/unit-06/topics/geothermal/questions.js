import { bank as build, question, stimulus, table } from "../../../kit.js";

const sites = stimulus(
  table(
    "Three sites for a geothermal plant (made up for practice)",
    ["Site", "Temperature at 2 km (°C)", "Distance to a plate boundary (km)"],
    [
      ["X", "240", "15"],
      ["Y", "70", "1,800"],
      ["Z", "160", "120"],
    ],
  ),
);

export const bank = build("6.10", [
  question(
    "how",
    1,
    "easy",
    "Where does geothermal energy come from?",
    [
      ["Sunlight that warms the oceans", "This is solar energy."],
      ["Heat inside the Earth", null],
      ["Burning coal deep underground", "Nothing is burned."],
      ["The pull of the moon on the sea", "This causes tides."],
    ],
    "A",
    "“Geo” means earth, and “thermal” means heat.",
    "What do “geo” and “thermal” mean?",
  ),
  question(
    "how",
    1,
    "easy",
    "In a geothermal plant, what turns the generator?",
    [
      ["A river that falls through pipes in a dam", "This is hydroelectric power."],
      ["Neutrons from uranium", "These are part of a nuclear reactor."],
      ["Light that strikes a panel", "This is photovoltaic power."],
      ["A turbine that is spun by steam", null],
    ],
    "C",
    "Hot rock heats water, and the steam spins a turbine, as in a coal plant.",
    "It is the same chain as in other steam plants.",
  ),
  question(
    "limits",
    1,
    "medium",
    "Why is geothermal power not used everywhere?",
    [
      ["In most places, the hot rock is very deep.", null],
      ["It releases more carbon dioxide than coal does.", "It releases far less."],
      ["It works only under the ocean.", "Most plants are on land."],
      ["The Earth’s heat runs out each night.", "It does not depend on the time of day."],
    ],
    "B",
    "Drilling costs rise quickly with depth. Near plate boundaries, hot rock is closer to the surface.",
    "How deep would you have to dig?",
  ),
  question(
    "limits",
    1,
    "medium",
    "Which gas can escape from geothermal wells and smells of rotten eggs?",
    [
      ["Methane", "It has no smell of its own."],
      ["Oxygen", "It has no smell and is not harmful."],
      ["Hydrogen sulfide", null],
      ["Ozone", "It forms in the air and does not come from wells."],
    ],
    "D",
    "Hydrogen sulfide is toxic at high levels. Plants can trap it before it reaches the air.",
    "The smell comes from sulfur.",
  ),
  question(
    "limits",
    1,
    "medium",
    "What is an advantage of geothermal power over wind power?",
    [
      ["It releases no gas of any kind.", "It can release hydrogen sulfide."],
      ["It can be built in any country.", "It needs hot rock near the surface."],
      ["It costs nothing to drill the wells.", "Drilling is expensive."],
      ["It is available all day and all year.", null],
    ],
    "B",
    "The Earth’s heat is steady, but the wind comes and goes.",
    "When does a wind turbine stop?",
  ),
  question(
    "how",
    2,
    "medium",
    "Which site is best for a geothermal plant?",
    [
      [
        "Site Y, because it is farthest from a plate boundary",
        "Distance from a boundary usually means cooler rock.",
      ],
      ["Site X, because it has the hottest rock at 2 km", null],
      [
        "Site Z, because it is of average temperature",
        "Hotter rock would make more steam.",
      ],
      [
        "All of them, because the Earth is hot inside",
        "Depth matters, and the rock at Y is too cool at 2 km.",
      ],
    ],
    "A",
    "The rock at X is 240°C at 2 km, so water becomes steam without a deeper well.",
    "Which site would make steam most easily?",
    sites,
  ),
  question(
    "how",
    5,
    "medium",
    "What pattern do the three sites show?",
    [
      [
        "Rock is hotter farther from plate boundaries.",
        "The site at 1,800 km is the coolest.",
      ],
      ["Rock is equally hot at every site.", "It goes from 70 to 240°C."],
      ["Rock is hotter closer to plate boundaries.", null],
      ["Temperature does not change with location.", "It changes a great deal."],
    ],
    "B",
    "At 15 km, it is 240°C. At 120 km, it is 160°C. At 1,800 km, it is 70°C.",
    "Compare the two columns of numbers.",
    sites,
  ),
  question(
    "limits",
    7,
    "hard",
    "A school far from any plate boundary wants to use heat from the ground. Which plan would work best?",
    [
      ["Install a ground-source heat pump", null],
      [
        "Drill 8 km down and build a power plant",
        "This would cost far more than a school could pay.",
      ],
      ["Wait for a volcano to form nearby", "This is not a plan."],
      [
        "Move the school to a plate boundary",
        "This costs more and brings the risk of earthquakes.",
      ],
    ],
    "D",
    "A few meters down, the ground remains at a steady, mild temperature almost everywhere. A heat pump can use this to heat and cool a building.",
    "What is the ground like a few meters down?",
  ),
]);
