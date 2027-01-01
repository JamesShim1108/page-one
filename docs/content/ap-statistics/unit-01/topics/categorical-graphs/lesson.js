import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "How to represent categorical data with graphs, and how to recognize misleading displays.",
  minutes: 6,
  learningGoals: [
    "1.4.A Construct graphical representations for categorical data.",
    "1.4.B Justify a claim about categorical data using graphical representations.",
    "1.4.C Compare multiple representations of categorical data.",
  ],
  bigIdea:
    "A graph of categories turns counts into lengths or slices. It tells the truth only if the lengths match the numbers.",
  context:
    "Topic 1.3 gave you the numbers. This topic draws them. From Topic 1.5 on, graphs are for quantitative variables, and they are not the same graphs.",
  sections: [
    section(
      "bars-and-pies",
      "Bars and slices.",
      [
        "In a bar chart, each category gets a bar, and the height shows its count or its proportion. There are gaps between the bars, because the categories are separate. In a pie chart, each category gets a slice, and the slices make one whole.",
        "Use a pie chart only when every unit is in exactly one category. If people could choose more than one answer, the parts add up to more than 100%, and a pie makes no sense.",
        sort(
          "Which graph can you use?",
          "Decide if a pie chart would be right, or if only a bar chart works.",
          ["Bar or pie", "Bar only"],
          [
            ["Blood type of 90 donors", 0, "Each donor has one blood type."],
            [
              "Streaming services used, where people could choose several",
              1,
              "The percents add to more than 100.",
            ],
            [
              "The home state of each student in a class",
              0,
              "Each student has one home state.",
            ],
            [
              "The percent of adults who like each of five foods",
              1,
              "One person can like several, so they are not parts of one whole.",
            ],
          ],
        ),
      ],
      "Bars compare. Slices show parts of one whole.",
    ),
    section(
      "no-shape",
      "The order means nothing.",
      [
        "You can put the bars in any order: A to Z, or tallest to shortest. So a bar chart of categories has no shape. Words such as “skewed” and “symmetric” do not apply.",
        [
          "Do not call it a histogram",
          "A histogram is for a quantitative variable. Its bars touch, and their order is fixed by the number line. You will meet it in the next topic.",
        ],
        "What you can say is which category is most common, which is least common, and how large the difference is, in context.",
      ],
      "Describe most, least, and how much. Leave shape out.",
    ),
    section(
      "honest-graphs",
      "Look at the axis.",
      [
        image(
          "bar-axis",
          "Two bar charts of the same two values, 52 and 48 percent. On the left, the axis starts at 0 and the bars look almost equal. On the right, the axis starts at 46 and the first bar looks three times as tall.",
          "The same two numbers, drawn with different axes.",
          [
            "Which chart is misleading, and why?",
            "The right one. Bar height should stand for the whole value, so the axis has to start at 0. Starting at 46 makes a small difference look large.",
          ],
        ),
        "To compare two groups of different sizes, put relative frequencies on the axis and not counts. Otherwise, the larger group will have taller bars in almost every category.",
      ],
      "Start at 0, and use proportions when the groups differ in size.",
    ),
  ],
  terms: {
    "Bar chart":
      "A graph that shows the count or proportion in each category as the length of a bar.",
    "Pie chart":
      "A graph that shows the proportion in each category as a slice of a circle.",
    "Side-by-side bar chart":
      "A bar chart that shows two or more groups next to each other in each category.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Pictures instead of bars",
      body: "Advertisers sometimes replace bars with pictures. If one picture is twice as tall, it is usually twice as wide too, so it covers four times the area. Your eye sees “four times,” though the number only doubled.",
      transferQuestion:
        "How could you show the difference honestly and still use pictures?",
      feedback:
        "Use many small pictures of the same size, each worth a fixed amount. Then twice the value means twice as many pictures.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
