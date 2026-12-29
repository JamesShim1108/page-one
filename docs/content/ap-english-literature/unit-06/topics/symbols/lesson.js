import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "In Chapter 1, it is a green light. By the middle of the book, it is the whole world. Then it is a green light again.",
  minutes: 9,
  learningGoals: ["5.C (FIG-1) Identify and explain the function of a symbol."],
  bigIdea:
    "A symbol is a real thing that has been given more meaning than it can hold. Watch it fill, and watch what happens when it empties.",
  context:
    "The question is never “What does the green light stand for?” It is “What does the light do in this scene, and has it changed?”",
  sections: [
    section(
      "becomes",
      "How a thing becomes a symbol",
      [
        excerpts.gatsbyLight,
        "What do we have? A man on a lawn, his arms stretched out, trembling. We look to see what could cause this, and there is nothing there but “a single green light, minute and far away.” The feeling is enormous, and the light is tiny. Our minds begin to fill the gap. That is how a symbol starts.",
        sort(
          "Is it a symbol yet?",
          "Decide whether the story has begun to give each object a second meaning.",
          ["Just an object, so far", "Becoming a symbol"],
          [
            [
              "He put his keys on the table and opened the window.",
              0,
              "Nothing asks us to look twice.",
            ],
            [
              "She has moved house six times and has never unpacked the blue box.",
              1,
              "She keeps carrying it, and she will not open it.",
            ],
            ["The bus was green, and it was late.", 0, "The color does no work here."],
            [
              "Every night, the old man sets two places at the table and eats alone.",
              1,
              "The second plate is for someone.",
            ],
          ],
        ),
      ],
      "Look for a feeling that is too big for the thing.",
    ),
    section(
      "change",
      "The same light, later",
      [
        excerpts.gatsbyLightLater,
        "Daisy is standing beside him with her arm through his. He has what he wanted. And Nick notices that the light has gone back to being a light: “His count of enchanted objects had diminished by one.” It is a sad little sentence, for the happiest hour of Gatsby’s life.",
        "The light could only mean what it meant from across the water. It stood for something out of reach. She is in reach now, and it has nothing left to stand for.",
        order(
          "The life of a symbol",
          "Put the stages in order.",
          [
            "A light burns at the end of a dock.",
            "A man across the bay learns whose dock it is.",
            "He stretches out his arms to it in the dark.",
            "She stands beside him, holding his arm.",
            "It is a green light on a dock.",
          ],
          "It fills, and then it empties. The light has not changed.",
        ),
      ],
      "Compare two appearances. What is different, the thing or the person looking at it?",
    ),
    section(
      "known",
      "Borrowed meanings and new ones",
      [
        excerpts.macbethDagger,
        "A dagger brings its meaning with it. Nobody in the theater needs to be told what it is for. A green light brings very little, so the novel has to teach us. Most symbols are somewhere between the two.",
        "But even here, look at what the scene does. The first dagger is in his mind. He cannot touch it. So he draws his own: “in form as palpable / As this which now I draw.” Now there are two, and one of them can cut.",
        [
          "Do not use a code book",
          "Winter may mean death. In this story, it may be the only season in which the boy is happy. Begin with the common meaning, and then check it against the page.",
        ],
      ],
      "Start from what the thing usually means, and end with what it means here.",
    ),
  ],
  terms: {
    Symbol:
      "An object, place, or person that comes to stand for an idea as well as being itself.",
    Association:
      "A meaning that readers connect with something before they read the text.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Not “symbolizes,” but “does”",
      body: "“The green light symbolizes hope” is a sentence that thousands of people have written.",
      transferQuestion: "How can you get past it?",
      feedback:
        "Trade the word “symbolizes” for a verb. For example: “The light keeps Gatsby’s hope at the right distance; it is near enough to see every night and too far away to disappoint him.”",
    },
  ],
  sourceIds: ["fiveable-6"],
});
