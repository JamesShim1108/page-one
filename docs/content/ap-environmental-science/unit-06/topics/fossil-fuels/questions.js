import { bank as build, question, stimulus, table } from "../../../kit.js";

const plants = stimulus(
  table(
    "Emissions for each megawatt-hour of electricity (rounded, typical values)",
    ["Fuel", "CO₂ (kg)", "SO₂ (kg)"],
    [
      ["Coal", "1,000", "0.5"],
      ["Oil", "1,000", "1.0"],
      ["Natural gas", "440", "0.01"],
    ],
  ),
);

export const bank = build("6.5", [
  question(
    "plant",
    1,
    "easy",
    "In a coal power plant, what turns the turbine?",
    [
      ["Burning coal that falls on the blades", "The coal is burned in a furnace."],
      ["Steam from boiling water", null],
      [
        "Electricity from the generator",
        "The generator makes electricity after the turbine turns.",
      ],
      ["Smoke from the chimney", "Smoke leaves without doing this work."],
    ],
    "C",
    "The heat boils water, and steam at high pressure pushes the blades.",
    "What does the heat do first?",
  ),
  question(
    "plant",
    1,
    "easy",
    "What are the main products when a fossil fuel burns completely?",
    [
      ["Oxygen and methane", "Oxygen is used up, and methane is a fuel."],
      ["Hydrogen and uranium", "Neither one forms."],
      ["Nitrogen and sand", "These are not products of combustion."],
      ["Carbon dioxide and water", null],
    ],
    "B",
    "Carbon in the fuel becomes CO₂, and hydrogen becomes H₂O.",
    "CH₄ + 2O₂ → ?",
  ),
  question(
    "plant",
    2,
    "medium",
    "Which order is correct for a power plant that burns natural gas?",
    [
      ["Combustion → steam → turbine → generator", null],
      [
        "Combustion → generator → turbine → steam",
        "The steam must come before the turbine.",
      ],
      [
        "Steam → combustion → generator → turbine",
        "Combustion must come first, to make the steam.",
      ],
      ["Generator → steam → turbine → combustion", "The generator comes last."],
    ],
    "D",
    "Heat makes steam, steam spins the turbine, and the turbine turns the generator.",
    "Start with the fuel, and end with electricity.",
  ),
  question(
    "costs",
    1,
    "medium",
    "What is hydraulic fracturing?",
    [
      ["Digging a large open pit to reach coal", "This is surface mining."],
      ["Separating crude oil into gasoline and diesel", "This is refining."],
      ["Cracking rock with fluid at high pressure to release gas", null],
      ["Cooling steam with water from a river", "This occurs in a condenser."],
    ],
    "A",
    "Water, sand, and chemicals are pumped into shale, which cracks and lets gas or oil flow out.",
    "“Fracture” means to crack.",
  ),
  question(
    "costs",
    1,
    "medium",
    "Which is an environmental concern about fracking?",
    [
      ["It makes rivers too cold for fish.", "Fracking is not known for this."],
      ["It removes carbon dioxide from the air.", "It does not."],
      ["It turns farmland into rainforest.", "It does not."],
      ["It can contaminate groundwater.", null],
    ],
    "B",
    "Chemicals or methane may reach aquifers. The process also uses a great deal of water and can release volatile organic compounds.",
    "What lies under the ground near many wells?",
  ),
  question(
    "costs",
    5,
    "medium",
    "Which of the following statements do the data support?",
    [
      [
        "Coal releases less CO₂ than natural gas.",
        "It releases more than twice as much.",
      ],
      ["Natural gas releases the least of both gases.", null],
      [
        "Natural gas releases no CO₂ when it burns.",
        "It releases 440 kg for each megawatt-hour.",
      ],
      [
        "Oil releases less SO₂ than coal.",
        "It releases 1.0 kg, and coal releases 0.5 kg.",
      ],
    ],
    "A",
    "For each megawatt-hour, gas releases 440 kg of CO₂ and 0.01 kg of SO₂, the lowest in both columns.",
    "Compare the last row with the others.",
    plants,
  ),
  question(
    "costs",
    6,
    "medium",
    "A town uses 5,000 MWh of electricity a month. How much less CO₂ would be released each month if it switched from coal to natural gas?",
    [
      ["560 kg", "This is the saving for one megawatt-hour."],
      ["2,200,000 kg", "This is the amount that gas would release."],
      ["2,800,000 kg", null],
      ["5,000,000 kg", "This is the amount that coal releases."],
    ],
    "A",
    "1,000 − 440 = 560 kg for each MWh. 560 × 5,000 = 2,800,000 kg.",
    "Find the saving for one MWh, and multiply.",
    plants,
  ),
  question(
    "costs",
    7,
    "hard",
    "A coal plant returns water to a river 8°C warmer than it was. Which step would reduce the harm to fish most directly?",
    [
      ["Cool the water in a tower first", null],
      ["Build a taller chimney", "This spreads smoke and does not cool the water."],
      [
        "Burn coal that has less sulfur in it",
        "This would reduce acid rain rather than heat.",
      ],
      [
        "Add fertilizer to the river",
        "This could cause algae to bloom and lower the oxygen.",
      ],
    ],
    "C",
    "The harm is thermal pollution, because warm water holds less oxygen. The water must lose its heat first.",
    "Which type of pollution is this?",
  ),
]);
