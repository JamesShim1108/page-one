import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "Two gas stations on one corner. Each one’s best price depends on a sign across the street.",
  minutes: 13,
  learningGoals: [
    "PRD-3.C Define oligopoly, dominant strategy, and Nash equilibrium, find them in a payoff table, and calculate the incentive that changes a player’s choice.",
  ],
  bigIdea:
    "When a few firms depend on each other, each may do what is best for itself and end up with less than they could have together.",
  context:
    "A monopoly ignores rivals because it has none. A wheat farm ignores them because it has too many. In between, you have to think about what the others think.",
  sections: [
    section(
      "few",
      "A few firms, tied together",
      [
        "An oligopoly has a few large firms and high barriers to entry. Each firm’s profit depends on what the others do. If they could agree to act like one monopoly, they could share the largest profit. Such an agreement is called collusion, and the group is a cartel.",
        "Cartels are illegal in many countries, and they tend to break. Once the price is high, each member can gain by secretly selling a little more. So the usual result is in the middle: a higher price and a smaller quantity than in perfect competition, but a lower price and a larger quantity than in a monopoly.",
      ],
      "Tempted to collude, tempted to cheat.",
    ),
    section(
      "read",
      "How to read a payoff table",
      [
        "Nova and Orbit are the only two airlines on a route. Each picks a high or a low price without knowing the other’s choice. The numbers are daily profits in thousands of dollars, with Nova’s first.",
        table(
          "Payoffs: Nova, Orbit",
          ["Nova’s choice", "Orbit: High", "Orbit: Low"],
          [
            ["High", "60, 60", "20, 80"],
            ["Low", "80, 20", "35, 35"],
          ],
        ),
        order(
          "Find Nova’s dominant strategy",
          "Look at Nova’s numbers only, the first in each pair.",
          [
            "Suppose that Orbit picks High: Nova gets 60 with High and 80 with Low.",
            "Low is better in this column.",
            "Suppose that Orbit picks Low: Nova gets 20 with High and 35 with Low.",
            "Low is better here too.",
            "Low is best whatever Orbit does, so it is Nova’s dominant strategy.",
          ],
          "Never compare Nova’s number with Orbit’s. Each player cares only about its own.",
        ),
        "The table is the same for Orbit, so Low is its dominant strategy as well.",
      ],
      "Fix the rival’s choice, and compare your own numbers.",
    ),
    section(
      "nash",
      "Where it ends",
      [
        "A Nash equilibrium is a cell in which neither player can do better by changing its own choice alone. At Low, Low, Nova would fall from 35 to 20 by switching, and so would Orbit. So they stay.",
        "Both would be happier with 60 each. But High, High is not stable, because each could jump to 80 by cutting its price. A game in which two dominant strategies lead to a result that is worse for both is called a prisoner’s dilemma.",
        table(
          "Test the other three cells",
          ["Cell", "Who wants to move?"],
          [
            ["High, High", "Both: 60 becomes 80"],
            ["High, Low", "Nova: 20 becomes 35"],
            ["Low, High", "Orbit: 20 becomes 35"],
            ["Low, Low", "Nobody: this is the Nash equilibrium"],
          ],
        ),
        [
          "No dominant strategy? Still look",
          "A player may have no dominant strategy, and the game can still have a Nash equilibrium, or even two. Test each cell.",
        ],
      ],
      "Nobody gains by moving alone.",
    ),
    section(
      "change",
      "Change the game",
      [
        "Suppose that a regulator pays an airline that picks High. How much would make High Nova’s dominant strategy? If Orbit picks High, Nova gives up 80 − 60 = 20. If Orbit picks Low, it gives up 35 − 20 = 15. The payment must beat the larger of the two, so it must be more than $20 thousand.",
        sort(
          "What happens to Nova’s choice?",
          "Start from the table each time. Payments are in thousands of dollars.",
          ["Low is still dominant", "High becomes dominant", "Neither is dominant"],
          [
            [
              "Nova gets 10 for choosing High.",
              0,
              "70 is less than 80, and 30 is less than 35.",
            ],
            [
              "Nova pays a fine of 25 for choosing Low.",
              1,
              "80 − 25 = 55 is less than 60, and 35 − 25 = 10 is less than 20.",
            ],
            [
              "Nova gets 18 for choosing High.",
              2,
              "78 is less than 80, but 38 is more than 35. Its best choice now depends on Orbit.",
            ],
            [
              "Nova gets 24 for choosing High.",
              1,
              "84 is more than 80, and 44 is more than 35.",
            ],
          ],
        ),
      ],
      "Beat the larger temptation.",
    ),
  ],
  terms: {
    Oligopoly: "A market with a few interdependent firms and high barriers to entry.",
    Collusion: "An agreement among firms to limit output or raise prices.",
    Cartel: "A group of firms that collude to act like one monopoly.",
    "Payoff table": "A table that shows what each player gets for every pair of choices.",
    "Dominant strategy":
      "A choice that gives a player the highest payoff whatever the other player does.",
    "Nash equilibrium":
      "A set of choices in which no player can do better by changing only its own choice.",
    "Prisoner’s dilemma":
      "A game in which both players follow a dominant strategy and end up worse off than if they had cooperated.",
  },
  connections: [
    {
      type: "In the world",
      title: "Beyond business",
      body: "Any situation in which your result depends on someone else’s choice can be drawn as a payoff table.",
      transferQuestion:
        "Two roommates each hope that the other will clean the kitchen. Why might it stay dirty, although both want it clean?",
      feedback:
        "If the other cleans, I would rather rest. If the other does not, I do not want to do it all alone. Not cleaning is a dominant strategy for both, so the kitchen stays dirty: a prisoner’s dilemma.",
    },
  ],
  sourceIds: ["khan", "fiveable-4", "albert-4"],
});
