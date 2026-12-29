import {
  dotplot,
  histogram,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "Dotplots, stem-and-leaf plots, and histograms: three ways to see every value or the big picture.",
  minutes: 7,
  learningGoals: [
    "1.5.A Construct graphical representations for quantitative data with one variable.",
  ],
  bigIdea:
    "A list of numbers hides its pattern. Put the numbers in order along a line, and you can see where they pile up, where they thin out, and which ones stand alone.",
  context:
    "You are now working with quantitative variables. The order along the axis is fixed, so shape finally means something.",
  sections: [
    section(
      "every-value",
      "Graphs that keep every value.",
      [
        "A dotplot puts one dot above the number line for each value. Equal values stack up.",
        dotplot(
          "Number of pets owned by 15 families (made up for practice)",
          "A dotplot of the number of pets. There are 4 dots at 0, 5 at 1, 3 at 2, 2 at 3, and 1 at 7.",
          { counts: { 0: 4, 1: 5, 2: 3, 3: 2, 7: 1 }, from: 0, to: 8, unit: "pets" },
        ),
        "A stem-and-leaf plot splits each number. The stem is the first part, and the leaf is the last digit. It needs a key, because 2 | 4 could mean 24 or 2.4.",
        table(
          "Ages of 11 people in a chess club. Key: 2 | 4 means 24 years",
          ["Stem", "Leaves"],
          [
            ["1", "6 7 7 9"],
            ["2", "1 4 8"],
            ["3", "0 5"],
            ["4", "none"],
            ["5", "2 8"],
          ],
        ),
        "Keep a stem that has no leaves, such as the 4 here. The empty row shows a gap.",
      ],
      "Dotplots and stemplots show every value, so they suit small data sets.",
    ),
    section(
      "histograms",
      "Histograms group the values.",
      [
        "A histogram cuts the number line into bins of equal width. The height of each bar is the count, or the relative frequency, in that bin. The bars touch, because the bins do.",
        histogram(
          "Minutes that 30 customers waited (made up for practice)",
          "A histogram with bins that are 5 minutes wide from 0 to 40. The counts are 3, 8, 9, 5, 3, 1, 0, and 1.",
          { start: 0, width: 5, counts: [3, 8, 9, 5, 3, 1, 0, 1], unit: "minutes" },
        ),
        "You lose the exact values. This graph tells you that 9 customers waited from 10 up to 15 minutes, but not who waited 11 and who waited 14.",
        [
          "Which bin gets a value on the edge?",
          "Usually the bin on its right. So a wait of exactly 15 minutes is counted in the bin from 15 to 20.",
        ],
      ],
      "Histograms suit large data sets and trade detail for the big picture.",
    ),
    section(
      "bin-width",
      "The width of the bins changes the picture.",
      [
        "With very wide bins, everything falls in two or three bars, and the pattern disappears. With very narrow bins, you see many small bumps that mean nothing. Try more than one width before you trust a shape.",
        order(
          "Draw a histogram by hand",
          "Put the steps in order.",
          [
            "Find the smallest and largest values",
            "Choose equal bins that cover them all",
            "Count the values in each bin",
            "Draw bars that touch, one for each bin",
            "Label the axes with the variable and its units",
          ],
          "The label comes last, but leaving it out costs points. A graph without units is not in context.",
        ),
        sort(
          "Which graph fits best?",
          "Choose the best graph for each job.",
          ["Dotplot or stemplot", "Histogram", "Bar chart"],
          [
            ["The heights of 900 trees", 1, "There are too many values for dots."],
            [
              "The quiz scores of 14 students, with every score visible",
              0,
              "The set is small, and you want each value.",
            ],
            ["The kinds of trees in a park", 2, "Kind of tree is categorical."],
            [
              "The daily rainfall for 365 days",
              1,
              "This is a large set of measurements.",
            ],
          ],
        ),
      ],
      "Equal bins, a sensible width, and labels with units.",
    ),
  ],
  terms: {
    Distribution: "The values of a variable and how often each one occurs.",
    Dotplot: "A graph with one dot above the number line for each value.",
    "Stem-and-leaf plot":
      "A display that splits each value into a stem and a leaf, usually the last digit.",
    Histogram: "A graph that groups quantitative values into bins, with bars that touch.",
    Bin: "One interval of a histogram. All bins have the same width.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Bar chart or histogram?",
      body: "They look alike, but they answer different questions. In a bar chart, each bar is a category. In a histogram, each bar is an interval on a number line, so you cannot change the order, and an empty bin has to stay empty.",
      transferQuestion:
        "A graph has bars for 0–10, 10–20, 20–30, and 40–50 years. What is wrong with it?",
      feedback:
        "The bin from 30 to 40 is missing. It should be on the axis with a height of 0, so that the gap can be seen.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
