import {
  boxplots,
  histogram,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.8", {
  summary: "How to construct and interpret boxplots and the five-number summary.",
  minutes: 7,
  learningGoals: [
    "1.8.A Construct a graphical representation of summary statistics for quantitative data.",
    "1.8.B Describe the shape of a distribution using the relationship between the mean and the median.",
  ],
  bigIdea:
    "A boxplot cuts the data into four groups with about the same number of values. Where a piece is long, the values are spread out. Where it is short, they are crowded.",
  context:
    "You found the quartiles and the fences in Topic 1.7. A boxplot is the drawing of those numbers.",
  sections: [
    section(
      "five-numbers",
      "The five-number summary.",
      [
        "The five numbers are the minimum, Q1, the median, Q3, and the maximum. The box goes from Q1 to Q3, with a line at the median. The whiskers go out from the box.",
        boxplots(
          "Minutes that 9 people waited: 4, 7, 8, 9, 10, 12, 13, 15, 30",
          "A boxplot. The box goes from 7.5 to 14 with a line at 10. The whiskers stop at 4 and 15, and there is a separate point at 30.",
          {
            rows: [{ five: [4, 7.5, 10, 14, 15], outliers: [30] }],
            from: 0,
            to: 35,
            step: 5,
            unit: "minutes",
          },
        ),
        "The wait of 30 minutes is an outlier, so it gets its own point. The whisker stops at 15, the largest value that is not an outlier.",
        order(
          "Draw a boxplot",
          "Put the steps in order.",
          [
            "Find the five-number summary",
            "Work out the fences with 1.5 × IQR",
            "Draw the box from Q1 to Q3, with a line at the median",
            "Draw whiskers to the last values inside the fences",
            "Mark each outlier with its own point",
          ],
          "The whisker ends at a real value from the data and not at the fence itself.",
        ),
      ],
      "Whiskers stop at the last value that is not an outlier.",
    ),
    section(
      "reading",
      "Each piece holds about a quarter.",
      [
        "About 25% of the values are in each part: the left whisker, the left part of the box, the right part of the box, and the right whisker. The box holds the middle half.",
        [
          "Longer does not mean more",
          "A long piece has the same share of the values as a short one. They are just more spread out.",
        ],
        table(
          "What a boxplot shows and hides",
          ["Shows", "Hides"],
          [
            ["Median and quartiles", "The mean"],
            ["Range and IQR", "How many values there are"],
            ["Outliers", "Gaps, clusters, and the number of peaks"],
            ["Skew", "The individual values"],
          ],
        ),
      ],
      "Four pieces, about 25% each.",
    ),
    section(
      "mean-and-median",
      "Which way does the mean lean?",
      [
        "The mean is pulled toward the tail. So if a distribution is skewed right, the mean is usually greater than the median. If it is skewed left, the mean is usually less. If it is close to symmetric, they are close together.",
        histogram(
          "Skewed left: mean about 79, median about 82",
          "A histogram with bins that are 10 wide from 30 to 100. The counts are 1, 2, 3, 6, 10, 15, and 13. The tail goes to the left.",
          { start: 30, width: 10, counts: [1, 2, 3, 6, 10, 15, 13], unit: "points" },
        ),
        sort(
          "What shape do the numbers suggest?",
          "Compare the mean with the median.",
          ["Skewed right", "Skewed left", "Close to symmetric"],
          [
            ["Mean $92,000, median $61,000", 0, "The mean is pulled up by large values."],
            ["Mean 50.2, median 50.0", 2, "They are almost equal."],
            ["Mean 71, median 82", 1, "The mean is pulled down by small values."],
            [
              "Mean 14 minutes, median 9 minutes",
              0,
              "The mean is well above the median.",
            ],
          ],
        ),
      ],
      "The mean moves toward the tail.",
    ),
  ],
  terms: {
    "Five-number summary": "The minimum, Q1, median, Q3, and maximum.",
    Boxplot:
      "A graph of the five-number summary, with outliers marked as separate points.",
    Whisker: "The line from the box to the most extreme value that is not an outlier.",
    Fence: "A limit for outliers: Q1 − 1.5 × IQR or Q3 + 1.5 × IQR.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Two peaks can hide in a box",
      body: "A bimodal distribution and a flat one can have the same boxplot. If you have the data, look at a histogram or a dotplot as well.",
      transferQuestion:
        "Think of the swimming class with children near 7 and adults near 35. What would its boxplot fail to show?",
      feedback:
        "It would not show the two clusters or the gap between them. You would see one wide box and might think that people of every age were there.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
