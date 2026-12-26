import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "Lincoln promotes a general and scolds him in the same letter. Watch the tone change, and ask why.",
  minutes: 9,
  learningGoals: [
    "7.A (STL-1) Explain how word choice, comparisons, and syntax contribute to the specific tone or style of a text.",
    "8.A (STL-1) Use words, comparisons, and syntax to convey a specific tone in an argument.",
  ],
  bigIdea:
    "Tone is a writer’s attitude, and you hear it in the connotations of words. When the tone shifts, the writer’s view is being refined.",
  context:
    "Questions about tone appear in almost every reading set. The wrong answers are often feelings that you have, or feelings that are too strong.",
  sections: [
    section(
      "name",
      "Find a word for it",
      [
        "Read the letter once for the facts, and then a second time for the voice.",
        excerpts.lincolnHooker,
        "Now try to describe it in one word. “Angry” is too strong, since he promises help. “Friendly” is too weak, since he accuses the man of “a great wrong.” Something like “frank” or “fatherly” comes closer. When one word will not do, use two that pull against each other: “stern but hopeful.”",
        sort(
          "How strong is the word?",
          "Which words would fit the tone of this letter?",
          ["Fits", "Does not fit"],
          [
            ["frank", 0, "He says what he thinks, in plain words."],
            ["furious", 1, "He never loses control of the letter."],
            [
              "measured",
              0,
              "Each criticism is weighed, and most come with something fair.",
            ],
            ["sentimental", 1, "There is no soft feeling here."],
            ["wry", 0, "“I will risk the dictatorship” is a dry joke."],
          ],
        ),
      ],
      "Pick a word that fits every part, or use two.",
    ),
    section(
      "shift",
      "Follow the turns",
      [
        image(
          "hooker-tone",
          "A line that starts high at praise, drops to “great wrong,” rises to trust with a sting, dips to “I much fear,” and ends high at “give us victories.”",
          "One way to draw the tone of the letter. The line falls, recovers, dips, and ends at its highest point.",
          [
            "Which single word near the start tells you that the line is about to fall?",
            "“Yet.” He says that he has “sufficient reasons, and yet” there are things that do not satisfy him.",
          ],
        ),
        "Look for the hinges: “yet,” “but,” “in spite of it,” “and now.” Then ask what the turns are for. Praise alone would teach Hooker nothing. Blame alone might break him just when the army needs him. By turning back and forth, Lincoln lets him feel both the size of his fault and the size of the trust.",
        [
          "What a shift can mean",
          "A shift may show that a writer is limiting a claim, refining it, or thinking again. Do not just say that the tone changes. Say what the writer now sees.",
        ],
      ],
      "Name the tone before, the tone after, the hinge, and the reason.",
    ),
    section(
      "use",
      "Set your own tone",
      [
        "Your tone tells a reader what kind of person is arguing. In an exam essay, the best tone is that of a fair person who has thought about it. You do not have to be solemn, but you do have to be just to the people you disagree with.",
        order(
          "Cool it down",
          "Put these sentences in order, from the angriest to the fairest.",
          [
            "The council is a nest of liars.",
            "The council has been dishonest about the park.",
            "The council promised a park twice and has built nothing.",
            "The council promised a park twice, and it owes the town an explanation of what went wrong.",
          ],
          "As the anger goes down, the evidence goes up. Which one would the council find hardest to answer?",
        ),
      ],
      "Let the facts be angry, so that you do not have to be.",
    ),
  ],
  terms: {
    Tone: "A writer’s attitude or feeling about a subject, shown through word choice and style.",
    Shift: "A point at which the tone or direction of a text changes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From a label to an idea",
      body: "A student writes, “The tone shifts from positive to negative.” This is true of Lincoln’s letter and of a great many others.",
      transferQuestion:
        "How would you make the sentence say something about this letter?",
      feedback:
        "Name the hinge and the purpose. For example: “With ‘and yet,’ Lincoln turns from the promotion to its price, so that Hooker must read every compliment that follows as something he still has to earn.”",
    },
  ],
  sourceIds: ["fiveable-6"],
});
