import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Claude McKay loves a country that sinks its teeth into his throat. He means both halves of the sentence.",
  minutes: 10,
  learningGoals: [
    "3.D (STR-1) Explain the function of contrasts within a text, including juxtaposition, irony, and paradox.",
  ],
  bigIdea:
    "Irony is a gap between what we expect and what we get. Paradox is a gap that turns out to be a door.",
  context:
    "Students learn these words early and then use them for almost anything strange. Keep them exact, and they will do some work for you.",
  sections: [
    section(
      "names",
      "Four words to keep apart",
      [
        table(
          "Contrasts, and what to call them",
          ["Name", "What it is"],
          [
            ["Juxtaposition", "Two unlike things are put side by side"],
            ["Antithesis", "Two opposites are balanced in one shape"],
            ["Irony", "What is said or what happens goes against what we expect"],
            ["Paradox", "A contradiction that turns out to be true"],
          ],
        ),
        sort(
          "Which one?",
          "Choose the best name for each example.",
          ["Verbal irony", "Situational irony", "Paradox"],
          [
            [
              "A fire station burns down.",
              1,
              "The event goes against what we expect of a fire station.",
            ],
            [
              "“What a beautiful parking job,” she said, looking at the car on the lawn.",
              0,
              "She means the opposite.",
            ],
            [
              "“The more I learned, the less I knew.”",
              2,
              "It sounds impossible, and any student knows that it is true.",
            ],
            [
              "“this cultured hell”",
              2,
              "He has found the two in one place, and he means both.",
            ],
          ],
        ),
      ],
      "Ask where the gap is: in the words, in the events, or in the truth itself.",
    ),
    section(
      "both",
      "The mother and the tiger",
      [
        excerpts.mckayAmerica,
        "She feeds him, and the bread is bitter. She bites him, and it is his throat. We might expect “but I hate her” to come next, or “but I forgive her.” He says neither. “I love this cultured hell that tests my youth!” The key word may be “tests.” What hurts him is also what is making him strong.",
        "Look at where the strength goes. “Her vigor flows like tides into my blood, / Giving me strength erect against her hate.” She has armed the man who will stand up to her. And when he does, he brings “not a shred / Of terror, malice, not a word of jeer.” It is the calmest rebellion you will ever read.",
        order(
          "How his feelings move",
          "Put the parts of the poem in order.",
          [
            "She hurts him and feeds him.",
            "He confesses that he loves her.",
            "Her strength becomes his.",
            "He faces her without fear or hatred.",
            "He sees that one day she will sink in the sand.",
          ],
          "If you have read “Ozymandias,” you have seen this sand before. McKay had, too.",
        ),
      ],
      "Do not solve the contradiction. Say what it lets the poet tell the truth about.",
    ),
    section(
      "small",
      "The end of the world, politely",
      [
        excerpts.fireIce,
        "Nine lines are all that he needs to end the world twice. The voice is that of a man discussing which road to take: “From what I’ve tasted of desire / I hold with those who favor fire.” He has only “tasted” it, and he already knows. Then he turns to hate, and he chooses the smallest word in the poem to finish with. Ice “would suffice.”",
        "This is the coldest thing in the poem. A shouting man would be frightening for a minute. A man who says “suffice” has thought it over.",
      ],
      "When the subject is huge, listen for how small the voice is.",
    ),
  ],
  terms: {
    Paradox: "A statement that seems to contradict itself but may be true.",
    Irony:
      "A gap between what is said and what is meant, or between what is expected and what happens.",
    Juxtaposition: "The placing of unlike things side by side.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Ironically,” is not analysis",
      body: "“Ironically, the speaker loves America even though it treats him badly.” The word has been dropped in like a coin.",
      transferQuestion: "How could you say what the irony does?",
      feedback:
        "For example: “McKay’s America makes the mistake that tyrants make in stories: by testing him, she trains him, and the ‘strength erect against her hate’ is her own.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
