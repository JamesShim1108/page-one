import { boxplots, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.9", {
  summary:
    "Compare two groups with comparing words, and compare two values with z-scores.",
  minutes: 8,
  learningGoals: [
    "1.9.A Compare graphical representations for multiple quantitative data sets.",
    "1.9.B Compare summary statistics from graphical representations.",
    "1.9.C Justify a claim using multiple graphical representations.",
    "1.9.D Calculate standardized scores (z-scores).",
    "1.9.E Compare relative positions of values using z-scores.",
  ],
  bigIdea:
    "A comparison needs a comparing word. And to compare values from different scales, count standard deviations instead of points.",
  context:
    "You have all of the tools for one distribution. This topic puts two next to each other, which is where the interesting questions are.",
  sections: [
    section(
      "two-groups",
      "Two groups, side by side.",
      [
        boxplots(
          "Minutes to get to work for people in two offices (made up for practice)",
          "Two boxplots on one scale. Office A: whiskers at 10 and 52, box from 18 to 34, median 25. Office B: whiskers at 16 and 64, box from 30 to 45, median 38, and an outlier at 85.",
          {
            rows: [
              { label: "Office A", five: [10, 18, 25, 34, 52] },
              { label: "Office B", five: [16, 30, 38, 45, 64], outliers: [85] },
            ],
            from: 0,
            to: 90,
            step: 10,
            unit: "minutes",
          },
        ),
        "Compare the same four things that you use to describe one distribution: shape, center, spread, and unusual features. Use words such as “greater than,” “less than,” or “about the same as.”",
        table(
          "Not a comparison, and a comparison",
          ["Not yet", "Better"],
          [
            [
              "“Office A has a median of 25. Office B has a median of 38.”",
              "“The median commute is longer at office B (38 minutes) than at office A (25 minutes).”",
            ],
            [
              "“B has an outlier.”",
              "“Office B has an outlier at 85 minutes, but office A has none.”",
            ],
          ],
        ),
      ],
      "Name both groups, use a comparing word, and stay in context.",
    ),
    section(
      "same-statistic",
      "Compare like with like.",
      [
        "Use the same statistic for both groups. If either one is skewed or has outliers, compare medians and IQRs. If both are close to symmetric, compare means and standard deviations.",
        sort(
          "Is it a fair comparison?",
          "Decide if each statement about two groups is a good one.",
          ["Good", "Needs work"],
          [
            [
              "“The median price is higher in the city than in the suburbs.”",
              0,
              "Same statistic, with a comparing word.",
            ],
            [
              "“The mean at school A is higher than the median at school B.”",
              1,
              "It mixes two different statistics.",
            ],
            [
              "“The IQR is 6 for cats and 11 for dogs.”",
              1,
              "There is no comparing word. Which one varies more?",
            ],
            [
              "“Times vary more on weekends (IQR 14 minutes) than on weekdays (IQR 6 minutes).”",
              0,
              "It compares the same statistic in context.",
            ],
          ],
        ),
      ],
      "Median with median, and IQR with IQR.",
    ),
    section(
      "z-scores",
      "How unusual is this value?",
      [
        "A z-score says how many standard deviations a value is above or below the mean: z = (value − mean) ÷ standard deviation. If you know the population values μ and σ, use them. If not, use x̄ and s.",
        "Mia scored 82 on a history test with a mean of 74 and a standard deviation of 4. She scored 88 on a math test with a mean of 80 and a standard deviation of 8. Which score was better compared with her class?",
        table(
          "Mia’s two scores",
          ["Test", "Calculation", "z-score"],
          [
            ["History", "(82 − 74) ÷ 4", "2.0"],
            ["Math", "(88 − 80) ÷ 8", "1.0"],
          ],
        ),
        "Both scores are 8 points above the mean. But 8 points is 2 standard deviations in history and only 1 in math. History was the stronger result compared with the class.",
        [
          "A z-score has no units",
          "That is why you can compare a time with a distance, or a score out of 100 with one out of 36. A negative z-score only means below the mean. For a race time, that is good news.",
        ],
      ],
      "z = (value − mean) ÷ standard deviation.",
    ),
  ],
  terms: {
    "z-score":
      "The number of standard deviations that a value is above or below the mean.",
    Standardize: "To change a value into a z-score.",
    "Back-to-back stemplot":
      "A stem-and-leaf plot with one group on each side of the same stems.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "z-scores come back",
      body: "In Unit 2, you will use z-scores with the normal distribution to find probabilities. In Unit 3, the test statistic for a proportion is a z-score too. It is always the same idea: how far is this from what we expected, in standard deviations?",
      transferQuestion:
        "A sprinter’s time has a z-score of −2.3 compared with the other runners. Is this a good result?",
      feedback:
        "Yes. The time is 2.3 standard deviations below the mean, so it is much shorter than most of the other times.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
