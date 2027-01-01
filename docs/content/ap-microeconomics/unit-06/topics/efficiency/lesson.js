import { lesson as build, market, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "How to distinguish socially efficient outcomes from inefficient ones, and what causes market failure.",
  minutes: 8,
  learningGoals: [
    "POL-2.A Define social efficiency, and explain why competitive markets can reach it.",
    "POL-2.B Explain how private incentives can lead to socially inefficient outcomes.",
    "POL-2.C Explain why imperfect markets are inefficient, and calculate deadweight loss.",
  ],
  bigIdea:
    "Society gains the most where marginal social benefit equals marginal social cost. Markets get there only if buyers and sellers feel all of the benefits and costs.",
  context:
    "In Unit 2, a competitive market produced the best quantity, “as long as there is no market failure.” Now for the fine print.",
  sections: [
    section(
      "optimum",
      "The best quantity for everyone",
      [
        "Marginal social benefit, MSB, is what one more unit is worth to everyone. Marginal social cost, MSC, is what it costs everyone. The socially optimal quantity is where the two are equal. Before that point, one more unit adds more than it takes. After it, one more unit takes more than it adds.",
        "A buyer looks only at her private benefit, and a seller looks only at his private cost. If nobody else is affected, private and social are the same, and the market finds the optimum without trying.",
      ],
      "MSB = MSC.",
    ),
    section(
      "failures",
      "Where it goes wrong",
      [
        table(
          "Five market failures",
          ["Failure", "Why the quantity is wrong", "Where"],
          [
            ["Market power", "Firms hold back output to keep the price up", "Unit 4"],
            ["Negative externality", "Someone else pays a part of the cost", "Topic 6.2"],
            [
              "Positive externality",
              "Someone else gets a part of the benefit",
              "Topic 6.2",
            ],
            ["Public goods", "People can use them without paying", "Topic 6.3"],
            [
              "Asymmetric information",
              "One side knows something that the other does not",
              "This topic",
            ],
          ],
        ),
        "Asymmetric information: the seller of a used car knows about the bad brakes, and the buyer does not. So the buyer offers less for every car, owners of good cars keep them, and trades that would help both sides never happen.",
        sort(
          "Too much or too little?",
          "Compare the market’s quantity with the best one.",
          ["Too much", "Too little"],
          [
            ["A monopoly sells tickets.", 1, "It stops where P is still above MC."],
            [
              "A factory’s smoke harms the neighbors, and it pays nothing for that.",
              0,
              "It ignores a part of the cost.",
            ],
            [
              "Vaccinated people also protect others, and nobody pays them for it.",
              1,
              "They ignore a part of the benefit.",
            ],
            [
              "Buyers fear hidden problems in used phones.",
              1,
              "Good phones are not sold.",
            ],
          ],
        ),
      ],
      "Private and social numbers differ.",
    ),
    section(
      "size",
      "How large is the loss?",
      [
        "Any quantity that is not the optimum creates deadweight loss, whether it is too small or too large. It is the area between MSB and MSC from the actual quantity to the best one.",
        market(
          "Making 9 when 6 is best",
          "MSB falls from $14, and MSC rises from $2. They meet at 6. The triangle between the curves from 6 to 9 is shaded as deadweight loss. At 9, MSB is $5 and MSC is $11.",
          {
            demand: [14, 1],
            supply: [2, 1],
            names: { D: "MSB", S: "MSC" },
            window: [12, 16],
            ticks: [2, 2],
            more: {
              regions: [{ expr: "2 + x", base: "14 - x", from: 6, to: 9, color: 3 }],
              points: [{ at: [8, 8], mark: false, label: "DWL", position: "c" }],
              segments: [
                { from: [9, 0], to: [9, 11], dashed: true, color: 4 },
                { from: [6, 0], to: [6, 8], dashed: true, color: 4 },
              ],
            },
          },
        ),
        "At 9 units, the last one is worth $5 and costs $11. The loss is ½ × (9 − 6) × (11 − 5) = $9. A policy helps if it moves the quantity toward 6 and costs less than it saves.",
      ],
      "Triangle from actual to best.",
    ),
  ],
  terms: {
    "Marginal social benefit (MSB)":
      "The benefit of one more unit to everyone, including people who do not buy it.",
    "Marginal social cost (MSC)":
      "The cost of one more unit to everyone, including people who do not make it.",
    "Socially optimal quantity":
      "The quantity at which marginal social benefit equals marginal social cost.",
    "Market failure":
      "A situation in which a market does not reach the socially optimal quantity.",
    "Asymmetric information":
      "A situation in which one side of a trade knows more than the other.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Point the triangle",
      body: "The deadweight loss triangle always has its tip at the optimal quantity.",
      transferQuestion:
        "Where is the tip, and where is the flat side, if a market makes too little?",
      feedback:
        "The tip is still at MSB = MSC, now to the right. The flat side is at the market’s quantity, on the left. The triangle always points toward the best quantity.",
    },
  ],
  sourceIds: ["khan", "fiveable-6", "albert-6"],
});
