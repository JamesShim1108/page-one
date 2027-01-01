import { bank as build, question, stimulus, market } from "../../../kit.js";

const plant = stimulus(
  market(
    "A market for plastic crates (invented numbers)",
    "MSB falls from $30. MPC rises from $6, and MSC rises from $12. MPC meets MSB at 12 crates and $18. MSC meets MSB at 9 crates and $21.",
    {
      demand: [30, 1],
      supply: [6, 1],
      names: { D: "MSB", S: "MPC" },
      window: [20, 34],
      ticks: [3, 3],
      more: {
        functions: [
          {
            expr: "12 + x",
            domain: [0, 18.4],
            label: "MSC",
            labelAt: 18.4,
            labelPosition: "e",
            color: 3,
          },
        ],
      },
    },
  ),
);

export const bank = build("6.2", [
  question(
    "negative",
    1,
    "easy",
    "What is an externality?",
    [
      [
        "A cost that a firm forgets to write down",
        "The firm’s own costs are private, written down or not.",
      ],
      ["A cost or benefit for people outside a trade", null],
      ["The profit that a firm makes abroad", "This is unrelated to outsiders."],
      ["A tax that the government puts on trade", "This is a policy."],
    ],
    "D",
    "It is not a part of the price, so buyers and sellers ignore it.",
    "Who is affected without buying or selling?",
  ),
  question(
    "positive",
    1,
    "easy",
    "A homeowner plants a beautiful garden along the street, and everyone who walks by enjoys it. What does economics predict?",
    [
      [
        "She plants more than the socially optimal amount.",
        "She ignores a benefit rather than a cost.",
      ],
      ["She plants exactly the optimal amount.", "She does not count the joy of others."],
      [
        "She plants nothing, because others enjoy it for free.",
        "She still enjoys it herself.",
      ],
      ["She plants less than the socially optimal amount.", null],
    ],
    "A",
    "Her private benefit is smaller than the social benefit.",
    "Which benefits does she count?",
  ),
  question(
    "negative",
    2,
    "medium",
    "What is the marginal external cost of a crate?",
    [
      ["$6", null],
      ["$18", "This is the market price."],
      ["$3", "This is the difference between the two quantities."],
      ["$12", "This is where MSC begins. Compare it with MPC."],
    ],
    "D",
    "It is the vertical distance between MSC and MPC: 12 − 6 = $6.",
    "How far apart are the two cost curves?",
    plant,
  ),
  question(
    "negative",
    2,
    "medium",
    "What is the deadweight loss of the market outcome?",
    [
      ["$18", "Half of the rectangle is enough."],
      ["$6", "This is the external cost of one crate."],
      ["$9", null],
      ["$36", "Check the base: 12 − 9."],
    ],
    "D",
    "½ × (12 − 9) × 6 = 9.",
    "The base is the overproduction, and the height is the external cost at 12.",
    plant,
  ),
  question(
    "fix",
    3,
    "medium",
    "Which policy would lead this market to the optimal quantity?",
    [
      ["A lump-sum tax of $72 on each firm", "It does not change marginal cost."],
      ["A subsidy of $6 on each crate", "This would lead to even more crates."],
      ["A price ceiling of $21", "The market price is $18, so nothing would change."],
      ["A tax of $6 on each crate", null],
    ],
    "B",
    "It raises MPC to MSC, so firms choose 9 crates.",
    "How large is the wedge, and is it paid on each unit?",
    plant,
  ),
  question(
    "negative",
    4,
    "medium",
    "A steel mill pollutes the air. How should this be shown on a supply and demand graph?",
    [
      [
        "Shift the supply curve left, because pollution is a cost.",
        "The mill does not pay this cost.",
      ],
      ["Draw a marginal social cost curve above supply.", null],
      [
        "Draw a marginal social benefit curve above demand.",
        "This is for a positive externality.",
      ],
      [
        "Shift the demand curve left, because people dislike pollution.",
        "Buyers of steel do not change their minds.",
      ],
    ],
    "A",
    "Supply still shows the mill’s own costs, and the new curve adds the harm to others.",
    "Do the mill’s own costs change?",
  ),
  question(
    "fix",
    3,
    "medium",
    "Two neighbors disagree about a loud workshop. The law gives the owner the right to make noise. Quiet is worth $300 a month to the neighbor, and the noise is worth $200 a month to the owner. Bargaining is easy. What happens?",
    [
      [
        "The noise goes on, because the owner has the right.",
        "The owner can sell this right.",
      ],
      [
        "The noise goes on, because $200 is less than $300.",
        "This is the reason why it stops.",
      ],
      ["The noise stops, because the neighbor pays the owner to stop.", null],
      [
        "The noise stops only if the government sets a tax.",
        "The two can solve it themselves.",
      ],
    ],
    "D",
    "Any payment between $200 and $300 makes both better off.",
    "Is there an amount that both would accept?",
  ),
  question(
    "fix",
    2,
    "hard",
    "Demand for bike helmets is P = 40 − Q, and supply is P = 10 + Q. Each helmet also saves the public $10 in hospital costs. Which subsidy per helmet leads to the optimum, and how many helmets are then sold?",
    [
      ["$10, and 20 helmets", null],
      ["$10, and 15 helmets", "This is the quantity without the subsidy."],
      ["$10, and 25 helmets", "Solve 50 − Q = 10 + Q once more."],
      ["$5, and 20 helmets", "Set the subsidy equal to the external benefit."],
    ],
    "B",
    "MSB is 50 − Q. Setting it equal to 10 + Q gives Q = 20.",
    "Add $10 to demand to find MSB.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "positive",
    3,
    "medium",
    "Which policy would move a market with a positive externality toward the efficient output?",
    [
      ["A subsidy equal to the external benefit of each unit", null],
      [
        "A price floor above the market price",
        "A higher price lowers the quantity that buyers want.",
      ],
      [
        "A tax equal to the external benefit of each unit",
        "A tax lowers output, which is already too low.",
      ],
      [
        "A limit on how many units may be sold",
        "A limit cannot raise output that is too low.",
      ],
    ],
    "C",
    "Output is too low because buyers ignore the benefit to others. A subsidy gives them a reason to buy more.",
    "First decide whether the market makes too much or too little.",
    { bookOnly: true },
  ),
]);
