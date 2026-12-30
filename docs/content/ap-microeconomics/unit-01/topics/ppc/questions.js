import { bank as build, question, stimulus, table, graph } from "../../../kit.js";

const boats = stimulus(
  table(
    "What a shipyard can build in a year (invented numbers)",
    ["Point", "Sailboats", "Ferries"],
    [
      ["A", "0", "20"],
      ["B", "10", "18"],
      ["C", "20", "14"],
      ["D", "30", "8"],
      ["E", "40", "0"],
    ],
  ),
);
const line = stimulus(
  graph(
    "Production possibilities for one potter (invented numbers)",
    "A straight line from 24 bowls on the vertical axis to 8 vases on the horizontal axis. Point J is on the line at 4 vases and 12 bowls. Point K is inside it at 2 vases and 9 bowls.",
    [0, 10],
    [0, 30],
    {
      ticks: { x: 2, y: 6 },
      axisLabels: { x: "Vases", y: "Bowls" },
      functions: [
        {
          expr: "24 - 3*x",
          domain: [0, 8],
          label: "PPC",
          labelAt: 1.5,
          labelPosition: "ne",
        },
      ],
      points: [
        { at: [4, 12], label: "J", position: "ne" },
        { at: [2, 9], label: "K", position: "sw" },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("1.3", [
  question(
    "line",
    2,
    "easy",
    "What does a straight PPC show?",
    [
      [
        "Both goods use the same amount of labor.",
        "They may use different amounts. The rate of exchange is what remains the same.",
      ],
      ["The opportunity cost is constant.", null],
      ["The producer has no trade-off.", "Any line that slopes down shows a trade-off."],
      [
        "No resources are left unused.",
        "That depends on the point rather than on the shape.",
      ],
    ],
    "A",
    "The slope is the same everywhere, so each unit costs the same amount of the other good.",
    "What does the slope of the curve stand for?",
  ),
  question(
    "use",
    4,
    "easy",
    "What does point K show?",
    [
      [
        "The potter works with better tools than at J.",
        "Better tools would move the curve rather than the point.",
      ],
      [
        "The potter has reached the limit of what is possible.",
        "The limit is the line, and K is below it.",
      ],
      ["The potter has stopped making bowls.", "At K, the potter makes 9 bowls."],
      ["The potter could make more bowls and more vases at the same time.", null],
    ],
    "B",
    "K is inside the curve, so some time or clay is not being used well.",
    "Is K on the line?",
    line,
  ),
  question(
    "line",
    2,
    "medium",
    "What is the opportunity cost of one vase?",
    [
      ["3 bowls", null],
      ["8 bowls", "This is the largest number of vases."],
      ["24 bowls", "This is the largest number of bowls."],
      ["⅓ of a bowl", "This is the cost of a bowl, in vases."],
    ],
    "D",
    "Making 8 vases gives up 24 bowls, and 24 ÷ 8 = 3.",
    "Divide the bowls that are lost by the vases that are gained.",
    line,
  ),
  question(
    "bend",
    2,
    "medium",
    "What is the opportunity cost of moving from C to D?",
    [
      ["8 ferries", "This is the number of ferries at D."],
      ["10 sailboats", "This is what the shipyard gains."],
      ["6 ferries", null],
      ["14 ferries", "This is the number of ferries at C."],
    ],
    "D",
    "Ferries fall from 14 to 8, so 6 ferries are given up.",
    "How many ferries disappear between C and D?",
    boats,
  ),
  question(
    "bend",
    2,
    "medium",
    "What do the numbers indicate about the shipyard’s resources?",
    [
      [
        "They are equally good at both types of boat.",
        "Then each step would cost the same.",
      ],
      ["They are wasted at points B, C, and D.", "These points are on the curve."],
      [
        "They grow as the yard builds more sailboats.",
        "The resources are fixed along one curve.",
      ],
      ["Some of them suit sailboats better, and some suit ferries.", null],
    ],
    "B",
    "Each step of 10 sailboats costs more ferries, 2, 4, 6, and then 8, because less suitable resources must switch.",
    "Compare the cost of the first step with the cost of the last.",
    boats,
  ),
  question(
    "use",
    4,
    "medium",
    "A new kiln enables a pottery to fire vases twice as fast. It does not help with bowls. What happens to the PPC?",
    [
      [
        "It shifts out by the same distance everywhere.",
        "The kiln does nothing for bowls.",
      ],
      ["It turns outward along the vase axis only.", null],
      [
        "It becomes steeper and moves in along the bowl axis.",
        "The largest number of bowls does not change.",
      ],
      [
        "It stays, and the pottery moves along it.",
        "The pottery can now reach points that were impossible.",
      ],
    ],
    "A",
    "The largest number of vases doubles, and the largest number of bowls remains the same.",
    "What are the new end points?",
  ),
  question(
    "use",
    2,
    "medium",
    "The shipyard builds 20 sailboats and 10 ferries. What is true?",
    [
      [
        "It is on its curve, between C and D.",
        "At 20 sailboats, the curve is at 14 ferries.",
      ],
      [
        "It is outside its curve, which requires new resources.",
        "Ten ferries is below the limit.",
      ],
      ["It could build 4 more ferries without losing a sailboat.", null],
      [
        "It is at an efficient point, because it builds both boats.",
        "Building both does not make it efficient.",
      ],
    ],
    "B",
    "With 20 sailboats, the yard can build up to 14 ferries, so it is wasting resources.",
    "Look up the row with 20 sailboats.",
    boats,
  ),
  question(
    "bend",
    3,
    "hard",
    "The shipyard is at B. A buyer offers to trade 5 ferries for 10 of its sailboats. Should the yard move to C to accept?",
    [
      ["Yes, because the 10 sailboats cost it only 4 ferries.", null],
      [
        "No, because 10 sailboats are worth more than 5 ferries.",
        "What do 10 more sailboats cost this yard?",
      ],
      [
        "Yes, because any trade is better than no trade.",
        "At 3 ferries, this trade would be a loss.",
      ],
      [
        "No, because the yard would have fewer ferries at C.",
        "It would, before the trade. Count the ferries that arrive.",
      ],
    ],
    "C",
    "Moving from B to C gives up 18 − 14 = 4 ferries, and the buyer pays 5.",
    "Find the opportunity cost of the 10 sailboats first.",
    boats,
  ),
]);
