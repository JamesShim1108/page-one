import { bank as build, question, stimulus, table } from "../../../kit.js";

const cities = stimulus(
  table(
    "Four cities (made up for practice)",
    ["City", "The land it stands on", "Its links to other places"],
    [
      ["A", "A dry hill with good water", "Two railways and a deep port"],
      ["B", "A dry hill with good water", "One road, 90 miles from the next town"],
      [
        "C",
        "A swamp that floods",
        "The mouth of a great river, with ships from all over the world",
      ],
      ["D", "A swamp that floods", "No port, and one dirt road"],
    ],
  ),
);

export const bank = build("6.1", [
  question(
    "site",
    2,
    "easy",
    "A city was built on an island in a river, where it was easy to defend. Which idea does this describe?",
    [
      ["Situation", "This concerns a place’s links to other places."],
      ["Site", null],
      ["Threshold", "This is the number of customers that a business needs."],
      ["Range", "This is how far people will travel for a good."],
    ],
    "A",
    "Site is the physical character of the place itself, such as its land, water, and climate.",
    "Does the clue describe the place itself or its links to other places?",
  ),
  question(
    "site",
    2,
    "easy",
    "Which of the following statements describes the situation of a city?",
    [
      ["It stands on a hill with a clear view", "This is its site."],
      ["It has deep, fresh water in its wells", "This is its site as well."],
      ["Its soil is rich and easy to dig", "This is a feature of the site."],
      ["It lies where two major railways cross", null],
    ],
    "C",
    "Situation is about where a place is compared with others, and how it is connected to them.",
    "Which one could change if a railway closed?",
  ),
  question(
    "drivers",
    1,
    "easy",
    "What does urbanization mean?",
    [
      ["The growth in the share of people who live in cities", null],
      ["The movement of people from cities to suburbs", "This is suburbanization."],
      ["The spread of one city’s culture to another", "This is diffusion."],
      [
        "The building of taller buildings in a city",
        "A city can do this without growing.",
      ],
    ],
    "B",
    "In 1900, about 1 person in 7 lived in a city. Today it is more than half.",
    "Think of a percent rather than of a building.",
  ),
  question(
    "drivers",
    1,
    "medium",
    "How did the streetcar change American cities around 1900?",
    [
      [
        "It brought factories back to the countryside",
        "Factories remained near railways and ports.",
      ],
      [
        "It made the center of the city lose its shops",
        "The lines all led to the center and helped its shops.",
      ],
      ["It let people live farther from their work", null],
      ["It ended the movement of farmers to the city", "Migration went on."],
    ],
    "A",
    "Suburbs grew along the lines like beads on a string.",
    "How far could people live from work if they had to walk?",
  ),
  question(
    "site",
    2,
    "medium",
    "Which city in the table has a poor site but an excellent situation?",
    [
      ["City A", "Both its site and its situation are good."],
      ["City B", "Its site is good, but it is far from trade routes."],
      ["City D", "Both are poor."],
      ["City C", null],
    ],
    "C",
    "It is built on a swamp, but it stands where a great river meets the sea. New Orleans is a real case.",
    "Identify a problem with the land and an advantage in the links.",
    cities,
  ),
  question(
    "drivers",
    2,
    "medium",
    "Which is a pull factor that draws people from the countryside to a city?",
    [
      ["Farm machines that replace workers", "This pushes people off the land."],
      ["The hope of a better job or school", null],
      ["The division of a small farm among six children", "This is also a push factor."],
      ["A drought that lasts for five years", "This pushes people off the land as well."],
    ],
    "D",
    "People are pushed by problems at home and pulled by hopes about the city.",
    "Is it something about the city or about the farm?",
  ),
  question(
    "site",
    5,
    "hard",
    "How could the situation of a city change although its site remains the same?",
    [
      ["Its hills could become lower over time", "This would be a change in its site."],
      ["Its climate could become warmer and drier", "This is part of its site."],
      ["A new canal could put it on a major trade route", null],
      [
        "Its river could flood more often than before",
        "This is part of its site as well.",
      ],
    ],
    "A",
    "Singapore gained when the Suez Canal opened in 1869, thousands of miles away.",
    "Situation is about links. What could create a new one?",
  ),
  question(
    "drivers",
    2,
    "hard",
    "How can a government policy speed up urbanization?",
    [
      ["By building factories and ports in one city", null],
      ["By charging a tax on every new factory in a city", "This would discourage it."],
      ["By limiting who may move to the city", "This would slow it down as well."],
      ["By sending young people to work on farms", "This would slow it down."],
    ],
    "C",
    "China established special economic zones in the 1980s. Shenzhen grew from a small town to a city of many millions.",
    "Which policy would bring jobs to a city?",
  ),
]);
