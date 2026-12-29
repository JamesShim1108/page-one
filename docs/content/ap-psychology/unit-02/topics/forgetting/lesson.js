import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "Why we forget, why old and new memories get in each other’s way, and how a confident memory can be false.",
  minutes: 12,
  learningGoals: [
    "2.7.A Explain possible reasons why memory failure or errors may occur.",
  ],
  bigIdea:
    "Remembering is rebuilding. Memories fade, block one another, and change a little each time they are put together.",
  context:
    "You have followed information through encoding, storage, and retrieval. Each step can fail, and each failure has a name.",
  sections: [
    section(
      "forgetting-curve",
      "Forgetting is fast at first, then slow.",
      [
        "In the 1880s, Hermann Ebbinghaus memorized lists of nonsense syllables and tested himself after different delays. He forgot much of what he had learned within a day, and then the loss slowed.",
        {
          type: "graph",
          caption: "A forgetting curve, with and without review",
          alt: "A curve that falls steeply at first and then levels off. A slider changes how slowly the memory fades. A slower rate raises the curve.",
          window: { x: [0, 30], y: [0, 100] },
          axisLabels: { x: "days", y: "% kept" },
          ticks: { x: 5, y: 20 },
          sliders: [
            { name: "r", label: "Number of reviews", min: 0, max: 4, step: 1, value: 0 },
          ],
          functions: [{ expr: "20 + 14*r + (80 - 14*r)*exp(-x/(1.5 + 2*r))" }],
        },
        "The slider shows the idea and not exact data. Each review, especially one that makes you retrieve, slows the forgetting that follows.",
      ],
      "Most forgetting happens soon after learning. Reviewing flattens the curve.",
    ),
    section(
      "why-retrieval-fails",
      "Several things can block a memory.",
      [
        "Encoding failure means that the information never got in. You have seen thousands of pennies, but you may not be able to draw one, because you never paid attention to the details.",
        "Interference happens when memories get in each other’s way. In proactive interference, old information blocks new information. In retroactive interference, new information blocks old information.",
        table(
          "Which one is lost?",
          ["Type", "What gets in the way", "What is forgotten"],
          [
            ["Proactive", "Old learning", "New learning"],
            ["Retroactive", "New learning", "Old learning"],
          ],
        ),
        "In the tip-of-the-tongue phenomenon, you are sure that you know a word but cannot retrieve it. You may even know its first letter. The memory is stored, and the retrieval is inadequate.",
        "Psychodynamic theorists, following Freud, propose that repression pushes distressing memories out of awareness to protect the ego. Many researchers doubt that this is common, because people tend to remember upsetting events well.",
        sort(
          "Why was it forgotten?",
          "Choose the best explanation.",
          [
            "Encoding failure",
            "Proactive interference",
            "Retroactive interference",
            "Tip of the tongue",
          ],
          [
            [
              "Ella keeps writing last year’s date on her papers in January.",
              1,
              "The old habit blocks the new information.",
            ],
            [
              "After a semester of Spanish, Ben cannot remember the French words that he used to know.",
              2,
              "The new language gets in the way of the old one.",
            ],
            [
              "Nia cannot say which way the head faces on a quarter.",
              0,
              "She never paid attention to it, so it was not stored.",
            ],
            [
              "Cal knows that the actor’s name starts with R, but he cannot say it.",
              3,
              "It is stored, and part of it comes back.",
            ],
            [
              "Zoe types her old password into her new account.",
              1,
              "The old password blocks the new one.",
            ],
          ],
        ),
      ],
      "Proactive: old blocks new. Retroactive: new blocks old.",
    ),
    section(
      "false-memories",
      "Memories can be wrong and still feel right.",
      [
        "Memory is constructive. You store pieces and rebuild the event when you recall it, filling gaps with what seems likely. Details can change as a memory is consolidated and recalled again.",
        "In the misinformation effect, information that comes after an event changes the memory of it. Elizabeth Loftus and John Palmer showed people films of car crashes. Those who were asked how fast the cars were going when they “smashed” into each other gave higher speeds than those who were asked about cars that “hit.” A week later, they were also more likely to report broken glass, although there was none.",
        "In source amnesia, you remember the information but not where it came from. You might think that a friend told you something that you read online.",
        "In imagination inflation, picturing an event makes people more confident that it happened.",
        [
          "Why it matters",
          "Eyewitnesses can be honest, confident, and wrong. Police interviews can use neutral questions to keep from adding information.",
        ],
      ],
      "Confidence is not proof. Questions, imagination, and mixed-up sources can all change a memory.",
    ),
  ],
  terms: {
    "Forgetting curve":
      "The pattern of rapid forgetting at first, followed by a leveling off.",
    "Encoding failure": "Forgetting because the information was never stored.",
    "Proactive interference": "Old information blocks the recall of new information.",
    "Retroactive interference": "New information blocks the recall of old information.",
    "Tip-of-the-tongue phenomenon":
      "Being unable to retrieve something that you are sure you know.",
    Repression:
      "In psychodynamic theory, keeping distressing memories out of awareness to protect the ego.",
    "Misinformation effect":
      "A change in memory caused by information received after the event.",
    "Source amnesia": "Remembering information but not where it came from.",
    "Constructive memory":
      "The rebuilding of a memory from stored pieces and what seems likely.",
    "Imagination inflation":
      "Greater confidence that an event happened after imagining it.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Name the direction before you answer",
      body: "Find what the person is trying to remember. If the lost information is new, the interference is proactive. If the lost information is old, it is retroactive.",
      transferQuestion:
        "A teacher learns this year’s names and can no longer remember last year’s. Which kind of interference is it?",
      feedback: "Retroactive. The new names block the old ones.",
    },
  ],
  sourceIds: ["fiveable-2-7", "fiveable-unit-2", "albert-unit-2"],
});
