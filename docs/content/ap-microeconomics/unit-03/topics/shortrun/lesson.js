import { firm, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How to define and calculate short-run costs, and how the cost curves are related.",
  minutes: 13,
  learningGoals: [
    "PRD-1.A Define and calculate fixed, variable, total, average, and marginal cost, and explain their curves.",
  ],
  bigIdea:
    "Marginal cost crosses average variable cost and average total cost at their lowest points.",
  context: "Turn the production table around: how much does each unit of output cost?",
  sections: [
    section(
      "kinds",
      "Build the table",
      [
        "Fixed costs, such as rent, are the same at every output, even at zero. Variable costs, such as flour and wages, grow with output. Everything else is addition or division.",
        table(
          "One day at a small bakery",
          ["Q", "FC", "VC", "TC", "MC", "AVC", "ATC"],
          [
            ["0", "$40", "$0", "$40", "—", "—", "—"],
            ["1", "$40", "$20", "$60", "$20", "$20", "$60"],
            ["2", "$40", "$30", "$70", "$10", "$15", "$35"],
            ["3", "$40", "$44", "$84", "$14", "$14.67", "$28"],
            ["4", "$40", "$64", "$104", "$20", "$16", "$26"],
            ["5", "$40", "$95", "$135", "$31", "$19", "$27"],
            ["6", "$40", "$144", "$184", "$49", "$24", "$30.67"],
          ],
        ),
        table(
          "The formulas",
          ["Cost", "Formula", "At Q = 4"],
          [
            ["Total cost", "FC + VC", "40 + 64 = $104"],
            ["Marginal cost", "Change in TC ÷ change in Q", "104 − 84 = $20"],
            ["Average variable cost", "VC ÷ Q", "64 ÷ 4 = $16"],
            ["Average fixed cost", "FC ÷ Q", "40 ÷ 4 = $10"],
            ["Average total cost", "TC ÷ Q, or AVC + AFC", "104 ÷ 4 = $26"],
          ],
        ),
        order(
          "Only one column is given",
          "Total cost is $50 at Q = 0, $90 at Q = 1, and $120 at Q = 2. Find AVC at Q = 2.",
          [
            "Total cost at Q = 0 is the fixed cost: $50.",
            "Variable cost at Q = 2: 120 − 50 = $70.",
            "Divide by the quantity: 70 ÷ 2.",
            "AVC = $35.",
          ],
          "The fixed cost is always hiding in the first row.",
        ),
      ],
      "Fixed plus variable, then divide.",
    ),
    section(
      "curves",
      "The picture to memorize",
      [
        firm(
          "Short-run cost curves",
          "Three curves. Marginal cost falls and then rises steeply. It crosses the U-shaped AVC curve at its lowest point and then the U-shaped ATC curve at its lowest point. Both lowest points are marked.",
          { show: ["MC", "ATC", "AVC"] },
        ),
        "Draw marginal cost first, as a check mark. Then draw AVC and ATC as bowls whose lowest points sit on it. ATC is always above AVC, and the gap between them, average fixed cost, shrinks as output grows.",
        [
          "Why at the lowest point?",
          "While the next unit costs less than the average, it pulls the average down. When it costs more, it pulls the average up. So the average turns exactly where marginal cost crosses it.",
        ],
      ],
      "MC cuts both bowls at the bottom.",
    ),
    section(
      "shift",
      "Which curves move?",
      [
        "Marginal cost rises because marginal product falls: the same wage buys less output. What if a price changes from outside?",
        sort(
          "Which curves shift?",
          "Ask whether the cost depends on output.",
          ["Only ATC and AFC", "MC, AVC, and ATC"],
          [
            [
              "The landlord raises the rent.",
              0,
              "Rent is fixed, so the next unit costs what it did before.",
            ],
            ["Flour gets more expensive.", 1, "Every loaf needs flour."],
            [
              "The city charges a $500 license fee each year.",
              0,
              "The fee does not depend on output.",
            ],
            ["A new tax of $1 on each loaf", 1, "It is paid again for every unit."],
            [
              "A better oven lets each baker make more loaves in an hour.",
              1,
              "Higher productivity lowers the variable cost of each loaf.",
            ],
          ],
        ),
      ],
      "Fixed costs never move marginal cost.",
    ),
  ],
  terms: {
    "Fixed cost":
      "A cost that does not change with output, and that is paid even at zero output.",
    "Variable cost": "A cost that changes with output.",
    "Total cost": "Fixed cost plus variable cost.",
    "Marginal cost (MC)": "The change in total cost from one more unit.",
    "Average variable cost (AVC)": "Variable cost divided by output.",
    "Average total cost (ATC)": "Total cost divided by output.",
    "Average fixed cost": "Fixed cost divided by output. It falls as output rises.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a rectangle",
      body: "Total cost is ATC × Q, so on a graph it is a rectangle.",
      transferQuestion:
        "At Q = 5, ATC is $27 and AVC is $19. Use only these numbers to find the fixed cost.",
      feedback:
        "(27 − 19) × 5 = $40. The gap between the curves is the average fixed cost, and multiplying by Q gives the total.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
