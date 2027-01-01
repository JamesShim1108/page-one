import { bank as build, question, stimulus, table } from "../../../kit.js";

const shops = stimulus(
  table(
    "Daily profits: Aria’s shop, Bento’s shop (invented numbers)",
    ["Aria’s choice", "Bento: Open late", "Bento: Close early"],
    [
      ["Open late", "$400, $300", "$700, $250"],
      ["Close early", "$200, $600", "$500, $450"],
    ],
  ),
);
const parks = stimulus(
  table(
    "Yearly profits in millions: Funland, Rideworld (invented numbers)",
    ["Funland’s choice", "Rideworld: Advertise", "Rideworld: Do not"],
    [
      ["Advertise", "$5, $8", "$12, $6"],
      ["Do not", "$7, $10", "$9, $9"],
    ],
  ),
);

export const bank = build("4.5", [
  question(
    "few",
    1,
    "easy",
    "What sets an oligopoly apart from other structures?",
    [
      ["Each firm is too small to matter.", "This is perfect competition."],
      ["Each firm’s profit depends on what its rivals do.", null],
      ["New firms can enter at any time.", "Barriers to entry are high."],
      ["Each firm sells at marginal cost.", "Its price is usually higher."],
    ],
    "A",
    "A few interdependent firms must think about each other.",
    "Consider two gas stations on one corner.",
  ),
  question(
    "nash",
    1,
    "easy",
    "What is a Nash equilibrium?",
    [
      [
        "The cell with the largest total payoff",
        "The players may not be able to stay there.",
      ],
      [
        "The cell in which both players get the same payoff",
        "Equal payoffs are not needed.",
      ],
      ["The cell that both players would choose together", "They choose separately."],
      ["The cell in which no player gains by moving alone", null],
    ],
    "B",
    "Each player’s choice is the best answer to the other’s.",
    "Ask each player: would you change your mind?",
  ),
  question(
    "read",
    2,
    "medium",
    "Which shop has a dominant strategy?",
    [
      ["Both shops, and it is to open late", null],
      ["Only Bento’s, which is to open late", "Aria’s has one as well."],
      ["Neither shop", "Compare each shop’s own numbers once more."],
      ["Only Aria’s, which is to close early", "Compare 400 with 200 and 700 with 500."],
    ],
    "D",
    "Aria: 400 beats 200, and 700 beats 500. Bento: 300 beats 250, and 600 beats 450.",
    "For Aria, compare the first numbers down each column. For Bento, compare the second numbers across each row.",
    shops,
  ),
  question(
    "nash",
    2,
    "medium",
    "What does each shop earn in the Nash equilibrium?",
    [
      ["Aria $500, Bento $450", "Both are better off here, but each would move away."],
      ["Aria $700, Bento $250", "Bento would move to $300."],
      ["Aria $400, Bento $300", null],
      ["Aria $200, Bento $600", "Aria would move to $400."],
    ],
    "D",
    "Both have a dominant strategy to open late.",
    "Find each shop’s best choice first.",
    shops,
  ),
  question(
    "read",
    3,
    "medium",
    "Does Funland have a dominant strategy?",
    [
      ["Yes, to advertise, because $12 is its largest payoff", "Check the other column."],
      ["Yes, not to advertise, because $7 is more than $5", "Check the other column."],
      [
        "Yes, to advertise, because Rideworld will advertise",
        "If Rideworld advertises, Funland does better without ads.",
      ],
      ["No, because its best choice depends on Rideworld", null],
    ],
    "B",
    "If Rideworld advertises, 7 beats 5. If it does not, 12 beats 9.",
    "Compare Funland’s numbers in each column.",
    parks,
  ),
  question(
    "nash",
    2,
    "medium",
    "What is the Nash equilibrium of this game?",
    [
      ["Both advertise.", "Funland would rather have $7 million than $5 million."],
      ["Funland does not advertise, and Rideworld does.", null],
      ["Neither one advertises.", "Both would change their choice."],
      [
        "Funland advertises, and Rideworld does not.",
        "Rideworld would rather have $8 million than $6 million.",
      ],
    ],
    "A",
    "Funland receives 7 rather than 5, and Rideworld receives 10 rather than 9.",
    "Test each cell. Does either player want to move?",
    parks,
  ),
  question(
    "few",
    3,
    "medium",
    "Why do cartels often fall apart?",
    [
      [
        "Their members earn no economic profit.",
        "They earn a great deal, as long as they hold together.",
      ],
      ["Their price is below marginal cost.", "It is far above it."],
      ["Each member can gain by selling more than it promised.", null],
      ["They have too many members to earn a profit.", "They can have as few as two."],
    ],
    "B",
    "At a high price, one more unit brings in more than it costs, so cheating pays.",
    "What would you do if everyone else kept the price high?",
  ),
  question(
    "change",
    2,
    "hard",
    "The town wants both shops to close early. It pays any shop that does so. What is the smallest whole-dollar payment that makes closing early a dominant strategy for both shops?",
    [
      ["$201", null],
      ["$151", "This is enough for Bento but not for Aria."],
      ["$200", "Aria would then be indifferent, and closing early would not be better."],
      ["$51", "This would change Bento’s choice in one case only."],
    ],
    "C",
    "Aria gives up $200 in both cases. Bento gives up $50 or $150. The payment must be more than the largest of these.",
    "How much does each shop lose by closing early, in each case?",
    shops,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "change",
    2,
    "hard",
    "Two firms agree to limit output. If its rival keeps the agreement, a firm earns 50 by keeping it and 70 by breaking it. If its rival breaks it, the firm earns 30 by keeping it and 40 by breaking it. Which fine for breaking it makes keeping it a dominant strategy?",
    [
      [
        "Only a fine greater than 70",
        "The fine has to beat the gain from breaking the agreement, not the whole payoff.",
      ],
      [
        "Any fine greater than 10",
        "This is enough only when the rival breaks the agreement.",
      ],
      ["Any fine greater than 20", null],
      [
        "A fine of 15, the average of the two gains",
        "With a rival that keeps the agreement, breaking it would still pay 70 − 15 = 55.",
      ],
    ],
    "B",
    "Breaking the agreement gains 20 in one case and 10 in the other. The fine must beat the larger gain.",
    "Find the gain from breaking the agreement in each case.",
    { bookOnly: true },
  ),
]);
