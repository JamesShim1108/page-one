import { bank as build, question, stimulus, table } from "../../../kit.js";

const yields = stimulus(
  table(
    "Wheat harvest in three countries, in bushels per acre (made up for practice)",
    ["Country", "1965", "1980", "1995"],
    [
      ["L", "12", "26", "41"],
      ["M", "14", "20", "27"],
      ["N", "11", "12", "13"],
    ],
  ),
);

export const bank = build("5.5", [
  question(
    "package",
    1,
    "easy",
    "What were the main parts of the Green Revolution?",
    [
      [
        "Crop rotation, enclosure, and the seed drill",
        "These belong to the Second Agricultural Revolution.",
      ],
      ["High-yield seeds, chemicals, and machines", null],
      [
        "Organic farming, local markets, and compost",
        "“Green” here does not mean good for the environment.",
      ],
      ["Domestication, irrigation, and the plow", "These are much older."],
    ],
    "A",
    "New kinds of wheat and rice gave much larger harvests, but only with fertilizer, pesticides, and water.",
    "The new seeds needed help. What kind?",
  ),
  question(
    "package",
    2,
    "easy",
    "Where did the Green Revolution have its greatest effect in the 1960s and 1970s?",
    [
      ["Canada and Australia", "They already had large commercial farms."],
      ["Northern Europe", "Its farms had changed much earlier."],
      ["Africa south of the Sahara", "It was reached much less."],
      ["Mexico and South Asia", null],
    ],
    "C",
    "Norman Borlaug developed new wheat in Mexico, and India and Pakistan soon planted it.",
    "Which places feared famine and grew wheat or rice?",
  ),
  question(
    "gains",
    2,
    "easy",
    "Which was a benefit of the Green Revolution?",
    [
      ["The same land produced far more grain", null],
      ["Farmers no longer had to buy seeds", "They often had to buy new seeds."],
      [
        "Poor farmers gained the most from it",
        "Those with money and land usually gained more.",
      ],
      ["Less water was used on the farms each year", "More water was used."],
    ],
    "B",
    "India went from importing wheat to growing enough of its own.",
    "What do high-yield seeds do?",
  ),
  question(
    "costs",
    2,
    "medium",
    "How can heavy irrigation harm the soil in a dry region?",
    [
      ["The water washes all of the salt out of it", "Poor drainage lets salt build up."],
      [
        "The water makes the soil too cold for seeds",
        "Temperature is not the main problem.",
      ],
      ["The water evaporates and leaves salt behind", null],
      ["The water adds too much nitrogen to it", "Nitrogen comes from fertilizer."],
    ],
    "A",
    "This is salinization. In time, the salt can make land useless for crops.",
    "What is left in a pot after all of the salt water has boiled away?",
  ),
  question(
    "costs",
    2,
    "medium",
    "Why did many small farmers gain less from the Green Revolution than large farmers did?",
    [
      [
        "The new seeds grew only on very large fields",
        "Seeds do not depend on the size of the field.",
      ],
      [
        "They were not allowed to buy fertilizer",
        "They could buy it if they had the money.",
      ],
      ["They preferred to import their food", "Most of them ate what they grew."],
      ["They could not afford the seeds and chemicals", null],
    ],
    "C",
    "Some borrowed money, and one bad harvest could cost them their land.",
    "What did a farmer have to buy every year?",
  ),
  question(
    "gains",
    3,
    "medium",
    "What does the table show about the harvest per acre in the three countries?",
    [
      ["It fell in Country L after 1965", "It rose from 12 to 41 there."],
      ["It more than tripled in Country L", null],
      ["It was highest in Country N in 1995", "It was lowest there."],
      ["It rose by the same amount in all three", "Country N changed very little."],
    ],
    "D",
    "It rose from 12 to 41 bushels per acre, which is 3.4 times as much.",
    "Divide the last number in each row by the first.",
    yields,
  ),
  question(
    "costs",
    5,
    "hard",
    "Why did the Green Revolution have less success in much of Africa than in Asia?",
    [
      ["Africans did not want larger harvests", "Many farmers wanted them."],
      ["It has no land that is suitable for farming", "It has a great deal."],
      ["Its main crops, soils, and water supply were different", null],
      ["Its governments made the new seeds illegal", "This was not the general reason."],
    ],
    "A",
    "The new seeds were for wheat and rice. Many Africans grow sorghum, millet, or cassava, with little irrigation, and roads to bring in fertilizer were poor.",
    "Which crops were the new seeds for?",
  ),
  question(
    "gains",
    2,
    "hard",
    "A student writes, “The Green Revolution ended world hunger.” What is the best correction?",
    [
      ["Food supply grew, but many still cannot afford it", null],
      ["It was mainly about protecting wild plants", "It was about growing more grain."],
      [
        "It took place before 1900, when very few people were hungry",
        "It took place in the middle of the 1900s.",
      ],
      ["It lowered the world’s supply of food", "It raised it greatly."],
    ],
    "C",
    "Hunger today comes mostly from poverty, war, and poor distribution, and not from a world shortage of food.",
    "Can people go hungry in a country that has enough food?",
  ),
]);
