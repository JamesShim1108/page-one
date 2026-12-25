import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "Two chambers, built to be different, so that they would slow each other down.",
  minutes: 7,
  learningGoals: [
    "2.1.A Describe the different structures, powers, and functions of each house of Congress.",
  ],
  bigIdea:
    "The House was built to hear the people quickly. The Senate was built to make them wait.",
  context:
    "Unit 2 is the largest part of the exam, at 25–36 percent of the multiple-choice questions. It begins with the branch that the Constitution puts first.",
  sections: [
    section(
      "two-houses",
      "House and Senate, side by side.",
      [
        image(
          "chambers",
          "Two half-circles of seats. The House has 435 small dots, shared among states by population, with a two-year term. The Senate has 100 larger dots, two for each state, with a six-year term and one third colored to show the group elected every two years.",
          "The House stands for people. The Senate stands for states.",
          [
            "Why is only one third of the Senate a different color?",
            "Senators serve six years, and about a third of the seats are up for election every two years. So the Senate never starts over with all new members.",
          ],
        ),
        table(
          "How they differ",
          ["Feature", "House", "Senate"],
          [
            ["Members", "435, by population", "100, two for each state"],
            ["Term", "2 years, all at once", "6 years, a third at a time"],
            ["Debate", "Strict time limits", "Few limits"],
            [
              "Only it can…",
              "Start tax bills and impeach",
              "Confirm nominees, approve treaties, and try impeachments",
            ],
          ],
        ),
        [
          "Why the Senate waits",
          "Longer terms let senators think past the next election. Until the Seventeenth Amendment (1913), state legislatures chose them. Now voters do.",
        ],
      ],
      "House: many members, short terms, strict rules. Senate: few members, long terms, loose rules.",
    ),
    section(
      "powers",
      "What Congress can do.",
      [
        "Article I lists the enumerated powers. The last one, the necessary and proper clause, gives Congress implied powers to carry out the others.",
        table(
          "Main powers of Congress",
          ["Area", "Powers"],
          [
            ["Money", "Pass a budget, tax, borrow, and coin money"],
            ["Defense", "Declare war and pay for the armed forces"],
            ["Commerce", "Regulate trade between the states"],
            ["People", "Set the rules for becoming a citizen"],
            ["Courts", "Create lower federal courts"],
            ["Oversight", "Watch over the executive branch"],
          ],
        ),
        sort(
          "Whose job is it?",
          "Sort each power.",
          ["House only", "Senate only", "Both"],
          [
            [
              "Start a bill to raise taxes",
              0,
              "The Constitution gives revenue bills to the House.",
            ],
            [
              "Confirm a Supreme Court justice",
              1,
              "The Senate gives advice and consent.",
            ],
            ["Declare war", 2, "It takes a vote of both chambers."],
            ["Impeach a president", 0, "The House brings the charges."],
            [
              "Hold the trial after impeachment",
              1,
              "The Senate decides whether to remove.",
            ],
            ["Pass a budget", 2, "Both must agree on spending."],
          ],
        ),
      ],
      "The House starts tax bills. The Senate says yes or no to people and treaties.",
    ),
  ],
  terms: {
    Bicameral: "Having two houses, as Congress does.",
    "Enumerated powers": "Powers that are listed in the Constitution.",
    "Implied powers":
      "Powers that are not listed but are needed to carry out the ones that are, under the necessary and proper clause.",
    Impeachment:
      "Formal charges against an official, brought by a majority vote of the House.",
    "Advice and consent":
      "The Senate’s power to approve or reject nominees and treaties.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Impeached does not mean removed",
      body: "The House impeaches by a simple majority. The Senate then holds a trial, and removal takes a two-thirds vote. Presidents Andrew Johnson, Bill Clinton, and Donald Trump were impeached, Trump twice. The Senate did not convict in any of those trials.",
      transferQuestion:
        "Why might the framers have made removal so much harder than impeachment?",
      feedback:
        "A two-thirds vote is hard to reach unless members of both parties agree. This keeps one party from removing a president only because it dislikes the president’s policies.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
