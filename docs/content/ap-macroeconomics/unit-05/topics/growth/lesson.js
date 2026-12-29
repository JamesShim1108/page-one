import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "At 1% a year, incomes double in 70 years. At 7%, in ten. What makes the difference?",
  minutes: 10,
  learningGoals: [
    "MEA-2.B Define economic growth and what determines it, and calculate per capita GDP and growth.",
  ],
  bigIdea:
    "Growth in real GDP per person comes from productivity: more capital, better skills, and better technology for each worker.",
  context:
    "In 2.7, the business cycle was a wave around a rising line. This topic is about the line.",
  sections: [
    section(
      "measure",
      "Measure it per person",
      [
        "Economic growth is the growth of real GDP per capita over time. Real corrects for prices, and per capita corrects for the number of people.",
        order(
          "Did people get richer?",
          "Real GDP goes from $400 billion to $424 billion, and the population goes from 10 million to 10.4 million.",
          [
            "Year 1: 400 billion ÷ 10 million = $40,000 each.",
            "Year 2: 424 billion ÷ 10.4 million ≈ $40,769 each.",
            "Change: 769 ÷ 40,000.",
            "Growth per person ≈ 1.9%.",
          ],
          "Real GDP grew by 6%, and the population by 4%. The difference, about 2%, is a quick check.",
        ),
        graph(
          "Three countries that start at $10,000. Move the growth rate of the third.",
          "Three curves that begin at 10 thousand dollars. After 50 years, the one that grows 1 percent a year is near 16, the one that grows 2 percent a year is near 27, and the third, at 4 percent, is near 71.",
          [0, 50],
          [0, 100],
          {
            ticks: { x: 10, y: 20 },
            axisLabels: { x: "Years", y: "$ thousands" },
            height: 320,
            sliders: [
              {
                name: "g",
                label: "Growth rate of the third country (%)",
                min: 0,
                max: 4.5,
                step: 0.5,
                value: 4,
              },
            ],
            functions: [
              { expr: "10*1.01^x", label: "1%", labelAt: 48, labelPosition: "s" },
              {
                expr: "10*1.02^x",
                label: "2%",
                labelAt: 48,
                labelPosition: "n",
                color: 4,
              },
              {
                expr: "10*(1 + g/100)^x",
                label: "{g}%",
                labelAt: 38,
                labelPosition: "nw",
                color: 2,
              },
            ],
          },
        ),
      ],
      "Real, and per person.",
    ),
    section(
      "sources",
      "Where it comes from",
      [
        "Productivity is output per worker. It is what lets a whole country live better, because in the end people can consume only what they produce.",
        table(
          "What raises productivity",
          ["Source", "What it means", "Example"],
          [
            [
              "Physical capital per worker",
              "More and better tools",
              "A digger in place of a shovel",
            ],
            [
              "Human capital per worker",
              "Skills, knowledge, and health",
              "A nurse who learns a new treatment",
            ],
            [
              "Technology",
              "Better ways to use the same resources",
              "A new seed that needs less water",
            ],
          ],
        ),
        sort(
          "Which source of growth is it?",
          "Each one raises output per worker.",
          ["Physical capital", "Human capital", "Technology"],
          [
            [
              "A factory buys ten more robots of the kind it has.",
              0,
              "There are more tools for each worker.",
            ],
            ["Every child finishes high school.", 1, "Workers have more knowledge."],
            [
              "Engineers find a way to make steel with half the energy.",
              2,
              "It is a better method, not more machines.",
            ],
            [
              "A vaccine campaign keeps workers healthy.",
              1,
              "Health is part of human capital.",
            ],
            ["A country builds a second port.", 0, "A port is physical capital."],
          ],
        ),
      ],
      "Capital, skills, and ideas.",
    ),
    section(
      "graph",
      "Growth on a graph",
      [
        "The aggregate production function shows real GDP per worker for each amount of capital per worker, with technology held the same. It rises and becomes flatter. The first computer in an office helps a lot, and the tenth helps a little.",
        graph(
          "The aggregate production function",
          "Two curves that rise quickly and then level off. The dashed upper curve shows the same country with better technology.",
          [0, 10],
          [0, 10],
          {
            ticks: { x: [{ at: 10, label: "" }], y: [{ at: 10, label: "" }] },
            grid: false,
            axisLabels: { x: "Capital per worker", y: "Real GDP per worker" },
            functions: [
              { expr: "2.1*sqrt(x)", label: "Today", labelAt: 6, labelPosition: "se" },
              {
                expr: "2.9*sqrt(x)",
                label: "Better technology",
                labelAt: 4.6,
                labelPosition: "nw",
                color: 2,
                dashed: true,
              },
            ],
            interactive: false,
          },
        ),
        "More capital moves a country along the curve. Better technology lifts the whole curve. Both shift the PPC outward and LRAS to the right.",
      ],
      "More capital: along. Better technology: up.",
    ),
  ],
  terms: {
    "Economic growth": "A rise in real GDP per capita over time.",
    "Labor productivity": "Output per worker, or per hour of work.",
    "Physical capital": "Tools, machines, and buildings that are used to produce.",
    "Human capital": "The skills, knowledge, and health of workers.",
    "Aggregate production function":
      "A curve that relates output per worker to capital per worker for a given technology.",
  },
  connections: [
    {
      type: "A useful shortcut",
      title: "The rule of 70",
      body: "To find how many years something takes to double, divide 70 by its growth rate in percent.",
      transferQuestion:
        "Real GDP per person grows by 2% a year in one country and by 5% in another. How long does each one take to double?",
      feedback:
        "70 ÷ 2 = 35 years, and 70 ÷ 5 = 14 years. In 70 years, the first doubles twice, to 4 times as much. The second doubles five times, to 32 times as much.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
