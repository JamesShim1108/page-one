import { bank as build, question, stimulus, table } from "../../../kit.js";

const water = stimulus(
  table(
    "Homes with clean piped water in one country (made up for practice)",
    ["Place", "Percent of homes"],
    [
      ["Whole country", "81"],
      ["Coastal province", "95"],
      ["Highland province", "58"],
      ["Highland province: capital city", "90"],
      ["Highland province: rural districts", "44"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "four-scales",
    5,
    "easy",
    "A world map gives each country one color for its literacy rate. What is the scale of analysis?",
    [
      ["Global", "The map shows the world, but each value describes a country."],
      ["National", null],
      ["Regional", "The values are not for groups of countries."],
      ["Local", "The values are not for cities or counties."],
    ],
    "A",
    "Each piece of data stands for one country.",
    "Consider the units with colors rather than at how much the map covers.",
  ),
  question(
    "four-scales",
    5,
    "easy",
    "Which topic is studied at the local scale?",
    [
      ["Trade between all of Asia and all of Europe", "This is between world regions."],
      ["Migration into Canada", "This is national."],
      ["The average income of the world", "This is global."],
      ["Traffic in one neighborhood of Atlanta", null],
    ],
    "B",
    "A neighborhood is a local area.",
    "Local means a city, a county, or something smaller.",
  ),
  question(
    "what-changes",
    5,
    "easy",
    "What is most likely to be hidden when only a national average is given?",
    [
      ["Differences among places inside the country", null],
      ["The name of the country", "This is known."],
      ["The total population of the entire country", "This is unrelated to the average."],
      ["The unit in which the national data were measured", "This can still be given."],
    ],
    "C",
    "An average turns many different values into one.",
    "Consider what is lost when numbers are averaged.",
  ),
  question(
    "what-changes",
    3,
    "medium",
    "Which of the following statements do the data best support?",
    [
      ["Every home in the highland province lacks clean water.", "58 percent have it."],
      [
        "The coastal province and the highland province have about the same access.",
        "The numbers are 95 and 58.",
      ],
      [
        "The figure for the entire country hides low access in rural highland districts.",
        null,
      ],
      [
        "Access is lowest in the highland capital.",
        "It is 90 percent there and 44 percent in the rural districts.",
      ],
    ],
    "A",
    "The country is at 81 percent, but the rural highland districts are at 44.",
    "Compare the largest scale with the smallest one.",
    water,
  ),
  question(
    "what-changes",
    5,
    "medium",
    "A government has money for new wells. Why would data at the scale of districts be more useful than data for whole provinces?",
    [
      [
        "District data are always newer than data for provinces.",
        "The scale does not indicate the age of the data.",
      ],
      ["District data show which places inside a province need water the most.", null],
      [
        "Province data cannot be put on a map, because provinces are too large.",
        "They can.",
      ],
      [
        "Province data are qualitative and cannot be compared.",
        "They are percents, so they are quantitative.",
      ],
    ],
    "A",
    "The highland province includes a city with 90 percent and districts with 44 percent.",
    "Determine what a province average would tell you about where to dig.",
    water,
  ),
  question(
    "four-scales",
    5,
    "medium",
    "Which of the following statements correctly describes the difference between map scale and scale of analysis?",
    [
      [
        "Map scale compares distances, and scale of analysis is the level of the data.",
        null,
      ],
      [
        "Map scale is the level of the data, and scale of analysis compares distances.",
        "This reverses the two.",
      ],
      [
        "Map scale is used for world maps, and scale of analysis is used for city maps.",
        "Both apply to any map.",
      ],
      [
        "There is no difference, since both terms describe the size of a map.",
        "They describe two separate things.",
      ],
    ],
    "B",
    "A world map with a very small map scale can still show data for each county.",
    "One is about inches and miles. The other is about counties and countries.",
  ),
  question(
    "explain-across",
    5,
    "hard",
    "A country’s population is growing, but most of its rural counties are shrinking. Which explanation fits both facts?",
    [
      [
        "The national data must be incorrect, since the two facts conflict.",
        "Both can be true at the same time.",
      ],
      [
        "Rural counties have the highest birth rates of any places in the country.",
        "This would work against their shrinking.",
      ],
      [
        "The country is losing more people than it gains.",
        "Then the country would not be growing.",
      ],
      ["Growth is concentrated in cities, which draw people from the countryside.", null],
    ],
    "C",
    "Cities gain more than the countryside loses, so the total still increases.",
    "Identify a process that makes one place grow and another shrink.",
  ),
  question(
    "explain-across",
    5,
    "hard",
    "Which response best explains how a global process affects a local place?",
    [
      [
        "The world has many large companies that sell goods in many countries.",
        "This names a global fact and no local effect.",
      ],
      [
        "A town in Ohio has fewer jobs than it did in 1980.",
        "This is a local fact with no global cause.",
      ],
      [
        "Companies moved factories to countries with lower wages, so a mill in one town closed.",
        null,
      ],
      [
        "Globalization is important to every country, every town, and every person in the world.",
        "This is too general to explain anything.",
      ],
    ],
    "A",
    "It names a global process, a local result, and the link between them.",
    "Check for two scales and the word that joins them.",
  ),
]);
