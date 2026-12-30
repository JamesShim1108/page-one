import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "How to calculate joint, marginal, and conditional relative frequencies from a two-way table.",
  minutes: 7,
  learningGoals: [
    "2.2.A Calculate joint, marginal, and conditional relative frequencies from a two-way table.",
    "2.2.B Compare these statistics to look for an association.",
    "2.2.C Justify a claim about two categorical variables with these statistics.",
  ],
  bigIdea:
    "The hard part is never the division. It is choosing the number on the bottom.",
  context:
    "Conditional relative frequencies return in Topic 2.6 as conditional probability. Learn them well here.",
  sections: [
    section(
      "three-kinds",
      "Three kinds of relative frequency.",
      [
        table(
          "Grade and favorite lunch of 200 students (hypothetical data)",
          ["Grade", "Pizza", "Salad", "Total"],
          [
            ["9th", "84", "36", "120"],
            ["12th", "40", "40", "80"],
            ["Total", "124", "76", "200"],
          ],
        ),
        table(
          "What do you divide by?",
          ["Kind", "Divide", "Example"],
          [
            ["Joint", "A cell by the grand total", "9th grade and pizza: 84/200 = 0.42"],
            [
              "Marginal",
              "A row or column total by the grand total",
              "Pizza: 124/200 = 0.62",
            ],
            [
              "Conditional",
              "A cell by its row or column total",
              "Pizza among 9th graders: 84/120 = 0.70",
            ],
          ],
        ),
        [
          "Marginal means at the edge",
          "The totals are in the margins of the table. That is where the name comes from.",
        ],
      ],
      "Joint: a cell over everything. Marginal: an edge over everything. Conditional: a cell over one group.",
    ),
    section(
      "find-the-group",
      "Find the group first.",
      [
        "Words such as “of,” “among,” and “given” point to the group, and the group goes on the bottom. “What proportion of 9th graders chose pizza?” is 84/120. “What proportion of pizza lovers are in 9th grade?” is 84/124.",
        sort(
          "What goes on the bottom?",
          "Use the lunch table. Choose the number that you would divide by.",
          ["200", "120", "124"],
          [
            [
              "Among 9th graders, the proportion who chose salad",
              1,
              "The group is 9th graders.",
            ],
            [
              "The proportion of all students who are in 12th grade and chose pizza",
              0,
              "The group is all students.",
            ],
            [
              "Of the students who chose pizza, the proportion in 12th grade",
              2,
              "The group is students who chose pizza.",
            ],
            [
              "The proportion of students who chose salad",
              0,
              "No group is named, so it is everyone.",
            ],
          ],
        ),
      ],
      "“Of” and “among” name the bottom number.",
    ),
    section(
      "claims",
      "Use them to make a claim.",
      [
        "To look for an association, compare the same conditional relative frequency across groups. Here, 70% of 9th graders chose pizza, and 50% of 12th graders did. These are different, so grade and lunch are associated in this sample.",
        "If there were no association, each group would match the marginal value. Then 62% of each grade would have chosen pizza.",
        [
          "Compare like with like",
          "Do not compare “70% of 9th graders chose pizza” with “68% of pizza lovers are 9th graders.” They have different groups on the bottom.",
        ],
      ],
      "Same question, different groups, and then compare.",
    ),
  ],
  terms: {
    "Joint relative frequency": "A cell count divided by the total for the whole table.",
    "Marginal relative frequency":
      "A row or column total divided by the total for the whole table.",
    "Conditional relative frequency":
      "A cell count divided by the total for its row or its column.",
    "Conditional distribution":
      "All of the conditional relative frequencies for one group. They add to 1.",
  },
  connections: [
    {
      type: "Medicine",
      title: "Two percents that people mix up",
      body: "A test finds 95% of people who have a disease. A person with a positive test may think that he has a 95% chance of having it. That is a different question.",
      transferQuestion: "What is the group in each of the two statements?",
      feedback:
        "In the first, the group is people who have the disease. In the second, it is people who have a positive test. If the disease is rare, most positive tests can come from healthy people, so the two percents can be far apart.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
