import { histogram, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How to describe the shape, center, variability, and unusual features of a distribution.",
  minutes: 8,
  learningGoals: [
    "1.6.A Describe the characteristics of quantitative data distributions.",
    "1.6.B Justify a claim about quantitative data using graphical representations.",
  ],
  bigIdea:
    "A full description answers four questions: what shape is it, where is the middle, how spread out is it, and does anything stand out?",
  context:
    "You can draw the graph. Now you put it into words. This is one of the most common free-response tasks on the exam.",
  sections: [
    section(
      "shape",
      "Shape: follow the tail.",
      [
        "A distribution is skewed right when its longer tail goes to the right, toward the large values. It is skewed left when the longer tail goes to the left. It is approximately symmetric when the two halves are close to mirror images.",
        histogram(
          "Skewed right: prices of 40 used bikes (hypothetical data)",
          "A histogram with bins that are 50 dollars wide from 0 to 400. The counts are 9, 13, 8, 4, 3, 1, 1, and 1. The tail goes to the right.",
          { start: 0, width: 50, counts: [9, 13, 8, 4, 3, 1, 1, 1], unit: "dollars" },
        ),
        [
          "The mistake almost everyone makes once",
          "The name comes from the tail and not from the peak. In this graph, the tall bars are on the left, and the distribution is skewed right.",
        ],
        "Then count the peaks. One clear peak is unimodal, and two are bimodal. If all of the bars are about the same height, the distribution is approximately uniform.",
      ],
      "The tail names the skew.",
    ),
    section(
      "unusual",
      "What stands out?",
      [
        table(
          "Unusual features",
          ["Feature", "What it looks like"],
          [
            ["Outlier", "A value that is far from the rest"],
            ["Gap", "A stretch of the number line with no values"],
            ["Cluster", "A group of values close together, often with gaps on each side"],
          ],
        ),
        "Two clusters are often a sign that two groups have been mixed. The heights of children and their parents in one graph would show two peaks. When you see this, ask who is in the data.",
        sort(
          "Name the feature",
          "Choose the best word.",
          ["Skewed right", "Skewed left", "Bimodal", "Outlier"],
          [
            [
              "Most people live to an old age, and a few die young.",
              1,
              "The tail goes toward the small values.",
            ],
            [
              "Most homes cost about the same, and a few cost ten times more.",
              0,
              "The tail goes toward the large values.",
            ],
            [
              "A restaurant is busy at noon and again at 7 p.m.",
              2,
              "There are two peaks.",
            ],
            [
              "Nine runners finish in 25 to 30 minutes, and one takes 58.",
              3,
              "One value is far from the rest.",
            ],
          ],
        ),
      ],
      "Look for outliers, gaps, and clusters, and ask why they are there.",
    ),
    section(
      "full-description",
      "Put it into words.",
      [
        "Name all four parts, and keep the variable and the units in the sentence. Here is a full description of the bike prices:",
        "“The distribution of prices for the 40 used bikes is skewed right and unimodal. The center is between $50 and $100, near the middle of the data. Prices range from $0 up to about $400, and there are no gaps, though a few bikes cost much more than most.”",
        table(
          "Check your own sentence",
          ["Part", "In the example"],
          [
            ["Shape", "Skewed right and unimodal"],
            ["Center", "Between $50 and $100"],
            ["Variability (spread)", "From $0 up to about $400"],
            ["Unusual features", "No gaps, and a few high prices"],
            ["Context", "Prices, in dollars, of 40 used bikes"],
          ],
        ),
      ],
      "Shape, center, spread, unusual features, and context.",
    ),
  ],
  terms: {
    "Skewed right": "Having a longer tail toward the large values.",
    "Skewed left": "Having a longer tail toward the small values.",
    Symmetric: "Having two halves that are close to mirror images.",
    Unimodal: "Having one main peak.",
    Bimodal: "Having two clear peaks.",
    Uniform: "Having about the same frequency everywhere, with no clear peak.",
    Outlier: "A value that is unusually small or large compared with the rest.",
    Gap: "A stretch between two values with no data.",
    Cluster: "A group of values that are close together.",
  },
  connections: [
    {
      type: "Think ahead",
      title: "Guess the shape first",
      body: "Before you see the data, ask if there is a wall on one side. Incomes and wait times cannot go below 0, but they can be very large, so they are often skewed right. Scores on an easy test pile up near 100 and are often skewed left.",
      transferQuestion:
        "Which shape would you expect for the ages at which people retire?",
      feedback:
        "Probably skewed left. Most people retire in their sixties, some retire much younger, and few wait until they are much older.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
