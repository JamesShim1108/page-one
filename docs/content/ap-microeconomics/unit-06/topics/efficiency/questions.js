import { bank as build, question, stimulus, market } from "../../../kit.js";

const smog = stimulus(
  market(
    "A market for tires (invented numbers)",
    "MSB falls from $18, and MSC rises from $2. They meet at 8 tires and $10. A dashed line marks the actual quantity, 4.",
    {
      demand: [18, 1],
      supply: [2, 1],
      names: { D: "MSB", S: "MSC" },
      window: [14, 20],
      ticks: [2, 2],
      more: {
        segments: [
          {
            from: [4, 0],
            to: [4, 19],
            dashed: true,
            color: 4,
            label: "Actual",
            labelAt: 17,
            labelPosition: "e",
          },
        ],
      },
    },
  ),
);

export const bank = build("6.1", [
  question(
    "optimum",
    1,
    "easy",
    "What is true at the socially optimal quantity?",
    [
      ["Consumer surplus equals producer surplus.", "They can be of any size."],
      ["Marginal social benefit equals marginal social cost.", null],
      [
        "The price is as low as possible.",
        "A very low price can lead to too much or too little.",
      ],
      ["Firms make the largest possible profit.", "Their goal may lead somewhere else."],
    ],
    "A",
    "One more unit, or one less, would lower total surplus.",
    "Compare the benefit and the cost of the last unit to everyone.",
  ),
  question(
    "failures",
    1,
    "easy",
    "Which market reaches the socially optimal quantity by itself?",
    [
      ["A market with one seller", "It holds back output."],
      ["A market for a good that pollutes", "It makes too much."],
      [
        "A market in which sellers know about defects that buyers do not",
        "Some good trades never happen.",
      ],
      ["A competitive market without externalities", null],
    ],
    "B",
    "Private costs and benefits are then the same as social ones.",
    "Which one has no market failure?",
  ),
  question(
    "size",
    2,
    "medium",
    "What is the deadweight loss at the actual quantity?",
    [
      ["$16", null],
      ["$64", "This is the total surplus at the optimum."],
      ["$4", "This is how many tires are missing."],
      ["$32", "The area is a triangle, so it is half of 4 × 8."],
    ],
    "C",
    "At 4, MSB is $14, and MSC is $6. ½ × (8 − 4) × (14 − 6) = 16.",
    "Find the gap between the curves at 4 and the distance to the best quantity.",
    smog,
  ),
  question(
    "size",
    3,
    "medium",
    "What should happen to output in this market?",
    [
      ["It should fall, because the price is too high.", "Compare MSB with MSC at 4."],
      ["It should stay, because total surplus is positive.", "It can still be larger."],
      ["It should rise to 8, because each unit until then is worth its cost.", null],
      [
        "It should rise to 18, so that MSB is zero.",
        "The last units would cost much more than they are worth.",
      ],
    ],
    "A",
    "From 4 to 8, MSB is above MSC.",
    "Is the fifth tire worth what it costs?",
    smog,
  ),
  question(
    "failures",
    3,
    "medium",
    "A buyer of a used laptop cannot distinguish high-quality from low-quality laptops, so she offers a low price for any of them. What is a likely result?",
    [
      [
        "Only good laptops are offered, because sellers want a good name.",
        "Would you sell a good laptop at a low price?",
      ],
      [
        "All laptops are sold at a price that is fair to both sides.",
        "The price does not show the difference.",
      ],
      ["The market makes too many laptops.", "The problem is that good trades are lost."],
      ["Owners of good laptops do not sell them.", null],
    ],
    "B",
    "The low price suits only sellers of bad ones, so useful trades disappear.",
    "Who accepts a low price?",
  ),
  question(
    "optimum",
    1,
    "medium",
    "Why can a rational firm produce a quantity that is not socially optimal?",
    [
      ["It does not know its own costs.", "Rational firms know them."],
      ["It looks only at private effects.", null],
      [
        "It must follow the orders of the government.",
        "Then the government would be the cause.",
      ],
      ["It wants to make as much as it can.", "It wants the largest profit."],
    ],
    "A",
    "Effects on others do not enter its choice unless it has to pay for them.",
    "Whose costs does a firm feel?",
  ),
  question(
    "failures",
    1,
    "medium",
    "Which of the following is not a market failure?",
    [
      ["A monopoly limits its output.", "Its price is above its marginal cost."],
      [
        "A factory pollutes a river and pays nothing for it.",
        "A part of the cost is ignored.",
      ],
      ["A bakery closes because a better one opens.", null],
      ["No private firm will build a flood wall.", "People can enjoy it without paying."],
    ],
    "D",
    "Buyers receive more for less, and resources move to a better use.",
    "In which case do resources go where they are worth the most?",
  ),
  question(
    "size",
    3,
    "hard",
    "A market makes 100 units, and the optimum is 80. A policy would cut output to 80 and save $500 of deadweight loss, but running it costs $700 a year. What should a policymaker conclude?",
    [
      ["The policy is not worth it, because it costs more than it saves.", null],
      [
        "The policy is worth it, because any deadweight loss is bad.",
        "Compare it with the cost of removing it.",
      ],
      [
        "The policy is not worth it, because markets are always efficient.",
        "This market is not.",
      ],
      [
        "The policy is worth it, because output will be optimal.",
        "The cost of the policy counts as well.",
      ],
    ],
    "B",
    "Use cost-benefit analysis: $500 is less than $700.",
    "Compare the benefit and the cost of the policy.",
  ),
]);
