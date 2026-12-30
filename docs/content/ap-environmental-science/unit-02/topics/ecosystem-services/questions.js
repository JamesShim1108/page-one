import { bank as build, question, stimulus, table } from "../../../kit.js";

const orchard = stimulus(
  table(
    "An orchard before and after nearby wild habitat was cleared (invented data for practice)",
    ["Measure", "Before", "After"],
    [
      ["Wild bee visits per 100 flowers", "40", "10"],
      ["Apple harvest (tons)", "200", "150"],
      ["Cost of rented hives ($)", "0", "12,000"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "four-categories",
    1,
    "easy",
    "Which is a provisioning service?",
    [
      ["Timber harvested from a forest", null],
      ["Flood control by a wetland", "This is a regulating service."],
      ["Camping in a national park", "This is a cultural service."],
      ["Formation of soil from rock and leaves", "This is a supporting service."],
    ],
    "D",
    "Provisioning services are products that people take from an ecosystem, such as timber.",
    "Determine whether you could carry it away and use it.",
  ),
  question(
    "four-categories",
    1,
    "easy",
    "Wetland plants and soils remove pollutants from water. Which type of service is this?",
    [
      [
        "Provisioning",
        "The water that people drink is a product, but the cleaning is a process.",
      ],
      ["Cultural", "The benefit is not an experience."],
      ["Regulating", null],
      [
        "Supporting",
        "Supporting services, such as nutrient cycling, make the other services possible.",
      ],
    ],
    "A",
    "Water purification keeps water quality steady, so it is a regulating service.",
    "Purifying is something that the ecosystem does. Fresh water is something that it gives.",
  ),
  question(
    "four-categories",
    1,
    "medium",
    "Nutrient cycling is called a supporting service. Why?",
    [
      [
        "People pay to visit places where it occurs",
        "This would describe a cultural service.",
      ],
      ["The other services depend on it", null],
      [
        "It produces goods that can be sold directly",
        "This would describe a provisioning service.",
      ],
      [
        "It occurs only where people manage the land",
        "Nutrient cycling occurs in all ecosystems.",
      ],
    ],
    "C",
    "Without nutrients there would be no crops or timber, and no wetland plants to filter water.",
    "Supporting services lie underneath the rest. People rarely use them directly.",
  ),
  question(
    "disruptions",
    5,
    "medium",
    "Based on the table, by what percent did the apple harvest fall after the habitat was cleared?",
    [
      ["50%", "The harvest fell by 50 tons, which is not the same as 50%."],
      ["33%", "This divides 50 by the new harvest, 150."],
      ["75%", "This is the share of the harvest that was left."],
      ["25%", null],
    ],
    "A",
    "(200 − 150)/200 = 0.25, or 25%.",
    "Divide the change by the starting value.",
    orchard,
  ),
  question(
    "disruptions",
    5,
    "medium",
    "Which of the following claims is best supported by the table?",
    [
      ["Clearing the habitat cost the owner both apples and money.", null],
      [
        "Rented hives fully replaced the work of the wild bees.",
        "The harvest was still 50 tons smaller after hives were rented.",
      ],
      [
        "Wild bees had no effect on the apple harvest.",
        "Bee visits and the harvest fell together.",
      ],
      [
        "The orchard produced no apples after the habitat was cleared.",
        "It produced 150 tons.",
      ],
    ],
    "B",
    "The harvest fell by 50 tons, and the owner spent $12,000 on hives that had not been needed before.",
    "The hives helped to some degree, but the harvest shows that they did not make up the entire loss.",
    orchard,
  ),
  question(
    "disruptions",
    7,
    "medium",
    "A coastal town loses homes to storm surges after its mangroves are cut. Which solution restores the lost service most directly?",
    [
      ["Paying fishers for a smaller catch", "This deals with a different loss."],
      ["Building more hotels near the beach", "This would put more buildings at risk."],
      ["Replanting mangroves along the shore", null],
      [
        "Teaching visitors about mangroves in a museum",
        "This is a cultural benefit and does not slow waves.",
      ],
    ],
    "D",
    "Mangrove roots and trunks weaken waves, so replanting them brings back the regulating service.",
    "Match the solution to the service that was lost: protection from storms.",
  ),
  question(
    "disruptions",
    1,
    "hard",
    "Which answer gives an ecological consequence and an economic consequence of filling a wetland?",
    [
      [
        "Birds lose nesting sites, and frogs lose breeding pools.",
        "Both of these are ecological.",
      ],
      [
        "The town pays for flood damage, and property values fall.",
        "Both of these are economic.",
      ],
      [
        "Fish lose nursery habitat, and algae grow faster in the bay.",
        "Both of these are ecological.",
      ],
      ["Birds lose nesting sites, and the town pays for flood damage.", null],
    ],
    "A",
    "Losing nesting sites affects organisms, and paying for damage is a cost in money.",
    "Read each half separately. One must be about living things, and the other must be about money.",
  ),
  question(
    "disruptions",
    3,
    "hard",
    "A mayor writes, “The forest upstream produces nothing that we can sell, so clearing it will cost the city nothing.” What is the main flaw in this argument?",
    [
      [
        "It assumes that all forests contain valuable timber",
        "The mayor says the opposite.",
      ],
      ["It ignores regulating services, such as filtering the city’s water", null],
      [
        "It overestimates the cultural value of the forest",
        "The mayor does not mention cultural value.",
      ],
      [
        "It confuses primary succession with secondary succession",
        "The argument concerns costs rather than regrowth.",
      ],
    ],
    "D",
    "Only provisioning services are sold directly. If the forest stops filtering water, the city will have to pay for treatment.",
    "“Produces nothing that we can sell” considers one type of service and omits the rest.",
  ),
]);
