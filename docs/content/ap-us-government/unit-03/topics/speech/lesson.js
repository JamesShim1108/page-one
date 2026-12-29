import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "Nearly all speech is protected, including much that people hate. Here is where the line falls.",
  minutes: 8,
  learningGoals: [
    "3.3.A Explain the extent to which the Supreme Court’s interpretation of the First Amendment reflects a commitment to free speech.",
  ],
  bigIdea:
    "The First Amendment protects speech from the government. It matters most for speech that is not popular.",
  context:
    "Two required cases: Schenck shows the Court limiting speech, and Tinker shows it protecting speech in a school.",
  sections: [
    section(
      "what-counts",
      "What counts as speech?",
      [
        "Speech is more than words. Symbolic speech is an action that sends a message, such as wearing an armband, marching, or burning a flag. In Texas v. Johnson (1989), the Court ruled that burning an American flag in protest is protected, though many Americans find it offensive.",
        sort(
          "Is it protected?",
          "Decide how the Court would most likely see it.",
          ["Protected", "Can be limited"],
          [
            [
              "A sign that calls the mayor a fool",
              0,
              "Criticism of officials is at the center of the First Amendment.",
            ],
            [
              "A rule that no one may use a loudspeaker near homes after 10 p.m.",
              1,
              "It limits when and how, and not what is said.",
            ],
            ["A black armband worn to protest a war", 0, "This is symbolic speech."],
            [
              "A lie printed about a neighbor that costs him his job",
              1,
              "This is defamation.",
            ],
            [
              "A speech that urges a crowd to attack a building right now",
              1,
              "It calls for lawless action that is about to happen.",
            ],
          ],
        ),
      ],
      "If it sends a message, it may be speech.",
    ),
    section(
      "limits",
      "Four kinds of limits.",
      [
        table(
          "When the government may act",
          ["Limit", "What it means"],
          [
            [
              "Time, place, and manner",
              "Rules on when, where, and how. They must not depend on the message.",
            ],
            [
              "Defamation",
              "False statements that harm someone. Written is libel, and spoken is slander.",
            ],
            ["Obscenity", "Some sexual material with no serious value"],
            [
              "Danger",
              "Speech that creates a clear and present danger, or today, that is meant to bring about lawless action at once",
            ],
          ],
        ),
        [
          "Content-neutral",
          "A city may say “no marches at 3 a.m.” It may not say “no marches against the war.” The first is about time. The second is about the message.",
        ],
      ],
      "Ask first: does the rule depend on what is being said?",
    ),
    section(
      "required-cases",
      "Schenck and Tinker.",
      [
        table(
          "The two required cases",
          ["Part", "Schenck v. United States (1919)", "Tinker v. Des Moines (1969)"],
          [
            [
              "Facts",
              "In World War I, Charles Schenck mailed leaflets urging men to resist the draft",
              "Three students wore black armbands to school to protest the Vietnam War and were suspended",
            ],
            [
              "Ruling",
              "The government could punish him",
              "The school could not punish them",
            ],
            [
              "Rule",
              "Speech that creates a “clear and present danger” is not protected",
              "Student speech is protected unless it would substantially disrupt school",
            ],
          ],
        ),
        order(
          "The Court and speech",
          "Put these cases in order, earliest first.",
          [
            "Schenck v. United States: leaflets against the draft",
            "Tinker v. Des Moines: armbands in school",
            "Texas v. Johnson: burning a flag",
            "Morse v. Frederick: a banner that seemed to praise drug use",
          ],
          "The dates are 1919, 1969, 1989, and 2007. In the last one, the school won. Student rights are real, but they are not the same as those of adults.",
        ),
      ],
      "Schenck: danger. Tinker: disruption.",
    ),
  ],
  terms: {
    "Symbolic speech": "An action that expresses an idea without words.",
    "Clear and present danger":
      "The test from Schenck: speech can be punished if it creates a serious and immediate threat.",
    "Time, place, and manner":
      "Rules on when, where, and how people speak that do not depend on the message.",
    Defamation: "A false statement that harms someone’s name.",
    "Tinker v. Des Moines":
      "The 1969 case that protected students who wore armbands to school.",
    "Schenck v. United States":
      "The 1919 case that let the government punish speech against the draft in wartime.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Use Tinker on a new case",
      body: "A student posts a rude joke about her principal at home on a Saturday. On Monday, the school suspends her. Classes went on as usual.",
      transferQuestion: "How is this like Tinker, and how is it different?",
      feedback:
        "It is like Tinker because a public school punished a student for expression that did not disrupt class. It is different because the joke was made off campus. That makes her case stronger: in Mahanoy Area School District v. B.L. (2021), the Court said that schools have less power over what students say away from school.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
