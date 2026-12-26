import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "Why some writing flows and some falls apart: repeated words, clear pronouns, and sentences built to match.",
  minutes: 9,
  learningGoals: [
    "5.B (REO-1) Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.",
    "6.B (REO-1) Use transitional elements to guide the reader through the line of reasoning.",
  ],
  bigIdea:
    "Coherence is the feeling that each sentence follows from the one before. Writers create it with repetition, synonyms, pronouns, and parallel structure.",
  context:
    "You may have been told never to repeat a word. Good writers repeat on purpose all the time.",
  sections: [
    section(
      "ties",
      "Small words that hold",
      [
        "When Lincoln gave this speech, the North was about to win. His audience wanted to hear about victory. He wanted them to think of both sides as one people again. Watch how he does it.",
        excerpts.lincolnWar,
        table(
          "Four ways to tie sentences together",
          ["Tie", "In Lincoln"],
          [
            ["Repetition", "“war . . . war . . . war”"],
            ["Pronouns that point back", "“both,” “neither,” “each”"],
            [
              "Parallel structure",
              "“would make war rather than . . . would accept war rather than . . .”",
            ],
            ["Synonyms", "“the war,” “the conflict”"],
          ],
        ),
        "Because the clauses match, the differences jump out. One side would “make” war, and the other would “accept” it. He never says who was right. The verbs say it for him.",
      ],
      "Matching sentences invite the reader to compare.",
    ),
    section(
      "levels",
      "Three sizes of coherence",
      [
        "Coherence works in a sentence, in a paragraph, and in a whole essay. In a sentence, one clause leads to the next. In a paragraph, each sentence picks up something from the one before. In an essay, each paragraph depends on the last.",
        order(
          "Follow the thread",
          "Each sentence picks up a word or an idea from the one before it. Put them in order.",
          [
            "Our town has one bakery.",
            "The bakery opens at five, long before anything else is awake.",
            "At that hour, its customers are nurses going home and drivers going out.",
            "These people never meet at noon, and yet they know one another’s names.",
            "So when the owner fell ill, it was the night workers who ran the ovens.",
          ],
          "Bakery, five o’clock, customers, names, workers: each link hands something to the next.",
        ),
        sort(
          "Fix the pronoun",
          "Is it clear what the word “it” or “they” refers to?",
          ["Clear", "Unclear"],
          [
            [
              "The council voted on the pool, and it will open in June.",
              0,
              "Only the pool can open in June.",
            ],
            [
              "Maya told her sister that she had won.",
              1,
              "Either sister could be the winner.",
            ],
            [
              "The company bought the factory, and then it closed.",
              1,
              "The company or the factory could have closed.",
            ],
            [
              "The engineers tested the bridge twice before they opened it.",
              0,
              "The engineers opened the bridge.",
            ],
          ],
        ),
      ],
      "Hand something from each sentence to the next.",
    ),
  ],
  terms: {
    Coherence:
      "The quality of writing in which ideas connect clearly from one part to the next.",
    "Parallel structure":
      "Two or more parts of a text built in the same grammatical way.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Questions about order",
      body: "In the writing half of the multiple-choice section, you are often asked where a sentence should go. The answer is almost never a matter of taste.",
      transferQuestion: "What two things would you check before you move a sentence?",
      feedback:
        "Check what the sentence points back to, such as “this plan” or “these workers.” It must come after the thing that it names. Then check what the next sentence points back to, so that you do not break a link when you put the new sentence in.",
    },
  ],
  sourceIds: ["fiveable-5"],
});
