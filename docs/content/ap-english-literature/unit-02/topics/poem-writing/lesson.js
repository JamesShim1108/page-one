import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "Claim, evidence, and the sentence that everyone forgets: what the evidence shows.",
  minutes: 7,
  learningGoals: [
    "7.A (LAN-1) Develop a paragraph that includes a claim that requires defense with evidence from the text and the evidence itself.",
  ],
  bigIdea:
    "A list of devices is not an argument. Begin with an idea about the poem, and use the devices to prove it.",
  context:
    "The first essay on the exam is about a poem that you have probably never seen. It is worth 6 points: 1 for the thesis, 4 for evidence and commentary, and 1 for sophistication.",
  sections: [
    section(
      "claim",
      "Three things that look like claims.",
      [
        sort(
          "Which is a claim?",
          "All of them are about “We Wear the Mask.” Choose the best label.",
          ["Summary", "Device list", "Claim"],
          [
            [
              "The people in the poem hide their feelings behind a mask.",
              0,
              "It says what happens, and nobody could disagree.",
            ],
            [
              "Dunbar uses metaphor, repetition, and rhyme to convey his theme.",
              1,
              "It could be about any poem.",
            ],
            [
              "Dunbar presents the mask as both a protection and a second injury.",
              2,
              "It needs to be proved, and it can be.",
            ],
            [
              "The speaker says that the world should not count their tears.",
              0,
              "This repeats lines 6 and 7.",
            ],
            [
              "The rhythm of the poem, like the mask, stays smooth while the words inside it cry out.",
              2,
              "It is an idea about how form and feeling pull against each other.",
            ],
          ],
        ),
        [
          "Look for two feelings",
          "The prompt nearly always asks about something “complex.” Name two things that pull against each other, and you have the beginning of a thesis.",
        ],
      ],
      "A claim is something that a careful reader could doubt.",
    ),
    section(
      "paragraph",
      "Build one paragraph.",
      [
        order(
          "Put the paragraph together",
          "Put the sentences in order.",
          [
            "In “First Fig,” Millay turns a warning into a boast.",
            "The first two lines sound like a warning: a candle lit “at both ends” cannot “last the night.”",
            "Yet “my” in the first line shows that nobody did this to her. She lit it.",
            "So when she calls the light “lovely,” she is not making the best of a loss. She is naming the price of a thing that she wanted.",
          ],
          "Claim, evidence, a closer look, and then what it adds up to.",
        ),
        "Notice how short the quotations are. Each one is a few words, placed inside the writer’s own sentence, and each is followed by an explanation.",
      ],
      "Claim, a few quoted words, what they show, and so what.",
    ),
    section(
      "commentary",
      "Go one step further.",
      [
        "After you quote, ask “so what?” twice. The first answer is usually obvious. The second is worth a point.",
        table(
          "“He kindly stopped for me”",
          ["Step", "What you might write"],
          [
            ["What it says", "Death is called kind."],
            ["So what?", "The word makes dying sound like a favor."],
            [
              "So what?",
              "It also hides the fact that she was never asked, and so the politeness becomes a little frightening.",
            ],
          ],
        ),
        [
          "Before you write",
          "Read the poem twice. Mark the speaker, the shift, and one comparison. Then write one sentence that says what is complex. You have about 40 minutes, so spend five of them on this.",
        ],
      ],
      "Ask “so what?” twice.",
    ),
  ],
  terms: {
    Claim: "A statement about a text that needs to be defended with evidence.",
    Evidence: "Words and details from the text that support a claim.",
    Commentary: "An explanation of how the evidence supports the claim.",
    Thesis: "The claim that a whole essay defends.",
    "Line of reasoning": "The order of claims that leads a reader through an argument.",
  },
  connections: [
    {
      type: "Exam",
      title: "What the readers say",
      body: "The people who score these essays read hundreds of them a day. Many begin, “In this poem, the poet uses many literary devices such as imagery, diction, and tone.”",
      transferQuestion:
        "What could you write as a first sentence that would make a tired reader sit up?",
      feedback:
        "Say something that is true of this poem only. For example: “The speaker of ‘Sympathy’ knows too much about birds.” It is short, it is odd, and it promises an explanation.",
    },
  ],
  sourceIds: ["overview", "fiveable-2", "albert-2"],
});
