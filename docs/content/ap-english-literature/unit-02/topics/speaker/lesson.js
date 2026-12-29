import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary: "Someone is talking. Before you ask what a poem means, ask who that is.",
  minutes: 7,
  learningGoals: [
    "1.A (CHR-1) Identify and describe what specific textual details reveal about a character, that character’s perspective, and that character’s motives.",
  ],
  bigIdea:
    "The voice in a poem is a character. The poet made it up, just as a novelist makes up a narrator.",
  context:
    "Poetry is 36–45 percent of the multiple-choice section, over Units 2, 5, and 8. Read each poem here three times: once to enjoy it, once for the sentences, and once with a pencil.",
  sections: [
    section(
      "who",
      "Who is speaking?",
      [
        "Call the voice in a poem “the speaker.” Do not write “the poet says.” Even when a poem says “I,” that person may be nothing like the one who wrote it.",
        table(
          "Four questions to ask first",
          ["Question", "Why it helps"],
          [
            ["Who is speaking?", "Age, work, and mood color everything that is said"],
            ["To whom?", "People speak differently to a friend, a crowd, and themselves"],
            [
              "Where and when?",
              "A memory sounds different from a moment that is going on now",
            ],
            ["What has just happened?", "Something made this person begin to speak"],
          ],
        ),
        "The answers make up the dramatic situation. In most poems, you can work out at least two of them.",
      ],
      "The speaker is a character and not the poet.",
    ),
    section(
      "a-young-man",
      "Listen to a young man.",
      [
        excerpts.housmanTwenty,
        "At first, this seems to be a poem about advice: do not give your heart away. But look at who is talking. He has just turned 22. One year has gone by since he heard the wise man, and he already speaks as if he had lived a long life.",
        [
          "Is it sad or funny?",
          "It is both. His pain is real: “’tis true, ’tis true” sounds like a sigh. But a man who feels old at 22 also makes us smile. Good readers of poems can hold two feelings at once.",
        ],
        sort(
          "What do we know?",
          "Is each statement told to us, worked out from clues, or not supported?",
          ["Told to us", "Worked out", "Not supported"],
          [
            ["The speaker is now 22 years old.", 0, "He says, “I am two-and-twenty.”"],
            [
              "The speaker fell in love and was hurt.",
              1,
              "He never says so. “’Tis true” lets us guess it.",
            ],
            ["The wise man was the speaker’s father.", 2, "Nothing links them."],
            [
              "The speaker did not listen when he was 21.",
              0,
              "He says, “No use to talk to me.”",
            ],
          ],
        ),
      ],
      "What a speaker does not say is often the center of the poem.",
    ),
    section(
      "perspective",
      "Word choice shows perspective.",
      [
        "Speakers show their views and their biases by the words that they choose and the details that they pick. The wise man talks about love as if it were a purchase: “crowns,” “guineas,” “paid,” “sold.” He thinks like a banker. The young man ends up using no money words at all, only “oh.”",
        "On the exam, a question may ask what a detail “suggests about the speaker.” Answer with a trait or an attitude, and point to the words.",
      ],
      "Ask what kind of person would choose this word.",
    ),
  ],
  terms: {
    Speaker: "The voice in a poem. It is a character and may be nothing like the poet.",
    "Dramatic situation": "Who is speaking, to whom, where, when, and why.",
    Tone: "The attitude of a speaker toward a subject, shown by word choice and details.",
    Diction: "A writer’s or speaker’s choice of words.",
    Irony:
      "A gap between what is said and what is meant, or between what a speaker knows and what we know.",
  },
  connections: [
    {
      type: "Try it",
      title: "One message, three speakers",
      body: "“You came home late.” Imagine it said by a worried father, by a jealous husband, and by a cat.",
      transferQuestion: "What changes, if the words stay the same?",
      feedback:
        "The tone changes, and so does what is left out. The father means “I was afraid.” The husband means “Where were you?” The cat means “Where is my dinner?” The same words mean different things from different speakers, which is why you ask who is talking first.",
    },
  ],
  sourceIds: ["overview", "fiveable-2", "albert-2"],
});
