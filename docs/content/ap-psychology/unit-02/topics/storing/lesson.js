import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "How long each kind of memory lasts, how rehearsal helps it stay, and what happens when storage is damaged.",
  minutes: 11,
  learningGoals: [
    "2.5.A Explain how memory storage processes retain information in memory.",
  ],
  bigIdea:
    "Memories stay when they are rehearsed in meaningful ways and tied to what you know. Injury, disease, and early age can interrupt storage.",
  context: "Encoding gets information in. Storage is keeping it there.",
  sections: [
    section(
      "duration-and-capacity",
      "Each store has its own limits.",
      [
        table(
          "How the stores compare",
          ["Store", "How long", "How much"],
          [
            [
              "Sensory memory",
              "Under a second for sights, and a few seconds for sounds",
              "A great deal",
            ],
            [
              "Short-term memory",
              "About 20 to 30 seconds without rehearsal",
              "About 7 items, or fewer without chunking",
            ],
            [
              "Working memory",
              "As long as you keep using the information",
              "A few chunks at a time",
            ],
            ["Long-term memory", "From hours to a lifetime", "No known limit"],
          ],
        ),
        "The famous estimate for short-term memory is 7 items, plus or minus 2. Later research suggests that the limit is closer to 4 chunks when people cannot rehearse.",
      ],
      "Short-term memory is brief and small. Long-term memory has no known limit.",
    ),
    section(
      "rehearsal",
      "Repeating is not the same as learning.",
      [
        "Maintenance rehearsal is repeating information over and over. It keeps a phone number in mind until you dial, but it does little for lasting memory.",
        "Elaborative rehearsal is connecting information to its meaning, to examples, or to what you already know. It produces stronger long-term storage.",
        "One powerful connection is to yourself. In the self-reference effect, people remember information better when they relate it to their own lives.",
        sort(
          "Maintenance or elaborative?",
          "Decide which kind of rehearsal each student is using.",
          ["Maintenance rehearsal", "Elaborative rehearsal"],
          [
            [
              "Omar says the definition of “schema” aloud ten times.",
              0,
              "He repeats the words without adding meaning.",
            ],
            [
              "Priya thinks of a time when her own schema for “teacher” had to change.",
              1,
              "She ties the term to her own experience.",
            ],
            [
              "Sam explains how a memory store is like a desk, and where the comparison fails.",
              1,
              "Comparing makes him work with the meaning.",
            ],
            [
              "Jo rereads the same page three times in a row.",
              0,
              "Rereading repeats the words and adds little.",
            ],
          ],
        ),
      ],
      "To remember something for long, connect it. Do not just repeat it.",
    ),
    section(
      "when-storage-fails",
      "Damage and age can disrupt storage.",
      [
        table(
          "Problems with storing or keeping memories",
          ["Problem", "What is lost"],
          [
            ["Retrograde amnesia", "Memories from before the injury"],
            [
              "Anterograde amnesia",
              "The ability to form new explicit memories after the injury",
            ],
            [
              "Alzheimer’s disease",
              "Memory and thinking, gradually, as neurons die. Recent memories usually fade first.",
            ],
            [
              "Infantile amnesia",
              "Memories of events from about the first three years of life",
            ],
          ],
        ),
        "A famous patient known as H.M. had most of his hippocampus removed to treat seizures. Afterward he could not form new explicit memories. Yet he got better at tracing a star in a mirror with practice, even though he did not remember having practiced. His procedural memory still worked.",
        "At the other extreme, a few people have highly superior autobiographical memory. They can recall what happened on almost any date in their lives. Researchers study them for clues to the biology of storage.",
        [
          "Which direction?",
          "Retro means back, so retrograde amnesia reaches back before the injury. Antero means forward, so anterograde amnesia affects what comes after it.",
        ],
      ],
      "Retrograde: old memories are lost. Anterograde: new ones cannot form.",
    ),
  ],
  terms: {
    "Maintenance rehearsal": "Repeating information to keep it in mind for a short time.",
    "Elaborative rehearsal":
      "Connecting information to meaning or to what you know, which improves long-term memory.",
    "Self-reference effect": "Better memory for information that you relate to yourself.",
    "Retrograde amnesia": "Loss of memories from before an injury.",
    "Anterograde amnesia": "Inability to form new explicit memories after an injury.",
    "Alzheimer’s disease":
      "A disease that gradually destroys neurons, memory, and thinking.",
    "Infantile amnesia":
      "The inability of adults to remember events from the first few years of life.",
    "Highly superior autobiographical memory":
      "The rare ability to recall nearly every day of one’s life in detail.",
  },
  connections: [
    {
      type: "Looking back",
      title: "What H.M. taught researchers",
      body: "One patient showed that explicit and implicit memory depend on different brain systems. This is a case study. It gives rich detail about one person, but its results may not apply to everyone.",
      transferQuestion:
        "Why did H.M.’s improvement at mirror tracing surprise people who watched him?",
      feedback:
        "Each time, he said that he had never done the task, yet his skill kept improving. The skill was stored even though the episodes were not.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
