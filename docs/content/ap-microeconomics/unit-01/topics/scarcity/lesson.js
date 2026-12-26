import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary: "Every price in this course exists because there is not enough of something.",
  minutes: 7,
  learningGoals: [
    "MKT-1.A Define resources, and explain why they are scarce and why scarcity forces trade-offs.",
  ],
  bigIdea: "Resources are scarce, so using them for one thing means giving up another.",
  context:
    "Microeconomics follows single people, firms, and markets. All of them begin with the same problem.",
  sections: [
    section(
      "problem",
      "Not enough to go around",
      [
        "A city owns one empty lot. It could hold a park, a clinic, or 40 parking spaces. Whichever the city picks, the other two are not built there. The lot is scarce: people have more uses for it than it can serve.",
        "Scarcity does not mean that something is rare, and it does not go away with money. A rich city still has one lot in that place. Because of scarcity, every choice has a trade-off.",
        [
          "Scarcity and shortage",
          "A shortage happens when a price is too low, and it ends when the price rises. Scarcity never ends.",
        ],
      ],
      "More uses than resources.",
    ),
    section(
      "factors",
      "The factors of production",
      [
        "The resources that make goods and services are called factors of production. Each of them earns a payment, and Unit 5 is about how large those payments are.",
        table(
          "Four factors and their payments",
          ["Factor", "What it is", "What it earns"],
          [
            ["Land", "Anything from nature: soil, water, oil, fish", "Rent"],
            ["Labor", "The work that people do", "Wages"],
            ["Capital", "Tools, machines, and buildings that people made", "Interest"],
            [
              "Entrepreneurship",
              "The risk and the idea that bring the rest together",
              "Profit",
            ],
          ],
        ),
        sort(
          "Which factor is it?",
          "A food truck needs all four.",
          ["Land", "Labor", "Capital", "Entrepreneurship"],
          [
            [
              "The grill bolted to the counter",
              2,
              "People made it, and it is used to make something else.",
            ],
            ["The hours of the person who chops onions", 1, "Work is labor."],
            [
              "The propane gas under the grill, before anyone pumped it out of the ground",
              0,
              "It is a gift of nature.",
            ],
            [
              "The owner’s decision to bet her savings on Korean tacos",
              3,
              "She takes the risk and organizes the rest.",
            ],
            [
              "The $5,000 loan that paid for the truck",
              2,
              "Careful. Money is not a factor itself. The truck that it bought is capital, so this group is the closest one.",
            ],
          ],
        ),
      ],
      "Land, labor, capital, entrepreneurship.",
    ),
    section(
      "free",
      "Is anything not scarce?",
      [
        "Most resources are rival: when one person uses them, nobody else can. A pound of steel in a bridge is not in a car. But known facts are different. If you use the Pythagorean theorem, there is just as much of it left for me. Knowledge that is already established can be used by everyone at once, so it does not have to be scarce.",
      ],
      "Knowledge does not run out.",
    ),
  ],
  terms: {
    Scarcity:
      "The condition in which resources are limited and people want more than those resources can provide.",
    "Trade-off":
      "What must be given up when a scarce resource is used one way and not another.",
    "Factors of production":
      "The resources used to make goods and services: land, labor, capital, and entrepreneurship.",
    Capital:
      "Goods that people made in order to make other goods, such as tools and machines.",
    Entrepreneurship:
      "Taking risks and organizing the other factors to produce something.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Rival goods return",
      body: "Unit 6 uses the word rival again, to explain why nobody wants to pay for a lighthouse.",
      transferQuestion: "Is a song file on the internet rival? Is a seat at the concert?",
      feedback:
        "The file is not rival, because a million people can play it at once. The seat is rival, because one person at a time can sit in it.",
    },
  ],
  sourceIds: ["khan", "fiveable-1", "albert-1"],
});
