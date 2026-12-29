import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "A plot is a set of choices about what comes first, what comes next, and what is left out.",
  minutes: 8,
  learningGoals: [
    "3.A (STR-1) Identify and describe how plot orders events in a narrative.",
    "3.B (STR-1) Explain the function of a particular sequence of events in a plot.",
  ],
  bigIdea:
    "The king died, and then the queen died. That is two events. When one leads to the other, you have a plot.",
  context:
    "Topics 1.1 and 1.2 looked at people and places. This one asks how a story puts them under pressure.",
  sections: [
    section(
      "cause",
      "Events that are linked.",
      [
        "In a plot, events are connected. Often one causes the next. The start of a story usually gives the dramatic situation: who the people are, where they are, and what is wrong or about to go wrong. That background is called exposition.",
        order(
          "Follow the afternoon",
          "Put the events of “A Pair of Silk Stockings” in order.",
          [
            "Mrs. Sommers plans to spend fifteen dollars on her children",
            "She rests her hand on a counter and feels silk",
            "She buys one pair of stockings and puts them on",
            "Her old boots look wrong now, so she buys new ones, and then gloves",
            "She eats at a restaurant and goes to a play",
            "She rides home, wishing that the car would never stop",
          ],
          "Notice the links. Each purchase makes the next one easier. If she had not been tired and hungry, her hand might never have rested there.",
        ),
        [
          "Conflict",
          "Characters struggle with other people, with their world, or with themselves. In this story, nobody tries to stop Mrs. Sommers. The conflict is inside her, and at first she does not notice it.",
        ],
      ],
      "Ask what caused this event, and what it causes.",
    ),
    section(
      "shape",
      "Rising and falling fortunes.",
      [
        image(
          "fortune",
          "A curve that shows how Mrs. Sommers feels. It starts low and flat at the plan for the children, rises through the stockings, boots, and lunch, reaches its highest point at the play, and then drops sharply at the cable car.",
          "Mrs. Sommers’s afternoon, drawn as a line.",
          [
            "Why is the drop at the end so steep?",
            "She has climbed far above her usual life. The higher the afternoon takes her, the more there is to lose when it ends.",
          ],
        ),
        "Many stories follow a character whose fortunes rise or fall. Draw the line. Then ask where it turns, and what turns it.",
        sort(
          "What is this part doing?",
          "Match each moment in the story to its job.",
          ["Sets up the situation", "Raises the pressure", "Marks a turn"],
          [
            [
              "We learn that she plans new shoes for Janie.",
              0,
              "It tells us what the money is meant for.",
            ],
            [
              "“She was a little faint and tired.”",
              1,
              "It weakens her, so something is more likely to happen.",
            ],
            ["Her hand touches the silk.", 2, "After this, the plan is gone."],
            ["“It was like a dream ended.”", 2, "Her rise is over."],
            [
              "We learn that the neighbors remember her “better days.”",
              0,
              "It gives her history.",
            ],
          ],
        ),
      ],
      "Find the turn. The meaning of a story is often there.",
    ),
    section(
      "order-matters",
      "Why this order?",
      [
        "Writers do not have to tell events in the order in which they happened. A flashback goes back. Foreshadowing hints at what is coming. Some stories begin in the middle.",
        excerpts.silkEnd,
        "Even in a story that is told in order, you can ask why a scene is placed where it is. This one comes last. The writer could have shown Mrs. Sommers at her own front door, with her children asking about their shoes. She stops before that, and leaves us in the car, between two lives.",
        table(
          "What would be lost?",
          ["If the story had…", "We would lose…"],
          [
            [
              "begun with the silk stockings",
              "the plan for the children, and so our sense of what the choice costs",
            ],
            ["ended at the theater", "the price that she pays in feeling"],
            ["followed her home", "the wish that the ride would never end"],
          ],
        ),
        [
          "A question for any structure problem",
          "Take the part away, or put it somewhere else. What would the reader no longer understand or feel? That is its function.",
        ],
      ],
      "To find what a part does, imagine the story without it.",
    ),
  ],
  terms: {
    Plot: "The sequence of connected events in a story, as the writer has arranged them.",
    Exposition: "Background about the characters, setting, and situation.",
    Conflict: "A struggle within a character or between a character and something else.",
    "Dramatic situation":
      "The setting and action that put characters in conflict, often with rising or falling fortunes.",
    Flashback: "A scene that goes back to an earlier time.",
    Foreshadowing: "A hint about what will happen later.",
  },
  connections: [
    {
      type: "Try it",
      title: "Tell it from the end",
      body: "Think of something small that went wrong this week. Tell it in order in three sentences. Now begin with the last sentence, and then explain how you got there.",
      transferQuestion: "What does the reader wonder about in each version?",
      feedback:
        "Told in order, it makes the reader ask what will happen. Told from the end, it makes the reader ask how it happened. The events are the same, and the interest is different.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
