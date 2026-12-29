import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.1", {
  summary:
    "Darwin says that his own idea sounds absurd. It is one of the most confident things in the book.",
  minutes: 9,
  learningGoals: [
    "3.C (CLE-1) Explain ways claims are qualified through modifiers, counterarguments, and alternative perspectives.",
    "4.C (CLE-1) Qualify a claim using modifiers, counterarguments, or alternative perspectives.",
  ],
  bigIdea:
    "You can give a point away, answer it with another view, or prove it wrong. Good writers choose the one that is true.",
  context:
    "The best essays on this exam sound as if they were written by someone who has listened. This is the unit in which you learn to sound like that.",
  sections: [
    section(
      "name",
      "Three answers to “but”",
      [
        image(
          "three-answers",
          "Three boxes. Concede: “You are right about that part.” Rebut: “Here is another way to see it.” Refute: “Here is proof that it is wrong.”",
          "The same objection can be met in three ways. Often the best paragraph uses two of them.",
          [
            "Which one should you use when your critic is right about a fact?",
            "Concede the fact. Then you may rebut what the critic makes of it.",
          ],
        ),
        sort(
          "Concede, rebut, or refute?",
          "The claim is that school uniforms cost families too much.",
          ["Concede", "Rebut", "Refute"],
          [
            [
              "It is true that a uniform costs money that some families do not have.",
              0,
              "The writer accepts the point.",
            ],
            [
              "A uniform may be expensive, but so is a different outfit for every day of the week.",
              1,
              "The writer offers another way of looking at the cost.",
            ],
            [
              "At Hill School, the uniform is free, so it costs families nothing at all.",
              2,
              "The evidence shows that the claim is false in this case.",
            ],
            [
              "Price is one question, but a morning without an argument is worth something, too.",
              1,
              "The writer sets another value beside the cost.",
            ],
            [
              "The critics are right that the blazer should go.",
              0,
              "Part of the claim is accepted.",
            ],
          ],
        ),
      ],
      "Concede what is true, rebut what is only one view, and refute what is false.",
    ),
    section(
      "credit",
      "What giving in can win",
      [
        excerpts.darwinEye,
        "“Absurd in the highest possible degree”: an enemy could not have put it better. And that is the point. The reader has been thinking about the eye for many pages. Now the author looks up and says, “Yes, I know.” The next word is “Yet.” It is followed by three careful “ifs,” and by the end, the difficulty is still “insuperable by our imagination,” but it has moved. It used to be a fact about the eye. Now it is a fact about us.",
        excerpts.paineMilk,
        "Paine does it in the other order. First he grants the facts and attacks the reasoning: perhaps the milk was good, but no child lives on it forever. Then he takes back the gift: “even this is admitting more than is true.” His opponents lose the argument once with their facts and once without them.",
      ],
      "A fair concession buys you the reader’s trust. Spend it at once.",
    ),
    section(
      "choose",
      "Choosing yours",
      [
        order(
          "Build an answer",
          "You want free city buses. A critic says that they cost too much. Put the paragraph in order.",
          [
            "Critics say that free buses would cost the city two million dollars a year.",
            "They are right about the number.",
            "But the city already spends three million a year on parking that full buses would replace.",
            "The real question is which of these two things we would like to pay for.",
          ],
          "State it fairly, concede what is true, rebut with evidence, and say what now follows.",
        ),
      ],
      "State it, grant it, turn it, and say what follows.",
    ),
  ],
  terms: {
    Concede: "To accept that all or part of an opposing claim is correct.",
    Rebut: "To answer a claim with a contrasting view or with other evidence.",
    Refute: "To show with evidence that a claim is wrong.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A concession is not a surrender",
      body: "Many essays put a counterargument in one lonely paragraph: “Some people disagree. However, they are wrong.”",
      transferQuestion: "What is missing, and how would you fix it?",
      feedback:
        "The people and their reason are missing. Name who disagrees and why, in words that they would accept. Then grant what is right in it, and show why your position still holds. If you cannot find anything right in it, you may be answering a straw man.",
    },
  ],
  sourceIds: ["fiveable-9"],
});
