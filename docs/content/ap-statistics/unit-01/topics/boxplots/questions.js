import { bank as build, boxplots, question, stimulus } from "../../../kit.js";

const rides = stimulus(
  boxplots(
    "Length, in minutes, of 80 taxi rides (made up for practice)",
    "A boxplot. The box goes from 8 to 20 with a line at 12. The whiskers stop at 3 and 36, and there are separate points at 45 and 52.",
    {
      rows: [{ five: [3, 8, 12, 20, 36], outliers: [45, 52] }],
      from: 0,
      to: 60,
      step: 5,
      unit: "minutes",
    },
  ),
);

export const bank = build("1.8", [
  question(
    "five-numbers",
    3,
    "easy",
    "What is the median length of a ride?",
    [
      ["8 minutes", "This is Q1, the left edge of the box."],
      ["20 minutes", "This is Q3, the right edge of the box."],
      [
        "14 minutes",
        "This is the middle of the box, but the median is the line inside it.",
      ],
      ["12 minutes", null],
    ],
    "C",
    "The line inside the box marks the median.",
    "The line does not have to be in the center of the box.",
    rides,
  ),
  question(
    "reading",
    4,
    "easy",
    "About how many of the 80 rides lasted from 8 to 20 minutes?",
    [
      ["40", null],
      ["20", "This is one quarter. The box holds two quarters."],
      ["12", "This is the length of the box in minutes."],
      ["60", "This is three quarters."],
    ],
    "B",
    "The box holds the middle half of the values, and half of 80 is 40.",
    "The length of the box is in minutes. The number of rides comes from the share.",
    rides,
  ),
  question(
    "mean-and-median",
    4,
    "easy",
    "In a distribution that is strongly skewed right, how does the mean usually compare with the median?",
    [
      [
        "The mean is less than half of the median.",
        "This is usual when the skew is to the left.",
      ],
      [
        "The mean is equal to the median.",
        "This is usual when the distribution is symmetric.",
      ],
      ["The mean is greater than the median.", null],
      ["The mean cannot be found.", "It can always be found from the data."],
    ],
    "A",
    "Large values in the right tail pull the mean up.",
    "The mean follows the tail.",
  ),
  question(
    "five-numbers",
    3,
    "medium",
    "Why does the right whisker stop at 36 and not at 52?",
    [
      ["The longest ride was 36 minutes.", "The longest ride was 52 minutes."],
      ["The values 45 and 52 are outliers.", null],
      [
        "The value 36 is the upper fence.",
        "The fence is 20 + 1.5(12) = 38. The whisker stops at the last value inside it.",
      ],
      [
        "The two whiskers always have the same length.",
        "The left whisker is much shorter.",
      ],
    ],
    "C",
    "The upper fence is 38, so 45 and 52 are outliers, and 36 is the largest value that is not.",
    "Work out the fence, and then look for the last value inside it.",
    rides,
  ),
  question(
    "reading",
    4,
    "medium",
    "The right part of the box, from 12 to 20, is longer than the left part, from 8 to 12. What does this mean?",
    [
      [
        "There are more rides from 12 to 20 minutes than from 8 to 12.",
        "Each part holds about a quarter of the rides.",
      ],
      [
        "The rides from 12 to 20 minutes were measured less carefully.",
        "The graph does not address this.",
      ],
      ["The mean is in the left part of the box.", "A boxplot does not show the mean."],
      ["The rides from 12 to 20 minutes are more spread out.", null],
    ],
    "A",
    "Both parts hold about 20 rides, and those in the right part cover more minutes.",
    "Length shows spread rather than how many.",
    rides,
  ),
  question(
    "reading",
    4,
    "medium",
    "Which question can NOT be answered from a boxplot alone?",
    [
      ["Does the distribution have one peak or two?", null],
      ["What is the interquartile range?", "This is the length of the box."],
      ["Are there any outliers?", "They are marked as separate points."],
      ["Is the distribution skewed?", "Compare the lengths of the two sides."],
    ],
    "D",
    "A boxplot shows five numbers and hides peaks, gaps, and clusters.",
    "Consider which details are lost when the data become five numbers.",
  ),
  question(
    "mean-and-median",
    4,
    "hard",
    "The mean score on a test is 74, and the median is 83. Which is the best explanation?",
    [
      ["Most students scored below 74.", "Half of the students scored 83 or higher."],
      [
        "A few very high scores pulled the mean up.",
        "The mean is below the median, so it was pulled down.",
      ],
      ["A few very low scores pulled the mean down.", null],
      ["The test was graded incorrectly.", "A skewed distribution is not a mistake."],
    ],
    "B",
    "The mean is less than the median, which fits a tail of low scores.",
    "Compare the two, and then ask which tail could cause it.",
  ),
  question(
    "five-numbers",
    3,
    "hard",
    "The five-number summary of a data set is 10, 24, 30, 36, 60. Which of the following statements is correct?",
    [
      [
        "There are no outliers, because 10 and 60 are the minimum and maximum.",
        "The minimum and maximum can be outliers.",
      ],
      ["Only the maximum is known to be an outlier.", null],
      [
        "Both the minimum and the maximum are outliers.",
        "The lower fence is 24 − 18 = 6, and 10 is above it.",
      ],
      [
        "Outliers cannot be found without the entire data set.",
        "The fences need only Q1 and Q3, and the extremes can be checked.",
      ],
    ],
    "C",
    "IQR = 12, so the fences are 24 − 18 = 6 and 36 + 18 = 54. The value 60 is above 54, and 10 is not below 6.",
    "Check each end against its own fence.",
  ),
]);
