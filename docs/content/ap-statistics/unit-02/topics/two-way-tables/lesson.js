import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "How to use two-way tables and graphs to determine whether two categorical variables are associated.",
  minutes: 6,
  learningGoals: [
    "2.1.A Compare tabular and graphical representations for two categorical variables.",
    "2.1.B Justify a claim about two categorical variables with a table or a graph.",
  ],
  bigIdea:
    "To see if two categorical variables are linked, compare the groups by percent and not by count.",
  context:
    "In Unit 1, you summarized one categorical variable. Now each person answers two questions.",
  sections: [
    section(
      "tables",
      "One table for two variables.",
      [
        "A two-way table has the categories of one variable down the side and those of the other across the top. Each person belongs in exactly one cell.",
        table(
          "Grade and favorite lunch of 200 students (hypothetical data)",
          ["Grade", "Pizza", "Salad", "Total"],
          [
            ["9th", "84", "36", "120"],
            ["12th", "40", "40", "80"],
            ["Total", "124", "76", "200"],
          ],
        ),
        [
          "Read it aloud",
          "“84 students are in 9th grade and chose pizza.” Say both facts. If you say only one of them, you are reading a total.",
        ],
      ],
      "Each cell answers two questions at once.",
    ),
    section(
      "graphs",
      "Three graphs for the same table.",
      [
        image(
          "two-way-graphs",
          "Three graphs of the lunch table. A side-by-side bar chart has a pair of bars for each grade: 70 and 30 percent for 9th grade and 50 and 50 for 12th grade. A segmented bar chart has one bar for each grade, split at 70 percent and at 50 percent. A mosaic plot is the same as the segmented chart, but the 9th-grade bar is wider because there are more 9th graders.",
          "All three show the percent of each grade that chose each lunch.",
          [
            "What does the mosaic plot show that the segmented bar chart does not?",
            "The widths show the sizes of the groups. The 9th-grade bar is wider because there are 120 students in it and only 80 in the other.",
          ],
        ),
        sort(
          "Which graph?",
          "Match each description to a graph.",
          ["Side-by-side bars", "Segmented bars", "Mosaic plot"],
          [
            [
              "Each group has several separate bars.",
              0,
              "The bars stand next to each other.",
            ],
            [
              "Every bar has the same width and reaches 100%.",
              1,
              "The parts are stacked in one bar.",
            ],
            [
              "It is easy to compare the heights of the bars for pizza and salad.",
              0,
              "Both bars start at 0, so the heights can be compared at a glance.",
            ],
            [
              "A wider bar means a larger group.",
              2,
              "Only this graph shows the sizes of the groups.",
            ],
          ],
        ),
      ],
      "Side by side, stacked, or stacked with widths.",
    ),
    section(
      "association",
      "Is there an association?",
      [
        "Two variables are associated if knowing one tells you something about the other. In a segmented bar chart, look at where the bars are split. If the splits are in different places, there is an association. If they line up, there is not.",
        "“In this sample, there is an association between grade and lunch. About 70% of 9th graders chose pizza, compared with 50% of 12th graders.”",
        [
          "Association is not cause",
          "Getting older may not make anyone like salad. The graph shows that the variables go together and not why.",
        ],
      ],
      "Different splits mean an association.",
    ),
  ],
  terms: {
    "Two-way table":
      "A table that shows counts or proportions for two categorical variables.",
    "Side-by-side bar chart":
      "A graph with a group of bars for each category of one variable.",
    "Segmented bar chart":
      "A graph in which each bar is one group and is split into parts that add to 100%.",
    "Mosaic plot":
      "A segmented bar chart in which the width of each bar shows the size of the group.",
    Association:
      "A link between two variables, so that knowing one tells you something about the other.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Ice cream and drowning",
      body: "In months when people buy the most ice cream, more people drown. The two are associated, but ice cream is not to blame.",
      transferQuestion: "What third variable explains the association?",
      feedback:
        "Hot weather. When it is hot, more people buy ice cream, and more people swim. This is a confounding variable, as in Unit 1.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
