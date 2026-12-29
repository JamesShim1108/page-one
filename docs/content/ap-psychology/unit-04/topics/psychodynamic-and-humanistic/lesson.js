import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary: "Two very different answers to the question of what drives a person.",
  minutes: 11,
  learningGoals: [
    "4.4.A Explain how the psychodynamic theory of personality defines and assesses personality.",
    "4.4.B Explain how the humanistic theory of personality defines and assesses personality.",
  ],
  bigIdea:
    "Psychodynamic theory says that hidden conflicts shape us. Humanistic theory says that we grow toward our best selves if others accept us.",
  context:
    "Personality is the pattern of thinking, feeling, and acting that makes a person different from others. This topic and the next compare four ways to explain it.",
  sections: [
    section(
      "the-unconscious",
      "What you do not know about yourself.",
      [
        "Psychodynamic theory began with Sigmund Freud. It holds that unconscious processes, thoughts and wishes that we are not aware of, drive personality. The preconscious holds things that are not in mind now but could be, such as your phone number.",
        "Because the unconscious cannot be asked directly, psychodynamic psychologists use projective tests. A person describes an unclear picture or an inkblot, and the answers are supposed to reveal hidden thoughts.",
        [
          "A weak point",
          "Different examiners often read the same answers in different ways, so projective tests can have low reliability. It is also hard to design a study that could show that an unconscious wish does not exist.",
        ],
      ],
      "Unconscious processes, assessed with projective tests.",
    ),
    section(
      "defenses",
      "Eight ways to avoid a painful truth.",
      [
        "The ego is the part of personality that deals with reality. When a thought causes anxiety, the ego protects itself with a defense mechanism. It works without our awareness, and it bends the truth.",
        table(
          "Ego defense mechanisms",
          ["Defense", "What happens", "Example"],
          [
            [
              "Denial",
              "Refusing to accept that something is true",
              "“The test results must be a mistake.”",
            ],
            [
              "Displacement",
              "Moving a feeling to a safer target",
              "Angry at the coach, you shout at your brother",
            ],
            [
              "Projection",
              "Seeing your own feeling in someone else",
              "You dislike him, and you say that he dislikes you",
            ],
            [
              "Rationalization",
              "Giving a reason that sounds good but is not the real one",
              "“I did not want that job in any case.”",
            ],
            [
              "Reaction formation",
              "Acting in a way that is the opposite of the feeling",
              "Being extra sweet to someone you cannot stand",
            ],
            [
              "Regression",
              "Going back to the behavior of a younger age",
              "A nine-year-old sucks his thumb when a new baby arrives",
            ],
            [
              "Repression",
              "Pushing a painful memory out of awareness",
              "Not being able to recall a frightening accident",
            ],
            [
              "Sublimation",
              "Turning a feeling into something useful",
              "Putting your anger into a hard workout",
            ],
          ],
        ),
        sort(
          "Name the defense",
          "Look at where the feeling goes.",
          ["Displacement", "Projection", "Reaction formation", "Sublimation"],
          [
            [
              "Scolded by her boss, Jo snaps at her roommate.",
              0,
              "The anger moves to a safer target.",
            ],
            [
              "A jealous friend keeps accusing you of being jealous.",
              1,
              "He sees his own feeling in you.",
            ],
            [
              "Lee is afraid of a classmate, and he tells everyone how brave and fearless he is.",
              2,
              "He shows the opposite of what he feels.",
            ],
            [
              "A man with angry feelings becomes a sculptor who breaks stone.",
              3,
              "The energy goes into something that is valued.",
            ],
          ],
        ),
      ],
      "Displacement moves a feeling, projection gives it to someone else, and reaction formation turns it around.",
    ),
    section(
      "growth",
      "Acceptance, and room to grow.",
      [
        "Humanistic psychologists thought that this picture was too dark. Carl Rogers held that people have a self-actualizing tendency, a natural push to grow and to become the best version of themselves.",
        "What people need for this is unconditional positive regard: being accepted and valued without conditions. A parent who says “I am upset about what you did, and I love you” gives it. One who says “I love you when you win” does not.",
        "Humanistic psychologists assess personality by listening. In interviews and conversations, they ask how people see themselves now, and how they would like to be.",
        [
          "A weak point here, too",
          "Ideas such as growth and the best self are hard to define and measure, and the theory may be too hopeful about people.",
        ],
      ],
      "Self-actualizing tendency + unconditional positive regard = growth.",
    ),
  ],
  terms: {
    "Psychodynamic theory": "The view that unconscious processes drive personality.",
    Unconscious: "Thoughts, wishes, and feelings that a person is not aware of.",
    Preconscious: "Information that is not in awareness now but can be brought to mind.",
    Ego: "In psychodynamic theory, the part of personality that deals with reality.",
    "Defense mechanism": "An unconscious way to reduce anxiety by bending the truth.",
    "Projective test":
      "A test in which a person responds to unclear images, which is meant to reveal unconscious thoughts.",
    "Humanistic theory": "The view that people naturally grow toward their best selves.",
    "Self-actualizing tendency": "The natural push to grow and fulfill one’s potential.",
    "Unconditional positive regard": "Accepting and valuing a person without conditions.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What is outside the exam",
      body: "The AP Exam does not ask about the stages of psychosexual development or about Maslow’s hierarchy of needs. Older review books still include them. Spend your time on the eight defense mechanisms.",
      transferQuestion:
        "A student fails a test and says, “Nobody could have passed it, because the questions were unfair.” Name the defense, and give a reason.",
      feedback:
        "Rationalization. The student gives a reason that sounds good in place of the real one, such as not having studied.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
