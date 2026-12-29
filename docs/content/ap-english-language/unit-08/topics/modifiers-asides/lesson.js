import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "Put a phrase in the wrong place, and you have a rusty captain. Put an aside in the right place, and you have Mark Twain.",
  minutes: 8,
  learningGoals: [
    "7.B (STL-1) Explain how writers use modifiers and parenthetical elements to show relationships among ideas.",
    "8.B (STL-1) Write sentences that clearly convey ideas and arguments.",
  ],
  bigIdea:
    "A modifier belongs beside the word it describes. An aside interrupts on purpose, to tell the reader something in a different voice.",
  context:
    "These questions appear in the writing half of the multiple-choice section. They are also the easiest way to make your own sentences clearer.",
  sections: [
    section(
      "place",
      "Who is covered in rust?",
      [
        excerpts.draftFerry,
        "The second sentence has a problem. “Covered in rust, the captain said …” The reader meets a description, looks for somebody to hang it on, and finds the captain. The writer knew that she meant the ferry. The sentence did not.",
        sort(
          "Who owns the phrase?",
          "Is the opening phrase next to the thing it describes?",
          ["Clear", "Misplaced"],
          [
            [
              "Running for the bus, I dropped my phone.",
              0,
              "I was running, and “I” comes next.",
            ],
            ["Running for the bus, my phone fell out.", 1, "Now the phone is running."],
            [
              "Baked at dawn, the bread was gone by eight.",
              0,
              "The bread was baked at dawn.",
            ],
            [
              "At the age of six, my father taught me to swim.",
              1,
              "The father was not six years old.",
            ],
          ],
        ),
        table(
          "Watch “only” travel",
          ["Sentence", "What it rules out"],
          [
            ["Only Maya read the first page.", "Nobody else read it."],
            ["Maya read only the first page.", "She read no other page."],
            [
              "Maya only read the first page.",
              "She read it and did nothing else, such as sign it.",
            ],
          ],
        ),
      ],
      "Put the modifier next to its owner.",
    ),
    section(
      "aside",
      "Saying it in a lower voice",
      [
        "“The ferry (it cost a quarter in 1975) was never late.” Take out the parenthesis, and the sentence still stands. So why is it there? It tells us, in passing, that the ferry was for everyone. If the writer had stopped to argue the point, we might have argued back.",
        table(
          "What an aside can do",
          ["Job", "Example"],
          [
            [
              "Explain a term",
              "The mollisol (a deep, dark prairie soil) took ten thousand years to form.",
            ],
            ["Admit something", "The plan would work—if anyone could pay for it."],
            ["Add a voice", "My uncle, who has never been wrong, was wrong."],
          ],
        ),
      ],
      "An aside is extra to the grammar, and not always to the meaning.",
    ),
    section(
      "comic",
      "Twain catches the disease",
      [
        excerpts.twainGerman,
        "Twain is complaining that German sentences keep you waiting for the verb. He complains in a sentence that keeps you waiting for the verb. When it comes, it comes in capital letters, like a train. Then he adds one more interruption, “merely by way of ornament, as far as I can make out,” in the voice of a man who has really tried to be fair.",
      ],
      "When a sentence does what it describes, say so.",
    ),
  ],
  terms: {
    "Misplaced modifier":
      "A describing word or phrase that stands next to the wrong thing.",
    "Parenthetical element":
      "Extra information that interrupts a sentence and could be removed.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read it like a stranger",
      body: "You cannot see your own misplaced modifiers, because you know what you meant.",
      transferQuestion:
        "What quick check could you make in the last three minutes of an essay?",
      feedback:
        "Look at every sentence that opens with a phrase and a comma. Ask what the next noun is, and whether it can own the phrase. “Having waited for hours, the doctor saw us” fails the test, unless it was the doctor who waited.",
    },
  ],
  sourceIds: ["fiveable-8"],
});
