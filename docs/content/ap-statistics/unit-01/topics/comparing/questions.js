import { bank as build, boxplots, question, stimulus } from "../../../kit.js";

const batteries = stimulus(
  boxplots(
    "Hours that two brands of batteries lasted (made up for practice)",
    "Two boxplots on one scale. Brand P: whiskers at 12 and 36, box from 20 to 30, median 26. Brand Q: whiskers at 20 and 32, box from 24 to 28, median 26.",
    {
      rows: [
        { label: "Brand P", five: [12, 20, 26, 30, 36] },
        { label: "Brand Q", five: [20, 24, 26, 28, 32] },
      ],
      from: 0,
      to: 44,
      step: 4,
      unit: "hours",
    },
  ),
);

export const bank = build("1.9", [
  question(
    "two-groups",
    4,
    "easy",
    "Which comparison of the two brands is correct?",
    [
      [
        "The median is greater for brand P than for brand Q.",
        "Both medians are 26 hours.",
      ],
      [
        "The two brands have the same median and the same IQR.",
        "The IQRs are 10 and 4 hours.",
      ],
      ["The two brands have the same median, but brand P varies more.", null],
      [
        "The two brands have the same range, but brand Q varies more.",
        "The ranges are 24 and 12 hours, and brand Q varies less.",
      ],
    ],
    "B",
    "Both medians are 26, and brand P has the larger IQR (10 hours against 4) and the larger range.",
    "Check center and spread one at a time.",
    batteries,
  ),
  question(
    "z-scores",
    3,
    "easy",
    "A value is 47. The mean is 35, and the standard deviation is 6. What is the z-score?",
    [
      ["2", null],
      ["12", "This is the difference. Divide it by 6."],
      ["−2", "The value is above the mean, so z is positive."],
      ["7.8", "This divides 47 by 6 without subtracting the mean."],
    ],
    "B",
    "(47 − 35) ÷ 6 = 2.",
    "Subtract the mean first, and then divide.",
  ),
  question(
    "z-scores",
    4,
    "easy",
    "What does a z-score of −1.5 mean?",
    [
      [
        "The value is 1.5 units below the mean.",
        "A z-score counts standard deviations rather than units.",
      ],
      ["The value is negative.", "The value itself can be positive."],
      [
        "The value is about 1.5 times smaller than the mean is.",
        "A z-score is a distance rather than a ratio.",
      ],
      ["The value is 1.5 standard deviations below the mean.", null],
    ],
    "A",
    "The sign gives the side, and the number gives the distance in standard deviations.",
    "Units and standard deviations are the same only when the standard deviation is 1.",
  ),
  question(
    "two-groups",
    4,
    "medium",
    "A buyer needs batteries that will almost surely last at least 20 hours. Which brand is the better choice, and why?",
    [
      [
        "Brand P, because its longest battery lasted longer",
        "The longest time does not help if many fail early.",
      ],
      ["Brand Q, because none of its batteries lasted less than 20 hours", null],
      [
        "Either brand, because the medians are equal",
        "About a quarter of brand P lasted 20 hours or less.",
      ],
      [
        "Brand P, because its box is longer",
        "A longer box means more variation rather than longer life.",
      ],
    ],
    "C",
    "The minimum for brand Q is 20 hours. About 25% of brand P lasted 20 hours or less.",
    "Match the statistic to what the buyer needs.",
    batteries,
  ),
  question(
    "z-scores",
    4,
    "medium",
    "Leo ran 100 meters in 12.0 seconds, where the mean was 13.0 and the standard deviation was 0.5. He jumped 5.2 meters, where the mean was 4.8 and the standard deviation was 0.4. In which event did he do better compared with the others?",
    [
      ["The run, because his time was 2 standard deviations better than the mean", null],
      [
        "The jump, because his z-score was positive",
        "For a run, a lower time is better, so a negative z-score is good.",
      ],
      [
        "The jump, because 5.2 is closer to its mean",
        "Being closer to the mean is less impressive.",
      ],
      [
        "Neither one, because the units are different",
        "z-scores have no units, so they can be compared.",
      ],
    ],
    "B",
    "Run: (12.0 − 13.0) ÷ 0.5 = −2. Jump: (5.2 − 4.8) ÷ 0.4 = 1. A time 2 below the mean beats a jump 1 above it.",
    "Decide first if high or low is good for each event.",
  ),
  question(
    "same-statistic",
    4,
    "medium",
    "One group is close to symmetric, and the other is strongly skewed with two outliers. Which statistics should be compared?",
    [
      [
        "The mean of the first with the median of the second",
        "Compare the same statistic for both groups.",
      ],
      [
        "The means and standard deviations of both",
        "The outliers in the second group would distort these.",
      ],
      ["The medians and IQRs of both", null],
      ["The maximums of both", "These would mostly compare outliers."],
    ],
    "A",
    "If either group is skewed or has outliers, use resistant statistics for both.",
    "One problem group is enough to change the choice for both.",
  ),
  question(
    "two-groups",
    4,
    "hard",
    "A student writes, “Brand P has a range of 24 hours. Brand Q has a range of 12 hours.” Why might this lose a point on a question that asks for a comparison?",
    [
      ["The ranges are not correct.", "36 − 12 = 24, and 32 − 20 = 12."],
      ["It never says which brand varies more.", null],
      ["The range may not be used with boxplots.", "It can be read from the ends."],
      ["It should have given the means.", "A boxplot does not show the mean."],
    ],
    "D",
    "Two separate facts are not a comparison. “Brand P varies more” would be.",
    "Identify a word such as greater, less, more, or same.",
    batteries,
  ),
  question(
    "z-scores",
    3,
    "hard",
    "The heights of a type of plant have a mean of 40 cm. A plant that is 52 cm tall has a z-score of 1.5. How tall is a plant with a z-score of −2?",
    [
      ["28 cm", "This decreases by 12, which is 1.5 standard deviations rather than 2."],
      ["38 cm", "This subtracts 2 cm instead of 2 standard deviations."],
      ["32 cm", "This decreases by one standard deviation, 8 cm."],
      ["24 cm", null],
    ],
    "A",
    "1.5 standard deviations is 12 cm, so one is 8 cm. Then 40 − 2(8) = 24.",
    "Find the standard deviation first.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "same-statistic",
    4,
    "medium",
    "Two bus companies recorded their trip times. Which sentence compares them properly?",
    [
      [
        "The median time for Company A, 24 minutes, is greater than the median for Company B, 18 minutes.",
        null,
      ],
      [
        "Company A has a median of 24 minutes, and Company B has an IQR of 6 minutes, which is much smaller.",
        "A center cannot be compared with a spread.",
      ],
      [
        "Company A has a median of 24 minutes. Company B has a median of 18 minutes.",
        "This lists two values but does not use a comparing word.",
      ],
      [
        "The median time for Company A is greater than the mean time for Company B.",
        "This compares two different statistics.",
      ],
    ],
    "C",
    "A comparison uses the same statistic for both groups and says which one is greater.",
    "Look for the same statistic twice and a word such as “greater.”",
    { bookOnly: true },
  ),
]);
