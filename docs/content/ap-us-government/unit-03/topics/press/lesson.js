import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "How the First Amendment protects the press, and why prior restraint is seldom permitted.",
  minutes: 6,
  learningGoals: [
    "3.4.A Explain the extent to which the Supreme Court’s interpretation of the First Amendment reflects a commitment to individual liberty.",
  ],
  bigIdea:
    "Stopping a story is worse than punishing it afterward, because the public never learns what it missed.",
  context:
    "One required case: New York Times Co. v. United States, better known as the Pentagon Papers case.",
  sections: [
    section(
      "prior-restraint",
      "Before or after?",
      [
        "Prior restraint is an order from the government that stops something from being published. The Court begins every such case with a “heavy presumption” against it. This means that the government starts far behind and has to prove a very strong need.",
        sort(
          "Prior restraint or not?",
          "Look at when the government acts.",
          ["Prior restraint", "Something else"],
          [
            [
              "A judge orders a paper not to print tomorrow’s story.",
              0,
              "The story is stopped before it is published.",
            ],
            [
              "An official sues a paper over a false story that ran last week.",
              1,
              "This comes after the story was published.",
            ],
            [
              "A law requires editors to show articles to a state office before printing.",
              0,
              "The state could stop them in advance.",
            ],
            [
              "An editor decides not to run a weak story.",
              1,
              "A private choice is not an act of the government.",
            ],
          ],
        ),
      ],
      "Before publication: almost never. After: sometimes.",
    ),
    section(
      "pentagon-papers",
      "The Pentagon Papers.",
      [
        order(
          "What happened in 1971",
          "Put the events in order.",
          [
            "The Defense Department writes a secret history of the Vietnam War",
            "Daniel Ellsberg, who had worked on it, gives copies to reporters",
            "The New York Times begins to print parts of it",
            "The Nixon administration asks courts to stop the papers",
            "The Supreme Court rules 6–3 that the papers may publish",
          ],
          "The whole fight in court took about two weeks. The history showed that leaders had misled the public about the war.",
        ),
        table(
          "The case in four lines",
          ["Part", "New York Times Co. v. United States (1971)"],
          [
            [
              "Question",
              "May the government stop a newspaper from printing secret documents?",
            ],
            ["Government’s argument", "Publishing them would harm national security"],
            [
              "Ruling",
              "The government did not meet its heavy burden, so the papers could publish",
            ],
            [
              "Why it matters",
              "Even a claim of national security is not enough by itself",
            ],
          ],
        ),
      ],
      "“National security” is not a magic phrase.",
    ),
    section(
      "still-limits",
      "Free, but not free of everything.",
      [
        "A newspaper can still be sued for libel. But when the subject is a public official, the Court made this very hard. In New York Times Co. v. Sullivan (1964), it held that the official must prove “actual malice”: the paper knew that the story was false, or did not care whether it was.",
        "Why protect mistakes? If a single honest error could ruin a newspaper, editors would stay silent about people in power. A press that fears lawsuits cannot check the government.",
        [
          "Two cases with the Times in the name",
          "New York Times Co. v. United States (1971) is about prior restraint, and it is required. New York Times Co. v. Sullivan (1964) is about libel, and it is not.",
        ],
      ],
      "The press can be wrong. It cannot lie on purpose.",
    ),
  ],
  terms: {
    "Prior restraint":
      "An act by the government that stops something from being published.",
    "New York Times Co. v. United States":
      "The 1971 case that let newspapers print the Pentagon Papers.",
    "Pentagon Papers":
      "A secret government history of the Vietnam War, given to the press in 1971.",
    "Actual malice": "Knowing that a statement is false, or not caring whether it is.",
  },
  connections: [
    {
      type: "Compare",
      title: "What if it were a map?",
      body: "In 1931, the Court said that even in peacetime there could be exceptions to the rule against prior restraint. Its example was a newspaper that prints the sailing dates of troop ships in wartime.",
      transferQuestion: "How does this differ from the Pentagon Papers?",
      feedback:
        "Sailing dates would put soldiers in danger at once. The Pentagon Papers were a history of past decisions. They embarrassed leaders, but the government could not show that printing them would cause direct and immediate harm.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
