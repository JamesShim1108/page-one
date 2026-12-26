import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "A market can be perfectly efficient and leave one person with almost everything.",
  minutes: 9,
  learningGoals: [
    "POL-5.A Define measures of inequality in income and wealth.",
    "POL-5.B Explain the sources of inequality in income and wealth.",
  ],
  bigIdea:
    "The Lorenz curve and the Gini coefficient measure how evenly income is shared. They do not say how evenly it should be.",
  context:
    "Efficiency is about the size of the pie. This last topic is about the slices.",
  sections: [
    section(
      "measure",
      "Drawing the shares",
      [
        "Income is what you receive in a year. Wealth is what you own, minus what you owe. Line up all households from the lowest income to the highest, and cut the line into five equal groups.",
        table(
          "A made-up country",
          ["Fifth of households", "Share of income", "Running total"],
          [
            ["Lowest", "5%", "5%"],
            ["Second", "10%", "15%"],
            ["Middle", "17%", "32%"],
            ["Fourth", "24%", "56%"],
            ["Highest", "44%", "100%"],
          ],
        ),
        graph(
          "Its Lorenz curve",
          "A straight line from 0 to 100% shows perfect equality. The Lorenz curve bows below it through the running totals: 5 at 20, 15 at 40, 32 at 60, 56 at 80, and 100 at 100.",
          [0, 100],
          [0, 100],
          {
            ticks: { x: 20, y: 20 },
            axisLabels: { x: "% of households", y: "% of income" },
            height: 330,
            functions: [
              {
                expr: "x",
                domain: [0, 100],
                label: "Equality",
                labelAt: 50,
                labelPosition: "nw",
                dashed: true,
                color: 4,
              },
            ],
            curves: [
              {
                through: [
                  [0, 0],
                  [20, 5],
                  [40, 15],
                  [60, 32],
                  [80, 56],
                  [100, 100],
                ],
                label: "Lorenz curve",
                labelAt: 66,
                labelPosition: "se",
              },
            ],
            points: [
              { at: [20, 5] },
              { at: [40, 15] },
              { at: [60, 32] },
              { at: [80, 56] },
            ],
            interactive: false,
          },
        ),
        "The further the Lorenz curve bows away from the line, the more unequal the country is. The Gini coefficient turns the bow into one number, from 0, where everyone has the same, to 1, where one household has everything. You need to read these on the exam, but not to draw or calculate them.",
      ],
      "Bow and number: larger means less equal.",
    ),
    section(
      "sources",
      "Where the differences come from",
      [
        "In competitive factor markets, each factor earns the value of its marginal product. So people with scarce skills or a lot of capital earn more. Other causes have little to do with productivity.",
        table(
          "Sources of inequality",
          ["Source", "Example"],
          [
            ["Human capital", "Years of schooling and training"],
            ["Social capital", "Knowing people who know about jobs"],
            ["Inheritance", "Being given a house or shares"],
            ["Discrimination", "Lower pay or fewer offers for the same work"],
            ["Access to loans", "Only some people can borrow to start a business"],
            ["Mobility", "Being able to move to where the jobs are"],
            ["Bargaining power", "A union, or a single employer in a town"],
          ],
        ),
      ],
      "Productivity, and much else.",
    ),
    section(
      "taxes",
      "Taxes and the shares",
      [
        "Classify a tax by the share of income that people pay, not by the dollars.",
        table(
          "Three kinds of taxes",
          ["Kind", "As income rises, the share paid", "Example"],
          [
            ["Progressive", "Rises", "10% of low incomes and 30% of high ones"],
            ["Proportional", "Stays the same", "15% of every income"],
            ["Regressive", "Falls", "$500 from everyone"],
          ],
        ),
        sort(
          "Progressive, proportional, or regressive?",
          "Work out the percentage for each person.",
          ["Progressive", "Proportional", "Regressive"],
          [
            [
              "Ana earns $20,000 and pays $2,000. Ben earns $100,000 and pays $5,000.",
              2,
              "Ana pays 10%, and Ben pays 5%, although he pays more dollars.",
            ],
            [
              "Ana earns $20,000 and pays $1,000. Ben earns $100,000 and pays $20,000.",
              0,
              "5% and 20%.",
            ],
            [
              "Ana earns $20,000 and pays $2,400. Ben earns $100,000 and pays $12,000.",
              1,
              "Both pay 12%.",
            ],
            [
              "A sales tax, when people with low incomes spend a larger share of what they earn",
              2,
              "The tax takes a larger share of a low income.",
            ],
          ],
        ),
        "A progressive tax or a transfer payment can move the Lorenz curve closer to the line. Taxes and transfers can also change how much people work or save, so there is a trade-off to weigh. How to weigh it is a normative question, and economists disagree about it.",
      ],
      "Share of income, not dollars.",
    ),
  ],
  terms: {
    Income: "Money that a person or a household receives in a period, such as a year.",
    Wealth: "The value of what a person owns minus what the person owes.",
    "Lorenz curve":
      "A graph of the share of income that goes to each share of households, from the poorest up.",
    "Gini coefficient":
      "A number from 0 to 1 that measures inequality. A higher number means more inequality.",
    "Progressive tax": "A tax that takes a larger share of a higher income.",
    "Regressive tax": "A tax that takes a smaller share of a higher income.",
    "Human capital": "The skills and knowledge that make a person productive.",
  },
  connections: [
    {
      type: "Course wrap-up",
      title: "Two different words",
      body: "You began this course with scarcity and end it with sharing. Keep efficiency and equity apart.",
      transferQuestion:
        "A perfectly price-discriminating monopoly is efficient. Is the result equal? What does this say about using efficiency as the only goal?",
      feedback:
        "No. All of the surplus goes to the seller. Efficiency tells you that nothing is wasted. It is silent about who gets what, so a society may care about more than efficiency.",
    },
  ],
  sourceIds: ["khan", "fiveable-6", "albert-6"],
});
