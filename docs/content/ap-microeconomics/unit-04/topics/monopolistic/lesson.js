import { firm, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How monopolistically competitive firms behave in the short run and the long run.",
  minutes: 10,
  learningGoals: [
    "PRD-3.B Explain equilibrium, profit, and efficiency in monopolistic competition in the short run and the long run.",
  ],
  bigIdea:
    "It looks like a monopoly in the short run and has zero economic profit, like perfect competition, in the long run.",
  context: "Take the monopoly graph, and remove the barriers to entry.",
  sections: [
    section(
      "short",
      "Short run: a small monopoly",
      [
        "Each firm sells something a little different, so its demand curve slopes down. It makes the quantity where MR = MC and charges the price on its demand curve. It can have a profit or a loss.",
        "Firms compete with more than prices. They use location, service, flavor, and advertising. Advertising tries to shift demand to the right and to make it less elastic: “There is no other salsa like this one.”",
      ],
      "MR = MC, and read the price on demand.",
    ),
    section(
      "long",
      "Long run: rivals arrive",
      [
        "Suppose that taco places make an economic profit. Entry is easy, so more open. Each new place takes some customers from the others. A typical firm’s demand shifts left until its profit is gone.",
        firm(
          "Monopolistic competition in the long run",
          "Demand touches the ATC curve at one point, to the left of the lowest point of ATC. MR crosses MC directly below this point. The price equals ATC.",
          { demand: "tangent", names: { quantity: "Q", price: "P" } },
        ),
        order(
          "From profit to zero",
          "Follow a typical taco place.",
          [
            "Its price is above ATC, so it earns an economic profit.",
            "New taco places open nearby.",
            "Its demand curve shifts left.",
            "Demand comes to touch the ATC curve at one point.",
            "Price equals ATC, and economic profit is zero.",
          ],
          "With losses, the story runs the other way: firms leave, and demand shifts right.",
        ),
      ],
      "Demand just touches ATC.",
    ),
    section(
      "waste",
      "Not quite efficient",
      [
        "Look at where the curves touch: to the left of the lowest point of ATC. The firm could serve more people at a lower average cost, but it could sell to them only by cutting its price. The unused room is called excess capacity. You see it as empty tables on a Tuesday.",
        table(
          "Compare the long run",
          ["Question", "Perfect competition", "Monopolistic competition"],
          [
            ["Economic profit", "Zero", "Zero"],
            ["Price and MC", "P = MC", "P > MC"],
            ["Price and ATC", "P = lowest ATC", "P = ATC, but not the lowest"],
            ["Deadweight loss", "None", "Some"],
          ],
        ),
        sort(
          "Which efficiency is missing?",
          "Look at a firm in long-run monopolistic competition.",
          ["Allocative", "Productive"],
          [
            [
              "Its price is above its marginal cost.",
              0,
              "Some buyers would pay more than one more unit costs.",
            ],
            [
              "It produces less than the output with the lowest ATC.",
              1,
              "This is excess capacity.",
            ],
            [
              "There is a deadweight loss.",
              0,
              "The quantity is below the one where demand meets MC.",
            ],
            [
              "Its average cost would fall if it made more.",
              1,
              "It is on the falling part of ATC.",
            ],
          ],
        ),
        "Is it all waste? Buyers get something for it: a choice of forty salsas.",
      ],
      "Excess capacity, and P above MC.",
    ),
  ],
  terms: {
    "Monopolistic competition":
      "A market with many firms, differentiated products, and easy entry.",
    "Nonprice competition":
      "Competing through quality, location, service, or advertising and not through price.",
    "Excess capacity":
      "The gap between the output of a firm and the output at which its average total cost is lowest.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Put the point in the right place",
      body: "The long-run graph is worth points only if the curves touch to the left of the lowest ATC.",
      transferQuestion:
        "Why can the demand curve not touch ATC exactly at its lowest point?",
      feedback:
        "At its lowest point, ATC is flat. Demand slopes down, and a sloping line can touch a curve only where the curve has the same slope. That is on the falling part.",
    },
  ],
  sourceIds: ["khan", "fiveable-4", "albert-4"],
});
