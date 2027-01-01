import { bank as build, question, stimulus, table } from "../../../kit.js";

const hour = stimulus(
  table(
    "Output of one worker in one day (invented numbers)",
    ["Country", "Shirts", "Radios"],
    [
      ["Avel", "12", "4"],
      ["Brin", "10", "2"],
    ],
  ),
);
const time = stimulus(
  table(
    "Hours needed to make one unit (invented numbers)",
    ["Person", "One table", "One rug"],
    [
      ["Faye", "6", "3"],
      ["Gil", "12", "4"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "roommates",
    1,
    "easy",
    "What gives someone a comparative advantage in a good?",
    [
      ["Making more of it than others can", "This is an absolute advantage."],
      ["Giving up less to make it than others do", null],
      [
        "Selling it at a higher price than others can",
        "A comparative advantage concerns cost.",
      ],
      [
        "Making it with less labor than others need",
        "This compares speed rather than opportunity cost.",
      ],
    ],
    "D",
    "Comparative advantage means the lower opportunity cost.",
    "Compare what is given up.",
  ),
  question(
    "roommates",
    2,
    "easy",
    "Which country has an absolute advantage in both goods?",
    [
      [
        "Brin, because its workers specialize",
        "Specializing does not change the numbers in the table.",
      ],
      [
        "Neither, because each is better at one good",
        "Compare the two columns once more.",
      ],
      ["Both, because each can make both goods", "Only one country can lead in a good."],
      ["Avel, because its workers make more of each", null],
    ],
    "A",
    "Twelve shirts beat ten, and four radios beat two.",
    "Which row has the larger numbers?",
    hour,
  ),
  question(
    "roommates",
    2,
    "medium",
    "What is the opportunity cost of one radio in Brin?",
    [
      ["5 shirts", null],
      ["2 shirts", "This is the number of radios that a worker can make."],
      ["10 shirts", "This is the cost of 2 radios."],
      ["⅕ of a shirt", "This is the cost of a shirt, in radios."],
    ],
    "C",
    "A worker gives up 10 shirts for 2 radios, so one radio costs 10 ÷ 2 = 5 shirts.",
    "How many shirts are lost for each radio?",
    hour,
  ),
  question(
    "roommates",
    3,
    "medium",
    "Avel and Brin decide to trade. Which should export shirts?",
    [
      [
        "Avel, because its workers make more shirts in a day",
        "This is only an absolute advantage.",
      ],
      [
        "Avel, because a shirt costs it more radios",
        "A higher cost is a reason to import.",
      ],
      ["Brin, because each shirt costs it fewer radios than in Avel", null],
      [
        "Neither, because Avel is better at both goods",
        "Trade depends on opportunity cost.",
      ],
    ],
    "A",
    "A shirt costs Brin 2 ÷ 10 = ⅕ of a radio and Avel 4 ÷ 12 = ⅓ of a radio.",
    "Find the cost of one shirt in each country.",
    hour,
  ),
  question(
    "price",
    3,
    "medium",
    "Which price of one radio would help both countries?",
    [
      ["2 shirts", "Avel can turn a radio into 3 shirts by itself."],
      ["6 shirts", "Brin can make a radio at home for 5 shirts."],
      ["12 shirts", "This is more than twice what a radio costs in Brin."],
      ["4 shirts", null],
    ],
    "B",
    "The price must lie between 3 shirts, the cost in Avel, and 5 shirts, the cost in Brin.",
    "Find the two opportunity costs of a radio.",
    hour,
  ),
  question(
    "input",
    2,
    "medium",
    "What is Gil’s opportunity cost of one table?",
    [
      ["⅓ of a rug", "This is the cost of a rug, in tables."],
      ["3 rugs", null],
      ["4 rugs", "This is the number of hours that a rug takes."],
      ["2 rugs", "This is Faye’s cost."],
    ],
    "A",
    "The 12 hours for a table could have made 12 ÷ 4 = 3 rugs.",
    "The numbers are hours. How many rugs fit into 12 hours?",
    time,
  ),
  question(
    "input",
    3,
    "medium",
    "Who should specialize in rugs?",
    [
      [
        "Faye, because she needs only 3 hours for a rug",
        "She is faster, but compare what each gives up.",
      ],
      ["Faye, because she is faster at both", "Being faster at both does not settle it."],
      ["Gil, because one rug costs him a smaller share of a table", null],
      [
        "Gil, because he needs more hours for a table",
        "This is a reason, but only half of the comparison.",
      ],
    ],
    "D",
    "A rug costs Gil 4 ÷ 12 = ⅓ of a table and Faye 3 ÷ 6 = ½ of a table.",
    "Find what each gives up for one rug.",
    time,
  ),
  question(
    "price",
    2,
    "hard",
    "Two islands make fish and cloth, and each fish costs exactly 2 cloths on both. One island can make three times as much of everything. What can they gain by specializing and trading with each other?",
    [
      ["Nothing, because the opportunity costs are the same", null],
      [
        "Something for the smaller island only",
        "No price makes fish cheaper for it than its own 2 cloths.",
      ],
      [
        "Something for the larger island only",
        "It pays 2 cloths for a fish at home as well.",
      ],
      [
        "A great deal, because one island is much more productive",
        "More output is not a different opportunity cost.",
      ],
    ],
    "B",
    "There is no price between 2 and 2, so neither island has a comparative advantage.",
    "Identify a price that lies between the two costs.",
  ),
]);
