import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.14", {
  summary:
    "What if there are more than two groups, or more than two answers? One number can take in the whole table.",
  minutes: 8,
  learningGoals: [
    "3.14.A Describe chi-square distributions.",
    "3.14.B Identify an appropriate testing method for a two-way table.",
    "3.14.C Identify the null and alternative hypotheses.",
    "3.14.D Verify the conditions.",
  ],
  bigIdea: "Compare what you saw with what you would expect if nothing were going on.",
  context:
    "A two-sample z-test handles two groups and yes or no. A chi-square test handles any two-way table.",
  sections: [
    section(
      "the-curve",
      "The chi-square curve.",
      [
        "The chi-square statistic, χ², measures how far the observed counts are from the expected counts, in relation to the expected counts. If they match, it is 0. It is never negative.",
        image(
          "chi-square-curves",
          "Three chi-square curves, for 2, 4, and 8 degrees of freedom. All of them begin at 0 and are skewed to the right. As the degrees of freedom go up, the peak moves to the right, and the curve becomes wider and less skewed.",
          "Three members of one family.",
          [
            "Which tail holds the p-value?",
            "Always the right one. A large χ² means that the table is far from what the null predicts. A small χ² means a close match, which is no evidence against the null.",
          ],
        ),
      ],
      "Never negative, and skewed right. Large means far from the null.",
    ),
    section(
      "which-test",
      "Two tests, one table.",
      [
        table(
          "The difference is in how the data were collected",
          ["Question", "Homogeneity", "Independence"],
          [
            ["How many samples?", "Two or more, or the groups in an experiment", "One"],
            [
              "How many variables?",
              "One, compared across groups",
              "Two, measured on each person",
            ],
            [
              "It asks",
              "Is the distribution the same in each group?",
              "Are the two variables associated?",
            ],
            ["H₀", "The distributions are the same", "There is no association"],
          ],
        ),
        sort(
          "Which test?",
          "Ask how many samples were taken.",
          ["Homogeneity", "Independence"],
          [
            [
              "Random samples of 100 students from each of four schools are asked their favorite subject.",
              0,
              "There are four samples and one variable.",
            ],
            [
              "One random sample of 400 adults is asked about education and about voting.",
              1,
              "There are one sample and two variables.",
            ],
            [
              "300 patients are assigned at random to three treatments, and each gets better, stays the same, or gets worse.",
              0,
              "The groups were made by random assignment.",
            ],
            [
              "500 cars in one random sample are sorted by color and by type.",
              1,
              "Each car gives two answers.",
            ],
          ],
        ),
      ],
      "Several samples: homogeneity. One sample: independence.",
    ),
    section(
      "set-up",
      "Hypotheses and conditions.",
      [
        table(
          "Write them in words",
          ["Test", "H₀", "Hₐ"],
          [
            [
              "Homogeneity",
              "The distribution of favorite subject is the same for students at all four schools",
              "The distribution is not the same for all four",
            ],
            [
              "Independence",
              "There is no association between education and voting for adults in the city",
              "There is an association between them",
            ],
          ],
        ),
        table(
          "Three conditions",
          ["Condition", "What to check"],
          [
            ["Random", "Random samples, or random assignment"],
            [
              "10%",
              "Each sample is less than 10% of its population, unless it is an experiment",
            ],
            ["Large counts", "Every expected count is greater than 5"],
          ],
        ),
        [
          "Expected, and not observed",
          "Check the expected counts. An observed count of 2 is fine if its expected count is 8. Topic 3.15 shows how to find them.",
        ],
      ],
      "All expected counts greater than 5.",
    ),
  ],
  terms: {
    "Chi-square statistic":
      "A measure of how far observed counts are from expected counts, written χ².",
    "Test for homogeneity":
      "A chi-square test that compares one categorical variable across several populations or treatments.",
    "Test for independence":
      "A chi-square test for an association between two categorical variables in one population.",
    "Degrees of freedom":
      "A number that decides which chi-square curve to use. For a table, it is (rows − 1)(columns − 1).",
    "Expected count":
      "The count that a cell would have if the null hypothesis were true.",
  },
  connections: [
    {
      type: "Compare",
      title: "One table, two stories",
      body: "A table shows 3 cities in its rows and 4 favorite foods in its columns.",
      transferQuestion: "Can you tell from the table which chi-square test to use?",
      feedback:
        "No. If a researcher took a separate random sample in each city, it is a test for homogeneity. If she took one random sample of people and recorded both the city and the food, it is a test for independence. The table looks the same, and so does the arithmetic. The hypotheses and the conclusion are different.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
