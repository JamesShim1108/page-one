import { bank as build, question, stimulus, table } from "../../../kit.js";

const summary = stimulus(
  table(
    "Summary of the prices, in dollars, of 60 used phones (made up for practice)",
    ["Mean", "SD", "Min", "Q1", "Median", "Q3", "Max"],
    [["168", "74", "40", "110", "150", "200", "460"]],
  ),
);

export const bank = build("1.7", [
  question(
    "center",
    3,
    "easy",
    "What is the median of 14, 3, 9, 21, 6, 11?",
    [
      ["15", "Put the values in order before you find the middle."],
      ["9", "With six values, average the two in the middle."],
      ["10", null],
      ["10.67", "This is the mean."],
    ],
    "A",
    "In order: 3, 6, 9, 11, 14, 21. The average of 9 and 11 is 10.",
    "Order first, and then examine the middle.",
  ),
  question(
    "choosing",
    4,
    "easy",
    "Which pair of statistics is resistant to outliers?",
    [
      ["Mean and standard deviation", "Both use every value."],
      ["Mean and range", "Both change with one extreme value."],
      ["Median and range", "The range uses the most extreme values."],
      ["Median and IQR", null],
    ],
    "C",
    "They depend on positions near the middle rather than on how large the extremes are.",
    "Ask if making the largest value ten times larger would change it.",
  ),
  question(
    "spread",
    3,
    "easy",
    "What is the IQR of the phone prices?",
    [
      ["$90", null],
      ["$420", "This is the range."],
      ["$74", "This is the standard deviation."],
      ["$50", "This is Q3 minus the median."],
    ],
    "B",
    "IQR = Q3 − Q1 = 200 − 110 = 90.",
    "It uses the quartiles rather than the minimum and maximum.",
    summary,
  ),
  question(
    "outliers",
    3,
    "medium",
    "By the 1.5 × IQR rule, which prices are outliers?",
    [
      [
        "Any price above $316",
        "This uses the rule with 2 standard deviations: 168 + 148.",
      ],
      ["Any price above $335", null],
      ["Any price above $285", "This adds 135 to the median. Start from Q3."],
      ["Any price above $200", "This is Q3. A quarter of the phones cost more."],
    ],
    "C",
    "Q3 + 1.5 × IQR = 200 + 1.5(90) = 335. The lower fence is 110 − 135 = −25, so no price is too low.",
    "The upper fence is measured from Q3.",
    summary,
  ),
  question(
    "choosing",
    3,
    "medium",
    "A list of times in minutes has a mean of 8 and a standard deviation of 1.5. If each time is changed to seconds, what are the new mean and standard deviation?",
    [
      ["480 and 1.5", "The spread is measured in the new units as well."],
      ["8 and 90", "The mean is measured in the new units as well."],
      ["480 and 90", null],
      ["68 and 61.5", "Multiply by 60. Do not add it."],
    ],
    "A",
    "Multiplying every value by 60 multiplies both by 60: 8 · 60 = 480, and 1.5 · 60 = 90.",
    "Multiplying changes both center and spread. Adding changes only the center.",
  ),
  question(
    "choosing",
    4,
    "medium",
    "Which statistics should be used to describe the center and spread of the phone prices, and why?",
    [
      [
        "The mean and SD, because there are 60 phones",
        "The number of values does not decide this.",
      ],
      [
        "The median and IQR, because there is a very high price that affects the mean",
        null,
      ],
      [
        "The mean and range, because they are the easiest to find",
        "Being easy is not a reason, and neither one is resistant.",
      ],
      [
        "The median and SD, because one of them is resistant",
        "SD is not resistant. Use a matching pair.",
      ],
    ],
    "A",
    "The maximum, 460, is an outlier, and the mean is above the median. The median and IQR are resistant.",
    "Base the choice on the shape and the outliers.",
    summary,
  ),
  question(
    "spread",
    4,
    "medium",
    "Ten classes have a mean of 24 students and a standard deviation of 3 students. What is the best interpretation of the standard deviation?",
    [
      [
        "Every class has from 21 to 27 students.",
        "Some classes can be farther from the mean.",
      ],
      [
        "The difference between the largest and smallest class is 3.",
        "This describes the range.",
      ],
      [
        "Three classes have a number of students other than 24.",
        "It is a distance rather than a count of classes.",
      ],
      ["Class sizes typically differ from the mean of 24 by about 3 students.", null],
    ],
    "A",
    "Standard deviation is a typical distance from the mean.",
    "Identify three things: a typical distance, the mean, and the units.",
  ),
  question(
    "center",
    3,
    "hard",
    "Eight numbers have a mean of 15. A ninth number is added, and the mean becomes 17. What is the ninth number?",
    [
      ["33", null],
      ["19", "The mean increases by 2 for all nine numbers, not for one."],
      ["17", "Adding 17 would not raise the mean all the way to 17."],
      ["32", "This is close, but use totals: 9 · 17 − 8 · 15."],
    ],
    "D",
    "The totals are 8 · 15 = 120 and 9 · 17 = 153, and 153 − 120 = 33.",
    "Turn each mean into a total.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "outliers",
    3,
    "medium",
    "A data set has Q1 = 20 and Q3 = 32. By the 1.5 × IQR rule, which value is an outlier?",
    [
      ["45", "This is more than 1 IQR above Q3, but the rule uses 1.5 IQRs."],
      ["52", null],
      ["3", "The lower fence is 20 − 18 = 2, and 3 is above it."],
      ["48", "The upper fence is 32 + 18 = 50, and 48 is below it."],
    ],
    "D",
    "The IQR is 12, so the fences are 20 − 18 = 2 and 32 + 18 = 50. Only 52 is outside them.",
    "Measure the fences from Q1 and Q3.",
    { bookOnly: true },
  ),
]);
