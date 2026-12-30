import { bank as build, question, stimulus, table } from "../../../kit.js";

const drains = stimulus(
  table(
    "Time for 100 mL of water to pass through equal columns of three soils (data made up for practice)",
    ["Soil", "Time (minutes)", "Water that passed through (mL)"],
    [
      ["X", "2", "82"],
      ["Y", "18", "55"],
      ["Z", "95", "31"],
    ],
  ),
);

export const bank = build("4.3", [
  question(
    "particle-size",
    1,
    "easy",
    "Which type of soil particle is the largest?",
    [
      ["Clay", "Clay particles are the smallest."],
      ["Silt", "Silt is between clay and sand."],
      ["Sand", null],
      ["Loam", "Loam is a mixture rather than a size of particle."],
    ],
    "B",
    "Sand particles are the largest, and you can see and feel them.",
    "Gritty means large. Smooth or sticky means small.",
  ),
  question(
    "particle-size",
    1,
    "easy",
    "Why does water pass quickly through sandy soil?",
    [
      ["The spaces between its particles are large.", null],
      ["Its particles soak up water and swell.", "Some clays swell. Sand does not."],
      [
        "It contains more nutrients than other soils.",
        "Sand holds few nutrients, and they do not affect the flow.",
      ],
      [
        "Its particles are packed too tightly for air.",
        "Large particles leave wide spaces.",
      ],
    ],
    "B",
    "Large particles leave large pores, so sandy soil has a high permeability.",
    "Consider the size of each space rather than at the number of spaces.",
  ),
  question(
    "texture",
    1,
    "easy",
    "Why is loam the best soil for most crops?",
    [
      [
        "It is made only of clay, which holds the most water.",
        "Loam is a mixture of three sizes.",
      ],
      [
        "It is made only of sand, which lets roots grow easily.",
        "Loam also has silt and clay.",
      ],
      [
        "It contains no organic matter that could rot the roots.",
        "Organic matter is good for crops.",
      ],
      ["It holds water and nutrients but still lets extra water drain.", null],
    ],
    "A",
    "A balance of sand, silt, and clay gives roots water, nutrients, and air.",
    "Clay alone holds water but leaves little air for roots.",
  ),
  question(
    "particle-size",
    5,
    "medium",
    "Based on the table, which soil most likely contains the most clay?",
    [
      [
        "Soil X, because the most water passed through it",
        "This shows a high permeability, as in sand.",
      ],
      ["Soil Z, because water passed through it slowly and much of it stayed", null],
      [
        "Soil Y, because its results are between the others",
        "This fits a mixture such as loam.",
      ],
      [
        "Soil X, because water passed through it in the shortest time",
        "A short time fits sand.",
      ],
    ],
    "C",
    "Clay has a low permeability and a high water-holding capacity. Soil Z took 95 minutes and kept 69 mL.",
    "Two pieces of evidence should agree: the time and the amount that stayed.",
    drains,
  ),
  question(
    "soil-tests",
    7,
    "medium",
    "A farmer’s soil test shows a pH of 4.8, and her crop grows best at a pH of 6.5. What should she do?",
    [
      ["Add lime to raise the pH.", null],
      [
        "Add more nitrogen fertilizer than usual.",
        "The test shows a problem with acidity. Extra nitrogen can wash into streams.",
      ],
      ["Water the field twice as often.", "Water does not correct the acidity."],
      ["Add sulfur to lower the pH.", "The soil is already too acidic."],
    ],
    "D",
    "Lime is basic, so it makes acidic soil less acidic.",
    "Compare 4.8 with 6.5. The pH must increase.",
  ),
  question(
    "texture",
    6,
    "medium",
    "A soil sample of 250 g contains 50 g of clay and 75 g of silt. The rest is sand. What percent of the soil is sand?",
    [
      ["30%", "This is the percent of silt."],
      ["20%", "This is the percent of clay."],
      ["125%", "This is the mass of the sand in grams."],
      ["50%", null],
    ],
    "A",
    "250 − 50 − 75 = 125 g of sand, and 125 ÷ 250 = 50%.",
    "Find the mass of sand first, and then divide by the total.",
  ),
  question(
    "particle-size",
    1,
    "medium",
    "Clay can have a higher porosity than sand but a much lower permeability. How is this possible?",
    [
      [
        "Clay has fewer spaces than sand, but each one is larger.",
        "Clay has many very small spaces.",
      ],
      [
        "Clay particles are heavier, so they push water down faster.",
        "Water moves slowly through clay.",
      ],
      ["Clay has many spaces, but they are too small for water to flow easily.", null],
      [
        "Clay repels water, so its spaces are always filled with air.",
        "Clay holds water well.",
      ],
    ],
    "A",
    "Porosity is the total space. Permeability depends on the size of the spaces and how they connect.",
    "Total space and ease of flow are two different questions.",
  ),
  question(
    "soil-tests",
    4,
    "hard",
    "Students want to compare the permeability of two soils. They pour 200 mL of water through 500 g of dry soil A and 200 mL through 500 g of wet soil B, and they time the flow. What is the main flaw in the design?",
    [
      [
        "The volume of water should not be the same for both soils.",
        "It should be the same, so this part is correct.",
      ],
      ["The soils differ in moisture as well as in type.", null],
      [
        "The mass of soil should be greater than the volume of water.",
        "The numbers do not need to follow such a rule.",
      ],
      [
        "The students should measure temperature in place of time.",
        "Time is a suitable measure of the rate of flow.",
      ],
    ],
    "A",
    "Dry soil soaks up some of the water. A difference in time could come from the moisture rather than from the type of soil.",
    "List everything that differs between the two setups. Only the soil type should be on the list.",
  ),
]);
