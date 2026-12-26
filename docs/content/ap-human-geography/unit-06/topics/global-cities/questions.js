import { bank as build, question, stimulus, table } from "../../../kit.js";

const two = stimulus(
  table(
    "Two cities (made up for practice)",
    [
      "City",
      "Population (millions)",
      "Growth per year",
      "Headquarters of global firms",
      "Foreign cities with direct flights",
    ],
    [
      ["J", "17", "4.0%", "1", "28"],
      ["K", "8", "0.6%", "58", "210"],
    ],
  ),
);

export const bank = build("6.3", [
  question(
    "world",
    1,
    "easy",
    "What makes a city a “world city”?",
    [
      ["It has more than 20 million people", "This makes it a metacity."],
      ["It is a center of global business or culture", null],
      ["It has residents who come from more than 100 countries", "Many cities do."],
      ["It is the capital of a country", "New York is not one."],
    ],
    "A",
    "New York, London, and Tokyo are at the top of the list. Their influence matters more than their size.",
    "Is it about how many people or about what is decided there?",
  ),
  question(
    "world",
    2,
    "easy",
    "Which city is a megacity but has less global influence than London?",
    [
      [
        "Zurich, a banking center in Switzerland",
        "It is small but important in banking.",
      ],
      [
        "New York, the largest city in the United States",
        "It is at least as influential.",
      ],
      [
        "Singapore, a rich port in Southeast Asia",
        "It has about 6 million people and great influence.",
      ],
      ["Kinshasa, the capital of the DR Congo", null],
    ],
    "C",
    "It has more people than London, but few world companies or banks have their main offices there.",
    "Which one is very large but is seldom in the world’s business news?",
  ),
  question(
    "links",
    1,
    "easy",
    "Which of these links cities to one another around the world?",
    [
      ["An international airport", null],
      ["A local bakery", "This serves a neighborhood."],
      ["A public school", "This serves a neighborhood too."],
      ["A city park with a lake", "This serves people who live nearby."],
    ],
    "B",
    "Flights, cables, banks, and shipping lines form the networks that join world cities.",
    "Which one could someone in another country use?",
  ),
  question(
    "links",
    2,
    "medium",
    "A bank in London makes a loan, a designer in Milan draws a shirt, and a factory near Dhaka sews it. What does this show?",
    [
      ["Each city works alone and needs no others", "The three depend on one another."],
      [
        "Dhaka controls most of the world’s fashion industry",
        "Most decisions are made elsewhere.",
      ],
      ["Cities are linked, and each has its own part", null],
      ["Only the largest cities take part in trade", "Milan is not among the largest."],
    ],
    "A",
    "World cities often direct the work, and others carry it out.",
    "What would happen if one of the three stopped?",
  ),
  question(
    "world",
    3,
    "medium",
    "Which city in the table is higher in the world’s urban hierarchy?",
    [
      [
        "City J, because it has more than twice as many people",
        "Rank in this hierarchy is not about population.",
      ],
      ["City J, because it is growing faster", "Growth does not measure influence."],
      [
        "Neither, because their populations differ",
        "They can be compared in other ways.",
      ],
      ["City K, because more firms are based there", null],
    ],
    "C",
    "It has 58 headquarters and flights to 210 foreign cities.",
    "Which columns measure influence?",
    two,
  ),
  question(
    "world",
    1,
    "medium",
    "Why are banks, law firms, and advertising agencies found together in world cities?",
    [
      ["Land there costs much less than in other places", "It costs far more."],
      ["They serve one another and the same firms", null],
      ["They all need to be close to raw materials", "They do not use raw materials."],
      ["The law requires them to share a building", "No such law exists."],
    ],
    "D",
    "Being close makes it easier to meet, to share news, and to hire skilled people.",
    "Who are their customers?",
  ),
  question(
    "links",
    5,
    "hard",
    "The London stock market falls sharply one morning. Which effect shows how world cities spread change?",
    [
      ["A London shop closes early for the day", "This effect is local."],
      ["The British government calls a meeting", "This effect is national."],
      ["Prices fall in New York and Tokyo within hours", null],
      [
        "Heavy rain stops traffic in part of London",
        "This has nothing to do with the market.",
      ],
    ],
    "A",
    "World cities are nodes in one network, so a shock in one passes quickly to the others.",
    "Which effect reaches other parts of the network?",
  ),
  question(
    "links",
    1,
    "hard",
    "What does it mean to say that cities “mediate” global processes?",
    [
      ["Global trends pass through them and are shaped there", null],
      ["They measure how fast the world is changing", "This is what researchers do."],
      [
        "They settle most of the arguments between countries",
        "This is another sense of the word.",
      ],
      ["They stop global trends from entering the country", "They pass them on."],
    ],
    "C",
    "A fashion, a loan, or a protest movement often reaches a country by way of its main city, which may change it first.",
    "Think of a city as a gate where things enter and are changed.",
  ),
]);
