import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "A poor woman, a borrowed jewel, a ball. You think you know this story. Maupassant is counting on it.",
  minutes: 10,
  learningGoals: [
    "3.A (STR-1) Identify and describe how plot orders events in a narrative.",
    "3.D (STR-1) Explain the function of contrasts within a text.",
  ],
  bigIdea:
    "Familiar patterns make us expect things, and contrasts tell us what to compare. A good writer uses both to surprise us.",
  context:
    "You do not have to name archetypes on the exam. You do have to notice when a story sets up an expectation and what it does next.",
  sections: [
    section(
      "pattern",
      "Stories that you have met before",
      [
        "A stranger comes to town. Two brothers want the same thing. A poor girl goes to a ball. We have met these situations so often that each one arrives with its ending attached. The word for such a pattern is archetype.",
        "Writers know that we know. They can give us the ending that we expect. They can also stop one step short of it, or go one step past.",
      ],
      "Ask what you expected, and when the story knew it.",
    ),
    section(
      "contrast",
      "One bowl of soup, two dinners",
      [
        excerpts.necklaceDinner,
        "The husband lifts the lid and is delighted. The wife is not at the table. She is eating trout in a room with tapestries. The soup is the same for both of them, so the difference must lie in them. This is what a contrast is for: hold one thing still, and see what moves.",
        sort(
          "His dinner or hers?",
          "Decide whose view each detail belongs to.",
          ["The husband’s", "Mathilde’s"],
          [
            ["“the good soup!”", 0, "He says it with a delighted air."],
            ["“shining silverware”", 1, "It is on the table in her mind."],
            [
              "“I don’t know anything better than that”",
              0,
              "He means it, and she finds it painful.",
            ],
            ["“whispered gallantries”", 1, "Nobody is whispering in this kitchen."],
            [
              "“a tablecloth in use three days”",
              1,
              "The narrator tells us, but she is the one who would count the days.",
            ],
          ],
        ),
      ],
      "Hold one thing still, and see what moves.",
    ),
    section(
      "function",
      "Past the end of the fairy tale",
      [
        "She goes to the ball, and she is the most admired woman there. In the version that we know, the story would end here. In this one, she loses a borrowed necklace.",
        excerpts.necklaceAfter,
        "Now the contrasts come thickly: “dainty fingers” and “greasy pots,” “rosy nails” and “red hands.” The woman who dreamed of whispers now “talked loud.” Has she been ruined? She has certainly lost her beauty. But “strong and hard and rough” begins with “strong.” In the first passage, she could not bear the sight of a chair.",
        order(
          "The order matters",
          "Put the parts of the second passage in the order in which the author gives them.",
          [
            "The dishes, the washing, and the stairs",
            "“This life lasted ten years.”",
            "She looks old and has grown strong and hard.",
            "She sits by the window and remembers the ball.",
            "“How small a thing is needed to make or ruin us!”",
          ],
          "We carry the water first. The “small thing” comes last, when we know what it weighed.",
        ),
      ],
      "Ask why the author put this after that.",
    ),
  ],
  terms: {
    Archetype:
      "A pattern of character or plot that is so common that it creates expectations.",
    Contrast: "A difference that a text sets up so that readers will compare two things.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From “there is a contrast” to a claim",
      body: "“There is a contrast between her old life and her new life.” Yes, and what does it mean?",
      transferQuestion:
        "How would you turn this into a claim that someone might dispute?",
      feedback:
        "Say what the contrast changes about the way we judge her. For example: “Poverty takes from Mathilde everything that she was proud of and gives her the first thing that she has ever earned.” Somebody could argue that ten years of scrubbing is too high a price for this, and now you have an essay to write.",
    },
  ],
  sourceIds: ["fiveable-4"],
});
