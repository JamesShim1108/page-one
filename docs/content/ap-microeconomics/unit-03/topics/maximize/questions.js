import { bank as build, question, stimulus, table } from "../../../kit.js";

const jam = stimulus(
  table(
    "A jam maker who can sell any amount at $9 a jar (invented numbers)",
    ["Jars", "Total cost"],
    [
      ["0", "$10"],
      ["1", "$15"],
      ["2", "$18"],
      ["3", "$23"],
      ["4", "$31"],
      ["5", "$42"],
    ],
  ),
);

export const bank = build("3.5", [
  question(
    "rule",
    1,
    "easy",
    "At which quantity is a firm’s profit largest?",
    [
      ["Where total revenue is largest", "More revenue may come with even more cost."],
      ["Where marginal revenue equals marginal cost", null],
      ["Where marginal cost is lowest", "Units after this one can still add to profit."],
      [
        "Where average total cost is lowest",
        "The next unit may still bring in more than it costs.",
      ],
    ],
    "D",
    "Until then, each unit adds more to revenue than to cost.",
    "Consider one more unit.",
  ),
  question(
    "rule",
    1,
    "easy",
    "A firm’s marginal revenue is $12, and its marginal cost is $8. What should it do?",
    [
      ["Make less", "It would lose $4 on each unit that it gives up."],
      ["Stop making anything", "The next unit adds to profit."],
      ["Change nothing", "Profit can still grow."],
      ["Make more", null],
    ],
    "A",
    "The next unit brings in $4 more than it costs.",
    "Which is larger, what comes in or what goes out?",
  ),
  question(
    "rule",
    2,
    "medium",
    "How many jars should the jam maker produce?",
    [
      ["4", null],
      ["3", "The fourth jar costs $8 and brings in $9."],
      ["5", "The fifth jar costs $11 and brings in $9."],
      [
        "2",
        "The marginal cost is lowest here, but the third jar costs $5 and brings in $9.",
      ],
    ],
    "D",
    "The marginal costs are $5, $3, $5, $8, and $11, so 4 is the last jar that costs less than $9.",
    "Find the marginal cost of each jar, and compare it with $9.",
    jam,
  ),
  question(
    "rule",
    2,
    "medium",
    "What is the largest profit that the jam maker can make?",
    [
      ["$36", "This is the total revenue from 4 jars."],
      ["$15", "This omits the fixed cost."],
      ["$5", null],
      ["$3", "This is the profit from 5 jars."],
    ],
    "D",
    "At 4 jars, 4 × 9 − 31 = $5.",
    "Find the best quantity first.",
    jam,
  ),
  question(
    "fixed",
    3,
    "medium",
    "A firm maximizes its profit at 80 units. Then its annual license fee increases. What should it do in the short run?",
    [
      [
        "Make more, to earn back the fee",
        "The unit after 80 costs more than it brings in.",
      ],
      ["Make less, to save on costs", "The fee does not become smaller."],
      ["Raise its price by the fee divided by 80", "The fee does not change MR or MC."],
      ["Still make 80 units", null],
    ],
    "B",
    "The fee is a fixed cost, so marginal revenue and marginal cost are what they were.",
    "Does the fee change the cost of the next unit?",
  ),
  question(
    "wrong",
    3,
    "medium",
    "A manager says, “We should make 500 units, because our cost per unit is lowest there.” The price is above the marginal cost at 500. What is the error in this reasoning?",
    [
      [
        "The firm should make fewer than 500, to raise the price.",
        "The information provided does not indicate that it can set the price.",
      ],
      ["The firm should make more, because the next unit still adds to profit.", null],
      [
        "The firm should stop, because its price is above its cost.",
        "This is a reason to produce.",
      ],
      [
        "Nothing, because the lowest cost gives the largest profit.",
        "Profit per unit is large, but more units may add to the total.",
      ],
    ],
    "A",
    "As long as the price is above marginal cost, another unit brings in more than it costs.",
    "Compare price with marginal cost at 500, not with average cost.",
  ),
  question(
    "rule",
    2,
    "medium",
    "At its present output, a firm’s marginal revenue is $20, and its marginal cost is $26. What happens to profit if it makes one unit less?",
    [
      ["It falls by $20.", "The firm also saves the cost of the unit."],
      ["It falls by $6.", "Check which number is larger."],
      ["It rises by $6.", null],
      ["It rises by $26.", "The firm also loses the revenue of the unit."],
    ],
    "B",
    "The firm gives up $20 and saves $26.",
    "What does it lose, and what does it save?",
  ),
  question(
    "wrong",
    3,
    "hard",
    "A tax of $2 on each jar is added, and the price remains at $9. What is the best quantity now?",
    [
      ["3, because the fourth jar now costs $10", null],
      ["2, because the tax halves the output", "Compare each new marginal cost with $9."],
      [
        "5, because the firm must sell more to pay the tax",
        "The fifth jar would now cost $13.",
      ],
      [
        "4, because the tax is the same for every jar",
        "It raises the cost of each additional jar.",
      ],
    ],
    "D",
    "The marginal costs become $7, $5, $7, $10, and $13.",
    "Add $2 to every marginal cost.",
    jam,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "fixed",
    2,
    "medium",
    "A firm maximizes its profit at 200 units and earns $500 a month. Its monthly rent falls by $100. What is its best choice now?",
    [
      ["200 units, for a profit of $600", null],
      [
        "More than 200 units, because the rent is lower",
        "Rent does not change MR or MC, so the best quantity stays the same.",
      ],
      [
        "200 units, for a profit of $500",
        "The quantity is correct, but lower rent raises the profit.",
      ],
      ["Fewer than 200 units, for a profit of $600", "MR = MC still holds at 200 units."],
    ],
    "B",
    "A fixed cost changes how much profit there is, but not the quantity at which it is largest.",
    "Check whether MR or MC has changed.",
    { bookOnly: true },
  ),
]);
