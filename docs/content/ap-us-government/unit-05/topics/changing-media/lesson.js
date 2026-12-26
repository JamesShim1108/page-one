import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.13", {
  summary:
    "Three networks once gave most Americans the same evening news. Now each person can build a private one.",
  minutes: 6,
  learningGoals: [
    "5.13.A Explain how increasingly diverse choices of media and communication outlets influence political institutions and behavior.",
  ],
  bigIdea:
    "More choice lets people find out more. It also lets them hear only what they already believe.",
  context:
    "This topic closes the course. It joins the media with ideas from Unit 4 about how people form their views.",
  sections: [
    section(
      "choice",
      "From three channels to millions",
      [
        table(
          "Then and now",
          ["Question", "1970", "Today"],
          [
            [
              "How many sources?",
              "A few networks and a local paper",
              "Countless sites, shows, and accounts",
            ],
            ["Who chooses the stories?", "Editors", "Editors, users, and algorithms"],
            ["Do people see the same news?", "Mostly", "Often not"],
            ["How fast is it?", "Once or twice a day", "At all hours"],
          ],
        ),
        "People differ in how much they know about politics. With so many choices, those who like politics can learn more than ever, and those who do not can avoid the news altogether. The gap between the two groups can grow.",
      ],
      "More sources, less in common.",
    ),
    section(
      "echo",
      "Echo chambers",
      [
        "Many outlets now aim at people with one point of view. Someone who reads and hears only those outlets is in an echo chamber: the same ideas come back, louder. This tends to make views stronger and can add to polarization.",
        sort(
          "What does each case show?",
          "Match each case with an idea.",
          ["Echo chamber", "Doubt about credibility", "Ownership and profit"],
          [
            [
              "A man follows forty accounts, and all of them agree with him.",
              0,
              "He hears one side.",
            ],
            [
              "A video of a senator turns out to be fake.",
              1,
              "People no longer know what to trust.",
            ],
            [
              "A chain buys sixty local stations and has them read the same script.",
              2,
              "Owners can shape what is said.",
            ],
            [
              "An app shows a woman more of what she already clicks on.",
              0,
              "The software builds the chamber for her.",
            ],
            [
              "A site puts angry stories first because they earn more from ads.",
              2,
              "The need for money shapes the news.",
            ],
          ],
        ),
      ],
      "People hear their own views repeated.",
    ),
    section(
      "check",
      "Can you trust it?",
      [
        "Anyone can publish, and so claims spread before they are checked. Here is a short test that also works for sources on the exam.",
        table(
          "Four questions",
          ["Ask", "Look for"],
          [
            ["Who made it?", "A named author or organization with a record"],
            ["Why?", "To inform, to persuade, or to sell"],
            ["What is the evidence?", "Documents, data, and people who are named"],
            ["Do others report it?", "Sources that do not depend on each other"],
          ],
        ),
        [
          "Bias is not the same as falsehood",
          "A source with a point of view may still give accurate facts. Ask what it leaves out, and compare it with a source from another side.",
        ],
      ],
      "Who, why, what evidence, and who else.",
    ),
  ],
  terms: {
    "Echo chamber":
      "A setting in which a person hears mostly views that match his or her own.",
    "Partisan media": "Outlets that present the news from the point of view of one side.",
    Algorithm: "The rules that a program uses to choose what a person sees.",
    "Media consolidation": "Ownership of many outlets by a few companies.",
    Credibility: "How far a source deserves to be believed.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "The same speech",
      body: "The president gives a speech on trade. Outlet 1 shows only the lines that the crowd cheered. Outlet 2 shows only a mistake about a figure. Neither shows anything false.",
      transferQuestion:
        "How could two honest clips lead to two very different views? What does this do to democracy?",
      feedback:
        "Each outlet chose what to show, so each audience saw a different speech. People who watch only one of them may think that the other side is lying. It becomes harder to argue about policy when the two sides do not start from the same facts.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
