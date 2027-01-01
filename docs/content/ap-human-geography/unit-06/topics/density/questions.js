import { bank as build, question, stimulus, table } from "../../../kit.js";

const zones = stimulus(
  table(
    "Three zones of one city (made up for practice)",
    ["Zone", "Homes per acre", "Cars per household", "Distance from the center"],
    [
      ["1", "90", "0.4", "0.5 miles"],
      ["2", "18", "0.9", "3 miles"],
      ["3", "4", "2.1", "14 miles"],
    ],
  ),
);

export const bank = build("6.6", [
  question(
    "types",
    1,
    "easy",
    "Which type of housing has the highest density?",
    [
      ["Houses with large yards", "This is low density."],
      ["Apartment towers", null],
      ["Row houses", "This is medium density."],
      ["Farmhouses", "This is the lowest of all."],
    ],
    "A",
    "Density is the number of homes or people for each acre.",
    "In which one do the most people live on one acre?",
  ),
  question(
    "types",
    1,
    "easy",
    "Where is low-density housing usually found in a U.S. city?",
    [
      ["Beside the central train station", "Land there costs too much."],
      ["On the same block as the tallest offices", "Land there costs the most."],
      ["Only on the banks of rivers", "This is not a general rule."],
      ["In the suburbs, far from the center", null],
    ],
    "C",
    "Land is cheaper there, so each house can have a yard.",
    "Where can a family afford a large lot?",
  ),
  question(
    "change",
    1,
    "easy",
    "What is infilling?",
    [
      ["Building on empty city lots", null],
      ["Adding rooms on top of an old house", "This is an extension."],
      ["Covering farmland with new suburbs", "This is sprawl."],
      ["Pumping water out of a flooded area", "This is drainage."],
    ],
    "B",
    "A parking lot between two buildings might become a row of homes.",
    "What does it mean to fill in a gap?",
  ),
  question(
    "types",
    3,
    "medium",
    "Which zone in the table is probably a suburb of single-family houses?",
    [
      ["Zone 1", "It has 90 homes on each acre."],
      ["Zone 2", "It has 18 homes on each acre, like row houses."],
      ["Zone 3", null],
      ["All three zones", "They differ a great deal."],
    ],
    "A",
    "It has 4 homes per acre, and nearly every household has two cars.",
    "Identify low density and many cars.",
    zones,
  ),
  question(
    "change",
    2,
    "medium",
    "How did the elevator affect the density of cities?",
    [
      [
        "It made many people move from the city back to farms",
        "It let more people live in the city.",
      ],
      [
        "It made the lowest floors the most expensive",
        "The upper floors became more valuable.",
      ],
      ["It had no effect, because few buildings used it", "Nearly all tall ones do."],
      ["It let builders put many more floors on each lot", null],
    ],
    "C",
    "Together with steel frames, it made the skyscraper possible. Technology shapes what a city can look like.",
    "How many flights of stairs would you climb each day?",
  ),
  question(
    "culture",
    2,
    "medium",
    "What can the residential layout of a city reveal to a geographer about its culture?",
    [
      ["The exact income of each person there", "A layout cannot show this."],
      ["What people value, such as privacy", null],
      [
        "The language that is spoken indoors by families",
        "Signs may show it, but layouts do not.",
      ],
      ["Whether its people are happy or not", "This cannot be seen."],
    ],
    "D",
    "Walled courtyards, wide lawns, and shared stairways each say something about how people wish to live.",
    "What do people build when they can choose?",
  ),
  question(
    "change",
    2,
    "hard",
    "An old warehouse district loses its factories, stands empty for years, and then fills with apartments. What does this demonstrate?",
    [
      ["Land use in a city never changes", "It changed twice."],
      [
        "Zoning laws have no effect on cities",
        "The information provided does not show this.",
      ],
      ["Land use passes through cycles of development", null],
      [
        "The population of the entire city must be falling quickly",
        "New apartments suggest that it is not.",
      ],
    ],
    "A",
    "Neighborhoods grow, decline, and are used again in new ways.",
    "How many stages did the district go through?",
  ),
  question(
    "culture",
    5,
    "hard",
    "A city changes its rules so that a lot for one house may hold four. Which effect is most likely in the long run?",
    [
      ["More people will be able to live near the center", null],
      ["Every house will be torn down in one year", "Change is usually slow."],
      [
        "Fewer people will use the local bus",
        "Higher density usually means more riders.",
      ],
      ["The density of the neighborhood will fall", "It will rise."],
    ],
    "C",
    "More homes on the same land can also slow the rise in rents, though neighbors may worry about traffic and change.",
    "What happens when four families can live where one did?",
  ),
]);
