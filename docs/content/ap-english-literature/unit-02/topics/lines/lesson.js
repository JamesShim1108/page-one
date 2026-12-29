import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "A poem has two rulers, the sentence and the line. The interesting things happen where they disagree.",
  minutes: 8,
  learningGoals: ["3.C (STR-1) Explain the function of structure in a text."],
  bigIdea:
    "Where a line stops, you stop, if only for an instant. A poet can use that instant.",
  context:
    "Fiveable students miss this topic more than any other in the unit, about 31 percent of the time. The mistake is usually to name the form and say nothing about its effect.",
  sections: [
    section(
      "sentences",
      "Read sentences, not lines.",
      [
        "On a first reading, ignore the ends of the lines. Read to the period. Many poems that seem hard are ordinary sentences that have been cut into pieces.",
        "Then look at the cuts. If a line ends where the grammar pauses, it is end-stopped. It feels finished. If the sentence runs on into the next line, this is enjambment. It pulls you forward, or it makes you wait for a word.",
        table(
          "Two kinds of line endings",
          ["Kind", "Example", "Effect"],
          [
            [
              "End-stopped",
              "“When I was one-and-twenty / I heard a wise man say,”",
              "The pause at “say” sets up the advice",
            ],
            [
              "Enjambed",
              "“long I stood / And looked down one as far as I could”",
              "The line keeps going, as his eyes do",
            ],
          ],
        ),
        [
          "The last word gets extra weight",
          "So does the first word of the next line. When you see a break in an odd place, look at the two words on either side of it.",
        ],
      ],
      "Find the sentence first, and then ask why it was cut there.",
    ),
    section(
      "sonnet",
      "Watch a form at work.",
      [
        "A stanza is a group of lines, as a paragraph is a group of sentences. A sonnet has 14 lines. Shakespeare’s kind has three groups of four lines, called quatrains, and a pair at the end, called a couplet.",
        excerpts.sonnet73,
        order(
          "What is he compared to?",
          "Put the pictures in the order in which the speaker uses them.",
          [
            "A time of year: late autumn, with a few yellow leaves",
            "A time of day: twilight, with the sun just gone",
            "A few minutes: embers on a bed of ashes",
            "No picture: he turns and speaks to the person whom he loves",
          ],
          "Each quatrain gets its own picture. Each picture covers a shorter time than the last: a season, an evening, and the end of a fire.",
        ),
        "So the structure does something. As the pictures shrink from months to minutes, we feel time running out. A list in another order would say the same thing and make us feel less.",
      ],
      "Ask what each part does, and why it comes where it does.",
    ),
    section(
      "function",
      "Name it, and then explain it.",
      [
        sort(
          "Label, or explanation?",
          "Which comments explain what a structure does?",
          ["Only a label", "Explains the function"],
          [
            [
              "The poem is a sonnet with three quatrains and a couplet.",
              0,
              "It is true, but what does the form do?",
            ],
            [
              "The couplet leaves the pictures behind, so the last two lines sound like plain speech.",
              1,
              "It says what the change makes us hear.",
            ],
            ["The poet uses enjambment in line 3.", 0, "It names a device and stops."],
            [
              "The one-line stanza at the end leaves the speaker as alone on the page as she is in the house.",
              1,
              "It links the form to the meaning.",
            ],
          ],
        ),
      ],
      "If you could say it about any poem, you have not said it about this one.",
    ),
  ],
  terms: {
    Stanza: "A group of lines in a poem, set apart by space.",
    "Line break": "The place where a line of a poem ends.",
    Enjambment: "The running on of a sentence from one line to the next with no pause.",
    "End-stopped line": "A line that ends where there is a pause in the grammar.",
    Quatrain: "A group of four lines.",
    Couplet: "A pair of lines, usually with the same rhyme.",
    Sonnet: "A poem of 14 lines with a set pattern of rhymes.",
  },
  connections: [
    {
      type: "Try it",
      title: "Cut a sentence twice",
      body: "Take the sentence “She opened the letter and laughed.” Break it once after “letter” and once after “and.”",
      transferQuestion: "How does each break change what you expect?",
      feedback:
        "“She opened the letter / and laughed” gives us a moment to worry about the letter. “She opened the letter and / laughed” makes us wait for the verb, so the laugh comes as a surprise. The words are the same.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
