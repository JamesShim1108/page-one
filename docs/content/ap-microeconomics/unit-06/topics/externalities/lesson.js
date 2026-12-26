import { lesson as build, market, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "Your neighbor’s bees pollinate your apples. Your neighbor’s rooster wakes you at five. Neither one shows up in a price.",
  minutes: 13,
  learningGoals: [
    "POL-3.A Define externalities, and explain why private markets ignore them.",
    "POL-3.B Explain how public policies address positive and negative externalities.",
  ],
  bigIdea:
    "An externality drives a wedge between private and social, and a per-unit tax or subsidy of the same size can close it.",
  context: "Two of the five failures share one graph, turned two ways.",
  sections: [
    section(
      "negative",
      "A cost for someone else",
      [
        "An externality is a cost or a benefit that falls on people outside the trade. A paint factory makes 8 drums a day. Each one puts $4 of pollution into a river that the factory does not own.",
        market(
          "A negative externality",
          "Demand, labeled D = MSB, falls from $20. Supply, labeled S = MPC, rises from $4. MSC is a parallel line $4 above it. The market makes 8 drums at $12. The best quantity is 6, where MSC meets demand at $14. The triangle between MSC and demand from 6 to 8 is shaded.",
          {
            demand: [20, 1],
            supply: [4, 1],
            names: { D: "MSB", S: "MPC" },
            window: [14, 24],
            ticks: [2, 4],
            more: {
              functions: [
                {
                  expr: "8 + x",
                  domain: [0, 12.9],
                  label: "MSC",
                  labelAt: 12.9,
                  labelPosition: "e",
                  color: 3,
                },
              ],
              regions: [{ expr: "8 + x", base: "20 - x", from: 6, to: 8, color: 3 }],
              points: [
                { at: [8, 12], label: "Market", position: "se" },
                { at: [6, 14], label: "Best", position: "n" },
              ],
              segments: [
                { from: [8, 0], to: [8, 12], dashed: true, color: 4 },
                { from: [6, 0], to: [6, 14], dashed: true, color: 4 },
              ],
            },
          },
        ),
        "The market follows the marginal private cost, MPC. It makes 8 drums, but the best number is 6. The deadweight loss is ½ × (8 − 6) × 4 = $4. A negative externality means too much output at too low a price.",
        [
          "Draw a second curve",
          "Do not shift supply. The factory’s own costs are what they were. Draw MSC as a separate curve above it.",
        ],
      ],
      "MSC above MPC: too much.",
    ),
    section(
      "positive",
      "A benefit for someone else",
      [
        "Lena is thinking about a flu shot. It protects her, and it also protects everyone whom she does not infect. She counts only the first part. So demand shows the marginal private benefit, MPB, and MSB lies above it.",
        market(
          "A positive externality",
          "MPB falls from $14, and MSB is a parallel line $4 above it. MSC rises from $2. The market reaches 6 at $8. The best quantity is 8, where MSB meets MSC at $10. The triangle between MSB and MSC from 6 to 8 is shaded.",
          {
            demand: [14, 1],
            supply: [2, 1],
            names: { D: "MPB", S: "MSC" },
            window: [14, 20],
            ticks: [2, 4],
            more: {
              functions: [
                {
                  expr: "18 - x",
                  domain: [0, 12.9],
                  label: "MSB",
                  labelAt: 12.9,
                  labelPosition: "e",
                  color: 3,
                },
              ],
              regions: [{ expr: "18 - x", base: "2 + x", from: 6, to: 8, color: 3 }],
              points: [
                { at: [6, 8], label: "Market", position: "sw" },
                { at: [8, 10], label: "Best", position: "n" },
              ],
              segments: [
                { from: [6, 0], to: [6, 8], dashed: true, color: 4 },
                { from: [8, 0], to: [8, 10], dashed: true, color: 4 },
              ],
            },
          },
        ),
        "The market stops at 6, and 8 would be best. The loss is ½ × (8 − 6) × 4 = $4 again. A positive externality means too little output.",
      ],
      "MSB above MPB: too little.",
    ),
    section(
      "fix",
      "Closing the wedge",
      [
        "If each drum costs outsiders $4, charge $4 for each drum. The tax makes the factory feel the full cost, its supply curve moves up to MSC, and it chooses 6 drums by itself. For flu shots, a subsidy of $4 does the same from the other side.",
        table(
          "Ways to deal with an externality",
          ["Policy", "How it works"],
          [
            [
              "Per-unit tax",
              "Equal to the marginal external cost, it moves output down to the best level",
            ],
            [
              "Per-unit subsidy",
              "Equal to the marginal external benefit, it moves output up",
            ],
            ["Regulation", "A limit on pollution, or a rule that requires something"],
            [
              "Tradable permits",
              "A fixed number of permits, which firms may buy and sell",
            ],
            [
              "Property rights",
              "If someone owns the river, the factory must pay or make a deal",
            ],
          ],
        ),
        "The last idea has a condition. If rights are clear and it costs little to bargain, the two sides can solve the problem themselves, whoever has the right. If thousands of people live on the river, bargaining is too hard.",
        sort(
          "Which policy fits?",
          "Decide the kind of externality first.",
          ["Per-unit tax", "Per-unit subsidy"],
          [
            ["Planes that fly over a town at night", 0, "Noise is an external cost."],
            [
              "Solar panels that cut pollution for everyone",
              1,
              "The neighbors gain too.",
            ],
            [
              "Education that makes someone a better co-worker and citizen",
              1,
              "Others share the benefit.",
            ],
            [
              "Cars that crowd a downtown street",
              0,
              "Each driver slows down all the others.",
            ],
          ],
        ),
        [
          "Per unit, not lump sum",
          "A lump-sum tax takes the same amount whatever the output. It does not change marginal cost, so the factory would still make 8 drums.",
        ],
      ],
      "Tax the harm, or subsidize the help, per unit.",
    ),
  ],
  terms: {
    Externality: "A cost or a benefit that falls on people who are not part of a trade.",
    "Marginal private cost (MPC)": "The cost of one more unit to its producer.",
    "Marginal private benefit (MPB)": "The benefit of one more unit to its buyer.",
    "Marginal external cost":
      "The cost of one more unit to people outside the trade: MSC − MPC.",
    "Tradable permits":
      "A fixed number of rights to pollute that firms can buy and sell.",
  },
  connections: [
    {
      type: "In the world",
      title: "Who should cut back?",
      body: "Tradable permits let firms decide among themselves who cuts pollution.",
      transferQuestion:
        "Firm A can cut a ton of pollution for $20, and firm B for $90. Each has permits for half of its pollution. What will probably happen, and why is it good?",
      feedback:
        "A cuts more and sells its permits to B for a price between $20 and $90. The total amount of pollution is the same as planned, and the firm that can cut it cheaply does the cutting.",
    },
  ],
  sourceIds: ["khan", "fiveable-6", "albert-6"],
});
