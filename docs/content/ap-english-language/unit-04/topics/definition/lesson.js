import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How deciding what a word means can win an argument, and how a picture can help.",
  minutes: 10,
  learningGoals: [
    "5.C (REO-1) Recognize and explain the use of methods of development to accomplish a purpose.",
    "6.C (REO-1) Use appropriate methods of development to advance an argument.",
  ],
  bigIdea:
    "Many arguments are really about a word. Whoever defines the word has already gone halfway to the answer.",
  context:
    "Is a hot dog a sandwich? Is chess a sport? Is this tax fair? People who seem to disagree about facts are often using one word in two ways.",
  sections: [
    section(
      "redefine",
      "A definition can move the ground.",
      [
        "Everybody knows what “cost” means. It is the number on the price tag. Thoreau did not accept that.",
        excerpts.thoreauCost,
        "He measures the price of a house in years and not in dollars. Nothing in his arithmetic is unusual. But once we accept that cost means “life,” an ordinary house begins to look terribly expensive. The definition did the work, and the numbers only finished it.",
        table(
          "Three ways to define",
          ["Way", "Example"],
          [
            [
              "Say what kind of thing it is and what sets it apart",
              "A weed is a plant that is growing where nobody wants it.",
            ],
            ["Say what it is not", "Courage is not the absence of fear."],
            [
              "Give examples at the edge",
              "A person who returns a lost wallet is honest. What about one who returns it for the reward?",
            ],
          ],
        ),
      ],
      "Watch for the sentence that tells you what a common word “really” means.",
    ),
    section(
      "describe",
      "A description can carry an idea.",
      [
        "A description gives the features of a thing, often so that the reader can see or hear it. In an argument, it is never only decoration. Ask why the writer chose these features.",
        excerpts.thoreauLake,
        "Thoreau could have given the depth of the pond. He does that elsewhere in the chapter. Here he makes the lake an eye, and he keeps the comparison going: the trees are eyelashes, and the cliffs are brows.",
        image(
          "earths-eye",
          "A round lake drawn as an eye that looks up. Slender trees along the shore stand like eyelashes, and a wooded hill curves above it like an eyebrow. A small person at the edge looks down into the water.",
          "“Earth’s eye,” drawn from Thoreau’s words. Original drawing by Page One.",
          [
            "In the sentence, who is looking at whom?",
            "Both are looking. The person looks into the eye and “measures the depth of his own nature.” That is the idea that the picture carries.",
          ],
        ),
      ],
      "Ask what the description makes you believe, and not only what it makes you see.",
    ),
    section(
      "use-it",
      "Define only what you need.",
      [
        "On the exam, do not begin with a dictionary. Everyone knows the dictionary meaning, and it moves nothing. Define a word when your argument depends on using it in a special way.",
        sort(
          "Worth defining?",
          "Would a definition of the word in quotation marks help the argument?",
          ["Define it", "Leave it"],
          [
            [
              "An essay that asks whether graffiti is “art”",
              0,
              "The whole question depends on the word.",
            ],
            [
              "A letter that asks for a new “bench” in a park",
              1,
              "Everybody knows what a bench is.",
            ],
            [
              "A speech that claims a wealthy town can still be “poor”",
              0,
              "The word is used in an unusual way.",
            ],
            [
              "An essay on whether a “fair” wage is the same everywhere",
              0,
              "People mean different things by it.",
            ],
            ["A report on how many “swimmers” use a pool", 1, "The meaning is plain."],
          ],
        ),
        order(
          "Build an argument on a definition",
          "The claim is that a town with money can still be poor. Put the sentences in order.",
          [
            "People usually call a town poor when its people have little money.",
            "But a person is not poor who has little money and many friends.",
            "Let us call a town poor, then, when its people have nobody to ask for help.",
            "By that measure, our street of large houses and locked gates is one of the poorest in the state.",
          ],
          "Usual meaning, a problem with it, a new meaning, and then what the new meaning shows.",
        ),
      ],
      "Usual meaning → problem → your meaning → what follows from it.",
    ),
  ],
  terms: {
    "Definition as a method":
      "Developing an argument by explaining what a word or an idea means.",
    "Description as a method":
      "Developing an argument by giving the features of a thing, often through the senses.",
    "Extended metaphor": "One comparison that is carried on through several details.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Argue with the word",
      body: "The third essay often gives you a short claim by a writer and asks for your position. Many of these claims depend on one word, such as “success,” “progress,” or “cost.” Say what you think the word should mean, and you will have a position that is your own.",
      transferQuestion:
        "Someone claims, “Technology has made us more connected.” Which word would you define, and how?",
      feedback:
        "“Connected.” If it means able to send a message, the claim is true. If it means known by someone who would notice your absence, it may be false. Your essay can stand on the difference.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
