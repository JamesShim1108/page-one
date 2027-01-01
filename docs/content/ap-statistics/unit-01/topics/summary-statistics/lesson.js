import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "How to calculate measures of center, variability, and position, and how to identify outliers.",
  minutes: 11,
  learningGoals: [
    "1.7.A Calculate measures of center and position for quantitative data.",
    "1.7.B Calculate measures of variability for quantitative data.",
    "1.7.C Explain how a change in the units of measurement affects a summary statistic.",
    "1.7.D Determine outliers.",
    "1.7.E Compare summary statistics across multiple samples.",
    "1.7.F Justify the selection of a summary statistic.",
  ],
  bigIdea:
    "Every summary statistic keeps some of the data and throws some away. The good choice depends on the shape and on whether anything extreme is there.",
  context:
    "Topic 1.6 described center and spread by eye. Now you calculate them, and you say why you chose the ones you did.",
  sections: [
    section(
      "center",
      "Two centers, and positions along the way.",
      [
        "This lesson uses one data set: the minutes that 9 people waited for a table. In order, they are 4, 7, 8, 9, 10, 12, 13, 15, 30.",
        "The mean is the sum divided by the count. The sum is 108, so x̄ = 108 ÷ 9 = 12 minutes. The median is the middle value, 10 minutes. With an even number of values, take the average of the two in the middle.",
        "The first quartile, Q1, is the median of the lower half: 4, 7, 8, 9. So Q1 = 7.5. The third quartile, Q3, is the median of the upper half: 12, 13, 15, 30. So Q3 = 14. Leave out the median itself when the count is odd.",
        [
          "Percentiles",
          "The 80th percentile is a value with 80% of the data at or below it. Q1 is the 25th percentile, the median is the 50th, and Q3 is the 75th.",
        ],
      ],
      "Mean: balance point. Median: middle value. Quartiles: the middles of the halves.",
    ),
    section(
      "spread",
      "Three measures of spread.",
      [
        table(
          "Spread of the nine wait times",
          ["Measure", "How", "Value"],
          [
            ["Range", "Maximum − minimum", "30 − 4 = 26 minutes"],
            ["IQR", "Q3 − Q1", "14 − 7.5 = 6.5 minutes"],
            [
              "Standard deviation, s",
              "Typical distance from the mean",
              "About 7.5 minutes",
            ],
          ],
        ),
        order(
          "Find a sample standard deviation",
          "Put the steps in order.",
          [
            "Find the mean",
            "Subtract the mean from each value",
            "Square each difference and add them",
            "Divide by n − 1",
            "Take the square root",
          ],
          "Here, the squares add to 452. Then 452 ÷ 8 = 56.5, which is the variance, and √56.5 is about 7.5. On the exam, your calculator does this for you.",
        ),
        "To interpret it in context, say: “The wait times typically differ from the mean of 12 minutes by about 7.5 minutes.”",
      ],
      "Range uses two values, IQR uses the middle half, and s uses them all.",
    ),
    section(
      "outliers",
      "Two rules for outliers.",
      [
        "Do not call a value an outlier because it looks far away. Use a rule, and say which one you used.",
        table(
          "Is 30 an outlier?",
          ["Rule", "Limits", "Result"],
          [
            [
              "More than 1.5 × IQR below Q1 or above Q3",
              "7.5 − 9.75 = −2.25 and 14 + 9.75 = 23.75",
              "Yes, 30 > 23.75",
            ],
            [
              "More than 2 standard deviations from the mean",
              "12 − 15 = −3 and 12 + 15 = 27",
              "Yes, 30 > 27",
            ],
          ],
        ),
        [
          "Start from the quartiles",
          "The fences are measured from Q1 and Q3, and not from the median or the mean. This is the most common slip with the rule.",
        ],
      ],
      "Fences: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR.",
    ),
    section(
      "choosing",
      "Which ones should you use?",
      [
        "Suppose that the longest wait was 90 minutes and not 30. The median would still be 10, and the IQR would still be 6.5. But the mean would jump to about 18.7. The median and IQR are resistant to outliers. The mean, standard deviation, and range are not.",
        sort(
          "Resistant or not?",
          "Would one extreme value change it a lot?",
          ["Resistant", "Not resistant"],
          [
            ["Median", 0, "Only the middle position matters."],
            ["Mean", 1, "Every value is part of the sum."],
            ["IQR", 0, "It ignores the highest and lowest quarters."],
            ["Range", 1, "It uses only the two most extreme values."],
            [
              "Standard deviation",
              1,
              "Large distances are squared, so they count even more.",
            ],
          ],
        ),
        "So use the median and IQR when the distribution is skewed or has outliers. Use the mean and standard deviation when it is close to symmetric with no outliers.",
        "Changing the units changes the statistics. If you multiply every value by 60 to change minutes into seconds, the mean, median, IQR, range, and standard deviation are all multiplied by 60. If you add 5 to every value, the center moves up by 5, and the spread stays the same.",
      ],
      "Skewed or outliers: median and IQR. Symmetric: mean and standard deviation.",
    ),
  ],
  terms: {
    Mean: "The sum of the values divided by how many there are. The mean of a sample is written x̄.",
    Median: "The middle value of the ordered data.",
    Quartiles: "Q1 and Q3, the medians of the lower and upper halves of the data.",
    Percentile:
      "The pth percentile is a value with p percent of the data at or below it.",
    Range: "The maximum minus the minimum.",
    IQR: "The interquartile range, Q3 − Q1. It is the spread of the middle half.",
    "Standard deviation": "A measure of the typical distance of values from the mean.",
    Variance: "The square of the standard deviation.",
    Resistant: "Not changed much by extreme values.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Average income",
      body: "Reports about income usually give the median. A few very high incomes pull the mean up, so the mean can be far above what a typical person earns.",
      transferQuestion:
        "When would you want the mean income of a town, even though it is not resistant?",
      feedback:
        "When you need a total. The mean multiplied by the number of people gives the total income, which matters for estimating tax money.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
