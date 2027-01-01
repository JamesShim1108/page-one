import { bank as build, question, stimulus, table } from "../../../kit.js";

const layers = stimulus(
  table(
    "Four neighborhoods in one city (made up for practice)",
    ["Neighborhood", "People", "Grocery stores", "Homes without a car (%)"],
    [
      ["Elm", "12,000", "4", "10"],
      ["Bay", "11,000", "0", "48"],
      ["Hill", "9,000", "3", "8"],
      ["Mill", "10,500", "1", "35"],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "two-kinds",
    3,
    "easy",
    "Which is an example of qualitative data?",
    [
      ["The number of farms and ranches found in each county", "This is a count."],
      ["The average age of a town’s residents", "This is a number."],
      ["The distance from a village to a road", "This is a measurement."],
      ["Residents’ stories about how their town has changed", null],
    ],
    "B",
    "Stories are descriptions rather than numbers.",
    "Ask if you could put it on a number line.",
  ),
  question(
    "technology",
    3,
    "easy",
    "Which technology combines layers of data, such as roads, homes, and flood zones, on one map?",
    [
      ["GIS", null],
      ["GPS", "This finds an exact location."],
      ["Remote sensing", "This collects images from a distance."],
      ["A census", "This counts people."],
    ],
    "B",
    "A geographic information system stores and layers data so that they can be analyzed together.",
    "Layers are the clue.",
  ),
  question(
    "in-the-field",
    3,
    "easy",
    "A geographer walks through a market, counts the stalls, and talks with sellers. What is this called?",
    [
      ["Remote sensing", "She is in the place rather than looking from far away."],
      ["Fieldwork", null],
      ["Map projection", "This is a way to draw the globe on a flat map."],
      ["A cartogram", "This is a type of map."],
    ],
    "A",
    "Fieldwork is collecting data in the place itself.",
    "Determine where the geographer is standing.",
  ),
  question(
    "technology",
    3,
    "medium",
    "Which neighborhood should a city study first if it wants to help people who cannot easily buy food?",
    [
      [
        "Elm, because it has the most people",
        "It has four stores, and few homes lack a car.",
      ],
      [
        "Hill, because it has the fewest people",
        "It has three stores, and few homes lack a car.",
      ],
      ["Bay, because it has no store and many homes without a car", null],
      [
        "Mill, because it has the fewest stores for each person",
        "Bay has no stores at all.",
      ],
    ],
    "D",
    "Two layers matter here: stores, and ways to reach them.",
    "Combine the columns, as a GIS would.",
    layers,
  ),
  question(
    "technology",
    3,
    "medium",
    "Scientists compare satellite images from 1990 and 2020 to see how much forest was cut. Which method are they using?",
    [
      [
        "Satellite navigation",
        "This finds a location and does not collect images of the land.",
      ],
      ["Fieldwork", "They are not in the forest."],
      ["A census", "This counts people."],
      ["Remote sensing", null],
    ],
    "A",
    "Remote sensing collects information about Earth from a distance.",
    "GPS also uses satellites, but it answers “Where am I?”",
  ),
  question(
    "in-the-field",
    3,
    "medium",
    "Why might a census count too few people in some places?",
    [
      ["Some people, such as those without a fixed home, are difficult to reach.", null],
      [
        "A census uses only satellite images.",
        "A census asks people or households directly.",
      ],
      [
        "A census counts only the people who own land or a home there.",
        "It tries to count everyone.",
      ],
      [
        "Numbers are always less accurate than interviews.",
        "Neither type of data is always better.",
      ],
    ],
    "B",
    "People who move often, or who fear the government, may be missed.",
    "Determine who would be hard to find or unlikely to answer.",
  ),
  question(
    "two-kinds",
    3,
    "hard",
    "A city’s data show that few people use a new park. Which next step would best explain why?",
    [
      [
        "Count the visitors again for a longer time",
        "This gives a better number but not a reason.",
      ],
      [
        "Make a map that shows the exact location of the park",
        "The city already knows where it is.",
      ],
      ["Interview people who live nearby about the park", null],
      [
        "Compare the size of the park with that of other parks",
        "Size may matter, but this does not indicate what people think.",
      ],
    ],
    "A",
    "Qualitative data can show reasons, such as fear of crime or a road that is difficult to cross.",
    "The question is “why,” so choose data that can answer it.",
  ),
  question(
    "in-the-field",
    4,
    "hard",
    "A geographer studies a city street with signs in three languages, a closed factory, and new apartments. What can be learned from this landscape alone?",
    [
      [
        "The exact year in which the factory closed",
        "The street shows that it closed rather than when.",
      ],
      [
        "Several groups live or shop there, and the area’s economy has probably changed",
        null,
      ],
      ["The number of people who speak each language", "Signs do not count speakers."],
      ["The reasons that each family moved to the area", "You would have to ask them."],
    ],
    "A",
    "Signs are evidence of cultural groups, and the factory and apartments are evidence of economic change.",
    "Choose the claim that the visible evidence supports, and no more.",
  ),
]);
