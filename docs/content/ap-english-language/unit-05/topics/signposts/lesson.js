import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Transitions are promises about what comes next. Here is how to make true ones.",
  minutes: 8,
  learningGoals: [
    "5.B (REO-1) Explain how transitions create coherence and show relationships among ideas.",
    "6.B (REO-1) Use transitional elements to guide the reader.",
  ],
  bigIdea:
    "A transition names a relationship: result, contrast, example, or emphasis. First decide what the relationship is. Then choose the word.",
  context:
    "“However,” “moreover,” and “furthermore” do not make an essay sound more advanced. Used wrongly, they send the reader down the wrong road.",
  sections: [
    section(
      "relations",
      "Name the relationship first",
      [
        sort(
          "What does it promise?",
          "Match each transition with the thing that it promises.",
          ["A result", "A contrast", "An example"],
          [
            ["“As a result,”", 0, "The next idea was caused by the last."],
            ["“Even so,”", 1, "The next idea goes against what you might expect."],
            ["“In one case,”", 2, "A single instance follows."],
            ["“Therefore,”", 0, "A conclusion follows from what has been said."],
            ["“By contrast,”", 1, "Two things are about to be set apart."],
          ],
        ),
        excerpts.draftBees,
        "Look at the smallest word in the paragraph, “But.” It tells you that the popular answer is about to fail. Then look at “If so.” In two words, the writer takes a finding and turns it into a proposal.",
      ],
      "Relationship first, word second.",
    ),
    section(
      "evidence",
      "Bringing in evidence",
      [
        "A transition can also introduce evidence and say how to take it. Compare three ways of leading into the same quotation.",
        table(
          "From weak to strong",
          ["Lead-in", "What the reader learns"],
          [
            ["“A doctor said,”", "Almost nothing"],
            [
              "“According to Dr. Lena Cho, who studies sleep,”",
              "Who is speaking, and why to listen",
            ],
            [
              "“Dr. Lena Cho, who once defended early school hours, now says,”",
              "Who, why to listen, and that she has changed her mind",
            ],
          ],
        ),
      ],
      "Say who is speaking and why it matters here.",
    ),
    section(
      "whole",
      "When the transition is a sentence",
      [
        "Between paragraphs, one word is seldom enough. A whole sentence can face both ways: it picks up the last idea and opens the next.",
        order(
          "Cross the bridge",
          "The first paragraph praises electric buses. The next one deals with their price. Put the parts of the bridge in order.",
          [
            "So the new buses are cleaner, quieter, and cheaper to run.",
            "None of this helps a town that cannot afford to buy the first one.",
            "The price is a real obstacle, and it has three parts.",
          ],
          "The first sentence closes, the second turns, and the third opens.",
        ),
        [
          "Too many signs",
          "If every sentence begins with a transition, the reader stops seeing them. When two ideas are clearly linked already, leave the word out.",
        ],
      ],
      "Good bridges touch both banks.",
    ),
  ],
  terms: {
    Transition:
      "A word, phrase, sentence, or paragraph that shows how ideas are related.",
    "Lead-in":
      "The words that introduce a quotation or a fact and say where it comes from.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Test the word",
      body: "When you revise, circle your transitions and read only the sentences on each side of them.",
      transferQuestion:
        "What would you do if you could take a transition out and nothing changed?",
      feedback:
        "Leave it out, or ask whether the relationship is weaker than you thought. A transition that changes nothing is either not needed or not true. This is also a fast way to answer questions on the exam: try each choice, and ask what it promises.",
    },
  ],
  sourceIds: ["fiveable-5"],
});
