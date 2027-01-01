import { bank as build, question, stimulus, table } from "../../../kit.js";

const wheat = stimulus(
  table(
    "Wheat in one country (made up for practice)",
    ["Year", "Yield (tons/ha)", "Fertilizer (kg/ha)", "Water for irrigation (km³)"],
    [
      ["1960", "0.8", "5", "20"],
      ["1980", "1.7", "60", "55"],
      ["2000", "2.8", "130", "90"],
      ["2020", "3.0", "190", "120"],
    ],
  ),
);

export const bank = build("5.3", [
  question(
    "changes",
    1,
    "easy",
    "What was the primary goal of the Green Revolution?",
    [
      [
        "To protect wild land from farming",
        "Less land may have been cleared, but this was not the goal.",
      ],
      ["To increase food production", null],
      ["To replace farm machines with animals", "It moved in the other direction."],
      ["To end the use of pesticides", "Pesticide use grew."],
    ],
    "A",
    "New seeds, fertilizer, irrigation, machines, and pesticides were used together to grow more food.",
    "What problem did many countries face in the 1960s?",
  ),
  question(
    "changes",
    1,
    "easy",
    "Which group of practices belongs to the Green Revolution?",
    [
      [
        "Composting, no-till, and crop rotation",
        "These are methods of sustainable farming.",
      ],
      [
        "Terracing, windbreaks, and hand weeding",
        "These are older or soil-saving methods.",
      ],
      ["Hunting, gathering, and fishing", "These came before farming."],
      ["Irrigation, pesticides, and new crop varieties", null],
    ],
    "C",
    "The Green Revolution added machines, fertilizer, irrigation, pesticides, and new varieties.",
    "Identify practices that add inputs to a field.",
  ),
  question(
    "changes",
    1,
    "medium",
    "What is one environmental cost of mechanization?",
    [
      ["It increases the burning of fossil fuels.", null],
      [
        "It lowers the profit of large farms.",
        "It often raises their profit, and this is not an environmental effect.",
      ],
      [
        "It reduces the area that one person can farm.",
        "One person can farm far more land.",
      ],
      ["It returns nutrients to the soil.", "Machines do not do this."],
    ],
    "B",
    "Tractors, pumps, and harvesters run mostly on fuel from oil.",
    "What do tractors run on?",
  ),
  question(
    "changes",
    1,
    "medium",
    "Why can planting one high-yield variety over a whole region be risky?",
    [
      [
        "It uses less fertilizer than other varieties.",
        "High-yield varieties usually need more.",
      ],
      [
        "It cannot be harvested by machine.",
        "Uniform crops are easier to harvest by machine.",
      ],
      ["One disease could destroy much of the crop.", null],
      ["It grows only in forests.", "It is planted on farmland."],
    ],
    "A",
    "Plants that are genetically alike have the same weaknesses. In a varied crop, some plants would survive.",
    "What does genetic diversity protect against?",
  ),
  question(
    "yield",
    5,
    "medium",
    "Which of the following statements about the change from 2000 to 2020 is supported by the table?",
    [
      [
        "Yield rose as fast as it did from 1960 to 1980.",
        "It rose by 0.2 tons, compared with 0.9 in the earlier period.",
      ],
      ["Less water was used for irrigation.", "It rose from 90 to 120 km³."],
      ["Yield fell while fertilizer rose.", "Yield rose slightly, from 2.8 to 3.0."],
      ["Fertilizer rose a great deal, but yield rose only a little.", null],
    ],
    "A",
    "Fertilizer rose by 60 kg/ha, and yield rose by only 0.2 tons/ha. The extra fertilizer did little for the crop, and much of it may have washed away.",
    "Compare the change in each column between the last two rows.",
    wheat,
  ),
  question(
    "yield",
    6,
    "medium",
    "What was the percent increase in yield from 1960 to 2000?",
    [
      ["71%", "This divides the difference by the final value, 2.8."],
      ["250%", null],
      ["200%", "This may come from subtracting without dividing by 0.8."],
      ["350%", "2.8 is 350% of 0.8, but the increase is 100% less than that."],
    ],
    "C",
    "(2.8 − 0.8) ÷ 0.8 × 100 = 250%.",
    "How much did the yield change, compared with the yield in 1960?",
    wheat,
  ),
  question(
    "yield",
    6,
    "hard",
    "A country needs 6 million tons of rice. Its yield rises from 2 to 5 tons per hectare. How much less land does it need?",
    [
      ["1.2 million hectares", "This is the land that it needs after the change."],
      ["3.0 million hectares", "This is the land that it needed at first."],
      ["1.8 million hectares", null],
      ["3.6 million hectares", "Check the division. 6 ÷ 2 = 3.0 and 6 ÷ 5 = 1.2."],
    ],
    "B",
    "Before: 6 ÷ 2 = 3.0 million ha. After: 6 ÷ 5 = 1.2 million ha. 3.0 − 1.2 = 1.8.",
    "Find the area for each yield, and then subtract.",
  ),
  question(
    "both",
    3,
    "hard",
    "An author writes, “The Green Revolution proved that technology alone can end hunger.” Which fact would weaken this claim most?",
    [
      ["Many people were still hungry because they could not afford food.", null],
      [
        "Harvests of wheat grew quickly in India and Mexico after the 1960s.",
        "This supports the claim.",
      ],
      [
        "New varieties of wheat were shorter than old ones.",
        "This does not speak to hunger.",
      ],
      [
        "Tractors and pumps burn a great deal of fuel.",
        "This is an environmental cost rather than evidence about hunger.",
      ],
    ],
    "B",
    "Hunger depends on whether people can buy or grow food, and not only on how much exists. This challenges the word “alone.”",
    "The claim says “alone.” What else matters?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "both",
    7,
    "medium",
    "Which statement gives both a benefit and a cost of the Green Revolution?",
    [
      [
        "Farms used more pesticides, and runoff increased.",
        "Both parts of this statement are costs.",
      ],
      [
        "Farms returned to hand tools, and the soil recovered.",
        "The Green Revolution brought more machines, not fewer.",
      ],
      [
        "Harvests rose, and fewer people went hungry.",
        "Both parts of this statement are benefits.",
      ],
      ["Harvests rose, but farms needed more fertilizer, water, and fuel.", null],
    ],
    "C",
    "High-yield crops produced more food, but they depend on continued inputs.",
    "Check that one part is good and the other part is not.",
    { bookOnly: true },
  ),
]);
