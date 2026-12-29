import { bank as build, question, stimulus, table } from "../../../kit.js";

const nations = stimulus(
  table(
    "Footprints of three countries (made up for practice)",
    [
      "Country",
      "Population (millions)",
      "Footprint (ha per person)",
      "Biocapacity (ha per person)",
    ],
    [
      ["Arda", "300", "8.0", "3.5"],
      ["Belun", "1,200", "1.5", "0.9"],
      ["Cavo", "20", "5.0", "14.0"],
    ],
  ),
);

export const bank = build("5.11", [
  question(
    "measure",
    1,
    "easy",
    "What does an ecological footprint measure?",
    [
      [
        "The size of the shoes that a person buys",
        "“Footprint” is a comparison and is not about shoes.",
      ],
      ["The area needed to supply resources and take in waste", null],
      ["The number of species that live in a country", "This is species richness."],
      ["The height of a country above the sea", "This is elevation."],
    ],
    "C",
    "It combines land and water for food, wood, buildings, and the absorption of waste.",
    "What do people take from the land, and what do they give back?",
  ),
  question(
    "measure",
    1,
    "easy",
    "In what unit is an ecological footprint usually given?",
    [
      ["Tons of carbon dioxide", "This is the unit of a carbon footprint."],
      ["People per square kilometer", "This measures population density."],
      ["Degrees Celsius", "This measures temperature."],
      ["Global hectares", null],
    ],
    "A",
    "A footprint is an area, so it is measured in hectares.",
    "It is an area.",
  ),
  question(
    "measure",
    1,
    "medium",
    "How does a carbon footprint differ from an ecological footprint?",
    [
      ["A carbon footprint counts only greenhouse gas emissions.", null],
      [
        "A carbon footprint is always larger.",
        "They have different units, so they cannot be compared this way.",
      ],
      [
        "They are two names for the same thing.",
        "One is measured in tons, and the other in hectares.",
      ],
      [
        "A carbon footprint counts forests, farms, and fisheries.",
        "An ecological footprint does this.",
      ],
    ],
    "D",
    "An ecological footprint is broader. It includes land for food, wood, and buildings as well as for absorbing carbon.",
    "Which one is only about gases?",
  ),
  question(
    "compare",
    1,
    "medium",
    "Which change would reduce a person’s ecological footprint the most?",
    [
      ["Flying for a vacation and not taking a train", "Flying burns much more fuel."],
      [
        "Moving from an apartment to a large house",
        "A large house uses more land and energy.",
      ],
      ["Giving up a car and taking the bus", null],
      ["Eating beef and not beans", "Beef needs far more land."],
    ],
    "D",
    "A bus carries many people on the fuel that a few cars would use, and it needs less road.",
    "Look for the choice that uses less energy and land.",
  ),
  question(
    "compare",
    6,
    "medium",
    "What is the total footprint of Belun?",
    [
      ["800 million ha", "This is 1,200 ÷ 1.5. Multiply instead."],
      ["1,080 million ha", "This is the total biocapacity, 1,200 × 0.9."],
      ["2,400 million ha", "This is the total for Arda, 300 × 8.0."],
      ["1,800 million ha", null],
    ],
    "B",
    "1,200 million people × 1.5 ha = 1,800 million ha.",
    "Multiply the population by the footprint for each person.",
    nations,
  ),
  question(
    "compare",
    5,
    "medium",
    "Which country uses less than its own land and sea can supply?",
    [
      ["Arda", "Its footprint of 8.0 is larger than its biocapacity of 3.5."],
      ["Cavo", null],
      ["Belun", "Its footprint of 1.5 is larger than its biocapacity of 0.9."],
      ["None of the three", "One of them has a biocapacity larger than its footprint."],
    ],
    "A",
    "Cavo’s footprint is 5.0 ha per person, and its biocapacity is 14.0.",
    "Look for a row where the last number is the larger one.",
    nations,
  ),
  question(
    "compare",
    6,
    "medium",
    "A family’s way of life has a footprint of 7.5 ha per person. Earth has about 1.5 ha of biocapacity per person. How many Earths would be needed if everyone lived this way?",
    [
      ["6", "This is 7.5 − 1.5. Divide and do not subtract."],
      ["0.2", "This is 1.5 ÷ 7.5. Turn the division around."],
      ["5", null],
      ["11.25", "This is 7.5 × 1.5."],
    ],
    "A",
    "7.5 ÷ 1.5 = 5 Earths.",
    "Divide the footprint by the biocapacity.",
  ),
  question(
    "compare",
    5,
    "hard",
    "A report says, “Belun harms the planet most, because it has the most people.” Which use of the data challenges this claim best?",
    [
      ["Arda’s total footprint is larger, though it has a quarter of the people.", null],
      ["Belun has a larger population than Cavo.", "This agrees with the report."],
      ["Cavo has the largest biocapacity per person.", "This does not compare harm."],
      [
        "Belun’s footprint is larger than its biocapacity.",
        "This supports the idea that Belun uses too much.",
      ],
    ],
    "C",
    "Arda: 300 × 8.0 = 2,400 million ha. Belun: 1,200 × 1.5 = 1,800 million ha. Population alone does not decide the total.",
    "Find the total for Arda and for Belun.",
    nations,
  ),
]);
