import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "How to make sources serve your argument, and what to do when one of them proves you wrong.",
  minutes: 10,
  learningGoals: [
    "4.A (CLE-1) Select and combine relevant material from several sources as part of your own argument.",
    "3.B and 4.B (CLE-1) Recognize when new evidence calls for a new thesis or a new line of reasoning, and revise.",
  ],
  bigIdea:
    "Synthesis is not a tour of the sources. It is an argument of your own, with witnesses.",
  context:
    "In the synthesis essay, you must use at least three sources. The points go to writers who do something with them.",
  sections: [
    section(
      "combine",
      "Do not line them up",
      [
        "Suppose that Source A says that a new highway cut travel time by ten minutes, and Source B says that twelve shops on the old road have closed. Compare two ways of using them.",
        table(
          "A list and a synthesis",
          ["Kind", "Sentence"],
          [
            [
              "List",
              "Source A says that travel is faster. Source B says that shops have closed.",
            ],
            [
              "Synthesis",
              "The ten minutes that drivers saved were ten minutes that they no longer spent in town.",
            ],
          ],
        ),
        "The second sentence could not have been written by anyone who had read only one source. That is the test.",
        sort(
          "Who is in charge?",
          "Decide whether the writer or the source leads each sentence.",
          ["The writer leads", "The source leads"],
          [
            [
              "Source C says that rents have doubled. Source D says that wages have not.",
              1,
              "Two reports stand side by side with no idea to join them.",
            ],
            [
              "A city can grow richer while the people in it grow poorer: rents have doubled (C), and wages have not (D).",
              0,
              "The claim comes first, and the sources support it.",
            ],
            [
              "In Source A, the author talks about parks and gives many examples of them.",
              1,
              "This only describes a source.",
            ],
            [
              "What the mayor calls growth (A), the tenants call an eviction notice (E).",
              0,
              "The writer has set two sources against each other.",
            ],
          ],
        ),
      ],
      "Begin with your claim, and let the sources answer to it.",
    ),
    section(
      "revise",
      "When the evidence changes your mind",
      [
        "A student has a thesis and some evidence. Then she finds two more facts.",
        excerpts.draftLibraryThesis,
        "She has three choices. She can hide the new numbers, which is dishonest and risky. She can give up. Or she can ask what would have to be true for all of the numbers to be true together. Fewer loans, more visits, and people who come for computers and company: the library has become a different kind of place. This is a better idea than the one she began with.",
        order(
          "Let the thesis grow",
          "Put the stages of her thinking in order.",
          [
            "Almost nobody borrows books there, so the library should close.",
            "Loans have fallen, but visits have risen. My reason was not wrong, but it was not enough.",
            "Perhaps people now come for something other than books.",
            "The library is no longer mainly a place for books, and this is the reason to keep it.",
          ],
          "Each version keeps what was true in the one before.",
        ),
        [
          "Go back and fix the path",
          "If the thesis changes, the paragraphs must change too. Read the first sentence of each one and ask whether it still helps.",
        ],
      ],
      "A thesis that has survived a surprise is stronger than one that never met any.",
    ),
  ],
  terms: {
    Synthesis: "An argument of your own that combines material from several sources.",
    "Working thesis": "A thesis that you are still testing and expect to improve.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The first fifteen minutes",
      body: "The exam gives you fifteen minutes to read the sources before you must begin to write. Many students spend it underlining.",
      transferQuestion: "What could you do with the time that would help you more?",
      feedback:
        "Beside each source, write its position in five words, and then write which other source would argue with it. You will finish with a small map of the conversation, and the place where you want to join it is your thesis.",
    },
  ],
  sourceIds: ["fiveable-6"],
});
