import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "How a character’s relationship to setting shapes a story, examined in a work by Crane.",
  minutes: 10,
  learningGoals: [
    "2.B and 2.C (SET-1) Explain the function of setting, and describe the relationship between a character and a setting.",
    "3.A and 3.B (STR-1) Explain how the order and pace of events affect a reader.",
  ],
  bigIdea:
    "A setting can change without anyone going anywhere, and a writer can make a minute last a page. Both tell you what matters.",
  context:
    "Setting and pace are usually taught apart. In a good story, they work together. The sea in this one is a place and also a kind of clock.",
  sections: [
    section(
      "people",
      "What they do not notice",
      [
        excerpts.boatOpening,
        "“None of them knew the colour of the sky.” It is a strange thing to tell us. But think about what it would take for you not to know. You would have to be looking very hard at something else. In nine words, Crane has told us where we are, what the men are doing, and how frightened they are.",
        "Then comes the bathtub. It is a joke, and it is also a measurement. Later there is another: the cook looks at “the six inches of gunwale which separated him from the ocean.” The word “death” has not been used.",
      ],
      "Ask what the characters notice, and what they have no time to notice.",
    ),
    section(
      "pace",
      "One wave, and then another",
      [
        "“After successfully surmounting one wave you discover that there is another behind it just as important.” Listen to how polite this is. It sounds like a man at an office who is describing his mail. The joke is that the mail wants to kill him, and there is no last letter.",
        table(
          "What makes a story slow or fast?",
          ["Slower", "Faster"],
          [
            ["Many details of one moment", "Few details"],
            ["Long sentences", "Short sentences"],
            ["The same thing happens again and again", "New things keep happening"],
            ["Time inside a mind", "Time outside, in action"],
          ],
        ),
        sort(
          "Slow or fast?",
          "How would each passage feel to a reader?",
          ["Slower", "Faster"],
          [
            [
              "“The door opened. A shot. He ran.”",
              1,
              "Three very short sentences go by.",
            ],
            [
              "A page that describes a spoon while a telephone rings",
              0,
              "We are waiting for someone to answer.",
            ],
            [
              "“The oiler rowed, and then the correspondent rowed. Then the oiler rowed.”",
              0,
              "Nothing new can happen.",
            ],
            ["“Ten years went by.”", 1, "A decade is gone in four words."],
          ],
        ),
      ],
      "Find where time stretches, and ask what is being made to last.",
    ),
    section(
      "shift",
      "The same sea, seen again",
      [
        "The men spend a night on the water. In the morning, they can see the beach, with a tall wind-tower on it. Someone must have built it. Nobody is coming.",
        excerpts.boatTower,
        "At the beginning, the waves were “barbarously abrupt.” Barbarians are at least against you. Now the correspondent goes through the words that he might use for nature: cruel, kind, false, wise. None of them will do. “She was indifferent, flatly indifferent.”",
        order(
          "How the setting changes",
          "Put the correspondent’s ideas about nature in order.",
          [
            "The waves are attacking us.",
            "There will always be another wave.",
            "The shore is close, and nobody there is looking.",
            "Nature is not cruel or kind. It does not know that we are here.",
          ],
          "The sea has hardly changed. What has changed is what he can believe about it.",
        ),
      ],
      "When a setting changes, ask whether the place has changed or the person.",
    ),
  ],
  terms: {
    Pacing: "How fast or slowly a story seems to move, and how the writer controls it.",
    Indifference: "Not caring one way or the other.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Creates suspense” is a start",
      body: "“The slow pace creates suspense” is often true. It is also what everyone will write.",
      transferQuestion:
        "What does the slow pace of “The Open Boat” create besides suspense?",
      feedback:
        "For example: “By making each wave ‘just as important’ as the last, Crane turns terror into something like a job, and it is the boredom, more than the danger, that we have never read about before.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
