import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary: "How to summarize categorical data with frequencies and relative frequencies.",
  minutes: 6,
  learningGoals: [
    "1.3.A Construct tabular representations for categorical data with one variable.",
    "1.3.B Describe tabular representations for categorical data with summary statistics.",
  ],
  bigIdea:
    "For categories, you count, and then you divide by the total. The proportion is what lets you compare groups of different sizes.",
  context:
    "You know how to spot a categorical variable. This is the first way to summarize one.",
  sections: [
    section(
      "two-tables",
      "Count, then divide.",
      [
        "A frequency table shows how many units are in each category. A relative frequency table shows the proportion in each one, which is the count divided by the total.",
        table(
          "How 80 students get to school (hypothetical data)",
          ["Method", "Frequency", "Relative frequency"],
          [
            ["Bus", "36", "0.45"],
            ["Car", "24", "0.30"],
            ["Walk", "12", "0.15"],
            ["Bicycle", "8", "0.10"],
            ["Total", "80", "1.00"],
          ],
        ),
        "Check two sums. The frequencies add to the number of units, and the relative frequencies add to 1. Rounding can make the second sum a little off, such as 0.99 or 1.01.",
      ],
      "Relative frequency = count ÷ total.",
    ),
    section(
      "same-information",
      "One fact, four forms.",
      [
        "The proportion 0.45 can be written as 45%, as 45 per 100, or as the ratio 9 to 20. They all say the same thing. Choose the one that your reader will find clearest, and always say what it is a proportion of.",
        sort(
          "Same or different?",
          "In a class of 25 students, 10 play a sport. Which statements say the same thing?",
          ["Same", "Different"],
          [
            ["40% of the class plays a sport.", 0, "10 ÷ 25 = 0.40."],
            ["2 out of every 5 students in the class play a sport.", 0, "2 ÷ 5 = 0.40."],
            [
              "The ratio of players to nonplayers is 10 to 25.",
              1,
              "There are 15 nonplayers, so the ratio is 10 to 15.",
            ],
            [
              "The relative frequency of playing a sport is 0.4.",
              0,
              "This is the proportion.",
            ],
            [
              "10% of the class plays a sport.",
              1,
              "10 is the count and not the percent.",
            ],
          ],
        ),
      ],
      "Proportions, percents, and ratios are different ways to write one fact.",
    ),
    section(
      "comparing",
      "Counts can mislead.",
      [
        "School A has 200 students, and 50 ride the bus. School B has 1,000 students, and 150 ride the bus. More students ride at B. But the share is larger at A: 25% compared with 15%.",
        table(
          "Which school depends more on the bus?",
          ["School", "Riders", "Students", "Proportion"],
          [
            ["A", "50", "200", "0.25"],
            ["B", "150", "1,000", "0.15"],
          ],
        ),
        [
          "Use the count when the count matters",
          "If you need to know how many buses to order, use the count. If you want to compare how common something is, use the proportion.",
        ],
      ],
      "To compare groups of different sizes, compare proportions.",
    ),
  ],
  terms: {
    Frequency: "The number of observational units in a category.",
    "Frequency table": "A table that shows the count in each category.",
    "Relative frequency":
      "The proportion of units in a category: the count divided by the total.",
    Proportion: "A part of a whole, written as a number from 0 to 1.",
  },
  connections: [
    {
      type: "Everyday",
      title: "“Most accidents happen near home”",
      body: "This is true of car accidents, and it sounds alarming. But most driving also happens near home. A count without a total cannot tell you how risky something is.",
      transferQuestion:
        "What number would you need to compare the risk of driving near home and far from home?",
      feedback:
        "You need a rate, such as accidents per mile driven, for each place. This divides the count by how much driving there was.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
