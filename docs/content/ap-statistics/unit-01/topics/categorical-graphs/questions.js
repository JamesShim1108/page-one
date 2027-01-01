import { bank as build, question, stimulus, table } from "../../../kit.js";

const pets = stimulus(
  table(
    "Values shown in a side-by-side bar chart of relative frequencies (made up for practice)",
    ["Favorite pet", "Grade 9 (200 students)", "Grade 12 (120 students)"],
    [
      ["Dog", "0.50", "0.45"],
      ["Cat", "0.30", "0.40"],
      ["Other", "0.20", "0.15"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "bars-and-pies",
    3,
    "easy",
    "Which graph is a good choice for showing the eye color of 60 students?",
    [
      ["A histogram", "A histogram needs numbers to put in bins."],
      ["A dotplot", "A dotplot needs a number line."],
      ["A bar chart", null],
      ["A boxplot", "Eye colors have no median or quartiles."],
    ],
    "A",
    "Eye color is categorical, so use a bar chart or a pie chart.",
    "Name the type of variable before you choose the graph.",
  ),
  question(
    "honest-graphs",
    4,
    "easy",
    "Why should the vertical axis of a bar chart start at 0?",
    [
      ["So that the height of each bar matches its value", null],
      [
        "So that all of the bars end up with the same height",
        "Bars differ when their values differ.",
      ],
      [
        "So that the categories are in the correct order",
        "The axis does not affect the order of the categories.",
      ],
      ["So that the bars can touch one another", "Bars for categories have gaps."],
    ],
    "C",
    "If part of the bar is cut off, small differences look large.",
    "Consider what the length of a bar is supposed to mean.",
  ),
  question(
    "bars-and-pies",
    3,
    "easy",
    "In a pie chart of 500 voters, one slice is 90° of the circle. How many voters does it stand for?",
    [
      ["90", "This is the angle rather than the count."],
      ["450", "Divide 90 by 360, not by 100."],
      ["250", "This would be half of the circle."],
      ["125", null],
    ],
    "B",
    "90 ÷ 360 is one-fourth, and one-fourth of 500 is 125.",
    "A full circle is 360°, not 100.",
  ),
  question(
    "bars-and-pies",
    3,
    "medium",
    "A survey asks, “Which of these apps did you use this week? Choose all that apply.” Why is a pie chart a poor choice?",
    [
      ["The variable is quantitative.", "The apps are categories."],
      ["One person can be counted in more than one category.", null],
      [
        "There are too few people in the survey for a pie chart.",
        "The number of people is not given, and it is not the problem.",
      ],
      ["A pie chart cannot show percents.", "It can, when the parts make one whole."],
    ],
    "D",
    "The percents would total more than 100, so they are not parts of one whole.",
    "Consider “Choose all that apply.”",
  ),
  question(
    "no-shape",
    4,
    "medium",
    "A bar chart shows favorite colors, with the bars from tallest on the left to shortest on the right. A student writes, “The distribution is skewed right.” What is the best correction?",
    [
      [
        "The distribution is skewed left, because the tall bars are on the left.",
        "Skew does not apply here at all.",
      ],
      [
        "The distribution is symmetric, because the bars become shorter evenly.",
        "Symmetry does not apply either.",
      ],
      ["Shape does not apply, because the categories could be put in any order.", null],
      [
        "Shape does not apply until the bars are drawn so that they touch.",
        "Touching bars would not make color a number.",
      ],
    ],
    "A",
    "Color is categorical, so the order of the bars is a choice rather than a feature of the data.",
    "Imagine the bars in a different order. The “skew” disappears.",
  ),
  question(
    "honest-graphs",
    4,
    "medium",
    "Which comparison does the chart support?",
    [
      [
        "Cats were the most common choice in at least one of the grades.",
        "Dogs were chosen most often in both grades.",
      ],
      [
        "Cats were chosen by a larger share of twelfth graders than of ninth graders.",
        null,
      ],
      [
        "Dogs were chosen by more than half of the students in each grade.",
        "The shares are 0.50 and 0.45.",
      ],
      [
        "The two grades had the same share of students who chose “other.”",
        "The shares are 0.20 and 0.15.",
      ],
    ],
    "A",
    "0.40 is greater than 0.30. Relative frequencies compare shares.",
    "The bars show proportions, so make a claim about proportions.",
    pets,
  ),
  question(
    "honest-graphs",
    4,
    "hard",
    "Why were relative frequencies used in this chart instead of counts?",
    [
      ["Counts cannot be shown in a bar chart.", "They can."],
      [
        "Relative frequencies always make the bars look taller.",
        "This is not a reason to choose them.",
      ],
      ["The two grades have different numbers of students.", null],
      [
        "The students chose more than one pet.",
        "Each column totals 1, so each student chose one.",
      ],
    ],
    "D",
    "With 200 students against 120, ninth grade would have a taller bar for counts in every category.",
    "Consider what would happen to the bars if both grades liked the same pets equally.",
    pets,
  ),
  question(
    "honest-graphs",
    4,
    "hard",
    "An ad uses two pictures of coffee cups to show sales of 100 and 200. The second cup is twice as tall and twice as wide as the first. What is the error?",
    [
      [
        "The second cup covers four times the area, so sales look four times as large.",
        null,
      ],
      [
        "The second cup should be four times as tall, because sales doubled.",
        "This would exaggerate even more.",
      ],
      [
        "The cups should be the same size, because both show coffee.",
        "Then the picture would not show any difference.",
      ],
      ["The pictures should show the price of the coffee.", "The ad concerns sales."],
    ],
    "B",
    "Doubling the height and the width multiplies the area by 4, and the eye compares areas.",
    "Work out the area and not only the height.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "no-shape",
    4,
    "medium",
    "A bar chart shows which bus route each student takes. Which statement is a proper description of the chart?",
    [
      [
        "The median route is Route 5.",
        "The routes are categories, so they have no middle value.",
      ],
      [
        "The distribution is skewed toward the higher route numbers.",
        "The route numbers are only labels. Skewness does not apply.",
      ],
      [
        "The distribution is roughly symmetric around Route 5.",
        "The routes could be put in any order, so the chart has no shape.",
      ],
      ["Route 5 is the most common, with 12 more students than Route 2.", null],
    ],
    "C",
    "For a categorical variable, describe which category is most or least common, and by how much.",
    "Ask whether the order of the bars has a meaning.",
    { bookOnly: true },
  ),
]);
