import { bank as build, question, stimulus, table } from "../../../kit.js";

const lawn = stimulus(
  table(
    "A lawn service that is paid $20 for each lawn (invented numbers)",
    ["Workers", "Lawns a day"],
    [
      ["1", "9"],
      ["2", "17"],
      ["3", "24"],
      ["4", "30"],
      ["5", "35"],
      ["6", "39"],
    ],
  ),
);
const inputs = stimulus(
  table(
    "The last unit of each input at a print shop (invented numbers)",
    ["Input", "Marginal product (posters)", "Price per day"],
    [
      ["Labor", "80", "$100"],
      ["Presses", "120", "$200"],
    ],
  ),
);

export const bank = build("5.3", [
  question(
    "rule",
    1,
    "easy",
    "How many workers should a firm hire to maximize its profit?",
    [
      [
        "As many as it can pay with its revenue",
        "Some of them may cost more than they bring in.",
      ],
      ["Until marginal revenue product equals marginal resource cost", null],
      ["Until the average product is at its peak", "This ignores prices and wages."],
      [
        "Until the marginal product of labor is zero",
        "The last ones would add nothing and still cost a wage.",
      ],
    ],
    "D",
    "Up to there, each worker adds more to revenue than to cost.",
    "It is MR = MC for workers.",
  ),
  question(
    "taker",
    1,
    "easy",
    "What does the labor supply curve look like to a small firm in a competitive labor market?",
    [
      ["Vertical", "This would mean a fixed number of workers."],
      ["Upward-sloping", "This is the supply curve of the entire market."],
      ["Downward-sloping", "This is a demand curve."],
      ["Horizontal at the market wage", null],
    ],
    "A",
    "The firm can hire as many people as it wants at that wage.",
    "Must a small firm raise its wage to hire one more?",
  ),
  question(
    "rule",
    2,
    "medium",
    "The wage is $110 a day. How many workers should the lawn service hire?",
    [
      ["4", null],
      ["5", "The fifth adds 5 × 20 = $100, less than the wage."],
      ["6", "The sixth adds only $80."],
      ["3", "The fourth adds 6 × 20 = $120, more than the wage."],
    ],
    "D",
    "The marginal revenue products are $180, $160, $140, $120, $100, and $80.",
    "Find the lawns that each worker adds, multiply by $20, and compare with $110.",
    lawn,
  ),
  question(
    "rule",
    3,
    "medium",
    "The wage is $110, and the price of a lawn rises to $25. How many workers are hired now?",
    [
      ["4, because the wage is the same", "Each lawn is now worth more."],
      [
        "6, because every worker is now worth more than the wage",
        "The sixth adds 4 × 25 = $100.",
      ],
      ["5, because the fifth now adds $125", null],
      ["3, because fewer people want a mowed lawn", "Avoid estimating. Use the new MRP."],
    ],
    "D",
    "The fifth adds 5 × 25 = $125, and the sixth adds $100.",
    "Multiply each marginal product by $25.",
    lawn,
  ),
  question(
    "mix",
    2,
    "medium",
    "What should the print shop do to make the same output at a lower cost?",
    [
      [
        "Use more presses and less labor, because 120 is more than 80",
        "A press also costs twice as much.",
      ],
      ["Use more of both", "This would raise its output and its cost."],
      ["Change nothing, because each input makes posters", "Compare posters per dollar."],
      ["Use more labor and fewer presses, because labor makes more per dollar", null],
    ],
    "B",
    "Labor makes 80 ÷ 100 = 0.8 posters per dollar, and presses make 120 ÷ 200 = 0.6.",
    "Divide each marginal product by its price.",
    inputs,
  ),
  question(
    "taker",
    3,
    "medium",
    "The only cable company in a city hires janitors in a market with thousands of employers. Which of the following statements is correct?",
    [
      [
        "It is a wage maker, because it is a monopoly.",
        "Its power is in another market.",
      ],
      ["It is a wage taker, although it is a monopoly.", null],
      [
        "Its MRP for janitors equals marginal product × price.",
        "A monopoly must use MR.",
      ],
      [
        "It hires janitors where MRP is above the wage.",
        "It continues until they are equal.",
      ],
    ],
    "A",
    "It is large in the market for cable and small in the market for janitors.",
    "In which market does it have power?",
  ),
  question(
    "rule",
    3,
    "medium",
    "A firm uses labor as its only variable input. The last worker adds $90 of revenue and costs $70. What should the firm do?",
    [
      [
        "Hire fewer workers, because MRP falls with each one",
        "Falling is acceptable as long as it is above the wage.",
      ],
      ["Raise the wage to $90", "No one asks it to pay more than the market wage."],
      ["Hire more workers, because MRP is above the wage", null],
      [
        "Keep the number that it has, because it earns $20 on the last one",
        "The next one may add to profit as well.",
      ],
    ],
    "B",
    "It continues until the MRP has fallen to $70.",
    "Compare MRP with MRC.",
  ),
  question(
    "mix",
    2,
    "hard",
    "A firm sells its product for $4 in a competitive market. The marginal product of labor is 5 with a wage of $20, and the marginal product of capital is 6 with a rental price of $30. What is true?",
    [
      ["It should use less capital.", null],
      ["It maximizes its profit.", "Check capital: 6 × 4 is less than 30."],
      ["It should use more capital and less labor.", "Labor makes more per dollar here."],
      [
        "It minimizes its cost but does not maximize its profit.",
        "Compare 5 ÷ 20 with 6 ÷ 30.",
      ],
    ],
    "C",
    "The MRP of labor is 5 × 4 = $20, equal to the wage. The MRP of capital is 6 × 4 = $24, less than its price of $30.",
    "Find the MRP of each input, and compare it with its price.",
  ),
]);
