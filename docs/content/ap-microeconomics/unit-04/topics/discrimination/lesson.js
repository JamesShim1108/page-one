import { lesson as build, market, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "How price discrimination affects output, profit, and consumer surplus.",
  minutes: 9,
  learningGoals: [
    "PRD-3.B Define price discrimination, and explain its effects on price, output, surplus, and efficiency.",
  ],
  bigIdea:
    "A firm that can sort its buyers and stop resale can charge each group more of what it would pay, and it sells more in total.",
  context:
    "The ferry charged everyone $12. Some riders would have paid $19, and others only $9. Can it do better?",
  sections: [
    section(
      "conditions",
      "Three conditions",
      [
        "Price discrimination means charging different prices for the same good when the difference is not due to cost.",
        table(
          "What a firm needs",
          ["Condition", "Without it"],
          [
            ["Market power", "Rivals would undercut the high price"],
            ["A way to tell buyers apart", "Everyone would claim to be a student"],
            ["No resale", "The cheap buyers would sell to the others"],
          ],
        ),
        sort(
          "Is it price discrimination?",
          "Look for a different price that has nothing to do with cost.",
          ["Yes", "No"],
          [
            [
              "A zoo charges children half as much as adults.",
              0,
              "The cost of a visitor is about the same.",
            ],
            [
              "A bakery charges more for a cake with real gold leaf.",
              1,
              "The gold cake costs more to make.",
            ],
            [
              "An airline charges more to people who book one day ahead.",
              0,
              "The seat is the same. Late buyers have fewer choices.",
            ],
            [
              "Strawberries cost more in January.",
              1,
              "They cost more to grow or bring in, and everyone pays the same price.",
            ],
          ],
        ),
      ],
      "Power, sorting, no resale.",
    ),
    section(
      "groups",
      "Two groups, two prices",
      [
        "A theater sells to adults, whose demand is inelastic, and to students, whose demand is elastic. For each group, it finds where MR = MC. The group that is less sensitive to price pays more.",
        table(
          "The same seat, with a marginal cost of $4",
          ["Group", "Demand", "MR = MC", "Price"],
          [
            ["Adults", "P = 24 − Q", "24 − 2Q = 4, so Q = 10", "$14"],
            ["Students", "P = 12 − Q", "12 − 2Q = 4, so Q = 4", "$8"],
          ],
        ),
      ],
      "Less elastic buyers pay more.",
    ),
    section(
      "perfect",
      "Perfect price discrimination",
      [
        "Imagine that the ferry could read minds and charge each rider the most that he or she would pay. Then selling one more ticket would no longer lower the price of the others. Marginal revenue would equal the price, and the MR curve would lie on the demand curve.",
        market(
          "Every rider pays the most",
          "Demand falls from $20, and marginal cost is flat at $4. The whole triangle between them, up to 16 trips, is shaded. It is all gain for the seller.",
          {
            demand: [20, 1],
            supply: [4, 0],
            names: { S: "MC", D: "D = MR" },
            window: [22, 22],
            ticks: [4, 4],
            more: {
              regions: [{ expr: "20 - x", base: "4", from: 0, to: 16, color: 2 }],
              points: [
                { at: [5.4, 9], mark: false, label: "Gain to the seller", position: "c" },
              ],
              segments: [{ from: [16, 0], to: [16, 4], dashed: true, color: 4 }],
            },
          },
        ),
        table(
          "The ferry in two worlds",
          ["Measure", "One price", "Perfect price discrimination"],
          [
            ["Trips", "8", "16"],
            ["Consumer surplus", "$32", "$0"],
            ["Gain to the seller above MC", "$64", "$128"],
            ["Deadweight loss", "$32", "$0"],
          ],
        ),
        "It is a strange result. The outcome is efficient, since every trip that is worth its cost takes place. And riders as a group keep nothing.",
        [
          "Efficient is not the same as fair",
          "Efficiency asks how large the total is. It does not ask who gets it.",
        ],
      ],
      "No deadweight loss, no consumer surplus.",
    ),
  ],
  terms: {
    "Price discrimination":
      "Charging buyers different prices for the same good for reasons other than cost.",
    "Perfect price discrimination":
      "Charging each buyer the most that he or she is willing to pay.",
    Resale: "Buying a good and selling it again, which can defeat price discrimination.",
  },
  connections: [
    {
      type: "In the world",
      title: "Coupons",
      body: "A coupon is a way to let buyers sort themselves.",
      transferQuestion:
        "Why would a store print a $2 coupon and not just cut the price by $2?",
      feedback:
        "People who take the time to use a coupon are more sensitive to price. The others pay the full price. The coupon separates the two groups without asking anyone.",
    },
  ],
  sourceIds: ["khan", "fiveable-4", "albert-4"],
});
