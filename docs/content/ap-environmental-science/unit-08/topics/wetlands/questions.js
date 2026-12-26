import { bank as build, question, stimulus, table } from "../../../kit.js";

const coast = stimulus(
  table(
    "Two villages after the same storm (made up for practice)",
    [
      "Village",
      "Width of mangroves (m)",
      "Height of waves at the houses (m)",
      "Damage (dollars)",
    ],
    [
      ["Palma", "500", "0.4", "60,000"],
      ["Rocio", "20", "2.1", "1,900,000"],
    ],
  ),
);

export const bank = build("8.4", [
  question(
    "services",
    1,
    "easy",
    "What is a wetland?",
    [
      [
        "Land that is covered by ice for most of the year",
        "This describes a polar region.",
      ],
      ["Land where water covers the soil for part of the year or more", null],
      ["Land that is watered by pipes in the dry season", "This is irrigated land."],
      ["Land that receives no rain for years at a time", "This describes a desert."],
    ],
    "A",
    "Marshes, swamps, and bogs are wetlands.",
    "What is the soil like?",
  ),
  question(
    "services",
    1,
    "easy",
    "How do wetlands reduce floods?",
    [
      ["They pump water back into the clouds.", "They do not pump water."],
      ["They turn water into solid rock.", "This is not possible."],
      ["They speed up the flow of rivers.", "They slow it."],
      ["Their soil soaks up water.", null],
    ],
    "A",
    "The water is held and then let go slowly, so a river rises less after a storm.",
    "Think of a sponge.",
  ),
  question(
    "services",
    1,
    "medium",
    "How do wetlands purify water?",
    [
      ["Plants take up nutrients, and mud traps sediment.", null],
      ["They heat it until the pollutants boil away.", "Wetlands do not boil water."],
      [
        "They add chlorine, which kills all of the bacteria.",
        "This is done at a treatment plant.",
      ],
      [
        "They send the water back to its source for reuse.",
        "Water flows on through them.",
      ],
    ],
    "B",
    "The water moves slowly, so sediment settles and plants have time to use the nutrients.",
    "What do the plants and the mud do?",
  ),
  question(
    "threats",
    1,
    "medium",
    "Which human activity is a direct threat to mangroves?",
    [
      ["Building parks in cities far from the coast", "This is not near mangroves."],
      ["Recycling paper and glass bottles", "This reduces waste."],
      ["Clearing the coast for shrimp ponds", null],
      ["Putting solar panels on houses inland", "This does not affect the coast."],
    ],
    "A",
    "In many countries, mangroves have been cut to make room for ponds, hotels, and ports.",
    "Which activity needs land at the edge of warm seas?",
  ),
  question(
    "threats",
    1,
    "medium",
    "How can a dam harm a marsh that is far downstream?",
    [
      ["It makes the marsh colder than the reservoir.", "This is not the main effect."],
      [
        "It raises the level of the sea beside the marsh.",
        "One dam does not raise the sea.",
      ],
      ["It brings too many fish to the marsh at once.", "Dams block fish."],
      ["It holds back water and sediment.", null],
    ],
    "A",
    "A marsh needs new mud to stay above the rising water. Without it, the marsh sinks and washes away.",
    "What does a reservoir trap?",
  ),
  question(
    "services",
    5,
    "medium",
    "What do the data suggest?",
    [
      [
        "Mangroves make waves higher.",
        "The waves were lower where the mangroves were wider.",
      ],
      ["Wide mangroves protect houses from waves.", null],
      ["Damage does not depend on waves.", "Higher waves went with more damage."],
      ["The storm did not reach Palma.", "The title says that both had the same storm."],
    ],
    "A",
    "Palma, with 500 m of mangroves, had waves of 0.4 m. Rocio, with 20 m, had waves of 2.1 m.",
    "Compare the first two columns of numbers.",
    coast,
  ),
  question(
    "services",
    6,
    "medium",
    "Planting mangroves costs $1,100,000. If they cut the damage in Rocio to the level in Palma, how much would the village save after one such storm, less the cost?",
    [
      ["$1,840,000", "This is the damage avoided. Subtract the cost of planting."],
      ["$800,000", "This leaves out the damage that would remain."],
      ["$740,000", null],
      ["$2,940,000", "This adds the cost and should subtract it."],
    ],
    "B",
    "1,900,000 − 60,000 = 1,840,000 avoided. 1,840,000 − 1,100,000 = $740,000.",
    "Find the damage that is avoided first.",
    coast,
  ),
  question(
    "threats",
    7,
    "hard",
    "A company wants to fill a marsh and offers to plant a new one 80 km away. What is the best argument against the plan?",
    [
      ["The town would lose its flood protection.", null],
      ["Marshes cannot exist in two places.", "They can."],
      ["The company would earn less money.", "This is not an environmental argument."],
      ["A new marsh would have too many birds.", "This would be a benefit."],
    ],
    "C",
    "A marsh protects the places that are near it. One that is 80 km away cannot hold the water that floods this town.",
    "Which services work only where the marsh is?",
  ),
]);
