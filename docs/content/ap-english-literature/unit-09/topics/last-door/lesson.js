import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.3", {
  summary:
    "A door shuts, somewhere downstairs. It may be the most famous sound in modern drama, and it does not tell you what happens next.",
  minutes: 9,
  learningGoals: [
    "3.F (STR-1) Explain the function of conflict in a text, including resolution, catharsis, and unresolved endings.",
  ],
  bigIdea:
    "An ending tells you what the conflict was about. An open ending tells you that the question was bigger than the plot.",
  context: "Unit 3 left Nora in the middle of her story. Here is the last page.",
  sections: [
    section(
      "resolve",
      "What has been settled?",
      [
        excerpts.dollDoor,
        sort(
          "Settled or open?",
          "What do we know at the end, and what are we left to wonder?",
          ["Settled", "Left open"],
          [
            ["Nora is leaving.", 0, "She has gone out through the hall."],
            ["Whether she will be happy", 1, "The play does not follow her."],
            [
              "Helmer cannot stop her.",
              0,
              "He has offered everything that he can think of.",
            ],
            [
              "Whether Helmer can change",
              1,
              "“A hope flashes across his mind,” and that is all that we get.",
            ],
            ["What the children will be told", 1, "Nobody has said a word about it."],
          ],
        ),
        "The play has answered the question that it asked, “Will she stay?” It has raised another one, and left it with us.",
      ],
      "List what is settled, and then what is not. The second list is usually more interesting.",
    ),
    section(
      "release",
      "Letting go, or not",
      [
        "The Greeks had a word for the feeling at the end of a tragedy: catharsis, a cleansing. The fight is over. We cry, and we go home lighter. Not every ending allows it.",
        "Listen to how Nora refuses him. Letters: “No—never.” Money: “Nothing—nothing.” Help: “I can receive nothing from a stranger.” She is shutting doors through the whole scene. The last one is only the loudest.",
        order(
          "Doors closing",
          "Put the refusals in order.",
          [
            "He may not write to her.",
            "He may not send her anything.",
            "He may not help her if she is in need.",
            "She does not believe in “wonderful things” any more.",
            "The door shuts below.",
          ],
          "Each one is smaller than leaving, and together they are what leaving means.",
        ),
      ],
      "Ask whether the ending lets you breathe out.",
    ),
    section(
      "open",
      "The other ending",
      [
        "In 1880, a German theater did not dare to put this on. The actress would not play a mother who leaves. So Ibsen, to keep someone else from doing it worse, wrote another last page: Helmer makes Nora look at the sleeping children, and she sinks to the floor and stays. He called it a “barbaric outrage” against his play.",
        "Only a minute is different. But now the play has been about something else all along. An ending does that. It reaches back and tells you what you have been watching.",
        [
          "Do not fill in the gap",
          "You may wonder where Nora went. In an essay, write about why the play does not tell you.",
        ],
      ],
      "Change the last page in your mind, and see what else would have to change.",
    ),
  ],
  terms: {
    Resolution: "The part of a plot in which the central conflict is settled.",
    Catharsis: "A release of strong feeling at the end of a conflict.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Writing about an open ending",
      body: "“The ending leaves the reader wondering” is true, and it tells the reader nothing.",
      transferQuestion: "What should you say that we are left wondering, and why?",
      feedback:
        "Be exact. For example: “Ibsen settles whether Nora will leave and refuses to say what she will find, because in 1879 no one in the theater could have told her; the silence after the door is an honest one.”",
    },
  ],
  sourceIds: ["fiveable-9"],
});
