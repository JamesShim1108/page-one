import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "How flashback and other departures from chronological order affect a narrative, examined in The Great Gatsby.",
  minutes: 9,
  learningGoals: [
    "3.A (STR-1) Identify and describe how plot orders events in a narrative.",
    "3.B (STR-1) Explain the function of a particular sequence of events in a plot.",
  ],
  bigIdea:
    "A story can tell its events in any order. When it leaves the calendar, ask what the new order lets us feel.",
  context:
    "You will be expected to know four ways of breaking the order of time. Naming them is the small part. Saying why now is the large part.",
  sections: [
    section(
      "name",
      "Four ways to break the calendar",
      [
        table(
          "Out of order",
          ["Name", "What it does"],
          [
            ["Flashback", "Goes back to an earlier time"],
            ["Foreshadowing", "Hints at something to come"],
            ["In medias res", "Begins in the middle, and explains later"],
            ["Stream of consciousness", "Follows thoughts and not the clock"],
          ],
        ),
        sort(
          "Which one is it?",
          "Match each example with its name.",
          ["Flashback", "Foreshadowing", "In medias res"],
          [
            [
              "The first line is “They had been in the lifeboat for six days.”",
              2,
              "We are already in the middle of it.",
            ],
            [
              "A character says, “I will be back by dark,” and the chapter ends.",
              1,
              "We begin to be afraid that he will not.",
            ],
            [
              "At the funeral, she remembers the summer when he taught her to swim.",
              0,
              "The story goes back to an earlier time.",
            ],
            [
              "In Chapter 1, a boy cannot untie a knot.",
              1,
              "Somewhere ahead, there is probably a rope.",
            ],
          ],
        ),
      ],
      "Name the jump, and then ask, “Why now?”",
    ),
    section(
      "now",
      "Why now?",
      [
        excerpts.gatsbyKiss,
        "We could have been shown this night on page 10. We know Daisy, and we know that Gatsby loves her. Fitzgerald has made us wait until now, when the party is over and Gatsby is walking on crushed flowers. He says that the past can be repeated. All right, says the book, let us have a look at it.",
        "And it is beautiful. This is important. If the memory were silly, we could laugh at him. Moonlight, falling leaves, a tuning fork struck on a star: of course he wants it back. The flashback puts us on his side at just the moment when we have seen that he cannot win.",
      ],
      "Look at what comes just before the jump and just after it.",
    ),
    section(
      "delay",
      "Slowing down at the edge",
      [
        "“So he waited, listening for a moment longer . . . Then he kissed her.” The first sentence holds its breath. The second is four words long. Pace is part of order. Writers slow down where they want us to see that something is about to be lost.",
        order(
          "Beat by beat",
          "Put the parts of the passage in the order in which Fitzgerald gives them.",
          [
            "Crushed flowers after the party",
            "“You can’t repeat the past.”",
            "Moonlight on the sidewalk, five years before",
            "The wait before the kiss",
            "The kiss",
            "Nick almost remembers something, and it is gone",
          ],
          "The passage goes back to get the past, and comes home with empty hands.",
        ),
        "Look at the last sentence. Nick tries to remember something of his own, and it is “uncommunicable forever.” Nobody says that Gatsby is wrong. We have just watched someone fail to repeat a much smaller past.",
      ],
      "Notice where the story slows down.",
    ),
  ],
  terms: {
    Flashback: "A scene that interrupts a story to show an earlier time.",
    Foreshadowing: "A hint about something that will happen later.",
    "In medias res": "Beginning a story in the middle of the action.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Background information” is not a function",
      body: "“The flashback gives us background information about the characters.” Every flashback does this.",
      transferQuestion: "What could you say about the function of this one?",
      feedback:
        "Say what it does because of its place. For example: “The memory arrives as an answer to ‘You can’t repeat the past,’ and it is so lovely that we almost take Gatsby’s side; only then does Nick reach for a memory of his own and find nothing there.”",
    },
  ],
  sourceIds: ["fiveable-6"],
});
