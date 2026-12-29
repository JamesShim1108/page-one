import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Repeated words, matching sounds, and small words like “it” can carry a poem on their backs.",
  minutes: 7,
  learningGoals: [
    "5.B (FIG-1) Explain the function of specific words and phrases in a text.",
  ],
  bigIdea:
    "A poem has few words, so each one has to do more than one job. Ask what else it is doing.",
  context:
    "This is the second most-missed topic in the unit. The poem here speaks in a “we,” and it matters who that is.",
  sections: [
    section(
      "mask",
      "Read “We Wear the Mask.”",
      [
        excerpts.dunbarMask,
        "Paul Laurence Dunbar wrote this in the 1890s, when Black Americans faced violence for saying what they felt. The poem never names a group. It says only “we,” and it lets the reader ask who “we” are and who is being fooled.",
      ],
      "Notice who is in the “we.”",
    ),
    section(
      "repetition",
      "When a word comes back.",
      [
        "Repetition gives a word weight. It also lets the word change. Look at the title line. It comes at the beginning, at the end of stanza 2, and at the end of stanza 3. The first time, it is a fact. The last time, it has an exclamation point, after “tortured souls” and “the clay is vile.” The words are the same, and they have become a cry, or a promise to go on.",
        "Alliteration is the repeating of a first sound in words that are close together: “mouth with myriad.” It ties the words to one another and makes you slow down to say them.",
        table(
          "What repeating can do",
          ["Pattern", "Possible effect"],
          [
            [
              "A line returns unchanged",
              "We notice how much we have learned since we heard it last",
            ],
            ["A line returns with a change", "The change is the point"],
            [
              "One word is said twice in a row",
              "Strong feeling, or an effort to believe it",
            ],
            [
              "First sounds match",
              "The words are joined, and the voice slows or hurries",
            ],
          ],
        ),
        [
          "Effects are not automatic",
          "Do not write that “m” sounds are sad. Say what these sounds do here, with these words.",
        ],
      ],
      "Same words, new place, new meaning.",
    ),
    section(
      "reference",
      "What does “it” stand for?",
      [
        "A word such as “it,” “this,” or “they” points back to something. The thing that it points to is the antecedent. In long poetic sentences, the antecedent may be far away. Sometimes there are two possible ones, and then the poem has two meanings.",
        sort(
          "Find the antecedent",
          "Use the poem. What does each word point to?",
          ["The mask", "The world", "Those who suffer"],
          [
            ["“It” in “It hides our cheeks” (line 2)", 0, "The mask does the hiding."],
            [
              "“Them” in “let them only see us” (line 8)",
              1,
              "The world is treated as a group of people who look on.",
            ],
            [
              "“Our” in “our cries” (line 10)",
              2,
              "The cries come from those who wear the mask.",
            ],
            [
              "“That” in “that grins and lies” (line 1)",
              0,
              "The mask is what grins and lies.",
            ],
          ],
        ),
      ],
      "Draw an arrow from every “it” to its noun.",
    ),
  ],
  terms: {
    Repetition: "The use of a word, phrase, or line more than once for effect.",
    Alliteration:
      "The repeating of the same first sound in words that are close together.",
    Antecedent: "The word or idea that a later word, such as a pronoun, points back to.",
    Refrain: "A line or group of lines that returns in a poem.",
    Connotation:
      "The feelings and ideas that a word brings with it, beyond its dictionary meaning.",
  },
  connections: [
    {
      type: "Today",
      title: "“I’m fine”",
      body: "People at work are often told to smile at customers, whatever they feel. A sociologist gave this a name in the 1980s: emotional labor.",
      transferQuestion:
        "How is the mask in the poem like this, and how is it more than this?",
      feedback:
        "In both, a person shows a feeling that he does not have because someone else expects it. But the poem calls the mask a “debt” that is paid “with torn and bleeding hearts.” For Dunbar’s “we,” taking it off could be dangerous, and the shift never ends.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
