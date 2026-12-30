import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "The characteristics of imperfectly competitive markets, and the sources of market power.",
  minutes: 8,
  learningGoals: [
    "PRD-3.B Define the characteristics of imperfectly competitive markets, and explain why they are inefficient.",
  ],
  bigIdea:
    "A firm with market power must cut its price to sell more, so it stops short of the efficient quantity.",
  context:
    "Unit 3 was about firms with no choice of price. Almost every firm that you know has one.",
  sections: [
    section(
      "types",
      "Four structures",
      [
        table(
          "From many rivals to none",
          ["Structure", "Firms", "Product", "Entry", "Example"],
          [
            ["Perfect competition", "Very many", "Identical", "Free", "Wheat"],
            ["Monopolistic competition", "Many", "Differentiated", "Easy", "Hair salons"],
            ["Oligopoly", "A few", "Either", "Hard", "Airlines"],
            ["Monopoly", "One", "No close substitute", "Blocked", "City water"],
          ],
        ),
        "The last three sell in imperfect competition. There is also a mirror image: a market with only one buyer, called a monopsony. It waits in Unit 5.",
        sort(
          "Which structure is it?",
          "Count the firms, and ask how hard it is to join.",
          ["Monopolistic competition", "Oligopoly", "Monopoly"],
          [
            [
              "Dozens of taco places in one city, each with its own salsa",
              0,
              "Many firms, different products, and easy entry.",
            ],
            [
              "Four companies make nearly all of a country’s breakfast cereal.",
              1,
              "A few firms watch each other closely.",
            ],
            [
              "One firm holds the patent on a medicine.",
              2,
              "The law blocks everyone else.",
            ],
            [
              "Two firms build almost all large passenger planes.",
              1,
              "Two is still a few.",
            ],
          ],
        ),
      ],
      "Count firms, products, and barriers.",
    ),
    section(
      "barriers",
      "What keeps rivals out",
      [
        "Without barriers, profit would attract new firms until it was gone. Barriers to entry are the reason that market power lasts.",
        table(
          "Barriers to entry",
          ["Barrier", "Example"],
          [
            [
              "High start-up or fixed costs",
              "A new railway needs thousands of miles of track before its first ticket",
            ],
            ["Legal barriers", "Patents, licenses, and exclusive rights"],
            ["Control of a key resource", "One company owns the only mine"],
            [
              "Economies of scale",
              "A newcomer with few customers has a much higher average cost",
            ],
          ],
        ),
      ],
      "Costs, laws, resources, scale.",
    ),
    section(
      "mr",
      "Why marginal revenue falls below price",
      [
        "A small theater can sell 10 tickets at $20. To sell an 11th, it must cut the price to $19 for everybody. The new buyer brings in $19. But the first ten now pay $1 less each, so $10 is lost. Marginal revenue is 19 − 10 = $9.",
        "Every firm that faces a downward-sloping demand curve has this problem. Its marginal revenue is below its price. It makes units until MR = MC, and there the price is still above marginal cost.",
        [
          "Why this is inefficient",
          "The price shows what the next unit is worth to a buyer. If the price is above marginal cost, somebody would pay more for one more unit than it costs, and nobody makes it.",
        ],
      ],
      "Selling more means cutting every price.",
    ),
  ],
  terms: {
    "Market power":
      "The ability of a firm to raise its price without losing all of its buyers.",
    "Imperfect competition":
      "Any market in which firms have market power: monopolistic competition, oligopoly, or monopoly.",
    "Barrier to entry": "Anything that makes it hard for new firms to join a market.",
    "Differentiated product":
      "A product that buyers see as different from those of rivals.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A one-second check",
      body: "Look at the firm’s demand curve before you read anything else on a graph.",
      transferQuestion:
        "A graph shows a firm with a flat demand curve. Which structure is it, and what is the relationship between P and MR?",
      feedback:
        "Perfect competition, and P = MR. If the demand curve sloped down, the firm would have market power, and MR would be below P.",
    },
  ],
  sourceIds: ["khan", "fiveable-4", "albert-4"],
});
