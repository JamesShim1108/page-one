import { bank as build, question, stimulus, table } from "../../../kit.js";

const rides = stimulus(
  table(
    "What rides are worth to Zoe (each ride costs $4; invented numbers)",
    ["Ride", "Marginal benefit"],
    [
      ["1st", "$9"],
      ["2nd", "$7"],
      ["3rd", "$4"],
      ["4th", "$2"],
      ["5th", "$0"],
    ],
  ),
);
const snacks = stimulus(
  table(
    "Marginal utility for Theo (invented numbers)",
    ["Unit", "Bagels ($2 each)", "Smoothies ($4 each)"],
    [
      ["1st", "20", "48"],
      ["2nd", "16", "32"],
      ["3rd", "10", "24"],
      ["4th", "6", "12"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "margin",
    1,
    "easy",
    "What does marginal cost mean?",
    [
      ["The total cost divided by the number of units", "This is an average."],
      ["The cost of one additional unit", null],
      ["A cost that has already been paid", "This is a sunk cost."],
      [
        "The lowest cost at which something can be made",
        "Marginal does not mean minimum.",
      ],
    ],
    "D",
    "Marginal always means additional.",
    "Consider “one more.”",
  ),
  question(
    "sunk",
    1,
    "easy",
    "Which is a sunk cost for a student who is deciding whether to go to tonight’s class?",
    [
      ["The bus fare to class tonight", "This can still be avoided."],
      ["The hour that the class will take", "This is given up only if she goes."],
      ["The movie that she will miss", "This is a part of the opportunity cost."],
      ["The tuition that she paid in August", null],
    ],
    "A",
    "The tuition is gone whether she goes or not.",
    "Which one is the same in both cases?",
  ),
  question(
    "margin",
    2,
    "medium",
    "How many rides should Zoe take?",
    [
      ["3", null],
      ["4", "The fourth ride is worth $2 and costs $4."],
      ["5", "She would pay $4 for a ride that is worth nothing to her."],
      ["2", "The third ride is worth exactly what it costs, so she can go on."],
    ],
    "D",
    "The third ride’s marginal benefit, $4, equals its marginal cost.",
    "Compare each ride with $4.",
    rides,
  ),
  question(
    "margin",
    2,
    "medium",
    "The park starts to charge $12 at the gate, and rides then cost nothing. Zoe has paid at the gate. How many rides should she take now?",
    [
      [
        "1, because the first ride alone is worth less than $12",
        "The $12 is sunk once she is inside.",
      ],
      [
        "2, because she paid $12 and must get her money back",
        "The gate fee does not change with the next ride.",
      ],
      ["5, because no ride costs more than it is worth", null],
      [
        "3, because the best number does not depend on prices",
        "It does. The price of a ride has fallen to zero.",
      ],
    ],
    "D",
    "With a marginal cost of $0, she continues until the marginal benefit is $0.",
    "What does one more ride cost her now?",
    rides,
  ),
  question(
    "budget",
    2,
    "medium",
    "Theo has $16. Which combination maximizes his utility?",
    [
      [
        "4 bagels and 2 smoothies",
        "The fourth bagel gives 3 utils per dollar, and a third smoothie gives 6.",
      ],
      ["1 bagel and 3 smoothies", "This leaves $2 that he could use."],
      [
        "0 bagels and 4 smoothies",
        "The first bagels give more per dollar than the fourth smoothie.",
      ],
      ["2 bagels and 3 smoothies", null],
    ],
    "B",
    "By utility per dollar, he chooses 12, 10, 8, 8, and 6. These cost $16 in all.",
    "Divide each number by the price, and spend on the largest first.",
    snacks,
  ),
  question(
    "budget",
    3,
    "medium",
    "Lin spends all her money on tea and scones. Her last tea gave 12 utils per dollar, and her last scone gave 9. What should she do?",
    [
      ["Buy more scones, because they give less", "This would lower her total utility."],
      ["Buy more tea and fewer scones", null],
      ["Buy less of both", "Unspent money gives no utility here."],
      [
        "Change nothing, because she has spent everything",
        "She can still move money from one good to the other.",
      ],
    ],
    "A",
    "A dollar moved from scones to tea gains about 12 and loses about 9.",
    "Where does the last dollar do more?",
  ),
  question(
    "total",
    2,
    "medium",
    "A person’s total utility from cups of coffee is 10, 18, 23, 23, and 20 for the first five cups. What is true?",
    [
      [
        "The marginal utility of the fourth cup is 23.",
        "This is the total after four cups.",
      ],
      ["Total utility falls from the second cup on.", "It rises until the third cup."],
      ["The marginal utility of the fifth cup is −3.", null],
      ["Marginal utility rises until the third cup.", "It is 10, 8, and 5."],
    ],
    "D",
    "Marginal utility is the change in the total: 20 − 23 = −3.",
    "Subtract each total from the next.",
  ),
  question(
    "budget",
    3,
    "hard",
    "Theo has spent his $16 to maximize utility. The price of a smoothie then falls to $3. What does the utility-maximizing rule imply about his next step?",
    [
      ["Look at smoothies first, because each dollar spent on them buys more", null],
      [
        "Buy more bagels, because smoothies have lost value",
        "The utility is the same. Only the price has changed.",
      ],
      [
        "Change nothing, because his marginal utilities are the same",
        "The rule compares utility per dollar, and that has changed.",
      ],
      [
        "Buy fewer smoothies, because he needs less money for the same number",
        "They now give more for each dollar.",
      ],
    ],
    "B",
    "The third smoothie now gives 24 ÷ 3 = 8 utils per dollar in place of 6, so the balance tips toward smoothies.",
    "Which side of the rule changes when a price falls?",
    snacks,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "sunk",
    1,
    "medium",
    "You paid $60 for a yearly pool pass. On a cold day, should the $60 affect your decision to go?",
    [
      [
        "Yes, because staying at home wastes the $60",
        "The $60 cannot be recovered by going.",
      ],
      [
        "Yes, because each visit lowers the cost per visit",
        "The cost per visit falls, but the total that you paid stays the same.",
      ],
      ["No, because it is gone whether you go or not", null],
      [
        "No, because $60 is too small to matter",
        "The size is not the reason. A sunk cost of any size should be ignored.",
      ],
    ],
    "A",
    "The $60 is a sunk cost. Compare only the benefits and costs of going today.",
    "Ask whether the cost changes with the choice.",
    { bookOnly: true },
  ),
  question(
    "total",
    2,
    "medium",
    "A person’s total utility from the first five tacos is 12, 21, 27, 30, and 30. What is the marginal utility of the third taco?",
    [
      ["6", null],
      ["27", "This is the total utility of three tacos."],
      ["9", "This is the marginal utility of the second taco."],
      ["3", "This is the marginal utility of the fourth taco."],
    ],
    "B",
    "Marginal utility is the change in total utility: 27 − 21 = 6.",
    "Subtract the total before the unit from the total after it.",
    { bookOnly: true },
  ),
]);
