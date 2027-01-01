import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.2", {
  summary:
    "How to respond to opposing arguments through concession, rebuttal, and refutation, examined in a speech by Douglass.",
  minutes: 9,
  learningGoals: [
    "3.C (CLE-1) Explain how writers engage positions that have already been considered and argued.",
    "4.C (CLE-1) Use transitions and counterarguments to introduce and answer opposing views.",
  ],
  bigIdea:
    "An argument is part of a conversation. Let the other side speak in its own words, and mark clearly where its voice ends and yours begins.",
  context:
    "By now you have met every skill in the course. This last topic is about using them on someone who does not agree with you.",
  sections: [
    section(
      "enter",
      "A voice from the audience",
      [
        "On July 5, 1852, Douglass stood in front of several hundred people in Rochester who had invited him to celebrate American freedom. Many of them disliked slavery. Some of them also disliked being shouted at about it.",
        excerpts.douglassAudience,
        "He does not say, “My critics are fools.” He lets a listener speak, and the listener is reasonable and even friendly: argue more, denounce less, and you will win. Then comes “But, I submit,” and he turns the advice over. What is there to argue? He asks four questions in a row, and each one leaves the listener with less to say.",
        "His best move is to call the other side as his witness. Slaveholders have written laws that punish enslaved people for crimes. Nobody writes such laws for a horse. So the point he has been asked to prove has been “conceded already,” and by the people who had the most to lose by it.",
        order(
          "Follow the answer",
          "Put the steps of Douglass’s reply in order.",
          [
            "A listener advises him to argue more and to denounce less.",
            "He asks which point he is supposed to argue.",
            "He says that the humanity of the slave has already been conceded.",
            "He shows that slaveholders themselves admit it in their laws.",
          ],
          "Objection, question, claim, and then evidence from the other side’s own hands.",
        ),
      ],
      "The strongest witness is the one who did not mean to help you.",
    ),
    section(
      "signal",
      "Whose turn is it?",
      [
        "When you write down a view that you do not hold, the reader must know at once that it is not yours, and must know again when you come back.",
        table(
          "Turning to them, and back again",
          ["They are speaking", "You are speaking again"],
          [
            ["“Some shop owners fear that …”", "“Their fear is reasonable, but …”"],
            ["“It might be said that …”", "“And yet …”"],
            ["“Critics are right that …”", "“What they leave out is …”"],
          ],
        ),
        excerpts.draftBikeLane,
        "Try to fill in the third sentence before you go on. It has two jobs. It must say what you think of the shop owners’ fear, and it must get us ready for Elm Falls.",
      ],
      "One phrase opens the door to the critic, and another closes it.",
    ),
    section(
      "fair",
      "Fight a real opponent",
      [
        sort(
          "Real opponent or straw man?",
          "The question is whether a school should ban homework on weekends.",
          ["A real opponent", "A straw man"],
          [
            [
              "Some teachers say that two days off make it harder to remember a new language.",
              0,
              "It names people and gives a reason that they would accept.",
            ],
            [
              "Some teachers want students to have no childhood at all.",
              1,
              "No teacher would say this.",
            ],
            [
              "Parents who work on weekdays may have only the weekend to help.",
              0,
              "This is a serious point, and it needs an answer.",
            ],
            [
              "People who like homework just like to give orders.",
              1,
              "It guesses at a motive and leaves out the argument.",
            ],
          ],
        ),
        [
          "The signature test",
          "Before you answer a view, ask whether the people who hold it would sign your description of it. If they would not, rewrite it.",
        ],
      ],
      "Describe the other side so well that they would thank you.",
    ),
  ],
  terms: {
    Counterargument: "A reasonable argument against your position.",
    "Straw man":
      "A weak version of an opposing view, set up because it is easy to defeat.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One essay, all nine units",
      body: "In the exam you will have about forty minutes for each essay. You cannot think about nine units at once.",
      transferQuestion:
        "What five questions could you ask yourself before you begin to write?",
      feedback:
        "Here is one set. What do I think, exactly? Who would disagree, and what is the best thing they could say? What are the two or three steps that lead to my thesis? What will I use as evidence for each? And how will I end somewhere other than where I began? If you can answer these in five minutes, the other thirty-five are for writing clear sentences.",
    },
  ],
  sourceIds: ["fiveable-9"],
});
