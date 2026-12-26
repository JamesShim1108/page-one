import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.5", {
  summary:
    "The last essay, the last twenty minutes, and what to do when you cannot remember a name.",
  minutes: 9,
  learningGoals: [
    "7.B, 7.C, and 7.D (LAN-1) Develop a thesis, commentary, and evidence in a literary argument about a whole work.",
  ],
  bigIdea:
    "Choose a moment that cannot be taken back, say what it means, and show how the rest of the work leads to it or away from it.",
  context:
    "This is the end of the course. You have two hours for three essays, and nobody will tell you when to move on.",
  sections: [
    section(
      "event",
      "Find the door that shuts",
      [
        "Whatever the question is, begin by thinking of scenes and not of themes. Which scene, if you took it out, would make the book fall down?",
        excerpts.dollDoor,
        "This one suits a question about home, about marriage, about money, about secrets, about endings, about a character who defies what others expect of her. You do not have to know fifty scenes. You have to know a few that matter.",
        sort(
          "Would it carry an essay?",
          "Which scenes would be useful for a question on “a choice with consequences”?",
          ["Useful", "Not much use"],
          [
            [
              "Elizabeth reads Darcy’s letter a second time.",
              0,
              "She chooses to doubt herself, and everything changes.",
            ],
            [
              "Hamlet talks with the actors about how to speak their lines.",
              1,
              "It is interesting, and it is not a turning point.",
            ],
            ["Huck tears up a letter.", 0, "He believes that it will cost him his soul."],
            [
              "Mr. Collins describes a fireplace and what it cost.",
              1,
              "It tells us about him, but nothing hangs on it.",
            ],
          ],
        ),
      ],
      "Choose scenes in which something cannot be undone.",
    ),
    section(
      "compare",
      "Set one scene against another",
      [
        "The simplest way to show the whole work is to use two scenes from different parts of it. Elizabeth believes Wickham at once. Twenty chapters later, she reads a letter twice. Put them next to each other, and the novel has a shape.",
        order(
          "Plan in five minutes",
          "Put the steps in order.",
          [
            "Underline the main idea in the question.",
            "Choose a work in which that idea makes something happen.",
            "Write a one-sentence claim that holds two things together.",
            "List three or four scenes, in an order that builds.",
            "Decide what you will say about the whole work at the end.",
          ],
          "It feels slow. It is the fastest way to finish.",
        ),
      ],
      "Early scene, late scene, and what has changed between them.",
    ),
    section(
      "timing",
      "When something goes wrong",
      [
        table(
          "Small emergencies",
          ["Trouble", "What to do"],
          [
            [
              "You have forgotten a name.",
              "Describe the person: “the friend who lends her the money.”",
            ],
            [
              "You cannot remember the exact words.",
              "Describe what is said, and do not use quotation marks.",
            ],
            [
              "You have written a page of plot.",
              "Add a sentence of meaning after each event.",
            ],
            [
              "You have three minutes left.",
              "Say what your last piece of evidence means for the whole work, and stop.",
            ],
            [
              "You have changed your mind.",
              "Go back and change the thesis to fit. One line through the old one is enough.",
            ],
          ],
        ),
        [
          "What readers are looking for",
          "They read hundreds of these essays. They are hoping for one in which somebody has had a thought about a book.",
        ],
      ],
      "Keep going, be exact, and end on what it means.",
    ),
  ],
  terms: {
    "The work as a whole":
      "The meaning of the entire novel, play, or poem, to which a scene or a detail contributes.",
    "Literary merit":
      "The quality of a work that is rich enough to reward close reading.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The last thing",
      body: "You may meet a question that does not fit any work that you have prepared.",
      transferQuestion: "What should you do?",
      feedback:
        "Widen the question before you give up on the work. If it asks about “a journey,” a change of mind is a journey. If it asks about “a building,” Helmer’s home is one. Say plainly how you are reading the word, and then keep to it. Readers welcome a good fit that they had not thought of.",
    },
  ],
  sourceIds: ["fiveable-9"],
});
