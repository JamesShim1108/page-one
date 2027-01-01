import { bank as build, question, stimulus, table } from "../../../kit.js";

const trio = stimulus(
  table(
    "Tickets wanted at each price (invented numbers)",
    ["Price", "Ana", "Bo", "Cy"],
    [
      ["$20", "1", "0", "0"],
      ["$15", "2", "1", "0"],
      ["$10", "3", "3", "2"],
      ["$5", "4", "5", "6"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "why",
    1,
    "easy",
    "The price of oranges rises, and people buy more apples in their place. What is this called?",
    [
      ["The income effect", "This is about how far a paycheck goes."],
      ["The substitution effect", null],
      [
        "An increase in the supply of apples",
        "Buyers have changed here, not the growers.",
      ],
      ["Diminishing marginal utility", "This concerns the value of one more orange."],
    ],
    "A",
    "Apples have become the better deal, so buyers switch to them.",
    "What do people do with the alternative?",
  ),
  question(
    "shift",
    1,
    "easy",
    "Which change moves buyers along the demand curve for bicycles and does not shift it?",
    [
      ["A rise in people’s incomes", "Income shifts the curve."],
      ["A new report on the health benefits of cycling", "Tastes shift the curve."],
      [
        "A rise in the price of bus fares",
        "Buses are a substitute, so the curve shifts.",
      ],
      ["A fall in the price of bicycles", null],
    ],
    "B",
    "The good’s own price is on the axis, so a change in it is a move along the curve.",
    "Which of the following is already on the graph?",
  ),
  question(
    "add",
    2,
    "medium",
    "What is the market’s quantity demanded at $10?",
    [
      ["8", null],
      ["12", "This adds the quantities at $15 as well."],
      ["30", "Do not add the prices."],
      ["3", "This is the largest amount that one person wants."],
    ],
    "D",
    "At $10, the three want 3 + 3 + 2 = 8 tickets.",
    "Read across one row.",
    trio,
  ),
  question(
    "shift",
    3,
    "medium",
    "A town’s only movie theater closes. What happens to the demand for streaming services there?",
    [
      ["It falls, because people watch fewer films.", "They watch in another way."],
      [
        "It does not change, but the quantity demanded rises.",
        "The price of streaming has not changed.",
      ],
      ["It rises, because the closest substitute is gone.", null],
      [
        "It rises only if the streaming services cut their prices.",
        "Their own price would not shift demand.",
      ],
    ],
    "D",
    "Fewer substitutes make people want more of the good at every price.",
    "What did theater visitors do on Friday nights?",
  ),
  question(
    "why",
    2,
    "medium",
    "A family spends a third of its income on rent. The rent rises by 20%, and the family also buys fewer clothes. Which idea explains the fall in clothes?",
    [
      [
        "The substitution effect, because rent and clothes are alike",
        "They do not replace each other.",
      ],
      [
        "The law of supply, because clothes cost more to make",
        "Nothing has happened to the makers of clothes.",
      ],
      [
        "Diminishing marginal utility, because the family is tired of clothes",
        "Its tastes have not changed.",
      ],
      ["The income effect, because the same pay now buys less", null],
    ],
    "B",
    "The higher rent leaves less money for everything else.",
    "How much is left after the rent is paid?",
  ),
  question(
    "shift",
    3,
    "medium",
    "When incomes fall, a store sells more store-brand cereal and less name-brand cereal. What does this indicate about the two goods?",
    [
      [
        "Both cereals are normal goods.",
        "Sales of a normal good fall when incomes fall.",
      ],
      ["The store brand is an inferior good.", null],
      [
        "The store brand is a complement of the name brand.",
        "People eat one in place of the other.",
      ],
      ["Both cereals are inferior goods.", "Only one of them sold better."],
    ],
    "A",
    "Demand for it rises when incomes fall.",
    "Which way did each one move compared with income?",
  ),
  question(
    "shift",
    4,
    "medium",
    "Demand for umbrellas shifts right. What does this mean on a graph?",
    [
      [
        "People buy more umbrellas because the price is lower.",
        "That is a move along one curve.",
      ],
      [
        "The curve becomes steeper but goes through the same point.",
        "A shift moves every point.",
      ],
      ["At each price, people want more umbrellas than before.", null],
      ["At each quantity, people will pay less than before.", "They will pay more."],
    ],
    "B",
    "A shift changes the quantity at every price.",
    "Hold the price still, and read across.",
  ),
  question(
    "add",
    3,
    "hard",
    "A fourth person, who wants 2 tickets at any price from $5 to $20, joins this market. What happens?",
    [
      [
        "The market demand curve shifts right by 2 tickets at each of these prices.",
        null,
      ],
      [
        "The market demand curve does not change, because no one’s tastes changed.",
        "The number of buyers is a reason for a shift.",
      ],
      [
        "The market demand curve moves up by $2.",
        "Add to the quantities rather than to the price.",
      ],
      ["The market quantity doubles at $20 only.", "It rises from 1 to 3 at $20."],
    ],
    "C",
    "One more column adds 2 to every total.",
    "Add a column to the table.",
    trio,
  ),
]);
