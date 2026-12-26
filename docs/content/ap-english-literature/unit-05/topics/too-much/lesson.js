import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "One speaker promises to love until the seas run dry. Another says that war is “quaint.” Neither of them means it, and both of them do.",
  minutes: 9,
  learningGoals: [
    "5.A (FIG-1) Distinguish between the literal and figurative meanings of words and phrases.",
    "5.B (FIG-1) Explain the function of specific words and phrases in a text.",
  ],
  bigIdea:
    "To say too much or too little is to point. Look for the gap between the size of the words and the size of the thing.",
  context:
    "Hyperbole is easy to spot, so students stop there. Understatement is easy to miss, and it is often doing more.",
  sections: [
    section(
      "over",
      "Saying too much",
      [
        excerpts.redRose,
        "The poem begins with a rose and a tune. Both are lovely, and neither lasts. A rose that is “newly sprung in June” is over by August. So the speaker reaches for something bigger: he will love her until the seas dry up and the rocks melt. This is hyperbole. No one has been lied to.",
        "Then he says goodbye. All of the poem’s large promises are made by a man who is leaving. Read it again from the end, and the exaggeration sounds a little different.",
      ],
      "Ask why the speaker needs to exaggerate.",
    ),
    section(
      "under",
      "Saying too little",
      [
        excerpts.manKilled,
        "He has killed a man who might have been his friend. He is telling it over a drink. When he comes to sum up, he says that war is “quaint and curious,” which is what you might say of a teapot. The words are so small that we look around for what they are covering.",
        sort(
          "Too much, too little, or about right?",
          "Decide how the size of the words compares with the size of the thing.",
          ["Too much", "Too little", "About right"],
          [
            [
              "“I have been waiting for a thousand years,” said the boy at the bus stop.",
              0,
              "It is hyperbole, and it tells us how he feels.",
            ],
            [
              "“We had a spot of rain,” said the farmer, looking at the lake where his field had been.",
              1,
              "The words are much smaller than the flood.",
            ],
            ["“The train was forty minutes late.”", 2, "It is a plain report."],
            [
              "“War is quaint and curious.”",
              1,
              "He has just told us that he killed someone.",
            ],
            [
              "“Till all the seas go dry.”",
              0,
              "It means “forever,” with a picture in it.",
            ],
          ],
        ),
      ],
      "When the words are too small, look for what they are hiding.",
    ),
    section(
      "word",
      "Listen to a man who is thinking",
      [
        "“I shot him dead because— / Because he was my foe, / Just so: my foe of course he was; / That’s clear enough; although.” Watch the small words. “Because” is left hanging. When the reason comes, he has to agree with himself: “just so,” “of course,” “clear enough.” People do not say “of course” when they are sure.",
        "Some words carry two meanings at once. When a gardener in a poem has “buried” things, you should hear the grave as well as the bulb. Do not choose. The poet did not.",
        order(
          "Follow him to the edge",
          "Put the soldier’s thoughts in order.",
          [
            "We might have had a drink together.",
            "But we were in two armies, so I shot him.",
            "I had a reason: he was my enemy.",
            "He had probably joined up for the same reason as I did.",
            "War is a strange thing.",
          ],
          "Each step takes him closer to a question that he cannot ask, and at the last moment he steps back and calls it “curious.”",
        ),
      ],
      "The smallest words often tell you the most.",
    ),
  ],
  terms: {
    Hyperbole: "Exaggeration that is not meant to be taken literally.",
    Understatement:
      "Saying less than the situation calls for, so that readers notice what is left out.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "After “because”",
      body: "A student writes, “Hardy uses understatement to show that war is bad.” This could be said of a hundred poems.",
      transferQuestion: "What could you say that is true of this one?",
      feedback:
        "For example: “Hardy’s soldier has only bar-room words for what he has done, and when they run out, he does not look for bigger ones; he calls war ‘curious’ and, we suspect, orders another drink.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
