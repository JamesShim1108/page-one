import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "A comparison carries something from one thing to another. Your job is to open the box and see what.",
  minutes: 8,
  learningGoals: [
    "6.A (FIG-1) Identify and explain the function of a simile.",
    "6.B (FIG-1) Identify and explain the function of a metaphor.",
  ],
  bigIdea:
    "Do not stop at “X is like Y.” Ask which qualities of Y the poet wants us to see in X.",
  context:
    "Unit 5 goes further, into symbols and personification. Learn the basic move here.",
  sections: [
    section(
      "two-parts",
      "Two parts, and what passes between them.",
      [
        "A simile compares with a word such as “like” or “as.” A metaphor leaves the word out and says that one thing is another. Both have a main subject, which is the thing being described, and a comparison subject, which is what it is compared to.",
        table(
          "Open the comparison",
          ["Comparison", "Main subject → comparison subject", "What is carried over"],
          [
            [
              "“My candle burns at both ends”",
              "Her life → a candle",
              "Brightness, speed, and an early end",
            ],
            [
              "“the river flows like a stream of glass”",
              "The river → glass",
              "Smoothness and clear light",
            ],
            [
              "“The clay is vile / Beneath our feet”",
              "The road of life → mud",
              "Hard going, and filth",
            ],
          ],
        ),
        [
          "Some things do not come along",
          "Her life is not made of wax. A good reader says which qualities matter here and leaves the others behind.",
        ],
      ],
      "Main subject, comparison subject, and the qualities that pass over.",
    ),
    section(
      "extended",
      "A metaphor that goes for a ride.",
      [
        excerpts.dickinsonDeath,
        "This whole poem is one comparison, carried on from beginning to end. It is called an extended metaphor. Dying is a carriage ride, and Death is a gentleman who has stopped to pick the speaker up.",
        "What does this carry over? A ride is calm. It has a driver, so she does not have to decide anything. He is polite: he has “kindly stopped,” and she answers “his civility.” We expect death to be violent or lonely. Here it is good manners. And that makes it stranger, because we begin to feel that she never agreed to go.",
        [
          "Test every detail",
          "In an extended metaphor, each new detail should add something. The house is a grave. The horses’ heads point “toward eternity,” so the ride has not ended.",
        ],
      ],
      "One comparison, many details, and each adds to it.",
    ),
    section(
      "function",
      "Say what it does.",
      [
        sort(
          "Naming, or explaining?",
          "Which statements explain the function of a comparison?",
          ["Names it", "Explains it"],
          [
            [
              "The poet uses a simile to compare the river to glass.",
              0,
              "It is correct, and it stops too soon.",
            ],
            [
              "By making Death a polite driver, the poem turns fear into something quieter and harder to refuse.",
              1,
              "It says what the comparison makes us feel.",
            ],
            ["“My candle” is a metaphor.", 0, "What for, and why?"],
            [
              "The candle makes her short life seem like a choice, because someone had to light both ends.",
              1,
              "It draws a new idea from the picture.",
            ],
          ],
        ),
        [
          "Context changes a comparison",
          "“She is a rose” may mean that she is lovely, that she will not last, or that she has thorns. The rest of the poem tells you which.",
        ],
      ],
      "Not “it is a metaphor,” but “it makes us see . . .”",
    ),
  ],
  terms: {
    Simile: "A comparison that uses a word such as “like” or “as.”",
    Metaphor:
      "A comparison that speaks of one thing as if it were another, without “like” or “as.”",
    "Main subject": "The thing that a comparison describes.",
    "Comparison subject": "The thing to which the main subject is compared.",
    "Extended metaphor":
      "A metaphor that is carried on through several lines or a whole poem.",
  },
  connections: [
    {
      type: "Everyday",
      title: "The metaphors that you do not notice",
      body: "We say that we “spend” time, “save” time, “waste” an hour, and “invest” an afternoon.",
      transferQuestion:
        "What is time being compared to, and what does this lead us to believe?",
      feedback:
        "Time is money. The comparison carries over the idea that time is limited and should bring a profit, so an afternoon of doing nothing seems like a loss. In another language or age, time might be a river or a guest.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
