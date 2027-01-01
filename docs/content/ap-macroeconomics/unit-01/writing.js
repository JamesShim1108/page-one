// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "An island with two goods",
    headline: "Interpret a PPC, calculate an opportunity cost, and explain a shift.",
    kind: "Short question",
    prompt:
      "The country of Tamar uses all of its resources to make only tractors and rice. The table shows some of the combinations that it can produce. (The country and the numbers are made up for practice.)",
    blocks: [
      table(
        "Production possibilities of Tamar",
        ["Point", "Tractors", "Rice (tons)"],
        [
          ["A", "0", "100"],
          ["B", "10", "90"],
          ["C", "20", "70"],
          ["D", "30", "40"],
          ["E", "40", "0"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate the opportunity cost of 1 tractor when Tamar moves from point B to point C. Show your work.",
        points: [
          [
            "Calculation",
            "Earn the point for 2 tons of rice, with the work shown: (90 − 70) ÷ 10.",
          ],
        ],
        answer:
          "Rice falls by 90 − 70 = 20 tons, and tractors rise by 10. 20 ÷ 10 = 2 tons of rice for each tractor.",
        review: ["1.2", "cost", "The cost of a choice"],
      },
      {
        id: "b1",
        ask: "Would a graph of Tamar’s PPC be a straight line or a curve? Explain, using numbers from the table.",
        points: [
          [
            "Shape with a reason",
            "Earn the point for a curve that bows outward, because the cost of 10 more tractors rises from 10 to 20 to 30 to 40 tons of rice.",
          ],
        ],
        answer:
          "It would bow outward. Each step of 10 tractors costs more rice than the one before: 10, 20, 30, and then 40 tons. The opportunity cost increases.",
        review: ["1.2", "shape", "Why the curve bends"],
      },
      {
        id: "c1",
        ask: "Tamar is producing 10 tractors and 70 tons of rice. What does this indicate about its resources? Explain.",
        points: [
          [
            "Idle resources",
            "Earn the point for stating that some resources are unused or used badly, because with 10 tractors it could make 90 tons of rice.",
          ],
        ],
        answer:
          "Some of its resources are unemployed or used inefficiently. With 10 tractors, Tamar could make 90 tons of rice, so 70 tons puts it inside its PPC.",
        review: ["1.2", "points", "On, inside, or outside"],
      },
      {
        id: "d1",
        ask: "Tamar chooses to make more tractors and less rice every year. What will happen to its PPC over time, compared with a Tamar that made more rice?",
        points: [
          [
            "Direction",
            "Earn the point for stating that the PPC shifts outward by more, or faster.",
          ],
        ],
        answer: "Its PPC will shift outward by more.",
        review: ["1.2", "shifts", "What moves the curve"],
      },
      {
        id: "d2",
        ask: "Explain your answer to (d) (i).",
        points: [
          [
            "Reason",
            "Earn the point for stating that tractors are capital, so Tamar will have more resources for later production.",
          ],
        ],
        answer:
          "Tractors are capital goods. They add to the resources that Tamar can use to produce in later years.",
        review: ["1.2", "shifts", "What moves the curve"],
      },
    ],
    alternate:
      "In (b), you may write that the cost of one tractor rises from 1 to 2 to 3 to 4 tons of rice.",
    errors: [
      "Giving 20 tons as the cost of one tractor in (a). That is the cost of ten.",
      "Writing in (c) that the PPC has shifted inward. The curve has not moved.",
      "Stating in (d) that tractors are “worth more.” The point is that they help to produce other goods.",
    ],
  }),
  frq(1, 2, {
    title: "Two neighbors trade",
    headline: "Determine a comparative advantage, and then identify terms of trade.",
    kind: "Short question",
    prompt:
      "In one day, with all of their resources, Orla can produce 24 boats or 8 houses, and Pell can produce 20 boats or 10 houses. (The countries and the numbers are made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Which country has the absolute advantage in boats? Explain.",
        points: [
          [
            "Absolute advantage",
            "Earn the point for Orla, because it can make 24 boats and Pell can make only 20 with all of their resources.",
          ],
        ],
        answer:
          "Orla. With all of its resources, it can make 24 boats, and Pell can make only 20.",
        review: ["1.3", "advantage", "Two types of advantage"],
      },
      {
        id: "b1",
        ask: "Calculate the opportunity cost of one house in Orla. Show your work.",
        points: [
          ["Calculation", "Earn the point for 3 boats, with the work shown: 24 ÷ 8."],
        ],
        answer: "24 boats ÷ 8 houses = 3 boats for each house.",
        review: ["1.3", "calculate", "Find the comparative advantage"],
      },
      {
        id: "c1",
        ask: "Which country has the comparative advantage in houses? Explain with numbers.",
        points: [
          [
            "Comparison",
            "Earn the point for Pell, because a house costs it 2 boats and costs Orla 3.",
          ],
        ],
        answer:
          "Pell. One house costs Pell 20 ÷ 10 = 2 boats and costs Orla 3 boats. Pell gives up less.",
        review: ["1.3", "calculate", "Find the comparative advantage"],
      },
      {
        id: "d1",
        ask: "The countries agree to trade 1 house for 4 boats. Will both gain? Explain.",
        points: [
          [
            "Judgment with a reason",
            "Earn the point for no, because Orla can make a house itself for only 3 boats.",
          ],
        ],
        answer: "No. Orla would pay 4 boats for a house that it can make at home for 3.",
        review: ["1.3", "gains", "A price that helps both"],
      },
      {
        id: "e1",
        ask: "New tools double the number of houses that Orla can make in a day. The number of boats remains the same. Which country now has the comparative advantage in houses? Explain.",
        points: [
          [
            "New comparison",
            "Earn the point for Orla, because a house now costs it 24 ÷ 16 = 1.5 boats, less than Pell’s 2.",
          ],
        ],
        answer:
          "Orla. It can now make 16 houses, so one house costs 24 ÷ 16 = 1.5 boats. This is less than Pell’s 2 boats.",
        review: ["1.3", "calculate", "Find the comparative advantage"],
      },
    ],
    alternate:
      "In (c), you may compare the costs of boats: 1/3 of a house in Orla and 1/2 in Pell. If Orla has the comparative advantage in boats, Pell has it in houses.",
    errors: [
      "Using the word “more” to explain a comparative advantage. It depends on what is given up.",
      "Turning the division over in (b) and writing 1/3 of a boat.",
      "Answering (d) with “yes, because trade always helps.” The price has to be between the two costs.",
    ],
  }),
];
