import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How memories are brought back, why matching conditions help, and why testing yourself works.",
  minutes: 10,
  learningGoals: [
    "2.6.A Explain how memory retrieval processes get information out of memory.",
  ],
  bigIdea:
    "Retrieval depends on cues, and it is also practice. Each time you bring something back, you make it easier to find again.",
  context:
    "A memory can be stored and still be out of reach. This topic is about getting to it.",
  sections: [
    section(
      "recall-and-recognition",
      "Recall has no hints. Recognition does.",
      [
        "Recall is bringing up information without cues, as on a fill-in-the-blank test. Recognition is identifying information that is in front of you, as on a multiple-choice test. Recognition is usually easier, because the answer itself is a cue.",
        "A retrieval cue is anything that helps you reach a memory: a word, a smell, a song, or a place.",
        [
          "Do not be fooled by recognition",
          "When you reread your notes, everything looks familiar. That is recognition. A free-response question asks for recall, so practice with the notes closed.",
        ],
      ],
      "Familiar is not the same as known. Recall is the harder and better check.",
    ),
    section(
      "matching-conditions",
      "Memories return more easily when conditions match.",
      [
        table(
          "Three kinds of match",
          ["Effect", "What matches", "Example"],
          [
            [
              "Context-dependent memory",
              "The place",
              "Divers who learned words underwater recalled more of them underwater than on land",
            ],
            [
              "State-dependent memory",
              "Your physical state",
              "Something learned when you had caffeine is easier to recall after caffeine",
            ],
            [
              "Mood-congruent memory",
              "Your mood and the tone of the memory",
              "When you are sad, other sad events come to mind",
            ],
          ],
        ),
        sort(
          "Which kind of match?",
          "Sort each example.",
          ["Context-dependent", "State-dependent", "Mood-congruent"],
          [
            [
              "Back in her old classroom, Rosa remembers names that she had not thought of in years.",
              0,
              "The place is the cue.",
            ],
            [
              "After an argument, Dev can think only of other times when people let him down.",
              2,
              "A bad mood brings up unhappy memories.",
            ],
            [
              "A runner recalls a list best when his heart rate is high, as it was when he learned it.",
              1,
              "The state of his body matches.",
            ],
            [
              "Ty forgets why he came to the kitchen until he goes back to his desk.",
              0,
              "Returning to the original place restores the cue.",
            ],
          ],
        ),
      ],
      "Place is context, body is state, and feeling is mood.",
    ),
    section(
      "retrieval-practice",
      "Testing yourself strengthens memory.",
      [
        "The testing effect is the finding that retrieving information helps you remember it later, often more than studying it again for the same time.",
        {
          type: "graph",
          caption: "Study again or test yourself? (invented data for practice)",
          alt: "Two lines over a week. The group that studied twice starts at 82% and falls to 42%. The group that studied once and then tested itself starts at 74% and falls only to 60%. The lines cross after about one day.",
          window: { x: [0, 8], y: [0, 100] },
          axisLabels: { x: "days", y: "% recalled" },
          ticks: { x: 1, y: 20 },
          curves: [
            {
              through: [
                [0, 82],
                [2, 60],
                [7, 42],
              ],
              label: "study twice",
              labelAt: 5,
              labelPosition: "s",
            },
            {
              through: [
                [0, 74],
                [2, 67],
                [7, 60],
              ],
              label: "study, then test",
              labelAt: 5,
              labelPosition: "n",
              color: 2,
              dashed: true,
            },
          ],
        },
        "Studying again can look better right away. The benefit of testing appears after a delay, which is when it counts.",
        "Metacognition is thinking about your own thinking. Self-testing improves it, because it shows what you know and what you only recognize. Then you can spend time where it is needed.",
        [
          "Try it",
          "Close this page and write down the three kinds of match from the last section. Then open it and check.",
        ],
      ],
      "Retrieving is learning. It strengthens the memory and shows you what is missing.",
    ),
  ],
  terms: {
    Recall: "Retrieving information without cues.",
    Recognition: "Identifying information when it is presented.",
    "Retrieval cue": "Anything that helps bring a memory to mind.",
    "Context-dependent memory":
      "Better retrieval in the place where the information was learned.",
    "State-dependent memory":
      "Better retrieval in the same physical state as when the information was learned.",
    "Mood-congruent memory":
      "The tendency to recall memories that match your current mood.",
    "Testing effect":
      "Better long-term memory from retrieving information than from restudying it.",
    Metacognition: "Awareness and control of your own thinking.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Context or state?",
      body: "Ask whether the match is outside the person or inside. A room, a smell, or a song is context. Being tired, exercising, or having had caffeine is state.",
      transferQuestion:
        "Why might practicing free-response questions help more than rereading, even if you get some of them wrong?",
      feedback:
        "Practice makes you recall without cues, as the exam does. It strengthens what you retrieve and shows what to study next.",
    },
  ],
  sourceIds: ["fiveable-2-6", "fiveable-unit-2", "albert-unit-2"],
});
