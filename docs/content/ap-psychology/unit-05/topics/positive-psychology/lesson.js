import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "How positive psychology studies well-being, character strengths, and resilience.",
  minutes: 7,
  learningGoals: [
    "5.2.A Explain how positive psychology approaches the study of behavior and mental processes.",
    "5.2.B Explain how positive subjective experiences apply to behavior and mental processes.",
  ],
  bigIdea:
    "Psychology is not only about what goes wrong. Positive psychology studies what makes life go well, with the same careful methods.",
  context:
    "The last topic was about stress and how people handle it. This one asks what helps people to do more than handle it.",
  sections: [
    section(
      "the-field",
      "A science of well-being.",
      [
        "Positive psychology looks for the factors that lead to well-being, resilience, positive emotions, and psychological health. Resilience is the ability to recover from difficulty.",
        "It is a field of research and not advice to “just be happy.” Its claims are tested with experiments and surveys, and some of them turn out to be wrong.",
        "Subjective well-being is how people judge their own lives: how often they feel good, and how satisfied they are. It is called subjective because only the person can report it.",
      ],
      "Positive psychology tests what helps people do well.",
    ),
    section(
      "what-helps",
      "Gratitude, strengths, and growth.",
      [
        "Expressing gratitude raises subjective well-being. In many studies, people who wrote down things that they were thankful for reported feeling better than people who wrote about ordinary events.",
        "People also report more happiness when they use their signature strengths, the good qualities that feel most like them. Strengths are grouped into six virtues.",
        table(
          "Six virtues, with examples of strengths",
          ["Virtue", "Examples"],
          [
            ["Wisdom", "Curiosity, love of learning"],
            ["Courage", "Bravery, honesty"],
            ["Humanity", "Kindness, love"],
            ["Justice", "Fairness, leadership"],
            ["Temperance", "Self-control, forgiveness"],
            ["Transcendence", "Gratitude, hope, humor"],
          ],
        ),
        sort(
          "Which virtue does it show?",
          "Match each action with a virtue.",
          ["Courage", "Humanity", "Justice", "Temperance"],
          [
            [
              "Ana tells the truth, though it will get her into trouble.",
              0,
              "Honesty when it is hard is a kind of courage.",
            ],
            [
              "Ben makes sure that every player gets the same time on the field.",
              2,
              "Fairness belongs to justice.",
            ],
            [
              "Cy visits a lonely neighbor each week.",
              1,
              "Kindness belongs to humanity.",
            ],
            [
              "Dee waits until she is calm before she answers an angry message.",
              3,
              "Self-control belongs to temperance.",
            ],
          ],
        ),
        "Some people report posttraumatic growth. After a trauma or great stress, they feel that they have changed for the better, for example with closer relationships or a clearer sense of what matters.",
        [
          "Growth does not make trauma good",
          "Many people who grow also suffer, and many who do not grow recover well. No one should be told that they ought to have grown.",
        ],
      ],
      "Gratitude and signature strengths are linked with well-being. Growth can follow trauma.",
    ),
  ],
  terms: {
    "Positive psychology":
      "The scientific study of what leads to well-being and resilience.",
    "Subjective well-being":
      "A person’s own judgment of how happy and satisfied he or she is.",
    Resilience: "The ability to recover from difficulty.",
    "Signature strengths":
      "The good qualities that a person sees as most his or her own.",
    Virtues:
      "Six groups of strengths: wisdom, courage, humanity, justice, temperance, and transcendence.",
    "Posttraumatic growth":
      "Positive change that some people report after a trauma or great stress.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "How do you measure happiness?",
      body: "A research question about well-being needs an operational definition. “The mean score on a 5-item life satisfaction scale from 1 to 7” works. “How happy they were” does not.",
      transferQuestion:
        "Write an operational definition of gratitude for a study of college students.",
      feedback:
        "One example: the number of thank-you messages that a student sends in one week. Another is a score on a gratitude questionnaire.",
    },
  ],
  sourceIds: ["fiveable-unit-5", "albert-unit-5"],
});
