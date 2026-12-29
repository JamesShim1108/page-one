import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "“Thrifty” or “stingy”? “Plan” or “scheme”? The facts stay the same, and the reader’s feelings do not.",
  minutes: 8,
  learningGoals: [
    "7.A (STL-1) Explain how word choice, comparisons, and syntax contribute to the specific tone or style of a text.",
    "8.A (STL-1) Strategically use words, comparisons, and syntax to convey a specific tone or style in an argument.",
  ],
  bigIdea:
    "Words have a dictionary meaning and a feeling. A careful writer controls both, and a careful reader notices both.",
  context:
    "On the exam, “diction” by itself says nothing. Every writer uses words. Name the kind of words, and say what they do.",
  sections: [
    section(
      "connotation",
      "Meaning and feeling",
      [
        table(
          "Same fact, three feelings",
          ["Warm", "Neutral", "Cold"],
          [
            ["thrifty", "careful with money", "stingy"],
            ["curious", "asks many questions", "nosy"],
            ["determined", "does not give up", "stubborn"],
            ["youthful", "young", "childish"],
          ],
        ),
        "The dictionary meaning is called denotation. The feeling is called connotation. When a writer picks a word from the left or the right column, ask why the middle one was not good enough.",
      ],
      "If the neutral word would have done, the other one is a choice.",
    ),
    section(
      "describe",
      "Adjectives have opinions",
      [
        excerpts.muirOuzel,
        "A field guide would say “small gray bird.” Muir says “joyous and lovable little fellow,” and we know that he is in love before we know what color the bird is. The verbs join in: it flits, dives, and whirls in water that would drown another bird.",
        sort(
          "Fact or view?",
          "Decide whether each word mostly gives a fact or mostly shows how Muir feels.",
          ["Mostly a fact", "Mostly a view"],
          [
            ["“bluish gray”", 0, "You could check it with a paint chart."],
            ["“lovable”", 1, "No instrument measures this."],
            ["“about the size of a robin”", 0, "It is a measurement in everyday terms."],
            ["“joyous”", 1, "We cannot ask the bird. This is how it seems to him."],
            ["“little fellow”", 1, "“Bird” would have been neutral."],
          ],
        ),
      ],
      "Describing words tell you about the describer too.",
    ),
    section(
      "exact",
      "Precise beats strong",
      [
        "Weak writers reach for a bigger word: bad, terrible, horrific. Strong writers reach for a smaller, truer one. “The storm was horrific” asks us to take the writer’s word for it. “The storm tore the roofs from eleven houses” lets us see it.",
        order(
          "From vague to exact",
          "Put the sentences in order, from the vaguest to the most exact.",
          [
            "The team did well.",
            "The team won most of its games.",
            "The team won nineteen of its twenty-two games.",
            "The team won nineteen of its twenty-two games with nine players and one pair of goalkeeper’s gloves.",
          ],
          "Each step gives the reader something more to see or to check.",
        ),
        [
          "Is it fair?",
          "A loaded word can cost you a reader’s trust. If you call a plan a “scheme,” you had better show the trick.",
        ],
      ],
      "Choose the word that shows, and check that it is fair.",
    ),
  ],
  terms: {
    Connotation: "The feeling or association that a word carries.",
    Denotation: "The dictionary meaning of a word.",
    Diction: "A writer’s choice of words.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Better than “diction”",
      body: "A student writes, “Muir uses diction to create a positive tone.” This is true of thousands of texts.",
      transferQuestion: "How would you make the sentence specific to this passage?",
      feedback:
        "Name the kind of words, and the effect. For example: “By dressing the ouzel in a ‘plain waterproof suit’ and calling it a ‘little fellow,’ Muir turns a bird into a neighbor, so that readers will care what becomes of its streams.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
