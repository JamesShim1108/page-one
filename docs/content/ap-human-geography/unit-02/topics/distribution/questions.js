import { bank as build, question, stimulus, table } from "../../../kit.js";

const lands = stimulus(
  table(
    "Three countries (made up for practice)",
    ["Country", "People", "Land (sq mi)", "Arable land (sq mi)", "Farmers"],
    [
      ["Ardo", "20 million", "200,000", "100,000", "1 million"],
      ["Belu", "20 million", "200,000", "10,000", "4 million"],
      ["Cato", "5 million", "20,000", "10,000", "200,000"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "three-densities",
    1,
    "easy",
    "What does physiological density measure?",
    [
      ["All people for each unit of land of any kind", "This is arithmetic density."],
      [
        "Farmers for each unit of land that can be farmed",
        "This is agricultural density.",
      ],
      ["All people for each unit of arable land", null],
      [
        "Doctors for each unit of land where people live",
        "Physiological density is unrelated to doctors.",
      ],
    ],
    "B",
    "It shows how many people each piece of farmland has to support.",
    "Check both parts: who is counted, and over which land.",
  ),
  question(
    "why-there",
    1,
    "easy",
    "Which is a human factor that affects where people live?",
    [
      ["A long and very dry summer season", "Climate is physical."],
      ["A steep mountain slope near the coast", "Landforms are physical."],
      ["A wide river with fresh water and fish", "Water is physical."],
      ["A new factory that is hiring", null],
    ],
    "C",
    "Jobs are created by people.",
    "Ask if it would be there without people.",
  ),
  question(
    "why-there",
    2,
    "easy",
    "Why do so few people live in the interior of Greenland?",
    [
      ["It is covered with ice.", null],
      ["Its government does not allow visitors.", "It does, and tourists go there."],
      ["It has too many large cities.", "It has none."],
      ["It is too close to the equator.", "It is close to the North Pole."],
    ],
    "B",
    "Ice and cold make it almost impossible to farm or build there.",
    "Consider the physical factors first.",
  ),
  question(
    "three-densities",
    3,
    "medium",
    "What is the arithmetic density of Belu, in people per square mile?",
    [
      ["2,000", "This divides by the arable land."],
      ["100", null],
      ["400", "This divides the farmers by the arable land."],
      ["20", "This divides the farmers by all of the land."],
    ],
    "A",
    "20,000,000 ÷ 200,000 = 100.",
    "Arithmetic density uses all of the people and all of the land.",
    lands,
  ),
  question(
    "read-density",
    3,
    "medium",
    "Which country has the most pressure on its farmland?",
    [
      [
        "Ardo, because it has the most arable land",
        "More farmland means less pressure. Its physiological density is 200.",
      ],
      [
        "Cato, because it has the smallest total area",
        "Its physiological density is 500.",
      ],
      ["Belu, because it has 2,000 people for each square mile of arable land", null],
      [
        "Ardo and Belu equally, because they have the same number of people and the same area",
        "Their arithmetic densities match, but their farmland does not.",
      ],
    ],
    "D",
    "20,000,000 ÷ 10,000 = 2,000, which is the highest physiological density of the three.",
    "Pressure on farmland is measured by physiological density.",
    lands,
  ),
  question(
    "read-density",
    3,
    "medium",
    "Which country’s farms probably use the most hand labor?",
    [
      [
        "Ardo, with 10 farmers for each square mile of arable land",
        "This is the lowest of the three.",
      ],
      ["Cato, with 20 farmers for each square mile of arable land", "This is still low."],
      [
        "The table gives no clue about how the farms are worked",
        "Agricultural density is a strong clue.",
      ],
      ["Belu, with 400 farmers for each square mile of arable land", null],
    ],
    "B",
    "Many farmers on little land suggests work that is done by hand rather than by machines.",
    "Divide the farmers by the arable land.",
    lands,
  ),
  question(
    "why-there",
    5,
    "hard",
    "Climate explains much of the world’s population pattern. Why does it explain little about where people live within one city?",
    [
      [
        "The climate is nearly the same across a city, so other factors matter more.",
        null,
      ],
      [
        "City residents never think about the weather when they choose a home to rent.",
        "Some may, but the primary reason is that the weather hardly varies.",
      ],
      [
        "Climate has an effect only on people who work as farmers in the countryside.",
        "It affects everyone, but at a larger scale.",
      ],
      [
        "Cities are always built in places where the climate is mild through the year.",
        "Many cities have harsh climates.",
      ],
    ],
    "B",
    "A factor can explain a pattern only if it varies from place to place.",
    "Determine what differs from one neighborhood to the next.",
  ),
  question(
    "read-density",
    1,
    "hard",
    "Egypt’s arithmetic density is far lower than its physiological density. What does this demonstrate?",
    [
      [
        "Egypt has more farmers than people who live in its cities.",
        "Neither density indicates this.",
      ],
      ["Only a small part of Egypt’s land can be farmed.", null],
      ["Egypt’s population is falling.", "Density at one moment does not show change."],
      [
        "Most Egyptians live spread out over the desert.",
        "They live close together along the Nile.",
      ],
    ],
    "D",
    "The people are the same in both, so the gap comes from the land: most of it is desert.",
    "Compare the bottom numbers of the two formulas.",
  ),
]);
