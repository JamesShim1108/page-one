import { excerpts, image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "Two ways to build an argument: show what leads to what, or tell what happened and what it meant.",
  minutes: 8,
  learningGoals: [
    "5.C (REO-1) Recognize and explain the use of methods of development to accomplish a purpose.",
    "6.C (REO-1) Use appropriate methods of development to advance an argument.",
  ],
  bigIdea:
    "A method is a tool. The question is never only which one it is, but what it does for the argument.",
  context:
    "This unit covers narration and cause and effect. Comparison, definition, and description come in Unit 4.",
  sections: [
    section(
      "methods",
      "Methods of development.",
      [
        table(
          "The two methods in this unit",
          ["Method", "What it gives the reader", "Good for"],
          [
            [
              "Cause and effect",
              "A cause and its effects, or a chain of them",
              "Explaining a problem, or warning about a plan",
            ],
            [
              "Narration",
              "Real events, and what they meant",
              "Making a reader feel and believe a point",
            ],
          ],
        ),
        sort(
          "Which method?",
          "Choose the method that each opening uses.",
          ["Cause and effect", "Narration"],
          [
            [
              "“When the mill closed, the shops went next, and then the school.”",
              0,
              "One loss leads to the next.",
            ],
            [
              "“I was nine when my grandfather handed me the map and said, ‘You lead.’”",
              1,
              "It begins to tell one person’s story.",
            ],
            [
              "“Cheap phones changed how farmers sell their crops, and so changed what they plant.”",
              0,
              "It links a cause to two effects.",
            ],
            [
              "“That night the whole street came out with buckets.”",
              1,
              "It sets a scene at one moment.",
            ],
          ],
        ),
      ],
      "Name the method, and then say what it does.",
    ),
    section(
      "chain",
      "A chain of causes.",
      [
        excerpts.darwinCats,
        image(
          "cause-chain",
          "Four boxes joined by arrows: more cats, fewer mice, more bees, more clover. Cats eat the mice. Mice wreck bee nests. Bees carry pollen.",
          "Darwin’s chain. He tells it from the last link to the first.",
          [
            "Darwin gives the chain backward, from the flowers to the cats. What does this do for the reader?",
            "It saves the surprise for the end. If he had begun with “cats help flowers,” the claim would have sounded silly. By the time that he reaches the cats, we have accepted every link.",
          ],
        ),
        "Look at how he supports each link: his own experiments with bees, a number from Mr. Newman, something that “every one knows,” and what Newman saw near villages. A chain is only as strong as its weakest link, so each one gets its own evidence.",
        [
          "Watch the size of his claim",
          "He does not say that cats cause clover. He says that it is “quite credible” that they “might” affect it. The modest words make him easier to trust.",
        ],
      ],
      "Support every link, and not only the first and the last.",
    ),
    section(
      "story",
      "A story with a point.",
      [
        excerpts.kellerWater,
        "In an argument, a story has two parts: what happened, and what the writer now sees in it. Keller gives the water, the hand, and the letters. Then she reflects: “Everything had a name, and each name gave birth to a new thought.”",
        "Then the story does something more. She goes back to the broken doll, and for the first time she is sorry. She never says, “Language makes us able to feel for others.” She lets the pieces in her hands say it.",
        [
          "No reflection, no argument",
          "On the argument essay, a story from your life can be excellent evidence. Keep the story to a few sentences, and spend as many on what it shows.",
        ],
      ],
      "Tell it briefly, and then say what it means.",
    ),
  ],
  terms: {
    "Method of development":
      "A common way of arranging reasoning, such as narration or cause and effect.",
    Narration: "Telling events from real life and reflecting on what they mean.",
    "Cause and effect": "Showing what makes something happen, or what follows from it.",
    Reflection: "The part of a story in which the writer says what it meant.",
  },
  connections: [
    {
      type: "Write now",
      title: "One claim, two methods",
      body: "Claim: every student should learn to cook.",
      transferQuestion:
        "Write two sentences that develop it by cause and effect, and two that develop it by narration.",
      feedback:
        "Cause and effect: “A student who cannot cook buys what is quick, and what is quick is often dear and salty. Over four years of college, that habit takes a toll on both the wallet and the heart.” Narration: “The week that my mother was in the hospital, I made rice and beans six nights in a row, and by Thursday my brother had stopped complaining. I had not learned a recipe so much as found out that I could look after someone.”",
    },
  ],
  sourceIds: ["fiveable-3"],
});
