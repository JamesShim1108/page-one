import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.1", {
  summary:
    "Mr. Collins proposes in numbered points. Elizabeth reads a letter twice. Only one of them will ever be wrong and know it.",
  minutes: 10,
  learningGoals: [
    "1.B (CHR-1) Explain the function of a character changing or remaining unchanged.",
    "1.E (CHR-1) Explain how a character’s responses reveal complexities, including responses to the resolution of a narrative.",
  ],
  bigIdea: "The characters who do not change are how we measure the ones who do.",
  context:
    "In this last unit, the skills come together. The works are long ones, and each scene here has a whole book behind it.",
  sections: [
    section(
      "minor",
      "A man who cannot hear no",
      [
        excerpts.collinsProposal,
        "Count his reasons. He should set an example. It will make him happy. His patroness told him to. Elizabeth is not on the list. When she says no, he is not hurt, because he has not heard her. He has heard an “elegant female” following “the usual practice.”",
        "He will be exactly the same on the last page. Austen does not need him to grow. She needs him to stand where he is.",
        sort(
          "Why is this character here?",
          "Decide what each minor character mainly does for the story.",
          ["Moves the plot along", "Helps us see someone else"],
          [
            [
              "A messenger brings the news that the king is dead.",
              0,
              "He is there to bring the news.",
            ],
            [
              "A cheerful sister trusts everyone, while the heroine trusts no one.",
              1,
              "Each makes the other clearer.",
            ],
            ["A lawyer reads the will aloud.", 0, "The plot needs the will to be read."],
            [
              "An old friend still wears the clothes that the hero is now ashamed of.",
              1,
              "He shows us how far the hero has moved.",
            ],
          ],
        ),
      ],
      "Ask what a steady character lets you measure.",
    ),
    section(
      "sees",
      "The second reading",
      [
        excerpts.elizabethLetter,
        "She has read the letter once, and hated it. She reads it again. Look at the verbs that she uses about herself: “prided,” “valued,” “disdained,” “gratified,” “courted,” “driven.” She has gone back over the whole book and found herself doing something in every chapter.",
        "Then comes the hardest sentence. “Had I been in love, I could not have been more wretchedly blind. But vanity, not love, has been my folly.” Love would have been a good excuse. She has it in her hand, and she puts it down.",
      ],
      "Look for the excuse that a character refuses to take.",
    ),
    section(
      "measure",
      "Put them side by side",
      [
        table(
          "Two people who are sure of themselves",
          ["Mr. Collins", "Elizabeth"],
          [
            [
              "is certain that he understands women",
              "is certain that she understands men",
            ],
            ["is told no, and hears yes", "is told the truth, and hates it"],
            ["does not try again to understand", "reads it a second time"],
            ["“You are uniformly charming!”", "“Till this moment, I never knew myself.”"],
          ],
        ),
        "We laughed at him with her. It is a little uncomfortable to find out how much they had in common.",
        order(
          "How Elizabeth changes",
          "Put the steps in order.",
          [
            "She trusts Wickham because he flatters her opinion.",
            "She reads the letter and does not believe it.",
            "She reads it again and remembers what she had overlooked.",
            "She sees that her pride in her judgment had made her judge badly.",
          ],
          "The change is not that she likes Darcy. It is that she has begun to doubt herself, and this comes first.",
        ),
      ],
      "Compare what each of them does with the same kind of news.",
    ),
  ],
  terms: {
    "Static character": "A character who stays essentially the same.",
    "Dynamic character": "A character who changes in an important way.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Why did it matter that he did not change?",
      body: "Essays often mention that a minor character is “static,” as if this were a fault.",
      transferQuestion: "How could you make use of it?",
      feedback:
        "Say what the steadiness shows. For example: “Mr. Collins is refused in plain English and goes away flattered; Austen lets us laugh at him in Chapter 19 so that, seventeen chapters later, we will know what Elizabeth has escaped becoming.”",
    },
  ],
  sourceIds: ["fiveable-9"],
});
