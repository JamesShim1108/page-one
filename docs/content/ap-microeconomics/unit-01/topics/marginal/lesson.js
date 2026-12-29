import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "The third slice of pizza is not worth as much as the first. That small fact runs most of economics.",
  minutes: 12,
  learningGoals: [
    "CBA-2.A Explain and calculate how a rational consumer spends a limited income.",
    "CBA-2.B Define marginal analysis, and use it to find the best quantity.",
  ],
  bigIdea:
    "Do a little more as long as the next unit adds more benefit than cost, and split a budget so that the last dollar buys the same utility everywhere.",
  context:
    "Whether to go is a question for totals. How much to buy is a question for the margin.",
  sections: [
    section(
      "margin",
      "One more?",
      [
        "Marginal means additional. Nadia’s pizza place sells slices for $3. The table shows what each slice is worth to a hungry student.",
        table(
          "Is the next slice worth it?",
          ["Slice", "Marginal benefit", "Marginal cost", "Buy it?"],
          [
            ["1st", "$8", "$3", "Yes"],
            ["2nd", "$5", "$3", "Yes"],
            ["3rd", "$3", "$3", "Yes, just"],
            ["4th", "$1", "$3", "No"],
          ],
        ),
        "The benefit falls with each slice. That is diminishing marginal utility. The best quantity is where marginal benefit equals marginal cost: 3 slices. The fourth would still taste good, but it is worth $1 and costs $3.",
        [
          "If they are never equal",
          "When the numbers jump past each other, stop at the last unit whose marginal benefit is at least as large as its marginal cost.",
        ],
      ],
      "Go on until MB = MC.",
    ),
    section(
      "sunk",
      "Money that is gone",
      [
        "You are 40 minutes into a terrible film. The ticket was $15. Should you stay to “get your money’s worth”? The $15 is a sunk cost: it is gone if you stay and gone if you leave. The only question is whether the next 80 minutes are better here or somewhere else.",
        "A cost that does not change with the choice cannot change the best choice. The same is true of fixed fees: a yearly membership does not affect how many times you should go once you have paid it.",
      ],
      "Ignore costs that will not change.",
    ),
    section(
      "budget",
      "The most from a budget",
      [
        "Omar has $20 for tacos at $4 and juices at $2. How should he split it? Total utility only tells him that more is better. He needs the utility from each dollar.",
        table(
          "Omar’s marginal utility (MU)",
          ["Unit", "MU of tacos", "MU ÷ $4", "MU of juices", "MU ÷ $2"],
          [
            ["1st", "40", "10", "16", "8"],
            ["2nd", "32", "8", "12", "6"],
            ["3rd", "24", "6", "10", "5"],
            ["4th", "16", "4", "8", "4"],
          ],
        ),
        order(
          "Spend $20, one item at a time",
          "Always buy the item with more utility per dollar.",
          [
            "First taco: 10 per dollar. $16 left.",
            "Second taco and first juice: 8 per dollar each. $10 left.",
            "Third taco and second juice: 6 per dollar each. $4 left.",
            "Third juice, 5 per dollar, is better than the fourth taco, 4 per dollar. $2 left.",
            "Fourth juice: 4 per dollar, the best that $2 can buy. $0 left.",
          ],
          "Stop the budget at $16, and the last dollars match exactly: 6 = 6.",
        ),
        "The rule: MU of X ÷ price of X = MU of Y ÷ price of Y, with all the money spent. If one side is larger, buy more of that good. Its marginal utility will fall until the sides match. With a $16 budget, Omar buys 3 tacos and 2 juices, and both sides are 6.",
      ],
      "Equal utility per dollar.",
    ),
    section(
      "total",
      "Total and marginal",
      [
        "Marginal utility is the change in total utility. As long as it is positive, total utility rises. When it reaches zero, total utility is at its peak. When it is negative, one more makes you worse off.",
        graph(
          "Utility from slices of pizza",
          "Total utility rises from 0 to a peak of 25 at 5 slices and then falls. Marginal utility, a straight falling line, crosses zero at 5 slices.",
          [0, 8],
          [-6, 30],
          {
            ticks: { x: 1, y: 5 },
            axisLabels: { x: "Slices", y: "Utility" },
            functions: [
              {
                expr: "10*x - x^2",
                domain: [0, 7.6],
                label: "Total",
                labelAt: 3,
                labelPosition: "nw",
              },
              {
                expr: "10 - 2*x",
                domain: [0, 7.6],
                label: "Marginal",
                labelAt: 1.4,
                labelPosition: "ne",
                color: 2,
              },
            ],
            segments: [{ from: [5, 0], to: [5, 25], dashed: true, color: 4 }],
            points: [{ at: [5, 25], label: "Peak", position: "n" }],
            interactive: false,
          },
        ),
      ],
      "Total peaks where marginal is zero.",
    ),
  ],
  terms: {
    "Marginal analysis":
      "Comparing the additional benefit and the additional cost of one more unit.",
    "Marginal utility": "The additional satisfaction from one more unit of a good.",
    "Diminishing marginal utility":
      "Each additional unit of a good adds less satisfaction than the unit before it.",
    "Sunk cost": "A cost that has been paid and cannot be recovered.",
    "Utility-maximizing rule":
      "Spend the budget so that marginal utility divided by price is equal for all goods.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say which way to move",
      body: "Questions often give two ratios that are not equal and ask what the consumer should do.",
      transferQuestion:
        "Sam’s last sandwich gave 30 utils and cost $6. His last soda gave 14 utils and cost $2. He has spent all his money. What should he change?",
      feedback:
        "The sandwich gave 5 utils per dollar, and the soda gave 7. He should buy more soda and fewer sandwiches. Never compare 30 with 14.",
    },
  ],
  sourceIds: ["khan", "fiveable-1", "albert-1"],
});
