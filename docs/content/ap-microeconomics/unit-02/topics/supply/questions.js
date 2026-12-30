import { bank as build, question, stimulus, table } from "../../../kit.js";

const coop = stimulus(
  table(
    "Jars of honey offered at each price (invented numbers)",
    ["Price", "Farm X", "Farm Y"],
    [
      ["$6", "10", "0"],
      ["$8", "20", "15"],
      ["$10", "30", "40"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "why",
    1,
    "easy",
    "Why do sellers offer more when the price rises?",
    [
      ["Buyers want more at higher prices.", "They want less."],
      ["More units are now worth their cost.", null],
      [
        "The law requires them to.",
        "The law of supply describes a pattern. It is not a rule that people must obey.",
      ],
      [
        "Making each unit costs less at higher prices.",
        "The price of the good does not lower its cost.",
      ],
    ],
    "D",
    "A higher price covers the marginal cost of units that did not pay before.",
    "Consider the firewood on the hill.",
  ),
  question(
    "shift",
    1,
    "easy",
    "Which event shifts the supply of tomato sauce to the left?",
    [
      ["Tomatoes become cheaper.", "Cheaper inputs shift supply right."],
      ["The price of tomato sauce falls.", "This moves sellers along the curve."],
      ["A faster canning machine is invented.", "Better technology shifts supply right."],
      ["Glass jars become more expensive.", null],
    ],
    "A",
    "Jars are an input, so each unit of sauce costs more to make.",
    "Which one makes a jar of sauce more expensive to produce?",
  ),
  question(
    "market",
    2,
    "medium",
    "How many jars does the market supply at $8?",
    [
      ["35", null],
      ["20", "This is Farm X alone."],
      ["45", "This adds two rows for Farm X and one for Farm Y."],
      ["5", "Add the farms’ quantities, and do not subtract."],
    ],
    "D",
    "20 + 15 = 35 jars.",
    "Use one row.",
    coop,
  ),
  question(
    "shift",
    3,
    "medium",
    "A farmer can grow corn or soybeans on the same land. The price of soybeans rises a great deal. What happens to the supply of corn?",
    [
      [
        "It shifts right, because farmers have more income.",
        "Corn now costs them the chance to grow soybeans.",
      ],
      [
        "It does not shift, but the quantity supplied falls.",
        "The price of corn has not changed.",
      ],
      ["It shifts left, because growing corn now has a higher opportunity cost.", null],
      [
        "It shifts right, because corn and soybeans are complements.",
        "Buyers’ habits are not the point here.",
      ],
    ],
    "B",
    "Land moves to the crop that pays more, so less corn is offered at each price.",
    "What does a field of corn cost the farmer now?",
  ),
  question(
    "shift",
    3,
    "medium",
    "The price of cotton shirts rises after a famous singer wears one. A student says that supply has increased. What is correct?",
    [
      [
        "Supply has increased, because more shirts are made.",
        "More are made because the price is higher.",
      ],
      [
        "Supply has decreased, because shirts cost more.",
        "The cost of making a shirt has not changed.",
      ],
      ["Neither demand nor supply has changed.", "The singer changed people’s tastes."],
      ["Demand has increased, and sellers have moved along the supply curve.", null],
    ],
    "C",
    "The singer affects buyers. Sellers respond to the higher price.",
    "Did anything happen to the makers of shirts first?",
  ),
  question(
    "shift",
    1,
    "medium",
    "The government starts to pay bakers $1 for each loaf that they sell. What happens to the supply of bread?",
    [
      [
        "It shifts left, because the government now controls it.",
        "The bakers still decide.",
      ],
      ["It shifts right, because each loaf now costs bakers $1 less in effect.", null],
      [
        "It remains the same, and demand shifts right.",
        "Bakers receive the money, so begin with supply.",
      ],
      [
        "It becomes vertical, because the payment is fixed.",
        "The payment is fixed for each loaf, not for the total.",
      ],
    ],
    "D",
    "A subsidy lowers the cost of every unit.",
    "Is a subsidy good news or bad news for costs?",
  ),
  question(
    "why",
    2,
    "medium",
    "A potter’s marginal costs for her first four bowls are $8, $11, $15, and $22. How many bowls does she offer at a price of $16?",
    [
      ["1", "The second and third bowls are also worth making."],
      ["2", "The third bowl costs $15, which is less than $16."],
      ["3", null],
      ["4", "The fourth bowl costs $22."],
    ],
    "A",
    "She makes every bowl whose marginal cost is at most $16.",
    "Check each bowl against $16.",
  ),
  question(
    "market",
    3,
    "hard",
    "Farm Y leaves the market. The price remains at $10. What happens?",
    [
      ["The market supply curve shifts left, and 30 jars are offered at $10.", null],
      [
        "The quantity supplied falls along the same market curve.",
        "The number of sellers shifts the curve.",
      ],
      ["Farm X raises its offer to 70 jars at $10.", "Its costs have not changed."],
      [
        "The market supply curve shifts left, and 40 jars are offered at $10.",
        "Forty is the amount that leaves.",
      ],
    ],
    "D",
    "Only Farm X remains, and it offers 30 jars at $10.",
    "Cover the column for Farm Y.",
    coop,
  ),
]);
