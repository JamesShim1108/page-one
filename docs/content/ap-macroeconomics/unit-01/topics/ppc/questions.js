import { bank as build, question, stimulus, table, graph } from "../../../kit.js";

const farm = stimulus(
  table(
    "What a farm can grow with all of its land and workers",
    ["Point", "Corn (tons)", "Beans (tons)"],
    [
      ["A", "0", "30"],
      ["B", "10", "27"],
      ["C", "20", "20"],
      ["D", "30", "0"],
    ],
  ),
);
const straight = stimulus(
  graph(
    "Production possibilities of Lumen",
    "A straight line from 40 cars on the vertical axis to 80 computers on the horizontal axis. Point G is on the line at 40 computers and 20 cars, and point H is inside it at 20 computers and 20 cars.",
    [0, 100],
    [0, 50],
    {
      ticks: { x: 20, y: 10 },
      axisLabels: { x: "Computers", y: "Cars" },
      functions: [
        {
          expr: "40 - 0.5x",
          domain: [0, 80],
          label: "PPC",
          labelAt: 65,
          labelPosition: "ne",
        },
      ],
      points: [
        { at: [40, 20], label: "G", position: "ne" },
        { at: [20, 20], label: "H", position: "sw" },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("1.2", [
  question(
    "cost",
    1,
    "easy",
    "Dana has a free evening and could work and earn $60, attend a concert valued at $45, or remain at home, which is valued at $20. Dana attends the concert. What is its opportunity cost?",
    [
      ["$45", "This is the value of what Dana chose."],
      ["$60", null],
      ["$20", "This is the third best choice. Use the best option that was given up."],
      ["$80", "Only one of the other two was possible, so do not add them."],
    ],
    "D",
    "The opportunity cost is the value of the next best choice, which was to work.",
    "Which option would Dana have chosen if there were no concert?",
  ),
  question(
    "points",
    4,
    "easy",
    "An economy is at a point inside its production possibilities curve. What does this demonstrate?",
    [
      [
        "It has too few resources to grow.",
        "The curve shows the limit, and this economy is not at its limit.",
      ],
      ["It has reached its most efficient output.", "Efficient points are on the curve."],
      ["Its technology has become worse.", "That would move the curve itself."],
      ["Some of its resources are not being used well.", null],
    ],
    "A",
    "With the resources that it has, the economy could make more of both goods.",
    "Could it make more without new resources?",
  ),
  question(
    "shifts",
    3,
    "easy",
    "Which event shifts a country’s production possibilities curve outward?",
    [
      ["A new method doubles what each worker can make.", null],
      [
        "People decide to buy more food and fewer clothes.",
        "This is a move along the curve.",
      ],
      [
        "The government cuts the price of bread.",
        "Prices do not change what the country is able to make.",
      ],
      [
        "Many unemployed people find jobs.",
        "This moves the economy from inside the curve toward it.",
      ],
    ],
    "C",
    "Better technology lets the same resources produce more, so the limit itself moves.",
    "What changes the amount that a country could make at most?",
  ),
  question(
    "cost",
    3,
    "medium",
    "What is the opportunity cost of moving from point B to point C?",
    [
      ["10 tons of corn", "This is what the farm gains."],
      ["20 tons of beans", "This is what is left at point C."],
      ["7 tons of beans", null],
      ["3 tons of beans", "This is the cost of moving from A to B."],
    ],
    "B",
    "Beans fall from 27 to 20 tons, so the farm gives up 7 tons to gain 10 tons of corn.",
    "Which good does the farm lose, and how much?",
    farm,
  ),
  question(
    "shape",
    2,
    "medium",
    "What do the numbers show about the opportunity cost of corn?",
    [
      [
        "It is constant, because corn increases by 10 each time.",
        "The corn gained is constant. Consider the beans that are lost.",
      ],
      [
        "It decreases, because fewer beans are left each time.",
        "What matters is how many are given up at each step.",
      ],
      [
        "It cannot be found, because there are no prices.",
        "Opportunity cost is measured here in beans.",
      ],
      ["It increases, because each step costs more beans.", null],
    ],
    "A",
    "The three steps cost 3, 7, and 20 tons of beans, so each 10 tons of corn costs more than the last.",
    "Find the beans lost at each step.",
    farm,
  ),
  question(
    "shape",
    4,
    "medium",
    "What is the opportunity cost of one computer in Lumen?",
    [
      ["2 cars", "This is the cost in computers of one car. Turn it over."],
      ["1/2 car", null],
      ["20 cars", "This is the number of cars at point G."],
      ["40 cars", "This is the cost of 80 computers."],
    ],
    "D",
    "To go from 0 to 80 computers, Lumen gives up 40 cars. 40/80 = 1/2 car for each computer, everywhere on the line.",
    "Give up ÷ gain.",
    straight,
  ),
  question(
    "points",
    3,
    "medium",
    "Lumen moves from point H to point G. Which of the following statements is correct?",
    [
      ["It gives up 20 cars to gain 20 computers.", "Cars remain at 20."],
      [
        "Its curve has shifted outward.",
        "Both points are on the same graph with the same curve.",
      ],
      ["It gains 20 computers at no cost in cars.", null],
      [
        "It has moved to a point that it cannot keep up.",
        "G is on the curve, so Lumen can stay there.",
      ],
    ],
    "D",
    "H is inside the curve, so idle resources can make more computers without fewer cars.",
    "What happens to the number of cars?",
    straight,
  ),
  question(
    "shifts",
    2,
    "hard",
    "Two countries are identical today. Country X makes mostly machines and tools. Country Y makes mostly food and clothes to use immediately. What is likely to be true in 20 years?",
    [
      ["X’s curve will have shifted outward more, because it has more capital.", null],
      [
        "Both curves will be in the same place, because the countries began alike.",
        "Their choices today change their resources later.",
      ],
      [
        "X will be at a point inside its curve, because it made too few goods for people.",
        "Making machines is not a waste of resources.",
      ],
      [
        "Y’s curve will have shifted outward more, because its people were better off.",
        "Goods that are used up now add little to later production.",
      ],
    ],
    "D",
    "Capital goods are resources for the future. A country that makes more of them can produce more later.",
    "Which goods can be used to make other goods?",
  ),
]);
