import { bank as build, question, stimulus, table } from "../../../kit.js";

const growth = stimulus(
  table(
    "Number of megacities (rounded, and made up for practice)",
    ["Year", "In richer regions", "In poorer regions"],
    [
      ["1975", "3", "1"],
      ["2000", "5", "12"],
      ["2025", "6", "30"],
    ],
  ),
);

export const bank = build("6.2", [
  question(
    "mega",
    1,
    "easy",
    "How many people does a megacity have?",
    [
      ["More than 1 million", "Hundreds of cities are this large."],
      ["More than 10 million", null],
      ["More than 50 million", "No city is yet this large."],
      [
        "More than half of its country",
        "The term is about total size and not about share.",
      ],
    ],
    "A",
    "A metacity is larger still, with more than 20 million.",
    "“Mega” is large, but “meta” is larger.",
  ),
  question(
    "mega",
    2,
    "easy",
    "Where are most of the world’s megacities found today?",
    [
      ["In North America and Western Europe", "This was true in 1950."],
      ["In Australia and New Zealand", "They have none."],
      ["In Russia and Eastern Europe", "Moscow is one of very few there."],
      ["In Asia, Africa, and Latin America", null],
    ],
    "C",
    "Lagos, Dhaka, and Mumbai have grown very quickly. Many are in countries of the periphery and semiperiphery.",
    "Where are cities growing the fastest?",
  ),
  question(
    "edges",
    1,
    "easy",
    "What is an edge city?",
    [
      ["A center of offices and shops near a highway, outside the old downtown", null],
      ["A small town that has lost most of its people", "Edge cities are growing."],
      ["A farming area just beyond the last suburb", "This is the rural fringe."],
      [
        "A city at the border between two countries",
        "“Edge” does not refer to a border here.",
      ],
    ],
    "B",
    "Tysons, in Virginia near Washington, is the usual example.",
    "It has the jobs and shops of a downtown. Where is it?",
  ),
  question(
    "edges",
    1,
    "medium",
    "A town beyond the suburbs has large homes on large lots, and many of its people drive an hour to work. What is it?",
    [
      ["An edge city", "This would have many offices of its own."],
      ["A megacity", "This is far too small."],
      ["An exurb", null],
      ["A primate city", "This is a country’s largest city by far."],
    ],
    "A",
    "An exurb is farther out than a suburb and is partly rural.",
    "“Ex-” means outside. Outside of what?",
  ),
  question(
    "edges",
    2,
    "medium",
    "Which fact best shows that a place is a boomburb?",
    [
      ["It has been the capital of its state since 1850", "The term is about growth."],
      [
        "It lost a third of its people after a factory closed",
        "It has to be growing fast.",
      ],
      [
        "It has fewer than 2,000 people and one main street",
        "It is far larger than this.",
      ],
      ["It is a suburb that grew past 100,000 people in a short time", null],
    ],
    "C",
    "Mesa, Arizona, is an example. It has more people than Miami, but few would call it a big city.",
    "Break the word into two parts.",
  ),
  question(
    "mega",
    3,
    "medium",
    "What does the table show about cities in poorer regions?",
    [
      [
        "Their share of megacities has fallen since 1975",
        "It rose from 1 in 4 to 5 in 6.",
      ],
      ["They now have most of the world’s megacities", null],
      ["They had no megacities before the year 2000", "They had 1 in 1975."],
      [
        "They had more megacities than rich regions in 1975",
        "They had 1, and rich regions had 3.",
      ],
    ],
    "D",
    "By 2025, 30 of the 36 were in poorer regions.",
    "Compare the two columns in the last row.",
    growth,
  ),
  question(
    "edges",
    2,
    "hard",
    "Which is a challenge that is caused by sprawl?",
    [
      ["Homes are built too close to one another", "Sprawl spreads homes out."],
      [
        "People have nowhere to park their cars",
        "Sprawl usually has a great deal of parking.",
      ],
      ["Longer roads and pipes must serve fewer people per mile", null],
      ["Farmland becomes cheaper near the city", "Its price usually goes up."],
    ],
    "A",
    "Low density makes buses, water, and power more expensive for each home.",
    "What has to be longer when houses are farther apart?",
  ),
  question(
    "mega",
    2,
    "hard",
    "Why do megacities in poorer countries often have large squatter settlements?",
    [
      ["People arrive faster than affordable homes are built", null],
      ["People who come from farms do not want solid houses", "Most would like one."],
      [
        "Land in those cities belongs to no one at all",
        "It often belongs to the city or to an owner.",
      ],
      [
        "Governments there prefer that people build their own homes",
        "Many try to remove them.",
      ],
    ],
    "C",
    "When rent is too high, newcomers build on land that they do not own.",
    "Compare the speed of two things.",
  ),
]);
