import { excerpts, image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "How to set two things side by side so that the reader sees something new.",
  minutes: 10,
  learningGoals: [
    "5.C (REO-1) Recognize and explain the use of methods of development to accomplish a purpose.",
    "6.C (REO-1) Use appropriate methods of development to advance an argument.",
  ],
  bigIdea:
    "A comparison is fair and clear when you ask the same questions of both sides.",
  context:
    "Unit 3 covered cause and effect and narration. Comparison and contrast is the method that arguments use most when there is a choice to be made.",
  sections: [
    section(
      "same-questions",
      "Ask both sides the same questions.",
      [
        "Mark Twain learned to pilot a steamboat. To do that, he had to learn to read the river. Here he describes one sunset twice: first as he saw it when he was new, and then as a pilot would see it.",
        excerpts.twainRiver,
        "He goes back to the same details, in almost the same order. That is what makes the contrast so sharp.",
        table(
          "One river, two readers",
          ["Detail", "To the beginner", "To the pilot"],
          [
            ["The red sun", "the river “turned to blood” and gold", "wind tomorrow"],
            ["The floating log", "“black and conspicuous”", "the river is rising"],
            [
              "The slanting mark",
              "“sparkling upon the water”",
              "a reef that will wreck a boat",
            ],
          ],
        ),
        "In a comparison, the things on the left of this table are called categories. If you compare one bus by its cost and the other by its color, the reader learns nothing about which to choose.",
      ],
      "Same categories, both sides.",
    ),
    section(
      "two-plans",
      "Two ways to arrange it.",
      [
        "You can finish with one subject before you begin the other. This is the block plan, and it is Twain’s: first the whole beautiful river, and then the whole useful one. The reader feels the loss all at once.",
        "Or you can go back and forth, one category at a time. This is called point by point. It is easier to follow when there are many facts.",
        image(
          "comparison-plans",
          "Two plans side by side. On the left, the block plan: a tall column for subject A, with cost, noise, and air in it, and then a tall column for subject B with the same three. On the right, point by point: cost for A and B, then noise for A and B, then air for A and B.",
          "The same six facts in two orders. Original drawing by Page One.",
          [
            "Which plan would you use for a two-page comparison of three phones, and why?",
            "Point by point. By the time readers reached the third phone in a block plan, they would have forgotten the price of the first.",
          ],
        ),
        sort(
          "Block or point by point?",
          "Decide how each piece of writing is arranged.",
          ["Block", "Point by point"],
          [
            [
              "Two paragraphs on city life, followed by two on life in the country",
              0,
              "It finishes one subject before the other.",
            ],
            [
              "A paragraph on the price of both cars, then one on the safety of both, then one on their speed",
              1,
              "Each paragraph takes one category.",
            ],
            [
              "“The cat waits. The dog asks. The cat forgets you. The dog cannot.”",
              1,
              "It moves back and forth.",
            ],
            [
              "A speech that describes the town in 1950 and then the town today",
              0,
              "There are two pictures, one after the other.",
            ],
          ],
        ),
      ],
      "Block for two strong pictures. Point by point for many facts.",
    ),
    section(
      "so-what",
      "A comparison has to lead somewhere.",
      [
        "“They are alike in some ways and different in others” is true of any two things. A comparison becomes an argument when it helps to prove a claim.",
        "Twain’s claim is that knowledge can cost something. The contrast is his proof. If he had only said it, we might not believe him. Because he lets us enjoy the sunset first, we lose something too.",
        [
          "Name the purpose on the exam",
          "Do not write “Twain uses contrast.” Write what the contrast does: “By returning to the same log and the same sun, Twain makes the reader feel how much the pilot can no longer see.”",
        ],
      ],
      "After every comparison, finish the sentence “and this shows that…”",
    ),
  ],
  terms: {
    "Comparison and contrast":
      "A method of development that examines how things are alike, how they differ, or both.",
    "Category of comparison":
      "A feature, such as cost or safety, that is looked at in each subject.",
    "Block plan": "A comparison that covers one subject completely and then the other.",
    "Point-by-point plan":
      "A comparison that takes one category at a time and covers both subjects in it.",
  },
  connections: [
    {
      type: "Try it",
      title: "What did you lose?",
      body: "Twain gained a skill and lost a sunset. Think of something that you know well now, such as a game, a song that you can play, or a street that you walk every day.",
      transferQuestion:
        "Choose one detail of it. What was it to you when it was new, and what is it to you now?",
      feedback:
        "Use the same detail for both, as Twain does. For example: “On my first day, the bell sounded like an alarm. Now it is only the sound of four minutes.”",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
