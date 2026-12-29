import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "A semicolon can keep a man fighting for a whole sentence. Read Roosevelt’s most famous paragraph for its small black marks.",
  minutes: 8,
  learningGoals: [
    "7.C (STL-1) Explain how grammar and mechanics contribute to the clarity and effectiveness of an argument.",
    "8.C (STL-1) Use established conventions of grammar and mechanics to communicate clearly and effectively.",
  ],
  bigIdea:
    "Punctuation tells the reader how the parts of a sentence are related, and what tone of voice to hear them in.",
  context:
    "You will rarely be asked for a rule. You will be asked what a mark does here, and which revision is clearest.",
  sections: [
    section(
      "marks",
      "What each mark promises",
      [
        table(
          "Six marks",
          ["Mark", "What it does"],
          [
            ["Colon", "Points ahead: here comes the explanation or the list"],
            ["Semicolon", "Joins two complete thoughts that belong together"],
            ["Dash", "Breaks in, and raises the voice"],
            ["Parentheses", "Breaks in, and lowers the voice"],
            ["Pair of commas", "Lifts out something extra"],
            [
              "Quotation marks",
              "Give someone else’s words, or hold a word at a distance",
            ],
          ],
        ),
        sort(
          "Hear the voice",
          "What is the mark in the middle of each sentence doing?",
          ["Raising the voice", "Lowering the voice", "Pointing ahead"],
          [
            [
              "He had only one rule: never apologize.",
              2,
              "The colon makes you wait for the rule.",
            ],
            [
              "She sold the boat (it leaked) and bought a piano.",
              1,
              "The leak is told in passing.",
            ],
            [
              "The winner was the smallest child in the race—my sister.",
              0,
              "The dash holds the surprise back and then lets it out.",
            ],
            [
              "Three things were missing: the map, the key, and my brother.",
              2,
              "The colon announces a list.",
            ],
          ],
        ),
      ],
      "Colon points, dash shouts, parentheses whisper.",
    ),
    section(
      "build",
      "A sentence that will not sit down",
      [
        excerpts.rooseveltArena,
        "The second sentence is more than a hundred words long, and it contains six semicolons. Each one could have been a period. If it had been, the man in the arena would have had six chances to rest. Instead, he strives, and errs, and comes short, and strives again, and we are out of breath with him. The critic, by contrast, gets two short clauses and is gone.",
        [
          "Look at what is inside",
          "The clause about failure is one of the longest: “who errs, and comes short again and again, because there is no effort without error and shortcoming.” Roosevelt does not hide the failure. He gives it more room than the triumph.",
        ],
      ],
      "Ask what a period would have done in the same place.",
    ),
    section(
      "fix",
      "Clear first, clever second",
      [
        "Two mistakes cost writers the most. One is the comma splice, in which a comma tries to do the work of a period: “The city wants to close it, it says that the street is needed.” The other is a missing comma. If you open an interruption with a comma, you must close it with another.",
        order(
          "From a splice to a sentence with a point",
          "Put these versions in order, from the least clear to the one that says most about how the ideas are related.",
          [
            "The city wants to close it it needs the street.",
            "The city wants to close it. It needs the street.",
            "The city wants to close it; it needs the street.",
            "The city wants to close it because it needs the street.",
          ],
          "First there is no mark, then two separate facts, then two linked ones, and at last a word that names the link.",
        ),
      ],
      "A comma cannot hold two sentences together by itself.",
    ),
  ],
  terms: {
    "Comma splice": "The mistake of joining two complete sentences with only a comma.",
    Semicolon:
      "A mark that joins two complete thoughts, or divides long items in a list.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Punctuation in an analysis essay",
      body: "You may write about punctuation in the rhetorical analysis essay, but only if you can say what it does to the reader.",
      transferQuestion:
        "How would you improve “Roosevelt uses many semicolons, which makes the sentence long”?",
      feedback:
        "Join the mark to the meaning. For example: “Because Roosevelt refuses to put a period anywhere among the man’s failures, no single failure gets to be the end of him.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
