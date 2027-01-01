import { bank as build, dotplot, histogram, question, stimulus } from "../../../kit.js";

const scores = stimulus(
  histogram(
    "Scores of 50 students on a quiz (made up for practice)",
    "A histogram with bins that are 10 points wide from 30 to 100. The counts are 1, 2, 3, 6, 10, 15, and 13. The tail goes to the left.",
    { start: 30, width: 10, counts: [1, 2, 3, 6, 10, 15, 13], unit: "points" },
  ),
);
const ages = stimulus(
  dotplot(
    "Ages of 16 people at a swimming class (made up for practice)",
    "A dotplot of ages. There are 3 dots at 6, 4 at 7, and 2 at 8. Then there are no dots until 2 at 33, 3 at 35, and 2 at 36.",
    {
      counts: { 6: 3, 7: 4, 8: 2, 33: 2, 35: 3, 36: 2 },
      from: 4,
      to: 40,
      step: 4,
      unit: "years",
    },
  ),
);

export const bank = build("1.6", [
  question(
    "shape",
    4,
    "easy",
    "What is the shape of the distribution of quiz scores?",
    [
      ["Skewed left", null],
      ["Skewed right", "The tall bars are on the right, but the tail goes to the left."],
      ["Approximately symmetric", "The left tail is much longer."],
      ["Approximately uniform", "The bars have very different heights."],
    ],
    "B",
    "The longer tail goes toward the low scores.",
    "Point along the tail. That is the direction of the skew.",
    scores,
  ),
  question(
    "unusual",
    4,
    "easy",
    "A distribution has no values from 20 to 35, though there are values on both sides. What is this called?",
    [
      ["An outlier", "An outlier is a value, and here there are none."],
      ["A cluster", "A cluster is a group of values."],
      ["A gap", null],
      ["A peak", "A peak is where values pile up."],
    ],
    "A",
    "A gap is a stretch with no data between other values.",
    "An outlier is something that is there. A gap is where nothing is.",
  ),
  question(
    "shape",
    4,
    "easy",
    "Which variable is most likely to be skewed right?",
    [
      [
        "Scores on a very easy test",
        "Most scores would be high, so the tail would go to the left.",
      ],
      [
        "The last digit of each student’s phone number",
        "Each digit should be about equally common.",
      ],
      ["The heights of adult women", "Heights are usually close to symmetric."],
      ["The incomes of all adults in a city", null],
    ],
    "A",
    "Most incomes are moderate, and a few are very high, so the tail goes to the right.",
    "Determine where the few extreme values would be.",
  ),
  question(
    "unusual",
    4,
    "medium",
    "Which description fits the ages at the swimming class best?",
    [
      ["One cluster from 6 to 36 years, with no gaps", "There are no ages from 9 to 32."],
      ["Two clusters, near 7 and near 35, with a gap between", null],
      [
        "Skewed right, with one outlier at 36 years and no clusters",
        "Two people are 36, and they are close to five others.",
      ],
      ["Approximately uniform from 6 to 36 years", "Most of the range has no values."],
    ],
    "C",
    "The class seems to have two groups, perhaps children and their parents.",
    "Seven values together are a group rather than outliers.",
    ages,
  ),
  question(
    "full-description",
    4,
    "medium",
    "A student writes, “The distribution is skewed left, and the center is about 80.” What is missing from a full description of the quiz scores?",
    [
      ["The shape and the center", "Both are given."],
      ["The name of each student", "This is not part of describing a distribution."],
      ["The reason that so many of the students did well", "The graph cannot show this."],
      ["The spread, any unusual features, and the context", null],
    ],
    "A",
    "A full description also says how spread out the scores are and names the variable, the units, and the group.",
    "Check for four parts, and then for context.",
    scores,
  ),
  question(
    "unusual",
    4,
    "medium",
    "A histogram of the heights of everyone at a school event has two clear peaks, one near 120 cm and one near 168 cm. What is the most likely reason?",
    [
      ["Two groups, children and adults, are in the data.", null],
      [
        "All of the heights were measured in the incorrect units.",
        "Incorrect units would move all of the values and would not make two peaks.",
      ],
      [
        "The bins are all the same width.",
        "Equal bins are correct and do not cause two peaks.",
      ],
      ["The sample is too large.", "A large sample does not create a second peak."],
    ],
    "B",
    "Two peaks often mean that two groups have been mixed.",
    "Determine who was at the event.",
  ),
  question(
    "shape",
    4,
    "hard",
    "On a histogram, the tallest bar is at the far left, and the bars become shorter toward the right. Which of the following statements must be true?",
    [
      [
        "The distribution is skewed left, because the peak is on the left.",
        "The name comes from the tail rather than from the peak.",
      ],
      [
        "The distribution is symmetric, because the bars change evenly.",
        "The two halves are not mirror images.",
      ],
      ["The distribution is skewed right, because the tail is on the right.", null],
      [
        "The distribution is bimodal, because it has a high end and a low end.",
        "There is only one peak.",
      ],
    ],
    "A",
    "The long tail goes toward the larger values.",
    "Tail, not peak.",
  ),
  question(
    "full-description",
    4,
    "hard",
    "A teacher claims, “Most students did well on this quiz.” If a score of at least 70 is “doing well,” which evidence from the graph best supports her?",
    [
      [
        "The highest bar is from 80 to 90 points.",
        "This indicates the most common bin but not what share did well.",
      ],
      ["38 of the 50 students scored at least 70 points.", null],
      [
        "Only 1 student scored below 40 points.",
        "Students could avoid the lowest bin and still score below 70.",
      ],
      [
        "The scores go from 30 to 100 points.",
        "The range does not address most students.",
      ],
    ],
    "A",
    "10 + 15 + 13 = 38, which is 76% of the class.",
    "“Most” is a claim about a share, so count the students who meet it.",
    scores,
  ),
]);
