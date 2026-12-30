import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("3.2", {
  summary: "How dynamic and static characters contribute to the meaning of a work.",
  minutes: 12,
  learningGoals: [
    "1.B (CHR-1) Explain the function of a character changing or remaining unchanged.",
  ],
  bigIdea:
    "Change is worth writing about only when you can say what it costs and what it makes possible.",
  context:
    "A long work has room for a person to become somebody else. In Fiveable’s practice data, questions about character change are the most missed in this unit, because it is easy to notice a change and stop there.",
  sections: [
    section(
      "outside-inside",
      "Change on the outside, change on the inside.",
      [
        "Some changes are external. A character becomes rich, falls ill, or moves to a city. Others are internal. A belief or a feeling shifts. One often leads to the other.",
        "Pip, in Great Expectations, is raised by his sister and her husband, Joe, who is a blacksmith. The first change is inside him, and it takes about a minute.",
        excerpts.pipHands,
        "Nothing about his hands is different. What has changed is the way he looks at them. He describes her contempt as an illness: “it became infectious, and I caught it.”",
      ],
      "External: money, health, place. Internal: what a character feels, believes, or wants.",
    ),
    section(
      "measure",
      "Measure the change by comparing two moments.",
      [
        "To see a change, find two moments that ask the same thing of the character. Joe is a good test for Pip, because Joe stays the same.",
        excerpts.pipJoe,
        "This is years later. Pip is now a gentleman in London, and he would pay money to keep Joe away. He knows that this is shameful. The older Pip who tells the story even draws a lesson from it.",
        excerpts.pipMagwitch,
        "This is near the end. Pip is holding the hand of a convict, a man whom he once could hardly bear to touch. Then he brings Joe back into his mind: Magwitch was “a much better man than I had been to Joe.”",
        image(
          "pip-distance",
          "A line that starts close to a base line labeled Joe and the forge, climbs steeply after the card game, stays high in London, and comes back down beside Magwitch. The base line stays flat.",
          "How far Pip feels from Joe at each of the three moments. Joe’s line is flat because he does not change. Original drawing by Page One. The heights are an interpretation, not a measurement.",
          [
            "What makes Pip’s movement visible in this picture?",
            "The flat line. Joe stays where he is, so you can see how far Pip has gone.",
          ],
        ),
      ],
      "Compare how a character meets the same test early and late.",
    ),
    section(
      "steady",
      "Some characters stay the same, and that is a choice too.",
      [
        "A character who changes is called dynamic. One who does not is called static. Static does not mean badly written. Joe does not change, and because of that he is the measure of everyone else.",
        "A character can also refuse to change. In the last scene of A Doll’s House, Nora says that she must learn to think for herself. Helmer agrees that things will be different, and then he offers to give her lessons. He has heard her words and missed the point.",
        table(
          "What change or its absence can do",
          ["Character", "Changes?", "What it does for the work"],
          [
            ["Pip", "Yes", "His regret gives the ending its weight."],
            ["Joe", "No", "He shows what Pip gave up."],
            ["Nora", "Yes", "Her choice ends the marriage and the play."],
            [
              "Miss Havisham",
              "Hardly, until near the end",
              "She shows what it costs to stop time.",
            ],
          ],
        ),
        sort(
          "Label, or explanation?",
          "Which of these sentences would help an essay?",
          ["Only a label", "Explains the function"],
          [
            ["Pip is a dynamic character.", 0, "It is true, and it goes nowhere."],
            [
              "Pip’s shame makes him cruel to the one person who never judged him.",
              1,
              "It says what the change does.",
            ],
            ["Joe is static throughout the novel.", 0, "Add what his steadiness is for."],
            [
              "Because Joe never changes, the reader can see how far Pip has gone.",
              1,
              "It gives his steadiness a job.",
            ],
          ],
        ),
      ],
      "Do not stop at “dynamic” or “static.” Say what the change, or the lack of it, does.",
    ),
    section(
      "choices",
      "A changed character makes a different choice.",
      [
        "In many novels and plays, the climax is a choice that the character could not have made at the start. Nora at the beginning hides a bag of cookies. Nora at the end walks out of the door.",
        order(
          "How a change leads to an ending",
          "Put these steps from A Doll’s House in order.",
          [
            "Nora borrows money in secret to save Helmer’s life, and she forges a name.",
            "The man who lent the money threatens to tell Helmer.",
            "Helmer finds out, and he thinks first of his own reputation.",
            "Nora sees that her marriage is not what she believed.",
            "She leaves to learn who she is.",
          ],
          "Each step makes the next one possible. Her choice at the end depends on what she has seen just before it.",
        ),
      ],
      "Ask what the character can do at the end that was impossible at the beginning.",
    ),
  ],
  terms: {
    "Dynamic character": "A character who changes in an important way during a work.",
    "Static character": "A character who stays mostly the same.",
    "Internal change": "A change in what a character feels, believes, or understands.",
    "External change": "A change in a character’s situation, such as health or money.",
    Climax: "The point at which the main conflict is decided, often by a choice.",
  },
  connections: [
    {
      type: "Exam",
      title: "Three sentences for any character",
      body: "For each long work you study, write down who the person is at the start, what happens in the middle, and what he or she can do at the end. You can use these notes for almost any question on the third essay.",
      transferQuestion: "Try it for Pip, using only the three passages above.",
      feedback:
        "At the start, he learns to be ashamed of his hands. In the middle, he is ashamed of Joe. At the end, he holds a convict’s hand and is ashamed of himself.",
    },
  ],
  sourceIds: ["overview", "fiveable-3", "albert-3"],
});
