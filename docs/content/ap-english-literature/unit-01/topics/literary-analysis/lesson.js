import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary: "Turn what you noticed into a claim, and prove it with the story’s own words.",
  minutes: 7,
  learningGoals: [
    "7.A (LAN-1) Develop a paragraph that includes a claim that requires defense with evidence from the text and the evidence itself.",
  ],
  bigIdea:
    "Plot summary says what happened. Analysis says what it means and how you know.",
  context:
    "Three essays make up 55 percent of the exam, and each is worth 6 points. All of them are built from paragraphs like the ones here.",
  sections: [
    section(
      "claim",
      "Summary, or a claim?",
      [
        "A claim about a story is a statement that another reader could question. You will need evidence from the text to defend it.",
        sort(
          "Summary or claim?",
          "Ask if another reader could disagree.",
          ["Summary", "Claim"],
          [
            [
              "Miss Brill goes to the gardens every Sunday.",
              0,
              "It is a fact of the plot.",
            ],
            [
              "Miss Brill goes to the gardens in order to feel that she belongs.",
              1,
              "It explains, so it needs proof.",
            ],
            [
              "Mrs. Sommers buys stockings, boots, and gloves.",
              0,
              "Everyone who has read it will agree.",
            ],
            [
              "Each thing that Mrs. Sommers buys lets her forget who she is.",
              1,
              "It is an interpretation.",
            ],
            [
              "The boy in “Araby” is more in love with a dream than with a girl.",
              1,
              "Another reader could argue that his love is real.",
            ],
          ],
        ),
        [
          "A quick test",
          "Put “I think that” in front of your sentence. If it sounds silly, as in “I think that she buys gloves,” you have a summary.",
        ],
      ],
      "If no one could disagree, keep going.",
    ),
    section(
      "evidence",
      "Choose few words, and choose them well.",
      [
        excerpts.brillEnd,
        "Suppose that your claim is this: “Miss Brill cannot face what she has learned about herself.” Which words would you use? “Quickly; quickly, without looking” is only four words, and it is worth more than the whole paragraph.",
        table(
          "From quotation to commentary",
          ["Step", "Example"],
          [
            ["Quote", "She puts the fur away “quickly, without looking.”"],
            ["Notice", "The word “quickly” comes twice, and she looks away."],
            [
              "Explain",
              "She moves like someone who is hiding something, and the thing that she hides is her own hurt.",
            ],
          ],
        ),
      ],
      "Quote a phrase, say what is odd about it, and explain.",
    ),
    section(
      "paragraph",
      "Put it together.",
      [
        order(
          "Build the paragraph",
          "Order the sentences.",
          [
            "At the end of the story, Miss Brill cannot face what she has learned about herself.",
            "She goes straight to her room and puts the fur back in its box “quickly, without looking.”",
            "A few hours before, she had called it a “little rogue” and wanted to stroke it, so her haste shows that something has changed.",
            "Then she “thought she heard something crying,” as if the grief belonged to the fur.",
            "By giving her tears to an object, she keeps from admitting that they are hers.",
          ],
          "A claim comes first. Each piece of evidence is followed by a sentence that explains it. The last sentence returns to the claim.",
        ),
        [
          "Why no device is named",
          "The paragraph never says “symbolism” or “personification.” It could, but naming a device earns nothing by itself. Saying what the words do is what earns the points.",
        ],
      ],
      "Claim, words, and what the words do.",
    ),
  ],
  terms: {
    Interpretation: "A reader’s explanation of what a work, or a part of it, means.",
    "Textual evidence": "Words and details from the text that support a claim.",
    "Literary commentary": "Your explanation of how the evidence supports your claim.",
    "Plot summary": "A retelling of what happens, with no claim about what it means.",
  },
  connections: [
    {
      type: "Write now",
      title: "One detail, one sentence",
      body: "Mrs. Sommers “wiggled her toes in the silk stockings” under the table at the restaurant, where no one could see.",
      transferQuestion: "Write one sentence that says what this detail shows about her.",
      feedback:
        "One answer: “The pleasure that matters most to her is a private one, which suggests that she wants to feel rich more than she wants to look rich.” It makes a claim, and it uses the fact that no one can see her toes.",
    },
  ],
  sourceIds: ["overview", "fiveable"],
});
