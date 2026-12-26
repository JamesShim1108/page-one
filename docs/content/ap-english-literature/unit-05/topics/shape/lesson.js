import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "One poem keeps fourteen lines in step. The other lets each line run as far as it needs. Both have a reason.",
  minutes: 10,
  learningGoals: ["3.C (STR-1) Explain the function of structure in a text."],
  bigIdea:
    "A closed form makes a promise that the poem can keep or break. An open form has to earn each line break.",
  context:
    "You will not be asked to name a rhyme scheme on the exam. You will be asked what a stanza, a break, or a last line does.",
  sections: [
    section(
      "closed",
      "Fourteen lines for a king",
      [
        excerpts.ozymandias,
        "This is a sonnet: fourteen lines, about ten syllables in each, with rhymes. Readers of sonnets wait for a turn, a place where the poem changes direction. For eleven lines, we hear about a statue, and the statue gives an order. Then comes the turn, in three words: “Nothing beside remains.”",
        "Shelley does not comment. He puts the boast and the sand next to each other and leaves the room.",
        order(
          "Whose voice is it?",
          "The king’s words have come a long way. Put the speakers in order, from the first who had the words to the last.",
          [
            "Ozymandias, who gave the order",
            "The sculptor, who carved it",
            "The traveler, who read it",
            "The speaker of the poem, who heard the traveler",
            "You",
          ],
          "Each voice carries the boast a little farther from the king, and he has no say in what they do with it.",
        ),
      ],
      "In a sonnet, find the turn, and ask what is different after it.",
    ),
    section(
      "open",
      "Lines that throw themselves out",
      [
        excerpts.spider,
        image(
          "spider-soul",
          "On the left, a dot on a cliff throws out three threads. On the right, a dot in empty space throws out threads in every direction, and none of them has reached the small circles around it.",
          "The two halves of the poem. The spider has a cliff to stand on. The soul has only space.",
          [
            "What do the threads on the right have that the ones on the left do not?",
            "Something to reach for. The “spheres” are there, and no thread has caught one yet.",
          ],
        ),
        "There is no set pattern here, so ask why the lines are as they are. The fourth line says “filament” three times, because the spider keeps throwing. The lines about the soul are the longest, because it has farther to reach. The two stanzas have five lines each: the poem has a shape, and Whitman made it for this poem.",
      ],
      "In an open form, ask why the line ends here and not there.",
    ),
    section(
      "combine",
      "When a pattern breaks",
      [
        "A pattern teaches your ear to expect something. When it changes, you notice. If every line in a poem is long and one is short, the short one is where the poet is pointing.",
        sort(
          "What does the shape do?",
          "Match each choice with its most likely effect.",
          ["Slows us down or stops us", "Hurries us on"],
          [
            [
              "A line of only one word, alone in a stanza",
              0,
              "The white space around it holds us there.",
            ],
            [
              "A sentence that runs over the ends of four lines",
              1,
              "There is nowhere to rest.",
            ],
            [
              "A period in the middle of a line",
              0,
              "We have to stop where we did not expect to.",
            ],
            ["A list with no commas", 1, "One thing falls over the next."],
          ],
        ),
      ],
      "Describe the pattern, find the break, and say what is there.",
    ),
  ],
  terms: {
    "Closed form":
      "A poem that follows a set pattern of lines, stanzas, meter, or rhyme.",
    "Open form":
      "A poem that does not follow a set pattern but may still have a structure of its own.",
    Sonnet: "A poem of fourteen lines, often with a turn in thought.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Form as evidence",
      body: "“The poem is a sonnet” is worth nothing until you say what the poem does with its fourteen lines.",
      transferQuestion: "What could you say about the form of “Ozymandias”?",
      feedback:
        "For example: “Shelley gives the king two lines of speech and the desert three lines of silence, so that even inside the poem Ozymandias takes up less room than the sand.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
