import { bank as build, question, stimulus, table } from "../../../kit.js";

const visits = stimulus(
  table(
    "Visits to a town library in one month (made up for practice)",
    ["Distance from the library", "Visits per 100 residents"],
    [
      ["Less than 1 mile", "46"],
      ["1 to 3 miles", "27"],
      ["3 to 5 miles", "12"],
      ["More than 5 miles", "4"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "where",
    1,
    "easy",
    "Which is an absolute location?",
    [
      ["Near the center of the city", "This compares it with something else."],
      ["Two hours from the coast", "This uses travel time from another place."],
      ["Across the river from the school", "This names a neighbor."],
      ["40° N, 74° W", null],
    ],
    "C",
    "Coordinates give an exact position that does not depend on other places.",
    "If it needs another place to make sense, it is relative.",
  ),
  question(
    "flows",
    3,
    "easy",
    "Which concept does the table show?",
    [
      ["Distance decay", null],
      ["Time-space compression", "Nothing here became faster or closer over time."],
      ["Sense of place", "The table shows numbers of visits rather than feelings."],
      ["Absolute location", "No exact position is given."],
    ],
    "B",
    "Visits fall as the distance from the library grows.",
    "Read down the second column, and compare it with the first.",
    visits,
  ),
  question(
    "space-and-place",
    1,
    "easy",
    "What transforms a space into a place?",
    [
      ["Being measured in miles", "Space can be measured as well."],
      ["Being shown on a map", "Maps show both."],
      ["Having meaning for people", null],
      ["Being far from a city", "Distance is unrelated to it."],
    ],
    "B",
    "A place is a location that people give meaning to.",
    "Consider the difference between a house and a home.",
  ),
  question(
    "where",
    1,
    "medium",
    "A small town grows quickly after a new highway links it to two large cities. What changed?",
    [
      ["Its absolute location", "The town did not move."],
      ["Its relative location, or situation", null],
      ["Its site", "The land itself is the same."],
      ["Its latitude", "This is part of absolute location."],
    ],
    "C",
    "Its links to other places changed, though the town remained where it was.",
    "Site is about the land. Situation is about the connections.",
  ),
  question(
    "flows",
    1,
    "medium",
    "Which of the following statements about time-space compression is correct?",
    [
      ["It reduces the number of miles between places.", "Miles remain the same."],
      [
        "It makes places less likely to affect one another.",
        "It makes them more likely to.",
      ],
      [
        "It occurs only when people travel by air.",
        "Phones and the internet cause it as well.",
      ],
      ["It reduces the time that it takes to connect places.", null],
    ],
    "A",
    "Places seem closer because goods, people, and messages move faster.",
    "Absolute distance and relative distance are different things.",
  ),
  question(
    "flows",
    2,
    "medium",
    "A new train cuts the trip between two cities from 5 hours to 90 minutes. What is the most likely effect?",
    [
      ["More people and goods will move between the cities.", null],
      ["The cities will move closer in miles.", "Only the travel time has changed."],
      [
        "Distance decay between the cities will become stronger.",
        "It will become weaker.",
      ],
      [
        "The two cities will no longer need each other.",
        "Faster links usually bring more exchange.",
      ],
    ],
    "C",
    "When the time and cost of a trip fall, flows usually grow.",
    "Consider what people do when a trip becomes easier.",
  ),
  question(
    "where",
    1,
    "hard",
    "Which description is about the site of a city and not its situation?",
    [
      ["It lies halfway between two major ports.", "This compares it with other places."],
      [
        "It is a day’s drive from most of the country’s people.",
        "This concerns access to other places.",
      ],
      ["It stands on a hill with a natural spring.", null],
      [
        "It is on the border between two trading nations.",
        "This concerns its position between others.",
      ],
    ],
    "D",
    "The hill and the spring are physical features of the place itself.",
    "Site answers “What is the land like?”",
  ),
  question(
    "flows",
    1,
    "hard",
    "A singer in Seoul releases a song, and within an hour it is popular in Lima, more than 10,000 miles away. How does this affect the idea of distance decay?",
    [
      [
        "It proves that distance decay does not exist.",
        "Many other interactions still fall with distance.",
      ],
      ["It shows that technology can weaken distance decay for ideas.", null],
      [
        "It shows that distance decay applies only to ideas.",
        "It applies to people and goods as well.",
      ],
      [
        "It shows that Lima and Seoul have the same relative location.",
        "They are connected, but their positions differ.",
      ],
    ],
    "A",
    "Ideas can now move almost instantly, so distance matters less to them than to people or goods.",
    "One example can weaken a tendency without ending it.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "space-and-place",
    1,
    "medium",
    "The same restaurants, chain stores, and parking lots stand at highway exits across a country. Which concept does this show?",
    [
      [
        "Sense of place",
        "This is the attachment that people feel to a place that is different from others.",
      ],
      [
        "A dispersed pattern",
        "This describes how far apart things are, not how much they look alike.",
      ],
      ["Placelessness", null],
      [
        "Distance decay",
        "This is a weaker connection between places that are far apart.",
      ],
    ],
    "A",
    "When locations look the same everywhere, they lose what made them different.",
    "Ask whether a traveler could tell one exit from another.",
    { bookOnly: true },
  ),
]);
