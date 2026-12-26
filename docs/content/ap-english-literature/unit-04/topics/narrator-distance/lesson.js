import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "One narrator is standing much too close. The other will not get out of her chair. Both are telling you more than they mean to.",
  minutes: 10,
  learningGoals: [
    "4.A (NAR-1) Identify and describe the narrator or speaker of a text.",
    "4.B (NAR-1) Identify and explain the function of point of view in a narrative.",
    "4.C (NAR-1) Identify and describe details, diction, or syntax that reveal a narrator’s perspective.",
  ],
  bigIdea:
    "A narrator stands somewhere. The distance from the events, in time, in place, and in feeling, shapes every sentence.",
  context:
    "Questions about the narrator are among the most common on the exam. They often ask what the narrator’s words reveal without meaning to.",
  sections: [
    section(
      "talking",
      "Somebody is talking to you",
      [
        excerpts.tellTale,
        "Before anything has happened, we have been accused. “Why will you say that I am mad?” We had not said a word. The story puts us in a chair across from this man, and he leans over the table.",
        "He is as close to the events as anyone could be. He did them. He is also close in feeling: he is still inside the moment. There is no older, wiser self looking back.",
        table(
          "Kinds of distance",
          ["Distance in", "Ask"],
          [
            ["Time", "How long ago did it happen?"],
            ["Place", "Was the narrator there?"],
            ["Relationship", "How well does the narrator know these people?"],
            ["Feeling", "How much does the narrator still care?"],
          ],
        ),
      ],
      "Measure the distance four ways.",
    ),
    section(
      "trust",
      "What he shows by accident",
      [
        "“Observe how healthily—how calmly I can tell you the whole story.” Now look at the sentence before it. The dashes jump, the words repeat, and he can hear things “in hell.” He offers his calm as proof, and the proof shakes in his hand.",
        sort(
          "What he says and what we see",
          "Decide whether each line is what the narrator claims or what the writing shows.",
          ["What he claims", "What the writing shows"],
          [
            ["He is calm.", 0, "He tells us so, twice."],
            ["He is in a frenzy.", 1, "We hear it in the dashes and the repetitions."],
            [
              "His senses are sharper than other people’s.",
              0,
              "He says that the disease has sharpened them.",
            ],
            [
              "He cannot tell how he sounds.",
              1,
              "He would never say this. We work it out.",
            ],
          ],
        ),
        "Readers call such a narrator unreliable. It does not mean that he lies. He may believe every word.",
      ],
      "Set what a narrator says beside how it is said.",
    ),
    section(
      "stream",
      "Following a mind around the room",
      [
        excerpts.woolfMark,
        "What happens here? A person looks up and sees a mark. That is all. But follow the coals: red coals, a crimson flag, red knights. One thought hands something to the next. This way of writing is called stream of consciousness. It keeps the order of thinking and not the order of events.",
        order(
          "Follow the thought",
          "Put the narrator’s thoughts in the order in which they come.",
          [
            "The red coals in the fire",
            "A crimson flag on a castle tower",
            "Red knights riding up a rock",
            "A black mark on the white wall",
            "A nail that might have made it",
          ],
          "Red leads to red, until the mark breaks in and gives the mind something new to carry.",
        ),
        "She could get up and look. She decides not to, and gives a reason that is not very good. By now we know why. The wondering is what she wants.",
      ],
      "In a stream of consciousness, ask what links each thought to the next.",
    ),
  ],
  terms: {
    "Narrative distance":
      "How far a narrator is from the events or people, in time, place, relationship, or feeling.",
    "Stream of consciousness":
      "Narration that follows the flow of a character’s thoughts.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say what we know that they do not",
      body: "“The narrator is unreliable” is a label. An essay needs to show where the reader and the narrator part ways.",
      transferQuestion: "How could you do this in one sentence about Poe’s narrator?",
      feedback:
        "For example: “He lists the motives that he did not have, one short sentence after another, like a man emptying his pockets for the police, and he does not notice that what is left, ‘I think it was his eye,’ is worse than any of them.”",
    },
  ],
  sourceIds: ["fiveable-4"],
});
