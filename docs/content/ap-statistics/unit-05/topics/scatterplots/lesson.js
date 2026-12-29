import { image, lesson as build, scatter, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "One dot for each person, placed by two numbers. A cloud of dots can answer questions that no average can.",
  minutes: 7,
  learningGoals: [
    "5.1.A Construct scatterplots depicting the relationship between two quantitative variables.",
    "5.1.B Describe the characteristics of a scatterplot.",
    "5.1.C Justify a claim using scatterplots.",
  ],
  bigIdea: "Direction, form, strength, unusual features, and context. Say all five.",
  context:
    "In Units 1 to 4, each person usually gave you one number. In this unit, each one gives you two.",
  sections: [
    section(
      "axes",
      "Set it up",
      [
        "A scatterplot shows two quantitative variables, measured on the same individuals. The explanatory variable, the one that explains or predicts, goes on the x-axis. The response goes on the y-axis.",
        "If hours of study are used to predict a score, hours go across and scores go up. If neither variable explains the other, such as height and arm span, either order will do.",
      ],
      "Explanatory across, response up.",
    ),
    section(
      "features",
      "What to look for",
      [
        table(
          "The features",
          ["Feature", "Ask", "Words to use"],
          [
            ["Direction", "As x goes up, what does y tend to do?", "positive, negative"],
            ["Form", "Does the pattern follow a line?", "linear, nonlinear"],
            [
              "Strength",
              "How close are the points to the pattern?",
              "strong, moderate, weak",
            ],
            [
              "Unusual features",
              "Is anything apart from the rest?",
              "clusters, or points that do not fit",
            ],
          ],
        ),
        image(
          "forms",
          "Four small scatterplots. Strong, positive, linear, with r = 0.95. Moderate, negative, linear, with r = −0.70. Weak, positive, linear, with r = 0.30. Strong but curved, in a U shape, with r = 0.",
          "Four patterns. The next topic explains r. Original drawing by Page One.",
          [
            "Which two features do the first and the third plots share, and which one is different?",
            "Both are positive and linear. They differ in strength, since the points in the first lie much closer to a line.",
          ],
        ),
      ],
      "Direction, form, strength, and what stands apart.",
    ),
    section(
      "reading",
      "Read one",
      [
        scatter(
          "Hours of study and test scores for 17 students (made up for practice)",
          "A scatterplot with hours of study on the horizontal axis from 0 to 11 and score on the vertical axis from 40 to 100. Sixteen points rise from about 52 at 1 hour to 95 at 10 hours, close to a line. One point, at 8 hours and 61, is far below the others.",
          {
            points: [
              [1, 52],
              [2, 55],
              [2, 60],
              [3, 62],
              [3, 59],
              [4, 66],
              [4, 69],
              [5, 70],
              [5, 74],
              [6, 76],
              [6, 73],
              [7, 80],
              [7, 83],
              [9, 89],
              [9, 92],
              [10, 95],
              [8, 61],
            ],
            x: [0, 11, 1],
            y: [40, 100, 10],
            units: ["hours", "score"],
          },
        ),
        "Here is a description that would earn full credit. “There is a strong, positive, linear association between hours of study and test score. One student, who studied for 8 hours and scored 61, is far below the pattern.”",
      ],
      "Describe the pattern, and then the exception.",
    ),
    section(
      "describe",
      "Say it in context",
      [
        sort(
          "Full credit or not?",
          "Each one describes a plot of the size and price of houses.",
          ["Full credit", "Something is missing"],
          [
            [
              "“There is a strong, positive, linear association between size and price.”",
              0,
              "It has direction, form, strength, and context.",
            ],
            ["“It is positive and strong.”", 1, "It has no form and no variables."],
            ["“Bigger houses cost more.”", 1, "Only the direction is there."],
            [
              "“Size and price have a fairly strong, positive, nonlinear association, with one very expensive small house.”",
              0,
              "It even names an unusual point.",
            ],
          ],
        ),
        [
          "Association, not correlation",
          "Use “association” for what you see in the plot. Keep “correlation” for the number r, which you will meet next.",
        ],
      ],
      "Name both variables.",
    ),
  ],
  terms: {
    Scatterplot:
      "A graph of two quantitative variables, with one point for each individual.",
    "Explanatory variable":
      "The variable used to explain or predict, shown on the x-axis.",
    "Response variable":
      "The variable that is explained or predicted, shown on the y-axis.",
    "Positive association":
      "A pattern in which larger values of one variable tend to go with larger values of the other.",
    "Negative association":
      "A pattern in which larger values of one variable tend to go with smaller values of the other.",
    Cluster: "A group of points set apart from the others.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two groups in one plot",
      body: "A scatterplot of body length and weight for a zoo’s animals shows two clusters, far apart. In each one, the points rise.",
      transferQuestion: "What might the clusters be, and why should they be mentioned?",
      feedback:
        "They may be two kinds of animals, such as birds and large mammals. A single description of all the points would hide this. Mention the clusters, and describe the association inside each one.",
    },
  ],
  sourceIds: ["albert-5"],
});
