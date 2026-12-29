import { graph, lesson as build, order, section, sketch, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Hire one more? Compare two numbers. Buy a machine or hire a person? Compare two fractions.",
  minutes: 11,
  learningGoals: [
    "PRD-4.C Define a perfectly competitive factor market, and explain and calculate how many units of a factor a firm uses and in which combination.",
  ],
  bigIdea:
    "Hire until MRP equals the wage, and split the budget so that the last dollar on each input buys the same output.",
  context:
    "MR = MC told a firm how much to make. The same idea tells it how many people to hire.",
  sections: [
    section(
      "rule",
      "MRP = MRC",
      [
        "Paloma can hire any number of cooks at the market wage of $38 a day. The first four add $50, $70, $60, and $40. The fifth adds $20.",
        graph(
          "How many cooks?",
          "Bars of marginal revenue product drawn as points: 50, 70, 60, 40, and 20 dollars for the first five cooks. A slider moves a flat line for the wage.",
          [0, 6],
          [0, 80],
          {
            ticks: { x: 1, y: 10 },
            axisLabels: { x: "Cooks", y: "$ a day" },
            sliders: [
              { name: "w", label: "Wage ($)", min: 10, max: 65, step: 5, value: 40 },
            ],
            functions: [
              {
                expr: "w + 0x",
                domain: [0, 5.8],
                label: "Wage = MRC",
                labelAt: 0.2,
                labelPosition: "ne",
                color: 2,
              },
            ],
            segments: [
              { from: [2, 70], to: [3, 60] },
              { from: [3, 60], to: [4, 40] },
              {
                from: [4, 40],
                to: [5, 20],
                label: "MRP",
                labelAt: 4.6,
                labelPosition: "ne",
              },
              { from: [1, 50], to: [2, 70] },
            ],
            points: [
              { at: [1, 50] },
              { at: [2, 70] },
              { at: [3, 60] },
              { at: [4, 40] },
              { at: [5, 20] },
            ],
          },
        ),
        "She hires four. The fourth adds $40 and costs $38. The fifth would add $20 and cost $38. If the wage rises to $45, she hires three. So the MRP curve is her demand curve for labor.",
      ],
      "Hire while MRP is at least the wage.",
    ),
    section(
      "taker",
      "One small employer",
      [
        "In a perfectly competitive labor market, there are many employers and many workers with the same skill. The market sets the wage. A single firm can hire all that it wants at that wage and nobody below it. So its labor supply curve is flat.",
        sketch(
          "The market for cooks",
          "Labor demand slopes down, and labor supply slopes up. They cross at the wage W and the number of workers Qm.",
          ["Workers (thousands)", "Wage"],
          [
            ["D", "down", 10],
            ["S", "up", 0, 2],
          ],
          [["D", "S", "", "Qm", "W"]],
        ),
        sketch(
          "One firm",
          "A flat supply line at the market wage W, equal to MRC. The firm’s MRP slopes down and crosses it at quantity Qf.",
          ["Workers", "Wage"],
          [
            ["MRP = D", "down", 9],
            ["S = MRC", "flat", 5, { color: 2 }],
          ],
          [["MRP = D", "S = MRC", "", "Qf", "W"]],
        ),
        [
          "Two separate questions",
          "A firm can be a wage taker and still have market power in its product. The only power company in a town hires its receptionist in the same market as everyone else.",
        ],
      ],
      "The market sets the wage. The firm takes it.",
    ),
    section(
      "mix",
      "Workers or machines?",
      [
        "A laundry has $600 a day for workers at $120 and machines at $60. The last worker washes 48 loads a day, and the last machine washes 36. Is this the best mix?",
        order(
          "Find the cheaper mix",
          "Compare output per dollar and not output.",
          [
            "Labor: 48 loads ÷ $120 = 0.4 loads per dollar.",
            "Capital: 36 loads ÷ $60 = 0.6 loads per dollar.",
            "The last dollar spent on machines washes more.",
            "Use fewer workers and more machines.",
            "Stop when both fractions are equal.",
          ],
          "As it adds machines, their marginal product falls. As it cuts workers, theirs rises.",
        ),
        table(
          "Two rules for two inputs",
          ["Goal", "Rule"],
          [
            [
              "Lowest cost for a given output",
              "MP of labor ÷ wage = MP of capital ÷ rental price",
            ],
            ["Largest profit", "MRP of labor ÷ wage = MRP of capital ÷ rental price = 1"],
          ],
        ),
        "The first rule finds the cheapest way to make some quantity. The second one also finds the right quantity, since it says that each input is used until its MRP equals its price.",
      ],
      "Equal output per dollar.",
    ),
  ],
  terms: {
    "Wage taker": "A firm that can hire any number of workers at the market wage.",
    "Hiring rule":
      "Use more of a factor until its marginal revenue product equals its marginal resource cost.",
    "Least-cost rule":
      "Choose inputs so that marginal product divided by price is equal for all of them.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The same shape as utility",
      body: "You have seen this rule before: marginal utility per dollar in Topic 1.6.",
      transferQuestion:
        "Labor: MP = 30, wage = $15. Capital: MP = 50, rental price = $20. What should a firm that wants the lowest cost do?",
      feedback:
        "Labor gives 2 units per dollar, and capital gives 2.5. The firm should use more capital and less labor.",
    },
  ],
  sourceIds: ["khan", "fiveable-5", "albert-5"],
});
