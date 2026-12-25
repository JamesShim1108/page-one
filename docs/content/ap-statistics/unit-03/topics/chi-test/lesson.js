import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.15", {
  summary:
    "Find what you would expect, measure how far off the table is, and draw your conclusion.",
  minutes: 9,
  learningGoals: [
    "3.15.A Calculate the expected counts for a two-way table.",
    "3.15.B Calculate a chi-square statistic.",
    "3.15.C Interpret the p-value.",
    "3.15.D Justify a claim based on the results of a chi-square test.",
  ],
  bigIdea: "(Observed − expected)² ÷ expected, for each cell. Then add.",
  context:
    "A calculator can do all of this. The exam still asks for one expected count or for one part of the sum, so know how they work.",
  sections: [
    section(
      "expected",
      "Expected counts.",
      [
        "A researcher takes random samples of 100 students from each of two colleges and asks how they mainly get their news.",
        table(
          "Observed counts (made up for practice)",
          ["College", "Social media", "Television", "Websites", "Total"],
          [
            ["East", "40", "30", "30", "100"],
            ["West", "20", "30", "50", "100"],
            ["Total", "60", "60", "80", "200"],
          ],
        ),
        "If the two distributions are the same, each college should have the same share of the 60 who chose social media. The expected count for a cell is (row total × column total)/table total. For East and social media, it is 100 × 60/200 = 30.",
        table(
          "Expected counts",
          ["College", "Social media", "Television", "Websites"],
          [
            ["East", "30", "30", "40"],
            ["West", "30", "30", "40"],
          ],
        ),
      ],
      "Row total × column total ÷ table total.",
    ),
    section(
      "calculate",
      "The statistic and the p-value.",
      [
        "For each cell, find (observed − expected)²/expected. For East and social media, it is (40 − 30)²/30 = 3.33.",
        order(
          "Finish the test",
          "Put the steps in order.",
          [
            "Check that every expected count is greater than 5: the smallest is 30",
            "Find the six parts: 3.33, 0, 2.5, 3.33, 0, 2.5",
            "Add them: χ² = 11.67",
            "Find the degrees of freedom: (2 − 1)(3 − 1) = 2",
            "Find the area to the right of 11.67: the p-value is about 0.003",
          ],
          "The two cells for television add nothing, because their observed and expected counts match.",
        ),
        [
          "Degrees of freedom",
          "Count only the rows and columns of answers. Leave out the totals.",
        ],
      ],
      "Add the parts. The right tail is the p-value.",
    ),
    section(
      "conclude",
      "Say what you found.",
      [
        "“Because 0.003 is less than α = 0.05, we reject H₀. There is convincing evidence that the distribution of main news source is not the same for all students at the two colleges.”",
        sort(
          "Which cells matter most?",
          "Look at the parts of χ² in this test.",
          ["Large part", "No part"],
          [
            ["East, social media", 0, "40 were observed and 30 expected."],
            ["West, television", 1, "30 were observed and 30 expected."],
            ["West, social media", 0, "20 were observed and 30 expected."],
            ["East, websites", 0, "30 were observed and 40 expected."],
          ],
        ),
        "The test says that there is a difference. The parts tell you where to look: East has more students who use social media than you would expect, and West has more who use websites.",
        table(
          "Match the words to the test",
          ["Test", "The conclusion speaks of"],
          [
            ["Homogeneity", "Distributions that are not the same in the populations"],
            ["Independence", "An association between two variables in the population"],
          ],
        ),
      ],
      "Test: is there a difference? Parts: where is it?",
    ),
  ],
  terms: {
    "Observed count": "The number that you counted in a cell of the table.",
    "Expected count": "Row total × column total ÷ table total.",
    "Component of chi-square":
      "The part that one cell adds: (observed − expected)² ÷ expected.",
    "Chi-square p-value":
      "The area to the right of χ² under the curve with the right degrees of freedom.",
  },
  connections: [
    {
      type: "Links in the course",
      title: "Two by two",
      body: "For a table with two rows and two columns, you could use a two-sided two-sample z-test or a chi-square test.",
      transferQuestion: "Will they agree? When would you need the z-test?",
      feedback:
        "They give the same p-value, because χ² is equal to z² in this case. You need the z-test if the alternative has a direction, such as p₁ > p₂, because a chi-square test cannot tell which way the difference goes.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
