import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "Franklin asks a room full of angry men to sign a plan that he does not entirely like. His best tool is the word “perhaps.”",
  minutes: 9,
  learningGoals: [
    "3.C (CLE-1) Explain ways claims are qualified through modifiers, counterarguments, and alternative perspectives.",
    "4.C (CLE-1) Qualify a claim using modifiers, counterarguments, or alternative perspectives.",
  ],
  bigIdea:
    "A claim should be exactly as large as its evidence. If it is larger, one exception destroys it. If it is smaller, it says nothing.",
  context:
    "On the essays, the hardest point to earn is for sophistication. One reliable way toward it is a claim that knows its own limits and says why they matter.",
  sections: [
    section(
      "hedge",
      "How much are you claiming?",
      [
        image(
          "how-sure",
          "Two scales. The first runs from no, a few, some, many, and most to all. The second runs from cannot, might, may well, and almost surely to must. One exception breaks the claims at both ends.",
          "Small words decide how much a sentence promises.",
          [
            "Where on the first scale would you put “Teenagers are bad drivers”?",
            "It has no word of number, so a reader will take it to mean “all.” One careful teenager is enough to sink it.",
          ],
        ),
        "A modifier limits a claim. It may be a word (“often”), a phrase (“in small towns”), or a clause (“unless the roads are icy”). It is not a way of hiding. “In small towns, a library is often the only free place to be warm” is a stronger sentence than “Libraries are important,” because you could go out and prove it.",
        sort(
          "Too big, too small, or about right?",
          "The evidence is a study in which most of 200 new nurses slept badly in their first month of night shifts. How well does each claim fit?",
          ["Too big", "Too small", "About right"],
          [
            [
              "Night shifts ruin everybody’s health.",
              0,
              "The study was about sleep, about nurses, and about one month.",
            ],
            [
              "Night shifts may possibly have some effect on some people.",
              1,
              "Nobody could disagree, and nobody would learn anything.",
            ],
            [
              "Most new nurses in the study slept badly in their first month of night shifts.",
              2,
              "It has the same limits as the evidence.",
            ],
            ["Nurses always sleep badly.", 0, "“Always” goes far beyond a single month."],
            [
              "Starting on night shifts often costs new nurses their sleep.",
              2,
              "“Often” and “new” keep it within reach of the evidence.",
            ],
          ],
        ),
      ],
      "Make the claim fit the evidence, like a shoe.",
    ),
    section(
      "accept",
      "Doubt as a tool",
      [
        "It is the last day of a long, hot summer in Philadelphia. The Constitution is finished, and several delegates say that they will not sign it. Franklin is 81 and in pain. He has written a speech, and a friend reads it aloud.",
        excerpts.franklinConvention,
        "Look at how small his first claim is. He does not say that the Constitution is good. He says that there are parts he does not approve “at present,” and that he is “not sure” that he never will. Every angry man in the room can agree with this much. Then he turns doubt itself into an argument: if I have been wrong so often, perhaps I am wrong now, and perhaps you are, too.",
        order(
          "Follow his reasoning",
          "Put the steps of Franklin’s argument in order.",
          [
            "I dislike parts of this Constitution.",
            "But I have often been sure of something and turned out to be wrong.",
            "So I trust my own judgment less, and that of others more.",
            "Therefore I will accept the plan, faults and all, because we need a government.",
          ],
          "The doubt does not weaken the conclusion. It is what leads to it.",
        ),
      ],
      "Admitting that you may be wrong can be the strongest move in the room.",
    ),
  ],
  terms: {
    Qualify: "To limit a claim, so that it says exactly as much as the evidence allows.",
    Modifier: "A word, phrase, or clause that adds to or limits the meaning of another.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“To some extent” is not a position",
      body: "Many students try to qualify a claim by saying that both sides have a point. Readers see this thousands of times.",
      transferQuestion:
        "How could you turn “Competition is good in some ways and bad in others” into a real thesis?",
      feedback:
        "Say when, for whom, or up to what point. For example: “Competition sharpens people who already know what they are doing, and it teaches beginners only how to hide their mistakes.” Now both halves are claims, and you know what evidence you need.",
    },
  ],
  sourceIds: ["fiveable-7"],
});
