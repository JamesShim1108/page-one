import { bank as build, question, stimulus, table } from "../../../kit.js";

const schedule = stimulus(
  table(
    "The market for umbrellas",
    ["Price", "Quantity demanded", "Quantity supplied"],
    [
      ["$8", "90", "30"],
      ["$10", "75", "45"],
      ["$12", "60", "60"],
      ["$14", "45", "75"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "balance",
    1,
    "easy",
    "What is the equilibrium price?",
    [
      ["$10", "At $10, buyers want 75, and sellers offer 45."],
      ["$12", null],
      ["$8", "At $8, there is a large shortage."],
      ["$14", "At $14, sellers offer 30 more than buyers want."],
    ],
    "A",
    "At $12, quantity demanded and quantity supplied are both 60.",
    "Find the row where the two quantities are equal.",
    schedule,
  ),
  question(
    "gaps",
    2,
    "easy",
    "There is a surplus in a market. What will happen to the price if it is free to adjust?",
    [
      [
        "It will rise until the surplus is gone.",
        "A higher price would make the surplus larger.",
      ],
      [
        "It will remain the same, because demand has not changed.",
        "Unsold goods give sellers a reason to act.",
      ],
      ["It will fall to zero.", "It stops falling at equilibrium."],
      ["It will fall until the surplus is gone.", null],
    ],
    "A",
    "Sellers with unsold goods cut the price. Buyers then want more, and sellers offer less.",
    "What would you do with a full stockroom?",
  ),
  question(
    "one",
    3,
    "easy",
    "The demand for rental homes in a city increases. What happens to the equilibrium rent and the number of homes rented?",
    [
      ["Both rise.", null],
      [
        "Rent rises, and the number falls.",
        "This is what a decrease in supply would do.",
      ],
      [
        "Rent falls, and the number rises.",
        "This is what an increase in supply would do.",
      ],
      ["Both fall.", "This is what a decrease in demand would do."],
    ],
    "B",
    "The demand curve shifts right, and the market moves up along the supply curve.",
    "Draw it: which way does the crossing point move?",
  ),
  question(
    "gaps",
    3,
    "medium",
    "What happens in this market if the price is $10?",
    [
      ["There is a surplus of 30 umbrellas.", "Buyers want more than sellers offer."],
      ["There is a shortage of 75 umbrellas.", "This is the quantity demanded."],
      ["There is a shortage of 30 umbrellas.", null],
      ["There is a shortage of 15 umbrellas.", "This compares $10 with $12."],
    ],
    "A",
    "At $10, quantity demanded is 75, and quantity supplied is 45. 75 − 45 = 30.",
    "Subtract the smaller quantity from the larger one.",
    schedule,
  ),
  question(
    "one",
    3,
    "medium",
    "Farms use a new seed that doubles the wheat from each field. What happens in the market for wheat?",
    [
      [
        "The price rises, and the quantity rises.",
        "This would follow an increase in demand.",
      ],
      [
        "The price falls, and the quantity falls.",
        "This would follow a decrease in demand.",
      ],
      [
        "The price rises, and the quantity falls.",
        "This would follow a decrease in supply.",
      ],
      ["The price falls, and the quantity rises.", null],
    ],
    "B",
    "Better technology shifts supply to the right, and the market moves down along the demand curve.",
    "Which side of the market uses the seed?",
  ),
  question(
    "one",
    2,
    "medium",
    "The price of coffee rises because of a frost in Brazil. A student writes, “The higher price then reduces demand, so the demand curve shifts left.” What is the error in this reasoning?",
    [
      [
        "The frost shifts demand and not supply.",
        "The frost destroys the crop, so it shifts supply.",
      ],
      ["Only the quantity demanded falls. The curve stays.", null],
      [
        "Demand shifts to the right when the price rises.",
        "Price does not shift demand either way.",
      ],
      ["The price of coffee falls after a frost.", "Less coffee means a higher price."],
    ],
    "A",
    "One event shifted one curve. Buyers respond to the new price by moving along theirs.",
    "Is price a determinant of demand?",
  ),
  question(
    "two",
    3,
    "medium",
    "In the market for electric cars, demand increases and supply increases at the same time. What can be determined with certainty?",
    [
      ["Both the price and the quantity rise.", "The price could go either way."],
      [
        "The price rises, and the quantity is indeterminate.",
        "Both shifts raise the quantity.",
      ],
      ["The quantity rises, and the price is indeterminate.", null],
      [
        "The price falls, and the quantity rises.",
        "This is true only if supply shifts by more.",
      ],
    ],
    "D",
    "Both shifts push the quantity up. They push the price in opposite directions, so it depends on which one is larger.",
    "Find the effect of each shift, and look for the one on which they agree.",
  ),
  question(
    "two",
    3,
    "hard",
    "The equilibrium price of beef rises, and the equilibrium quantity remains about the same. Which pair of changes could explain this?",
    [
      ["Demand increased, and supply decreased.", null],
      ["Demand and supply both decreased.", "The quantity would have fallen."],
      ["Demand decreased, and supply increased.", "The price would have fallen."],
      ["Demand and supply both increased.", "The quantity would have risen."],
    ],
    "B",
    "Both of these push the price up. One raises the quantity, and the other lowers it, so the two can cancel.",
    "Which two shifts both raise the price?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "balance",
    2,
    "easy",
    "At a price of $7, buyers want 90 tickets, and sellers offer 50. Which statement is true?",
    [
      [
        "The price is above equilibrium, and there is a surplus of 40 tickets.",
        "Buyers want more than sellers offer, which is a shortage.",
      ],
      [
        "The price is below equilibrium, and there is a shortage of 90 tickets.",
        "The shortage is the difference between 90 and 50.",
      ],
      ["The price is below equilibrium, and there is a shortage of 40 tickets.", null],
      [
        "The market is in equilibrium, because 50 tickets are sold.",
        "At equilibrium, the two quantities are equal.",
      ],
    ],
    "A",
    "The shortage is 90 − 50 = 40 tickets, and it pushes the price up.",
    "Compare the quantity demanded with the quantity supplied.",
    { bookOnly: true },
  ),
]);
