import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.1", {
  summary:
    "Frost’s poem hands a rhyme from each stanza to the next. In the last one, there is nobody left to hand it to.",
  minutes: 9,
  learningGoals: [
    "3.C (STR-1) Explain the function of structure in a text, including punctuation and breaks in a pattern.",
  ],
  bigIdea:
    "A pattern teaches you what to expect. Look hardest at the place where it changes.",
  context:
    "Unit 5 looked at whole shapes. Now look at the small joints: where a line ends, where a sentence ends, and where the two disagree.",
  sections: [
    section(
      "pattern",
      "A chain, and then a knot",
      [
        excerpts.stoppingWoods,
        "Listen to the last words: know, though, here, snow. Three of them rhyme, and “here” is left out. But in the next stanza, we get queer, near, lake, year. “Here” has been taken up, and now “lake” is left over. The poem goes on handing one sound forward, like a person walking.",
        order(
          "Follow the sounds",
          "Put the sounds in the order in which they take over the poem.",
          [
            "know, though, snow",
            "here, queer, near, year",
            "lake, shake, mistake, flake",
            "sweep, deep, keep, sleep",
          ],
          "Each group begins with a leftover from the stanza before. After “sleep,” nothing is left over.",
        ),
        "In the last stanza, all four lines rhyme, and the last two are the same line. The chain has been tied off. He says that he has miles to go, and the sound of the poem has already stopped.",
      ],
      "Find the pattern, and then find the first line that does not obey it.",
    ),
    section(
      "run",
      "When the sentence is longer than the line",
      [
        "“The only other sound’s the sweep / Of easy wind and downy flake.” There is no mark after “sweep,” and so your voice slides around the corner. This is called enjambment. It can feel like wind, like hurry, or like a step that is not there.",
        sort(
          "Stop or go?",
          "Does the end of each line make you pause, or does it push you on?",
          ["Pause", "Push on"],
          [
            [
              "“Whose woods these are I think I know.”",
              0,
              "There is a period. He has thought it, and it is done.",
            ],
            [
              "“He will not see me stopping here”",
              1,
              "The sentence goes on: “To watch his woods.”",
            ],
            [
              "“And sinks into my throat her tiger’s tooth,”",
              0,
              "The comma gives you a moment to feel it.",
            ],
            [
              "“I stand within her walls with not a shred”",
              1,
              "A shred of what? You have to go on to find out.",
            ],
          ],
        ),
      ],
      "At the end of each line, ask whether the sentence is finished.",
    ),
    section(
      "mark",
      "A long way to the main point",
      [
        excerpts.mckayAmerica,
        "The first word is “Although.” It is a promise that something else is coming, and for three lines it does not come. We get bitter bread, a tiger’s tooth, and stolen breath. Then, at last: “I love this cultured hell that tests my youth!” If the sentence had begun with love, the hurt would have been a footnote. This way, we have to go through it.",
      ],
      "Ask what the sentence makes you wait for.",
    ),
  ],
  terms: {
    Enjambment:
      "The running on of a sentence from one line of a poem to the next without a pause.",
    "Rhyme scheme": "The pattern of rhymes in a poem.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "No labels needed",
      body: "The exam does not ask you to write “AABA.” It does ask what the form of a poem does.",
      transferQuestion:
        "How would you describe Frost’s rhymes to someone who had never studied poetry?",
      feedback:
        "For example: “Every stanza ends with something still to be answered, except the last one, and so when he says that he has miles to go, the poem has already lain down.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
