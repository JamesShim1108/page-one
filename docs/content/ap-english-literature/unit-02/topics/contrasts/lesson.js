import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary: "Find the place where the poem turns. The meaning is usually waiting there.",
  minutes: 8,
  learningGoals: ["3.D (STR-1) Explain the function of contrasts within a text."],
  bigIdea:
    "Poems think by setting one thing against another. A contrast may be a sudden turn, or it may be two things side by side.",
  context:
    "This topic uses one of the best-known poems in English, and one of the most misread.",
  sections: [
    section(
      "signals",
      "Signs that a poem is turning.",
      [
        "A shift is a change in the direction of a poem. It may be a change of tone, of time, or of the thing that the speaker is looking at. A juxtaposition puts two unlike things next to each other, with no change of direction.",
        table(
          "What to look for",
          ["Signal", "Example"],
          [
            ["A word", "“But,” “yet,” “and yet,” “now,” “still”"],
            [
              "Punctuation",
              "A dash, a question mark, or a new sentence in the middle of a line",
            ],
            ["A new part", "A stanza break, or the couplet at the end of a sonnet"],
            ["Time", "A change from past to present, or to the future"],
            ["Sound", "A line that is suddenly shorter or longer"],
          ],
        ),
      ],
      "Circle “but,” “yet,” and “now” on every poem that you read.",
    ),
    section(
      "road",
      "Read it as if you never had.",
      [
        excerpts.frostRoad,
        "Many people remember this poem as praise for being different: take the road that nobody takes. Now check it. Were the roads different? The speaker says that one was “just as fair,” that people had worn them “really about the same,” and that both “equally lay” in fresh leaves.",
        "Then comes the shift. “I shall be telling this with a sigh.” The last stanza jumps far into the future. There, he says, he will claim that he took “the one less traveled by.” What he will say does not match what he saw.",
        [
          "What does the contrast do?",
          "It shows someone making a story out of a choice. We want our lives to make sense, so we may say that a small choice “made all the difference.” The poem lets us understand the wish and notice the change in the facts.",
        ],
      ],
      "Compare what the speaker saw with what he will say.",
    ),
    section(
      "kinds",
      "What is being contrasted?",
      [
        "Contrasts may be of focus, tone, point of view, time, place, or image. Say what is on each side, and then what we learn from having both.",
        sort(
          "Kinds of contrast",
          "Choose the main kind in each example.",
          ["Time", "Tone", "Image"],
          [
            [
              "A poem describes a noisy schoolyard. Then it says, “That was before the war.”",
              0,
              "It moves from then to now.",
            ],
            [
              "A speaker jokes for ten lines about his bad cooking. Then he says, “She used to laugh at that.”",
              1,
              "A joke turns into grief.",
            ],
            ["A white bird stands on a black rock.", 2, "Two pictures are side by side."],
            [
              "A woman remembers being carried by her father and then says that she carries him.",
              0,
              "It sets the past against the present.",
            ],
          ],
        ),
        [
          "Use both halves",
          "“There is a contrast between light and dark” is half an idea. Finish it: “so the hope at the end seems small and hard to keep.”",
        ],
      ],
      "From what, to what, and so what?",
    ),
  ],
  terms: {
    Shift: "A change of direction in a text, such as a change of tone, time, or focus.",
    Juxtaposition: "The placing of two unlike things side by side.",
    Contrast:
      "A difference between two parts or things that a writer wants us to notice.",
    Ambiguity: "The quality of having more than one possible meaning.",
  },
  connections: [
    {
      type: "Background",
      title: "A joke that got away",
      body: "Frost often walked in the English countryside with his friend Edward Thomas, a writer. Thomas would choose a path and then regret that they had not taken the other. Frost said that the poem was partly a joke about him. Many readers have taken it as serious advice.",
      transferQuestion: "Does knowing this settle what the poem means?",
      feedback:
        "No. It supports a reading in which the speaker is gently teased, and the words of the poem have to bear it out. They do: the two roads are “about the same.” But a poem can be more than its first purpose, and the sigh can also be heard as real.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
