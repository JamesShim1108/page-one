import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How the production possibilities curve represents scarcity, efficiency, and opportunity cost.",
  minutes: 10,
  learningGoals: [
    "MOD-1.B Define the PPC, use it to explain opportunity cost, efficiency, and growth, and calculate opportunity cost from a graph or a table.",
  ],
  bigIdea:
    "Points on the curve use all resources well, points inside waste some, and the curve moves only when resources or technology change.",
  context: "Scarcity forces a choice. The PPC puts a number on what the choice costs.",
  sections: [
    section(
      "cost",
      "The cost of a choice",
      [
        "The opportunity cost of a choice is the value of the next best thing that you gave up. If you spend an hour on this lesson, the cost is not zero. It is whatever you would have done with the hour.",
        graph(
          "What an island can make in one day",
          "A curve that bows outward from 20 fish on the vertical axis to 10 baskets of fruit on the horizontal axis. Marked points: A at 0 fruit and 20 fish, B at 4 and 18, C at 8 and 12, D at 10 and 0. Point U is inside the curve at 4 and 8, and point X is outside at 9 and 17.",
          [0, 14],
          [0, 24],
          {
            ticks: { x: 2, y: 4 },
            axisLabels: { x: "Fruit", y: "Fish" },
            curves: [
              {
                through: [
                  [0, 20],
                  [4, 18],
                  [8, 12],
                  [10, 0],
                ],
                label: "PPC",
                labelAt: 6,
                labelPosition: "ne",
              },
            ],
            points: [
              { at: [0, 20], label: "A", position: "ne" },
              { at: [4, 18], label: "B", position: "ne" },
              { at: [8, 12], label: "C", position: "ne" },
              { at: [10, 0], label: "D", position: "ne" },
              { at: [4, 8], label: "U", position: "e", color: 3 },
              { at: [9, 17], label: "X", position: "e", color: 2 },
            ],
            interactive: false,
            height: 320,
          },
        ),
        "Go from A to B on the graph, and the island gains 4 baskets of fruit and gives up 2 fish. Each basket costs half a fish. Go from B to C, and 4 more baskets cost 6 fish, or 1.5 fish each.",
      ],
      "Cost = what you give up ÷ what you gain.",
    ),
    section(
      "points",
      "On, inside, or outside",
      [
        "At A, B, C, and D, the island uses all of its resources well. Every one of these points is productively efficient. At U, something is idle: people are out of work, or boats sit in the harbor. The island could have more fish and more fruit at once.",
        "X would be nice, but the island cannot get there with what it has.",
        sort(
          "Where is the economy?",
          "Use the production possibilities curve.",
          ["On the curve", "Inside the curve", "Outside the curve"],
          [
            [
              "Everyone who wants a job has one, and every factory is busy.",
              0,
              "All resources are in use.",
            ],
            [
              "A recession leaves a tenth of the workers without jobs.",
              1,
              "Idle workers mean that the economy could make more.",
            ],
            [
              "A country wants more of both goods than its resources allow.",
              2,
              "It cannot reach this point now.",
            ],
            [
              "Half of the country’s factories stand empty.",
              1,
              "Unused capital puts the economy inside its curve.",
            ],
            [
              "A country makes only tanks, and it uses every resource to do so.",
              0,
              "The end of the curve is still on the curve.",
            ],
          ],
        ),
        [
          "A recession does not move the curve",
          "The workers and the machines are still there. The economy moves to a point inside the same curve.",
        ],
      ],
      "Inside means waste. Outside means not yet.",
    ),
    section(
      "shape",
      "Why the curve bends",
      [
        "The first baskets of fruit are cheap, because the island sends its best pickers. The last ones are expensive, because it has to send its best fishers up the trees. Resources are not equally good at everything, so the opportunity cost rises, and the curve bows outward.",
        table(
          "What the shape tells you",
          ["Shape", "Opportunity cost", "Reason"],
          [
            [
              "Bowed outward",
              "Increasing",
              "Resources suit one good better than the other",
            ],
            ["Straight line", "Constant", "Resources suit both goods equally well"],
            [
              "Bowed inward",
              "Decreasing",
              "Rare: each unit becomes cheaper than the last",
            ],
          ],
        ),
      ],
      "Bowed out means increasing cost.",
    ),
    section(
      "shifts",
      "What moves the curve",
      [
        "The curve shifts outward when a country gets more resources, or better ones, or new technology. This is economic growth. It shifts inward when resources are lost, for example in a war or an earthquake.",
        graph(
          "Better fishing boats help with only one good",
          "Two curves that meet at 10 baskets of fruit on the horizontal axis. The original reaches 20 fish on the vertical axis, and the new dashed curve reaches 23 fish.",
          [0, 14],
          [0, 25],
          {
            ticks: { x: 2, y: 5 },
            axisLabels: { x: "Fruit", y: "Fish" },
            curves: [
              {
                through: [
                  [0, 17],
                  [4, 15],
                  [8, 9],
                  [10, 0],
                ],
                label: "PPC₁",
                labelAt: 3,
                labelPosition: "sw",
              },
              {
                through: [
                  [0, 23],
                  [4, 20.5],
                  [8, 12.5],
                  [10, 0],
                ],
                label: "PPC₂",
                labelAt: 4,
                labelPosition: "ne",
                color: 2,
                dashed: true,
              },
            ],
            interactive: false,
          },
        ),
        "What a country makes today also matters. If it makes more machines and fewer goods for people to enjoy now, it will have more capital later, and its curve will move out faster.",
      ],
      "More resources or better technology: outward.",
    ),
  ],
  terms: {
    "Opportunity cost": "The value of the next best choice that you give up.",
    "Production possibilities curve (PPC)":
      "A graph of the most that an economy can make of two goods with all of its resources and technology.",
    "Productive efficiency":
      "Making as much as possible with the resources at hand, at any point on the PPC.",
    "Economic growth":
      "An increase in what an economy is able to produce, shown by an outward shift of the PPC.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "The same line, twice",
      body: "In Unit 3, you will draw a vertical line called long-run aggregate supply.",
      transferQuestion:
        "That line shows the most that an economy can produce when all of its resources are in use. Which feature of the PPC says the same thing?",
      feedback:
        "The curve itself. Both show full use of resources. When the PPC shifts outward, the long-run aggregate supply line shifts to the right.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
