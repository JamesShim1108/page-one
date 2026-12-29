import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "A worm finds a rose. Eight lines later, people have been arguing about it for two hundred years.",
  minutes: 9,
  learningGoals: [
    "5.B (FIG-1) Explain the function of specific words and phrases in a text, including ambiguous ones.",
    "5.C (FIG-1) Identify and explain the function of a symbol, and the attitude it implies.",
  ],
  bigIdea:
    "Ambiguity is not vagueness. It is two or more clear readings that the same words support.",
  context:
    "Many students are afraid of being wrong about a poem. The real danger is of being right about only half of it.",
  sections: [
    section(
      "open",
      "Eight lines",
      [
        excerpts.sickRose,
        "Take it literally first. A worm, or a caterpillar, has got into a flower. It happens in every garden. But then look at the words that no gardener would use: “bed,” “joy,” “secret love.” The worm does not eat the rose. It loves her, and she dies of it.",
        table(
          "What the words will support",
          ["Reading", "Words that support it"],
          [
            [
              "A flower is being eaten by an insect.",
              "“worm,” “rose,” “flies in the night”",
            ],
            ["A hidden love is doing harm.", "“bed,” “dark secret love,” “destroy”"],
            [
              "Something innocent is being ruined, and does not know it.",
              "“O rose, thou art sick,” “invisible”",
            ],
          ],
        ),
      ],
      "Start with the literal level, and look for the word that does not fit it.",
    ),
    section(
      "test",
      "Not every reading is as good",
      [
        "Ambiguity opens the gate, and there is still a fence. Someone who says that the poem is about a gardener who forgot to water his roses cannot point to a word. A good reading explains a great deal of the poem and does not have to step around any of it.",
        sort(
          "Can it point to words?",
          "Which readings of “Stopping by Woods” does the text support?",
          ["Supported", "Not supported"],
          [
            ["He is tired and wants to rest.", 0, "“Before I sleep” supports this."],
            [
              "He is thinking of a longer sleep than one night’s.",
              0,
              "The repeated line and “the darkest evening” leave room for it.",
            ],
            ["He plans to cut down the trees.", 1, "Nothing in the poem suggests an ax."],
            [
              "He feels the pull between beauty and duty.",
              0,
              "“But I have promises to keep.”",
            ],
            [
              "He is lost in the snow.",
              1,
              "He knows whose woods they are and how far he has to go.",
            ],
          ],
        ),
      ],
      "Ask of any reading, “Which words does it explain, and which does it ignore?”",
    ),
    section(
      "attitude",
      "Whose side is the speaker on?",
      [
        "“Crimson joy.” It is a warm phrase. If Blake had wanted only to condemn the worm, he could have left it out. The speaker sees the danger, and he also sees that something was alive in there.",
        "Now go back to Frost.",
        excerpts.stoppingWoods,
        "“The woods are lovely, dark and deep.” Two of these words might be on a warning sign. He puts them next to “lovely,” as if they belonged to the same list. The adjectives tell us less about the woods than about him.",
        order(
          "From safe to deep",
          "Put these comments on the woods in order, from the most literal to the most interpretive.",
          [
            "The woods are filling up with snow.",
            "He thinks that they are lovely.",
            "He finds them lovely because they are dark and deep.",
            "Something in him would like to go in and not come out for a long while.",
          ],
          "The first is a fact in the poem, and the last is a reading. Each one leans on the one before.",
        ),
      ],
      "Read the adjectives as a portrait of the person who chose them.",
    ),
  ],
  terms: {
    Ambiguity: "The quality of having more than one reasonable meaning.",
    Attitude:
      "The way a speaker feels about a subject, shown by the words that he or she chooses.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Could be interpreted in many ways”",
      body: "This sentence is true of all poetry. It tells the reader that you have stopped thinking just when it was getting interesting.",
      transferQuestion: "What would be a better sentence about the worm?",
      feedback:
        "Name two readings and say what they do to each other. For example: “If the worm is only an insect, nobody is to blame; if it is only a lover, somebody is; Blake lets it be both, and so we cannot decide whether to weed the garden or to weep.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
