import { bank as build, question, stimulus, table } from "../../../kit.js";

const table1 = stimulus(
  table(
    "The market for kites (invented numbers)",
    ["Price", "Quantity demanded", "Quantity supplied"],
    [
      ["$4", "100", "40"],
      ["$6", "80", "60"],
      ["$7", "70", "70"],
      ["$9", "50", "90"],
    ],
  ),
);

export const bank = build("2.7", [
  question(
    "gap",
    2,
    "easy",
    "What happens at a price of $9?",
    [
      ["There is a shortage of 40 kites.", "Sellers offer more than buyers want."],
      ["There is a surplus of 40 kites.", null],
      ["The market is in equilibrium.", "This occurs at $7."],
      ["There is a surplus of 140 kites.", "Subtract, and do not add."],
    ],
    "A",
    "90 − 50 = 40 kites stay unsold, and the price will fall.",
    "Which column is larger in this row?",
    table1,
  ),
  question(
    "steps",
    1,
    "easy",
    "Supply increases, and demand does not change. What happens?",
    [
      ["The price and the quantity both rise.", "This follows an increase in demand."],
      ["The price rises, and the quantity falls.", "This follows a decrease in supply."],
      ["The price and the quantity both fall.", "This follows a decrease in demand."],
      ["The price falls, and the quantity rises.", null],
    ],
    "B",
    "Supply shifts right, so the market moves down along demand.",
    "Draw it: the crossing moves down and to the right.",
  ),
  question(
    "steps",
    3,
    "medium",
    "A disease kills many turkeys. Turkey and chicken are substitutes. What happens in the market for chicken?",
    [
      ["Demand shifts right, and the price rises.", null],
      [
        "Demand shifts left, and the price falls.",
        "People need something in place of turkey.",
      ],
      [
        "Supply shifts right, and the price falls.",
        "No new chicken farms are mentioned.",
      ],
      ["Supply shifts left, and the price rises.", "The chickens are healthy."],
    ],
    "D",
    "Turkey becomes more expensive, so buyers turn to chicken.",
    "Follow the story into the second market.",
  ),
  question(
    "size",
    3,
    "medium",
    "The supply of two goods falls by the same amount. The price of good A rises a lot, and the price of good B rises a little. What is the best explanation?",
    [
      ["Demand for A is more elastic.", "Elastic demand would hold the price down."],
      [
        "Demand for A shifted to the right as well.",
        "No such shift is needed to explain this.",
      ],
      ["Demand for A is more inelastic.", null],
      [
        "Supply of B is perfectly inelastic.",
        "The question is why buyers react differently.",
      ],
    ],
    "B",
    "Buyers of A do not give it up easily, so the price has to rise further.",
    "Who will walk away, the buyers of A or of B?",
  ),
  question(
    "both",
    3,
    "medium",
    "In a market, demand increases while supply decreases. What can be determined with certainty?",
    [
      [
        "The quantity rises, and the price is indeterminate.",
        "Both shifts push in the same direction for one of the two.",
      ],
      ["The price and the quantity both rise.", "The fall in supply cuts the quantity."],
      [
        "The price falls, and the quantity is indeterminate.",
        "Both shifts push the price up.",
      ],
      ["The price rises, and the quantity is indeterminate.", null],
    ],
    "C",
    "More demand and less supply both raise the price, but they push the quantity in opposite directions.",
    "Consider each shift alone, and then see where they agree.",
  ),
  question(
    "both",
    2,
    "medium",
    "A better printer cuts the cost of making posters. What happens to consumer surplus in the market for posters?",
    [
      ["It falls, because sellers now earn more on each poster.", "Follow the price."],
      ["It rises, because the price is lower and more are sold.", null],
      ["It falls, because more posters are sold.", "More sales add to it."],
      [
        "It remains the same, because demand has not shifted.",
        "Consumer surplus depends on the price as well.",
      ],
    ],
    "A",
    "Supply shifts right, so old buyers pay less, and new buyers join.",
    "What happens to the triangle under demand when the price falls?",
  ),
  question(
    "gap",
    3,
    "medium",
    "The price is stuck at $4 for a week, and then sellers may choose it freely. What happens?",
    [
      [
        "The price falls, because buyers want 100 kites.",
        "Many buyers and few kites push it the other way.",
      ],
      [
        "The price remains at $4, because sellers offer 40.",
        "Sixty wanted kites are missing.",
      ],
      ["The price rises to $7 as buyers compete for the missing 60 kites.", null],
      [
        "Demand shifts left until 40 kites are wanted.",
        "The curve does not move. Buyers move along it.",
      ],
    ],
    "B",
    "A shortage of 100 − 40 = 60 kites pushes the price up to equilibrium.",
    "Is there a shortage or a surplus at $4?",
    table1,
  ),
  question(
    "both",
    2,
    "hard",
    "Demand is P = 20 − Q, and supply is P = 4 + Q. Then supply shifts to P = Q. What happens to consumer surplus?",
    [
      ["It rises from $32 to $50.", null],
      ["It rises from $64 to $100.", "Take half of each rectangle."],
      ["It rises from $96 to $100.", "This is total spending before and after."],
      ["It rises from $32 to $72.", "Find the new quantity once more: 20 − Q = Q."],
    ],
    "D",
    "Before: Q = 8, P = 12, and ½ × 8 × 8 = 32. After: Q = 10, P = 10, and ½ × 10 × 10 = 50.",
    "Find each equilibrium first. The height of the triangle is 20 minus the price.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "size",
    3,
    "medium",
    "A frost reduces the supply of a good whose demand is very elastic. What happens?",
    [
      ["The quantity falls a lot, and the price rises a little.", null],
      [
        "The price and the quantity both rise a lot.",
        "A fall in supply lowers the quantity.",
      ],
      [
        "The price rises a lot, and the quantity falls a little.",
        "This happens when demand is inelastic.",
      ],
      [
        "The price falls a little, and the quantity falls a lot.",
        "When supply falls, the price rises.",
      ],
    ],
    "C",
    "Buyers leave quickly when the price rises, so the change falls mostly on the quantity.",
    "Elastic demand: the quantity moves. Inelastic demand: the price moves.",
    { bookOnly: true },
  ),
]);
