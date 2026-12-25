import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary: "How psychologists decide what counts as a disorder, and how they explain it.",
  minutes: 11,
  learningGoals: [
    "5.3.A Describe approaches used to define behaviors and mental processes as psychological disorders.",
    "5.3.B Explain how psychological perspectives define psychological disorders.",
    "5.3.C Explain how interaction models define psychological disorders.",
  ],
  bigIdea:
    "Being different is not a disorder. Psychologists look for suffering and trouble in daily life, and they look for more than one cause.",
  context:
    "Before you study particular disorders, you need to know how anyone decides that something is a disorder at all.",
  sections: [
    section(
      "defining",
      "Three questions to ask.",
      [
        table(
          "What identifies a psychological disorder",
          ["Question", "Term", "Example"],
          [
            [
              "Does it get in the way of daily life?",
              "Dysfunction",
              "A person cannot go to work because of fear",
            ],
            [
              "Does it cause suffering?",
              "Distress",
              "A person feels hopeless on most days",
            ],
            [
              "Is it far from what the culture expects?",
              "Deviation from social norms",
              "A person speaks to people whom no one else can see",
            ],
          ],
        ),
        "No single answer is enough. An artist may be unusual and very happy. Grief is painful, but it is expected after a loss. Culture matters as well, because norms are not the same everywhere.",
        "Diagnosis takes special training. Professionals use the DSM, published by the American Psychiatric Association, or the ICD, published by the World Health Organization. Both list disorders with their symptoms, and both are updated as research goes on.",
        [
          "Two sides of a diagnosis",
          "A diagnosis can open the way to treatment and give a name to what a person feels. It can also bring stigma, which is unfair disapproval, and bias such as racism, sexism, or ageism can affect who is diagnosed and how.",
        ],
      ],
      "Dysfunction, distress, and deviation from norms.",
    ),
    section(
      "perspectives",
      "Seven explanations.",
      [
        table(
          "How each perspective explains a disorder",
          ["Perspective", "Looks for"],
          [
            ["Behavioral", "Harmful associations that were learned"],
            ["Psychodynamic", "Unconscious thoughts, often from childhood"],
            ["Humanistic", "A lack of support, and potential that is not fulfilled"],
            ["Cognitive", "Harmful thoughts, beliefs, and attitudes"],
            ["Evolutionary", "Behaviors that make survival less likely"],
            ["Sociocultural", "Problems in society, culture, and relationships"],
            ["Biological", "Causes in the body, the brain, or the genes"],
          ],
        ),
        sort(
          "Who would say it?",
          "Four psychologists explain why a man is afraid of flying.",
          ["Behavioral", "Cognitive", "Biological", "Psychodynamic"],
          [
            [
              "“He had a frightening flight, and now airports set off the fear.”",
              0,
              "The fear was learned by association.",
            ],
            [
              "“He tells himself that every bump means a crash.”",
              1,
              "The cause is in his beliefs.",
            ],
            [
              "“His nervous system reacts more strongly than most.”",
              2,
              "The cause is in the body.",
            ],
            [
              "“The fear hides a conflict that he is not aware of.”",
              3,
              "The cause is unconscious.",
            ],
          ],
        ),
        "Most psychologists do not choose only one. They take an eclectic approach and use ideas from several perspectives, depending on the person.",
      ],
      "Learned, unconscious, unsupported, believed, unfit, social, or in the body.",
    ),
    section(
      "models",
      "Models that combine causes.",
      [
        "The biopsychosocial model says that a disorder can come from biological, psychological, and sociocultural factors together.",
        "The diathesis-stress model says that a disorder develops when a person has a vulnerability, often genetic, and then meets stress. A diathesis is the vulnerability. Neither one is enough alone.",
        order(
          "The diathesis-stress model, step by step",
          "Two sisters have the same family history of depression. Put the story of one of them in order.",
          [
            "She is born with a genetic vulnerability",
            "She grows up without any symptoms",
            "She loses her job and moves far from her friends",
            "The stress acts on the vulnerability",
            "She develops depression",
          ],
          "Her sister has the same vulnerability but less stress, and she stays well.",
        ),
      ],
      "Diathesis = vulnerability. Vulnerability + stress = disorder.",
    ),
  ],
  terms: {
    "Psychological disorder":
      "A pattern of thoughts, feelings, or behavior that is marked by dysfunction, distress, or deviation from social norms.",
    Dysfunction: "Trouble in carrying out daily life.",
    Stigma: "Unfair disapproval of a person because of a label or a condition.",
    DSM: "The Diagnostic and Statistical Manual of Mental Disorders, published by the American Psychiatric Association.",
    ICD: "The International Classification of Diseases, published by the World Health Organization.",
    "Eclectic approach": "Using ideas from more than one perspective.",
    "Biopsychosocial model":
      "The idea that biological, psychological, and sociocultural factors act together.",
    "Diathesis-stress model":
      "The idea that a disorder develops when stress acts on a vulnerability that is already there.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the perspective’s own words",
      body: "To earn a point for the cognitive perspective, write about thoughts and beliefs. For the behavioral perspective, write about learning. “She is afraid because of a bad experience” is not clear until you add “she learned to link dogs with pain.”",
      transferQuestion:
        "Explain a student’s social anxiety from the cognitive and the sociocultural perspectives.",
      feedback:
        "Cognitive: she believes that everyone is judging her. Sociocultural: she lives in a community in which making a mistake in public brings shame to the family.",
    },
  ],
  sourceIds: ["fiveable-unit-5", "albert-unit-5"],
});
