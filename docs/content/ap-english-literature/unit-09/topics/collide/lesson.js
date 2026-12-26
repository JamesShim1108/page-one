import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.2", {
  summary:
    "Hamlet has his sword out, and his enemy is on his knees. Nothing happens. Everything follows.",
  minutes: 10,
  learningGoals: [
    "3.E (STR-1) Explain the function of a significant event or related set of significant events in a plot.",
    "3.F (STR-1) Explain the function of conflict in a text.",
  ],
  bigIdea:
    "At a turning point, two things that a character believes cannot both be obeyed. What he does then is the plot.",
  context:
    "The most useful scenes for the third essay are those in which something cannot be taken back. Sometimes it is a thing that was not done.",
  sections: [
    section(
      "event",
      "The chance",
      [
        excerpts.hamletPrayer,
        "“Now,” “now,” “now.” Three times in two lines, and the sword is drawn. Then he says, “That would be scann’d,” and the moment begins to close. He thinks about where the King’s soul would go. He puts the sword away.",
        "Then the King gets up, and we learn something that Hamlet never will. “My words fly up, my thoughts remain below.” He was not really praying. He could not. If Hamlet had struck, he would have had exactly the revenge that he wanted.",
        order(
          "What follows from a thing that did not happen",
          "Put the events in order.",
          [
            "Hamlet spares the King at his prayers.",
            "He goes to his mother’s room and kills Polonius through a curtain by mistake.",
            "Polonius’s daughter, Ophelia, loses her mind and dies.",
            "Her brother comes home for revenge.",
            "In the last scene, nearly everyone dies.",
          ],
          "One stroke here, and all of the others might have lived. The play turns on a gap.",
        ),
      ],
      "Ask what would not have happened if this scene had gone the other way.",
    ),
    section(
      "value",
      "What he cannot do both of",
      [
        "A son has to avenge his father. God may forgive a man who prays. Hamlet believes both of these things. If he obeys the first, the second may let his enemy off. So he looks for a time when they will not get in each other’s way.",
        sort(
          "Which side does it pull toward?",
          "Decide whether each thought pushes Hamlet to act or holds him back.",
          ["Act now", "Wait"],
          [
            ["“A villain kills my father.”", 0, "This is the reason for revenge."],
            [
              "“And so he goes to heaven.”",
              1,
              "This would be a reward and not a punishment.",
            ],
            ["“Now might I do it pat.”", 0, "It would be easy."],
            ["“That would be scann’d.”", 1, "He has begun to think."],
          ],
        ),
        "Is this a real reason, or an excuse? Readers have argued about it for four hundred years. Notice the order: first he is about to do it, and then he thinks of a reason not to.",
      ],
      "Name the two values, and say why both cannot win.",
    ),
    section(
      "unseen",
      "What we are never shown",
      [
        "The most important event in Hamlet happens before the curtain goes up. A man poured poison into his brother’s ear in a garden. We hear about it from a ghost. We never see it, and there is not a scene that it does not touch.",
        "Look for the thing offstage: an old crime, a dead child, a brother who does not come home. Characters may spend a whole play walking around something that nobody will mention.",
        [
          "Suspense has two halves",
          "We fear what may happen, and we know something that the characters do not. When the King says that he could not pray, we have both.",
        ],
      ],
      "Ask what happened before page one.",
    ),
  ],
  terms: {
    "Turning point": "An event after which things cannot go back to the way they were.",
    "Dramatic irony":
      "A situation in which the audience knows something important that a character does not.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The event and the whole",
      body: "Prompts often ask how one event “contributes to an interpretation of the work as a whole.”",
      transferQuestion: "How would you connect the prayer scene to the whole of Hamlet?",
      feedback:
        "For example: “Hamlet has spent the play wishing to know what is behind other people’s faces; here he is certain that he does know, he is wrong, and eight deaths follow from his certainty.” The scene now stands for something that happens all through the play.",
    },
  ],
  sourceIds: ["fiveable-9"],
});
