import { bank as build, question, stimulus, market } from "../../../kit.js";

const pots = stimulus(
  market(
    "The market for clay pots (invented numbers)",
    "Demand falls from $16 and supply rises from $4. They cross at 6 pots and $10.",
    { demand: [16, 1], supply: [4, 1], window: [14, 18], ticks: [2, 2] },
  ),
);
const taxed = stimulus(
  market(
    "A tax in the market for clay pots (invented numbers)",
    "Demand falls from $16, and supply rises from $4. A dashed supply curve with the tax rises from $8. It crosses demand at 4 pots and $12.",
    {
      demand: [16, 1],
      supply: [4, 1],
      window: [14, 18],
      ticks: [2, 2],
      more: {
        functions: [
          {
            expr: "8 + x",
            domain: [0, 9.6],
            label: "S + tax",
            labelPosition: "nw",
            dashed: true,
            color: 2,
          },
        ],
      },
    },
  ),
);

export const bank = build("2.8", [
  question(
    "controls",
    1,
    "easy",
    "The equilibrium rent in a town is $900. Which price control would be binding?",
    [
      ["A price ceiling of $1,000", "The market is already below this."],
      ["A price ceiling of $800", null],
      ["A price ceiling of $950", "At $900, no one notices it."],
      ["A price floor of $700", "The market is already above this."],
    ],
    "D",
    "A ceiling matters only if it is below the equilibrium price.",
    "Which one forbids a rent of $900?",
  ),
  question(
    "tax",
    1,
    "easy",
    "What is the deadweight loss of a tax?",
    [
      [
        "The revenue that the government collects",
        "This money still exists. It has only moved.",
      ],
      ["The higher price that buyers pay", "This is a part of the burden."],
      [
        "The cost of collecting the tax",
        "This is a real cost, but it is not what the term means.",
      ],
      ["The surplus lost on units that are no longer traded", null],
    ],
    "A",
    "These units were worth more than they cost, and now no one makes them.",
    "Who receives the deadweight loss?",
  ),
  question(
    "controls",
    2,
    "medium",
    "The government sets a price floor of $12. How many pots are sold?",
    [
      ["4", null],
      ["8", "This is the number that sellers offer at $12."],
      ["12", "This is the price."],
      ["6", "This is the number without the floor."],
    ],
    "D",
    "At $12, buyers want 16 − 12 = 4 pots, and no one can make them buy more.",
    "Which side is smaller at $12?",
    pots,
  ),
  question(
    "tax",
    2,
    "medium",
    "How much does the government collect?",
    [
      ["$8", "This is what sellers keep for each pot."],
      ["$24", "This uses the old quantity."],
      ["$16", null],
      ["$48", "This is what buyers pay in total."],
    ],
    "D",
    "The tax is 8 − 4 = $4 a pot, and 4 pots are sold.",
    "Find the vertical distance between the two supply curves first.",
    taxed,
  ),
  question(
    "tax",
    2,
    "medium",
    "What is the deadweight loss of this tax?",
    [
      ["$16", "This is the tax revenue."],
      ["$8", "Take half of the rectangle."],
      ["$2", "The base is 2, and the height is the tax."],
      ["$4", null],
    ],
    "B",
    "The triangle runs from 4 to 6 pots, with a height of $4, and ½ × 2 × 4 = 4.",
    "How many pots are no longer sold?",
    taxed,
  ),
  question(
    "burden",
    3,
    "medium",
    "Demand for cigarettes is inelastic, and supply is elastic. The government taxes the sellers. Who carries most of the burden?",
    [
      [
        "The sellers, because the law tells them to pay",
        "The law does not decide who carries the burden.",
      ],
      ["The buyers, because they respond less to price", null],
      [
        "No one, because the government spends the money",
        "The burden is there whatever happens to the money.",
      ],
      ["Both sides equally, because it is one tax", "The split depends on elasticity."],
    ],
    "A",
    "Buyers do not cut back much, so sellers can pass most of the tax on to them.",
    "Who has fewer ways to escape?",
  ),
  question(
    "subsidy",
    3,
    "medium",
    "The government pays $4 for each pot that is made. What happens?",
    [
      ["6 pots are sold, and buyers pay $6.", "The subsidy changes the quantity."],
      ["10 pots are sold, and buyers pay $6.", "Set 16 − Q equal to Q."],
      ["8 pots are sold, and buyers pay $8.", null],
      ["8 pots are sold, and buyers pay $12.", "This is what sellers receive."],
    ],
    "D",
    "Supply becomes P = Q. It meets demand where 16 − Q = Q, at 8 pots and $8.",
    "Lower the supply curve by $4, and find the new crossing.",
    pots,
  ),
  question(
    "controls",
    3,
    "hard",
    "A price ceiling of $7 is set. A student says that all buyers are better off, because pots are cheaper. What is the error?",
    [
      ["Only 3 pots are offered, so some buyers who value them highly get none.", null],
      [
        "The ceiling has no effect, because it is below equilibrium.",
        "This is exactly when it has an effect.",
      ],
      ["Pots are more expensive after a ceiling.", "The legal price is lower."],
      [
        "Consumer surplus must fall under every ceiling.",
        "Here it rises, from $18 to $22.50.",
      ],
    ],
    "B",
    "At $7, sellers offer 7 − 4 = 3 pots, and buyers want 9. Those who find one gain, and the others lose.",
    "How many pots are there for the buyers?",
    pots,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "burden",
    1,
    "medium",
    "A $4 tax is collected from sellers. A new law collects the same tax from buyers. What happens to the burden of the tax?",
    [
      [
        "It disappears, because the price falls by $4.",
        "The price that sellers receive may fall, but the tax is still paid.",
      ],
      [
        "It moves entirely to buyers.",
        "The law says who sends the money. Elasticity decides who carries the burden.",
      ],
      ["It is divided between buyers and sellers as before.", null],
      [
        "It moves entirely to sellers.",
        "Sellers still pay a part, and buyers still pay a part.",
      ],
    ],
    "B",
    "The split depends on how elastic demand and supply are, not on who sends the payment.",
    "Ask whether the law changed the elasticities.",
    { bookOnly: true },
  ),
  question(
    "subsidy",
    1,
    "medium",
    "Why does a subsidy cause a deadweight loss in a market that was already efficient?",
    [
      [
        "Buyers pay a higher price than before.",
        "A subsidy lowers the price that buyers pay.",
      ],
      ["Some of the added units cost more to make than they are worth to buyers.", null],
      [
        "Fewer units are sold than before.",
        "More units are sold, and that is where the loss comes from.",
      ],
      [
        "The government collects too much revenue.",
        "The government pays out money. It does not collect any.",
      ],
    ],
    "A",
    "The subsidy pushes output past the point where the marginal benefit equals the marginal cost.",
    "Too much output can be as wasteful as too little.",
    { bookOnly: true },
  ),
]);
