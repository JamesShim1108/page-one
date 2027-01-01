import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "How a symbol can acquire several meanings within a community, examined in a story by Hawthorne.",
  minutes: 9,
  learningGoals: [
    "1.D (CHR-1) Describe how textual details reveal nuances and complexities in characters’ relationships with one another, with groups, and with forces.",
  ],
  bigIdea:
    "A town, a family, or a crowd can want, fear, and judge. How it treats one person tells you about both of them.",
  context:
    "Passages on the exam often set one person against a room full of people. Look at the room as closely as at the person.",
  sections: [
    section(
      "crowd",
      "One body, many mouths",
      [
        excerpts.veilPorch,
        "“With one accord they started.” A whole crowd jumps, and it is one jump. Then the voices come out one at a time: a question, a dislike, a verdict. Read them in a row, and they sound like one mind, talking itself into something.",
        order(
          "How a village makes up its mind",
          "Put the reactions in order.",
          [
            "“What has good Parson Hooper got upon his face?”",
            "“Are you sure it is our parson?”",
            "“I don’t like it.”",
            "“Our parson has gone mad!”",
          ],
          "Surprise, doubt, dislike, and judgment. It has taken as long as it takes to walk from the street to the door.",
        ),
      ],
      "Treat the group as one character, and give it a verb.",
    ),
    section(
      "attitude",
      "Who has moved?",
      [
        "The narrator tells us plainly that the cause is “sufficiently slight.” The minister is clean and neat. He nods “kindly,” as he always does. “But so wonder-struck were they that his greeting hardly met with a return.”",
        sort(
          "Who has changed?",
          "Decide whether each detail shows a change in the minister or a change in the village.",
          ["The minister", "The village"],
          [
            ["He wears a veil.", 0, "This is the only thing about him that is new."],
            ["Nobody returns his nod.", 1, "They would have done so last Sunday."],
            ["An old woman calls him “something awful.”", 1, "The word comes from her."],
            [
              "The sexton cannot “feel” that it is really Mr. Hooper.",
              1,
              "He knows that it is, and the feeling is his own.",
            ],
          ],
        ),
      ],
      "Measure who has moved away from whom.",
    ),
    section(
      "reveal",
      "What the crowd tells us about itself",
      [
        "They ask one another. They do not ask him. In the whole scene, nobody says, “Good morning, Mr. Hooper. Why are you wearing that?” It would be the simplest thing in the world.",
        "The old woman comes nearest to the truth: “He has changed himself into something awful only by hiding his face.” So it is not what they see that frightens them. It is the thought that someone has something to hide. Perhaps they are thinking of what they would hide, if they had a veil.",
        [
          "Inclusion is evidence, too",
          "A group shows its values by the people whom it welcomes as well as by the ones whom it shuts out.",
        ],
      ],
      "Ask what the group’s reaction says about the group.",
    ),
  ],
  terms: {
    Collective: "A group that acts or feels as one.",
    Exclusion: "Shutting a person out of a group.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Society” is too big",
      body: "“The villagers represent society.” This may be true, and it is so large that it is hard to say anything next.",
      transferQuestion: "How could you make the claim smaller and stronger?",
      feedback:
        "Say what this village does. For example: “Hawthorne’s villagers can forgive a stranger in the pulpit more easily than a neighbor whom they have stopped being able to read.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
