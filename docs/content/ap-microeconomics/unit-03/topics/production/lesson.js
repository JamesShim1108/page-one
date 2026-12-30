import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary: "How inputs relate to output, and how diminishing marginal returns occur.",
  minutes: 9,
  learningGoals: [
    "PRD-1.A Define total, marginal, and average product, and explain and calculate how output changes as a firm adds an input.",
  ],
  bigIdea:
    "With at least one input fixed, each additional worker sooner or later adds less output than the one before.",
  context:
    "Unit 2 drew a supply curve and said that it was marginal cost. This unit goes inside one firm to see where the cost comes from.",
  sections: [
    section(
      "run",
      "Short run and long run",
      [
        "Paloma rents a small kitchen and makes empanadas. This month she can hire more cooks, but she cannot change the size of the kitchen. As long as at least one input is fixed, the firm is in the short run. The long run begins when every input can change.",
        [
          "Not a number of days",
          "For a food cart, the long run may be a week. For a power plant, it may be ten years.",
        ],
      ],
      "Short run: something is fixed.",
    ),
    section(
      "product",
      "Total, marginal, average",
      [
        table(
          "Paloma’s kitchen for one day",
          ["Cooks", "Total product", "Marginal product", "Average product"],
          [
            ["0", "0", "—", "—"],
            ["1", "10", "10", "10"],
            ["2", "24", "14", "12"],
            ["3", "36", "12", "12"],
            ["4", "44", "8", "11"],
            ["5", "48", "4", "9.6"],
            ["6", "46", "−2", "7.7"],
          ],
        ),
        "Total product is all of the output. Marginal product is the change in output from one more worker: the fourth cook raises it from 36 to 44, so it is 8. Average product is output per worker: 44 ÷ 4 = 11.",
        "As long as the marginal product is above the average, it pulls the average up. When it is below, it pulls the average down. Your own grades do the same: a test score above your average raises it.",
      ],
      "Marginal: change over change. Average: total over workers.",
    ),
    section(
      "diminish",
      "Why the numbers fall",
      [
        "The second cook adds more than the first, because one can roll the dough while the other fills it. That is specialization. But there is one stove. From the third cook on, each adds less than the one before. This is the law of diminishing marginal returns.",
        graph(
          "Total product in Paloma’s kitchen",
          "A curve through the points from the table. It rises steeply until 2 cooks, less steeply until 5 cooks, and falls after 5.",
          [0, 7],
          [0, 60],
          {
            ticks: { x: 1, y: 10 },
            axisLabels: { x: "Cooks", y: "Empanadas" },
            curves: [
              {
                through: [
                  [0, 0],
                  [1, 10],
                  [2, 24],
                  [3, 36],
                  [4, 44],
                  [5, 48],
                  [6, 46],
                ],
                label: "Total product",
                labelAt: 3.4,
                labelPosition: "nw",
              },
            ],
            points: [
              { at: [2, 24], label: "returns start to diminish", position: "e" },
              { at: [5, 48], label: "peak", position: "n" },
            ],
            interactive: false,
          },
        ),
        sort(
          "What does the next cook do?",
          "Read the marginal product and not the total.",
          ["Increasing returns", "Diminishing returns", "Negative returns"],
          [
            [
              "The 2nd cook adds 14, and the 1st added 10.",
              0,
              "The marginal product is growing.",
            ],
            [
              "The 4th cook adds 8, and the 3rd added 12.",
              1,
              "Output still rises, but by less.",
            ],
            ["The 6th cook lowers output by 2.", 2, "Total product falls."],
            [
              "The 5th cook raises output from 44 to 48.",
              1,
              "The total is still going up. Diminishing does not mean falling.",
            ],
          ],
        ),
      ],
      "Diminishing is not the same as falling.",
    ),
  ],
  terms: {
    "Production function":
      "The relationship between the inputs that a firm uses and the output that it makes.",
    "Short run": "A period in which at least one input is fixed.",
    "Long run": "A period in which all inputs can be changed.",
    "Marginal product": "The change in output from one more unit of an input.",
    "Average product": "Output divided by the units of an input.",
    "Diminishing marginal returns":
      "As more of one input is added to fixed inputs, its marginal product eventually falls.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "From cooks to costs",
      body: "Each cook is paid the same. So a cook who adds fewer empanadas makes each one more expensive.",
      transferQuestion:
        "A cook earns $96 a day. What does one more empanada cost in labor when the 3rd cook is hired, and when the 4th is?",
      feedback:
        "The 3rd cook: 96 ÷ 12 = $8. The 4th: 96 ÷ 8 = $12. When marginal product falls, marginal cost rises.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
