import { bank as build, question, stimulus, table } from "../../../kit.js";

const storms = stimulus(
  table(
    "Invented data for practice: what happened to 100 mm of rain at two sites",
    ["Site", "Runoff (mm)", "Infiltration (mm)", "Evapotranspiration (mm)"],
    [
      ["Forest", "10", "50", "40"],
      ["City center", "55", "15", "30"],
    ],
  ),
);

export const bank = build("1.7", [
  question(
    "processes",
    1,
    "easy",
    "What is the primary source of energy for the water cycle?",
    [
      ["Wind", "Wind moves water vapor, but the sun powers the wind as well."],
      ["Ocean currents", "Currents move water but are not the main energy source."],
      ["The sun", null],
      ["Earth’s magnetic field", "It has no role in moving water."],
    ],
    "A",
    "Solar energy evaporates water, which starts its movement through the cycle.",
    "Trace the energy back a step: sunlight also causes wind.",
  ),
  question(
    "reservoirs",
    1,
    "easy",
    "Which reservoir holds most of Earth’s fresh water?",
    [
      ["Ice caps and glaciers", null],
      [
        "Groundwater",
        "This is the largest source of liquid fresh water, but ice holds more.",
      ],
      ["Lakes and rivers", "These hold well under 1% of the fresh water."],
      ["The oceans", "The oceans hold the most water, but it is salty."],
    ],
    "B",
    "More than two thirds of fresh water is frozen in ice caps and glaciers.",
    "“Fresh” and “liquid fresh” have different answers.",
  ),
  question(
    "land-use",
    5,
    "medium",
    "Based on the table, which of the following statements is correct?",
    [
      [
        "The city received less rain than the forest did, so it had less infiltration.",
        "Both sites received 100 mm.",
      ],
      [
        "The forest lost more water to runoff than the city did.",
        "Runoff was 10 mm in the forest and 55 mm in the city.",
      ],
      [
        "Infiltration in the city was higher than infiltration in the forest was.",
        "It was 15 mm in the city and 50 mm in the forest.",
      ],
      ["The share of rain that became runoff was 5.5 times as great in the city.", null],
    ],
    "B",
    "55/10 = 5.5. Hard surfaces keep rain from soaking in.",
    "Read the column headings before you compare the rows.",
    storms,
  ),
  question(
    "land-use",
    7,
    "medium",
    "Which change would most increase infiltration in the city center?",
    [
      [
        "Building larger storm drains that empty into the river",
        "Drains carry runoff away faster, but the water still does not soak in.",
      ],
      ["Replacing some pavement with gardens and permeable surfaces", null],
      [
        "Painting roofs white to reflect more of the sunlight",
        "This keeps buildings cooler and does not affect infiltration.",
      ],
      [
        "Building a wall along the river",
        "A wall holds back floodwater but does not help it soak in.",
      ],
    ],
    "A",
    "Soil and permeable surfaces let water enter the ground.",
    "Drains and walls manage runoff. Infiltration needs an opening into the soil.",
    storms,
  ),
  question(
    "processes",
    2,
    "medium",
    "In a diagram of the water cycle, an arrow points from a tree’s leaves to the air. What does it show?",
    [
      ["Condensation", "Condensation changes vapor into liquid, as in a cloud."],
      ["Infiltration", "Infiltration is water moving into the soil."],
      ["Transpiration", null],
      ["Precipitation", "Precipitation falls from clouds to the ground."],
    ],
    "A",
    "Water vapor leaves the leaves through small openings. This is transpiration.",
    "Follow the arrow: from plant to air, and from liquid to gas.",
  ),
  question(
    "land-use",
    1,
    "medium",
    "A large area of rainforest is cut down. How is the local water cycle most likely to change?",
    [
      ["Transpiration decreases, and runoff increases.", null],
      [
        "Transpiration increases, and runoff decreases.",
        "With fewer trees, there are fewer leaves to release water.",
      ],
      [
        "Both transpiration and infiltration increase.",
        "Without roots and leaf litter, less water soaks in.",
      ],
      [
        "Nothing changes, because rainfall comes from the ocean.",
        "In a rainforest, much of the rain comes from water that trees released.",
      ],
    ],
    "B",
    "Fewer trees release less vapor, and bare soil absorbs less rain, so more of it runs off.",
    "Trees do two jobs: they pump water into the air and help it into the soil.",
  ),
  question(
    "reservoirs",
    6,
    "hard",
    "Earth has about 1,400 million cubic kilometers of water. About 2.5% of it is fresh, and about 1% of the fresh water is easy to reach in lakes, rivers, and shallow soil. About how much is that?",
    [
      ["35 million km³", "This is all of the fresh water."],
      ["14 million km³", "This is 1% of all water rather than 1% of the fresh water."],
      ["3.5 million km³", "This takes 10% of the fresh water instead of 1%."],
      ["0.35 million km³", null],
    ],
    "A",
    "1,400 × 0.025 = 35 million km³ of fresh water, and 35 × 0.01 = 0.35 million km³.",
    "The second percentage applies to the fresh water rather than to the total.",
  ),
  question(
    "processes",
    1,
    "hard",
    "A farmer pumps groundwater faster than it is replaced. Which explanation best describes the long-term result?",
    [
      [
        "The water table rises, because pumping draws water upward.",
        "Removing water lowers the water table.",
      ],
      ["The amount of groundwater falls, because infiltration refills it slowly.", null],
      [
        "The amount of water on Earth decreases, because groundwater is used up permanently.",
        "Water is moved to another reservoir rather than destroyed.",
      ],
      [
        "Rainfall increases until the groundwater is replaced.",
        "Rainfall does not respond to pumping in this way.",
      ],
    ],
    "C",
    "If more water leaves than enters a reservoir, it shrinks. Groundwater can take a very long time to refill.",
    "The total amount of water is constant. What changes is how much is in this reservoir.",
  ),
]);
