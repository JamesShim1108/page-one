import { bank as build, question, stimulus, table } from "../../../kit.js";

const sites = stimulus(
  table(
    "Three choices for a gym’s free floor (for one year, invented numbers)",
    ["Choice", "Total benefit", "Total cost"],
    [
      ["Climbing wall", "$90,000", "$72,000"],
      ["Pool", "$140,000", "$128,000"],
      ["Dance studio", "$64,000", "$41,000"],
    ],
  ),
);

export const bank = build("1.5", [
  question(
    "costs",
    1,
    "easy",
    "Which of the following is an implicit cost of going to college for a year?",
    [
      ["Tuition", "This is paid in money."],
      ["Wages from a job that you turned down", null],
      ["Fees for a parking permit", "This is an explicit cost."],
      ["The price of textbooks", "You pay a store for them."],
    ],
    "A",
    "No payment is made, but the wages are given up.",
    "Which one never appears on a bill?",
  ),
  question(
    "choose",
    1,
    "easy",
    "A decision cannot be divided into small increments. How should it be made?",
    [
      [
        "Take the option with the largest total benefit.",
        "It may have the largest cost as well.",
      ],
      ["Take the option with the smallest total cost.", "It may bring almost nothing."],
      [
        "Take the option that others choose most often.",
        "Their benefits and costs may differ from yours.",
      ],
      ["Take the option with the largest net benefit.", null],
    ],
    "B",
    "Net benefit counts what you gain and what you give up.",
    "Benefit alone is not enough. Neither is cost.",
  ),
  question(
    "choose",
    2,
    "medium",
    "Which choice should the gym make?",
    [
      ["The dance studio, because it leaves the most", null],
      [
        "The climbing wall, because its cost is in the middle",
        "The middle has no special meaning.",
      ],
      [
        "None of them, because all three have costs",
        "All three leave something after costs.",
      ],
      [
        "The pool, because it brings in the most money",
        "It also costs the most and leaves only $12,000.",
      ],
    ],
    "D",
    "The net benefits are $18,000, $12,000, and $23,000.",
    "Subtract in each row.",
    sites,
  ),
  question(
    "costs",
    2,
    "medium",
    "Ida runs a bookshop in a building that she owns. She could rent it to someone else for $24,000 a year. Her bills are $60,000 a year. What does the shop cost her in a year?",
    [
      ["$24,000", "This omits the bills."],
      ["$36,000", "Do not subtract the rent. She gives it up."],
      ["$84,000", null],
      ["$60,000", "This omits the rent that she could have."],
    ],
    "D",
    "The explicit costs, $60,000, and the implicit cost, $24,000, are both given up.",
    "What could the building earn without the shop?",
  ),
  question(
    "count",
    3,
    "medium",
    "Kai wants to spend an evening at a concert. Which amount should he omit when he works out the cost?",
    [
      ["The $25 fare for a taxi to the concert hall", "He pays it only if he goes."],
      [
        "The $40 that he could earn at work that evening",
        "He gives it up only if he goes.",
      ],
      ["The $18 parking fee at the concert hall", "He pays it only if he goes."],
      ["The $50 that he owes for this month’s phone bill", null],
    ],
    "B",
    "He owes the bill either way, so it does not affect the choice.",
    "Which one remains the same if he stays home?",
  ),
  question(
    "costs",
    3,
    "medium",
    "Lee is offered a free ticket to a game but would otherwise have earned $80 by working that evening. The bus costs $6. What is the opportunity cost of going?",
    [
      ["$0", "The ticket is free, but the evening is not."],
      ["$86", null],
      ["$80", "This omits the bus."],
      ["$6", "This omits the pay."],
    ],
    "A",
    "Lee gives up $80 of pay and $6 for the bus.",
    "List everything that changes if Lee goes.",
  ),
  question(
    "choose",
    3,
    "medium",
    "A bus company can add one route. The north route brings $300,000 and costs $260,000. The south route brings $220,000 and costs $170,000. The company picks north. What did it do?",
    [
      [
        "It made the best choice, because north brings in more.",
        "Compare what is left after costs.",
      ],
      [
        "It made the best choice, because both routes earn money.",
        "Only one can be chosen, so the better one counts.",
      ],
      ["It gave up $10,000 of net benefit.", null],
      ["It made a poor choice, because north has a loss.", "North leaves $40,000."],
    ],
    "D",
    "South would leave $50,000, and north leaves $40,000.",
    "Find both net benefits, and then compare.",
  ),
  question(
    "count",
    1,
    "hard",
    "A student writes: “Lunch costs $12 at the museum, so the visit costs me the $20 ticket plus $12.” At home, she would eat a lunch that costs $5. What is the error?",
    [
      ["Only the additional $7 for lunch is caused by the visit.", null],
      [
        "The ticket should be left out, because it will soon be a sunk cost.",
        "She has not bought it yet, so it still depends on the choice.",
      ],
      [
        "The cost of the lunch at home should be added as well.",
        "She will not pay for two lunches.",
      ],
      [
        "Lunch is never a part of the cost of a visit.",
        "A part of it is, if the visit makes lunch more expensive.",
      ],
    ],
    "D",
    "She would spend $5 on lunch in any case, so the visit costs $20 + $7 = $27.",
    "How much does the visit change what she spends on lunch?",
  ),
]);
