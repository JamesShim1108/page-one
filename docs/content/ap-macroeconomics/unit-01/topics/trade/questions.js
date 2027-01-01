import { bank as build, question, stimulus, table } from "../../../kit.js";

const output = stimulus(
  table(
    "What each country can make in a day with all of its resources",
    ["Country", "Wheat (tons)", "Cloth (rolls)"],
    [
      ["Nor", "40", "20"],
      ["Sul", "30", "10"],
    ],
  ),
);
const hours = stimulus(
  table(
    "Hours of work to make one unit",
    ["Worker", "One chair", "One lamp"],
    [
      ["Ana", "4", "2"],
      ["Ben", "9", "3"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "advantage",
    1,
    "easy",
    "What does it mean to have a comparative advantage in a good?",
    [
      ["To make it at a higher quality", "Quality does not come into the definition."],
      ["To make it at a lower opportunity cost", null],
      [
        "To sell it at a higher price than anyone else",
        "A comparative advantage concerns cost.",
      ],
      ["To make more of it with the same resources", "This is an absolute advantage."],
    ],
    "D",
    "A producer with a comparative advantage gives up less of other goods to make this one.",
    "Which word corresponds to “comparative”: more, or cheaper?",
  ),
  question(
    "advantage",
    1,
    "easy",
    "Which country has the absolute advantage in wheat, and which in cloth?",
    [
      ["Nor in wheat, and Sul in cloth", "Compare 20 rolls with 10."],
      ["Sul in wheat, and Nor in cloth", "Compare 40 tons with 30."],
      ["Sul in both", "Sul makes less of each good."],
      ["Nor in both", null],
    ],
    "B",
    "With all of its resources, Nor makes more wheat (40 against 30) and more cloth (20 against 10).",
    "Compare the numbers in each column.",
    output,
  ),
  question(
    "gains",
    2,
    "easy",
    "Two countries specialize and trade. What does trade make possible for each of them?",
    [
      ["To consume at a point outside its own PPC", null],
      [
        "To shift its PPC outward immediately",
        "The curve depends on resources and technology.",
      ],
      ["To make both goods at no opportunity cost", "Every choice still has a cost."],
      [
        "To produce at a point outside its own PPC",
        "Trade does not change what a country can produce.",
      ],
    ],
    "D",
    "By trading for what it makes at a high cost, a country can have more than it could make alone.",
    "Produce or consume?",
  ),
  question(
    "calculate",
    3,
    "medium",
    "What is Nor’s opportunity cost of one roll of cloth?",
    [
      [
        "1/2 ton of wheat",
        "This is the cost in cloth of one ton of wheat. Turn it over.",
      ],
      ["20 tons of wheat", "This subtracts. Divide."],
      ["2 tons of wheat", null],
      ["3 tons of wheat", "This is Sul’s cost."],
    ],
    "A",
    "40 tons ÷ 20 rolls = 2 tons of wheat for each roll of cloth.",
    "Wheat ÷ cloth.",
    output,
  ),
  question(
    "calculate",
    3,
    "medium",
    "Which country should specialize in wheat, and why?",
    [
      [
        "Nor, because it can grow more wheat",
        "This is an absolute advantage, which does not decide trade.",
      ],
      [
        "Nor, because one ton costs it 1/2 roll of cloth",
        "Sul gives up only 1/3 of a roll.",
      ],
      [
        "Neither, because Nor is better at both",
        "Both can gain when their opportunity costs differ.",
      ],
      ["Sul, because one ton costs it 1/3 roll of cloth", null],
    ],
    "A",
    "One ton of wheat costs Nor 20/40 = 1/2 roll and Sul 10/30 = 1/3 roll. Sul gives up less.",
    "Find the cost of one ton of wheat in each country.",
    output,
  ),
  question(
    "gains",
    3,
    "medium",
    "Which terms of trade would help both countries?",
    [
      [
        "1 roll of cloth for 1.5 tons of wheat",
        "Nor could obtain 2 tons by giving up a roll at home.",
      ],
      ["1 roll of cloth for 2.5 tons of wheat", null],
      ["1 roll of cloth for 1 ton of wheat", "This is below what Nor can get at home."],
      ["1 roll of cloth for 4 tons of wheat", "Sul could make its own roll for 3 tons."],
    ],
    "C",
    "A roll costs Nor 2 tons and costs Sul 3 tons, so any price between 2 and 3 tons helps both.",
    "The price must be between the two opportunity costs.",
    output,
  ),
  question(
    "calculate",
    3,
    "hard",
    "Who has the comparative advantage in chairs?",
    [
      ["Ben, because he needs more hours for a chair", "More hours mean fewer chairs."],
      [
        "Ben, because he is slower at both",
        "Someone who is slower at both still has one comparative advantage, but it is not in chairs.",
      ],
      ["Ana, because a chair costs her 2 lamps and costs Ben 3", null],
      ["Ana, because she needs only 2 hours for a lamp", "This concerns lamps."],
    ],
    "A",
    "In 4 hours, Ana could make 2 lamps. In 9 hours, Ben could make 3. Ana gives up fewer lamps for a chair.",
    "How many lamps could each one make in the time for one chair?",
    hours,
  ),
  question(
    "gains",
    2,
    "hard",
    "Two countries have the same opportunity cost for each good. One of them can make twice as much of both. What does this mean for trade between them?",
    [
      ["There is no gain from specializing, because the costs are equal.", null],
      [
        "Each one should specialize in the good that it likes best.",
        "Tastes do not create a gain from specializing.",
      ],
      [
        "The smaller one gains, and the larger one loses.",
        "Trade between willing partners does not work this way.",
      ],
      [
        "The larger one should make both goods and sell them.",
        "Being larger does not give it a lower opportunity cost.",
      ],
    ],
    "D",
    "Gains from trade come from differences in opportunity cost. With equal costs, no price helps both.",
    "What would the terms of trade have to be between?",
  ),
]);
