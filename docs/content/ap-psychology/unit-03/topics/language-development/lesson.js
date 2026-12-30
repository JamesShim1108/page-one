import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary: "The components of language, and the stages of language development.",
  minutes: 9,
  learningGoals: [
    "3.5.A Explain how key components of language and communication apply to behavior and mental processes.",
    "3.5.B Explain how language develops in humans.",
  ],
  bigIdea:
    "Language uses a small set of sounds and rules to express an endless number of ideas.",
  context:
    "Language is one of the clearest cases of nature and nurture at work together. Nearly every child learns a language, spoken or signed, and it is the one that people around the child use.",
  sections: [
    section(
      "building-blocks",
      "The building blocks, from sounds to sentences.",
      [
        "Language is a shared system of symbols. The symbols are arbitrary: nothing about the sound of “dog” is like a dog, and other languages use other words. The system has rules, and it is generative, because a speaker can make sentences that no one has ever said.",
        table(
          "Parts of language",
          ["Part", "What it is", "Example"],
          [
            ["Phoneme", "The smallest unit of sound", "“Bat” has three: b, a, t"],
            [
              "Morpheme",
              "The smallest unit of meaning",
              "“Cats” has two: cat, and -s for more than one",
            ],
            ["Semantics", "Meaning", "Knowing that “bank” can mean two things"],
            [
              "Syntax",
              "Rules for the order of words",
              "“The dog bit Al,” and not “Bit Al dog the”",
            ],
            [
              "Grammar",
              "The whole system of rules",
              "Syntax, plus rules for forming words",
            ],
          ],
        ),
        sort(
          "How many morphemes?",
          "Count the units of meaning in each word.",
          ["One", "Two", "Three"],
          [
            ["table", 0, "It has two syllables but only one unit of meaning."],
            ["walked", 1, "walk, and -ed for the past."],
            ["unhappy", 1, "un- for not, and happy."],
            ["teachers", 2, "teach, -er for a person, and -s for more than one."],
            ["giraffe", 0, "None of its parts has a meaning of its own."],
          ],
        ),
        [
          "Do not count letters or syllables",
          "A phoneme is a sound. “Ship” has four letters but three phonemes, because “sh” is one sound.",
        ],
      ],
      "Phonemes are sounds. Morphemes carry meaning. Syntax gives the order.",
    ),
    section(
      "stages",
      "From cooing to sentences.",
      [
        "Children in every culture point and gesture before they talk. Speech then develops in a similar order around the world.",
        order(
          "The order of early speech",
          "Put the stages in order.",
          [
            "Cooing: soft vowel sounds, such as “ooo”",
            "Babbling: repeated syllables, such as “ba-ba-ba”",
            "One word that stands for a whole idea, such as “Milk!”",
            "Telegraphic speech: two or three key words, such as “want milk”",
          ],
          "In telegraphic speech, children leave out small words, but the order of the words already follows the rules.",
        ),
        "Young children often say “goed” or “mouses.” This is overgeneralization, using a rule where it does not apply. It is a good sign. The child has not heard adults say “goed,” so the child must have worked out the rule.",
      ],
      "Cooing, babbling, one word, telegraphic speech. Errors such as “goed” show that a rule has been learned.",
    ),
  ],
  terms: {
    Phoneme: "The smallest unit of sound in a language.",
    Morpheme: "The smallest unit of meaning in a language.",
    Semantics: "The meaning of words and sentences.",
    Syntax: "The rules for the order of words.",
    Grammar: "The system of rules in a language.",
    Generative: "Able to produce an unlimited number of new sentences.",
    Cooing: "The soft vowel sounds that babies make first.",
    Babbling: "Repeated syllables that babies make before their first words.",
    "Telegraphic speech": "Early speech that uses only the most important words.",
    Overgeneralization: "Using a language rule where it does not apply.",
  },
  connections: [
    {
      type: "Compare",
      title: "Nature and nurture in language",
      body: "The stages come in a similar order in every culture, which points to nature. The language that a child learns depends on what the child hears, which is nurture.",
      transferQuestion:
        "Which part of language development would change if a baby born in Korea grew up in Brazil?",
      feedback:
        "The language itself. The child would speak Portuguese, but would still coo, babble, use single words, and then use short phrases.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
