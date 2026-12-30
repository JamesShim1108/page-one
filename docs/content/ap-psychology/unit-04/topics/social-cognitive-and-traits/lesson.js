import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How social-cognitive and trait theories explain personality, and how personality is assessed.",
  minutes: 10,
  learningGoals: [
    "4.5.A Explain how the social cognitive theory of personality defines and assesses personality.",
    "4.5.B Explain how trait theories of personality define and assess personality.",
  ],
  bigIdea:
    "Social-cognitive theory asks how you and your surroundings shape each other. Trait theory asks where you stand on a few basic dimensions.",
  context:
    "Unlike the theories in Topic 4.4, these two grew out of research that measures behavior and beliefs directly.",
  sections: [
    section(
      "reciprocal",
      "Everything affects everything.",
      [
        "In social-cognitive theory, personality comes from reciprocal determinism. Three things influence each other in both directions: your thoughts and feelings, your behavior, and your environment.",
        table(
          "How a quiet student and a debate club shape each other",
          ["Link", "Example"],
          [
            [
              "Thoughts → behavior",
              "She believes that she can argue well, so she joins the club.",
            ],
            [
              "Behavior → environment",
              "By joining, she surrounds herself with people who like to talk.",
            ],
            [
              "Environment → thoughts",
              "Her teammates praise her, and she becomes more sure of herself.",
            ],
            [
              "Environment → behavior",
              "Weekly meetings give her practice in speaking up.",
            ],
          ],
        ),
        "You are not only shaped by your surroundings. You also choose them and change them.",
      ],
      "Person ↔ behavior ↔ environment. The arrows go both ways.",
    ),
    section(
      "the-self",
      "Three words that begin with “self.”",
      [
        "Self-concept is how you see yourself: “I am a student, a brother, and a terrible cook.” Self-efficacy is your belief that you can succeed at a certain task. Self-esteem is how much you value yourself overall.",
        sort(
          "Which part of the self is it?",
          "Match each statement.",
          ["Self-concept", "Self-efficacy", "Self-esteem"],
          [
            [
              "“I can pass this driving test.”",
              1,
              "It is a belief about success at one task.",
            ],
            ["“I am a worthwhile person.”", 2, "It is an overall judgment of worth."],
            [
              "“I am a musician, and I am the oldest child.”",
              0,
              "It describes who the person is.",
            ],
            [
              "“I am good at math but not at drawing.”",
              0,
              "It describes the person’s view of himself or herself.",
            ],
            [
              "“If I practice, I will be able to play this song.”",
              1,
              "It is about being able to do a certain thing.",
            ],
          ],
        ),
        [
          "High in one, low in another",
          "Self-efficacy depends on the task. A person can have high self-esteem and still have low self-efficacy for parallel parking.",
        ],
      ],
      "Concept: who I am. Efficacy: what I can do. Esteem: what I am worth.",
    ),
    section(
      "big-five",
      "The Big Five.",
      [
        "Trait theories describe personality as a set of lasting characteristics that lead to typical ways of responding. The Big Five theory uses five of them. Each is a scale, and most people are somewhere in the middle.",
        table(
          "The Big Five traits",
          ["Trait", "High", "Low"],
          [
            [
              "Openness to experience",
              "Curious, enjoys new ideas",
              "Prefers routine and the familiar",
            ],
            ["Conscientiousness", "Organized, dependable", "Careless, disorganized"],
            [
              "Extraversion",
              "Outgoing, full of energy around people",
              "Reserved, enjoys quiet",
            ],
            ["Agreeableness", "Kind, cooperative, trusting", "Critical, competitive"],
            ["Emotional stability", "Calm, secure", "Anxious, easily upset"],
          ],
        ),
        "The first letters of openness, conscientiousness, extraversion, agreeableness, and neuroticism spell OCEAN. Neuroticism is the opposite end of emotional stability.",
        "Traits are measured with personality inventories, long questionnaires with fixed answers. Factor analysis is a statistical method that finds which answers go together. If people who agree with “I enjoy parties” also tend to agree with “I talk a lot,” the items may measure one trait.",
      ],
      "Five lasting dimensions, measured with inventories and found by factor analysis.",
    ),
  ],
  terms: {
    "Social-cognitive theory":
      "The view that personality comes from the interaction of thoughts, behavior, and environment.",
    "Reciprocal determinism":
      "The two-way influence among a person’s thoughts, behavior, and environment.",
    "Self-concept": "How a person sees and describes himself or herself.",
    "Self-efficacy": "A person’s belief that he or she can succeed at a certain task.",
    "Self-esteem": "How much a person values himself or herself.",
    "Trait theory": "The view that personality is a set of lasting characteristics.",
    "Big Five theory":
      "A trait theory with five dimensions: openness, conscientiousness, extraversion, agreeableness, and emotional stability.",
    "Personality inventory": "A questionnaire with fixed answers that measures traits.",
    "Factor analysis":
      "A statistical method that finds groups of test items that go together.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "A trait is not a cause",
      body: "“She is late because she is low in conscientiousness” mostly gives the pattern a name. Traits describe and predict behavior well. Explaining why someone has a trait takes other evidence.",
      transferQuestion:
        "Compare how a trait theorist and a social-cognitive theorist would explain why Ben talks a lot in one class and is silent in another.",
      feedback:
        "A trait theorist would describe his usual level of extraversion and would expect similar behavior in both classes. A social-cognitive theorist would look at how the two classes, his beliefs, and his behavior influence each other.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
