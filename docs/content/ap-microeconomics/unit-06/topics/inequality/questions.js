import { bank as build, question, stimulus, graph } from "../../../kit.js";

const two = stimulus(
  graph(
    "Lorenz curves for two countries (invented data)",
    "A dashed line of equality and two curves below it. The curve for country K is close to the line, and the curve for country L is much further from it.",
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
          labelAt: 45,
          labelPosition: "nw",
          dashed: true,
          color: 4,
        },
      ],
      curves: [
        {
          through: [
            [0, 0],
            [20, 12],
            [40, 28],
            [60, 47],
            [80, 70],
            [100, 100],
          ],
          label: "K",
          labelAt: 50,
          labelPosition: "se",
        },
        {
          through: [
            [0, 0],
            [20, 3],
            [40, 9],
            [60, 20],
            [80, 41],
            [100, 100],
          ],
          label: "L",
          labelAt: 74,
          labelPosition: "se",
          color: 3,
        },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("6.5", [
  question(
    "measure",
    1,
    "easy",
    "What does a Gini coefficient of 0 mean?",
    [
      ["One household has all of the income.", "This would be 1."],
      ["Every household has the same income.", null],
      ["The country has no wealthy people.", "They could all be equally rich."],
      ["No one in the country has any income.", "The number shows how income is shared."],
    ],
    "A",
    "With perfect equality, the Lorenz curve lies on the line, and the gap is zero.",
    "How far is the Lorenz curve from the line?",
  ),
  question(
    "measure",
    2,
    "easy",
    "Which country has the higher Gini coefficient?",
    [
      [
        "K, because its curve is closer to the line",
        "A smaller gap means a smaller number.",
      ],
      ["They are equal, because both curves end at 100%", "All Lorenz curves end there."],
      [
        "It depends on which country is richer.",
        "The curve shows shares rather than amounts.",
      ],
      ["L, because its curve is further from the line", null],
    ],
    "B",
    "A larger bow means more inequality.",
    "Which gap is larger?",
    two,
  ),
  question(
    "measure",
    2,
    "medium",
    "What share of income is received by the poorest 80% of households in country L?",
    [
      ["About 40%", null],
      ["About 70%", "This is country K."],
      ["About 20%", "This is the share of the poorest 60%."],
      ["About 80%", "This would be perfect equality."],
    ],
    "C",
    "At 80 on the horizontal axis, the curve for L is at about 41.",
    "Go up from 80 to the curve for L.",
    two,
  ),
  question(
    "taxes",
    3,
    "medium",
    "Everyone pays $300 a year for a road tax. What type of tax is it?",
    [
      [
        "Proportional, because everyone pays the same",
        "The dollars are the same, but the share of income is not.",
      ],
      [
        "Progressive, because wealthy people can pay it easily",
        "Compare the shares of income.",
      ],
      ["Regressive, because it takes a larger share of a low income", null],
      [
        "Neither, because it is not a tax on income",
        "Any tax can be compared with income.",
      ],
    ],
    "A",
    "It is 3% of $10,000 and 0.3% of $100,000.",
    "Turn $300 into a percentage of two different incomes.",
  ),
  question(
    "taxes",
    2,
    "medium",
    "Noor earns $40,000 and pays $6,000 in taxes. Eli earns $90,000 and pays $11,700. What type of tax system is this?",
    [
      ["Progressive, because Eli pays $5,700 more", "Dollars do not decide it."],
      ["Proportional, because both pay less than a fifth", "Find the two percentages."],
      ["It cannot be known from one year.", "The two shares are enough."],
      ["Regressive, because Eli pays a smaller share", null],
    ],
    "B",
    "Noor pays 15%, and Eli pays 13%.",
    "Divide each tax by the income.",
  ),
  question(
    "sources",
    1,
    "medium",
    "What does the theory of competitive factor markets predict about pay?",
    [
      [
        "All workers earn the same, because they work the same hours.",
        "Hours are not the same as output.",
      ],
      ["Each factor earns the value of its marginal product.", null],
      [
        "Pay depends on how long a worker has been with a firm.",
        "This is not part of the theory.",
      ],
      [
        "Each worker earns what he or she needs.",
        "Need does not set a wage in a market.",
      ],
    ],
    "A",
    "Firms hire until MRP equals the wage, so differences in productivity lead to differences in pay.",
    "Remember the hiring rule from Unit 5.",
  ),
  question(
    "sources",
    3,
    "medium",
    "Two people have the same skills and do the same work. One is offered less because of the neighborhood that he comes from. Which source of inequality is this?",
    [
      ["Human capital", "Their skills are the same."],
      ["Inheritance", "Nothing was passed on to either one."],
      ["Discrimination", null],
      ["Differences in marginal product", "They do the same work equally well."],
    ],
    "D",
    "The pay differs for a reason that is unrelated to productivity.",
    "Does the difference come from what they can do?",
  ),
  question(
    "measure",
    3,
    "hard",
    "In ten years, every household’s income in a country exactly doubles. What happens to its Gini coefficient and to its Lorenz curve?",
    [
      ["Neither one changes, because each share of income is the same.", null],
      [
        "The Gini falls by half, and the curve moves toward the line.",
        "Poor households gained, but so did rich ones.",
      ],
      [
        "The Gini remains the same, but the curve shifts up.",
        "Both come from the same shares.",
      ],
      [
        "The Gini doubles, and the curve bows out further.",
        "The shares are what they were.",
      ],
    ],
    "D",
    "A Lorenz curve shows shares, and doubling everything leaves all shares alone.",
    "What percentage of income goes to the poorest fifth before and after?",
  ),
]);
