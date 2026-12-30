import { bank as build, question, stimulus, table } from "../../../kit.js";

const raters = stimulus(
  table(
    "Anxiety scores given to the same four people by two trained examiners, from 0 to 10 (data made up for practice)",
    ["Person", "Examiner 1", "Examiner 2"],
    [
      ["W", "8", "3"],
      ["X", "2", "7"],
      ["Y", "5", "5"],
      ["Z", "9", "2"],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "defenses",
    1,
    "easy",
    "After an argument with his coach, Theo returns home and yells at his younger sister. Which defense mechanism is this?",
    [
      ["Projection", "He would have to see his own anger in someone else."],
      ["Displacement", null],
      ["Repression", "He has not pushed anything out of awareness."],
      ["Sublimation", "Yelling at his sister is not a useful way to use his anger."],
    ],
    "A",
    "He moves his anger from the coach to a safer target.",
    "Displacement changes the target. Projection changes the owner of the feeling.",
  ),
  question(
    "growth",
    1,
    "easy",
    "A father tells his daughter, “I am disappointed that you lied, but nothing will change how much I love you.” What does he demonstrate?",
    [
      ["Unconditional positive regard", null],
      ["Reaction formation", "He is not hiding a feeling behind its opposite."],
      [
        "A self-actualizing tendency",
        "This is her own push to grow rather than something that he gives.",
      ],
      ["Rationalization", "He is not making an excuse."],
    ],
    "C",
    "He accepts and values her without conditions, even though he does not accept the lie.",
    "Unconditional regard is for the person. It does not mean approving of everything that the person does.",
  ),
  question(
    "the-unconscious",
    1,
    "easy",
    "A psychologist shows a client an unclear picture and asks for a story about it. What is the purpose of this type of test?",
    [
      [
        "To measure how quickly the client can think",
        "Speed is not what a projective test measures.",
      ],
      [
        "To compare the client’s traits with those of other people",
        "This is the purpose of a personality inventory.",
      ],
      [
        "To give the client unconditional positive regard",
        "This is a way of treating a person rather than a test.",
      ],
      ["To bring out thoughts that the client is not aware of", null],
    ],
    "B",
    "This is a projective test. The picture is unclear, so the story is supposed to come from the client’s unconscious mind.",
    "The client “projects” hidden thoughts onto the picture.",
  ),
  question(
    "defenses",
    1,
    "medium",
    "Rosa intensely dislikes her new neighbor. When they meet, she gives him gifts and tells him how much she admires him, and she does not realize why. Which defense mechanism is this?",
    [
      [
        "Denial",
        "In denial she would refuse to accept a fact and would not act out the opposite feeling.",
      ],
      ["Displacement", "She has not moved her dislike to another person."],
      ["Reaction formation", null],
      ["Regression", "Her behavior is not that of a younger child."],
    ],
    "A",
    "She acts in a way that is the opposite of what she feels.",
    "Identify behavior that is too strong and that points in the wrong direction.",
  ),
  question(
    "defenses",
    1,
    "medium",
    "Which example shows sublimation?",
    [
      [
        "A woman who is angry with her sister sends her an angry message.",
        "She acts on the feeling directly, which is not a defense.",
      ],
      [
        "A man who fears failure says that the contest was not important.",
        "This is rationalization.",
      ],
      [
        "A boy who is worried about school starts to use baby talk.",
        "This is regression.",
      ],
      ["A teenager with a strong wish to fight becomes a skilled boxer.", null],
    ],
    "B",
    "The energy of a feeling that could cause trouble goes into an activity that others accept and value.",
    "Sublimation is the defense that produces something useful.",
  ),
  question(
    "the-unconscious",
    3,
    "medium",
    "Two examiners scored the same inkblot answers. What do the results demonstrate about this test?",
    [
      ["It has low reliability, because the scores do not agree.", null],
      [
        "It has high validity, because both examiners were trained.",
        "Training does not prove that the test measures anxiety.",
      ],
      [
        "It has high reliability, because they agreed about person Y.",
        "One match out of four is not enough.",
      ],
      [
        "It has shown that the four people have no anxiety.",
        "Several of the scores are high.",
      ],
    ],
    "C",
    "Reliable scoring would give similar numbers. For three of the four people, the scores differ by 5 or more.",
    "Reliability means consistency. Compare the two columns row by row.",
    raters,
  ),
  question(
    "growth",
    1,
    "medium",
    "A humanistic psychologist would most likely explain a student’s lack of confidence in which way?",
    [
      [
        "The student has a hidden conflict from early childhood.",
        "This is a psychodynamic explanation.",
      ],
      ["The student was accepted only when his grades were high.", null],
      [
        "The student is low in extraversion and emotional stability.",
        "This is a trait explanation.",
      ],
      [
        "The student has watched others fail at the same tasks.",
        "This is a social-cognitive explanation.",
      ],
    ],
    "A",
    "Being valued only under conditions interferes with growth.",
    "Identify acceptance, growth, and how a person sees himself.",
  ),
  question(
    "defenses",
    1,
    "medium",
    "Marcus often lies to his friends. He keeps telling them, “I cannot trust any of you, because you all lie.” Which defense mechanism is this?",
    [
      ["Repression", "He has not forgotten a painful memory."],
      ["Rationalization", "He is not giving an excuse for his own behavior."],
      ["Projection", null],
      ["Displacement", "He is not moving a feeling from one target to a safer one."],
    ],
    "D",
    "He sees his own fault in other people.",
    "Determine who actually has the trait. If it is the speaker, think of projection.",
  ),
  question(
    "the-unconscious",
    4,
    "hard",
    "A critic says that psychodynamic theory is difficult to test scientifically. Which example best supports the criticism?",
    [
      [
        "Some people dislike what the theory says about them.",
        "Being disliked does not make a theory hard to test.",
      ],
      [
        "The theory was first based on work with patients.",
        "This concerns the sample. A theory can still be tested on others.",
      ],
      [
        "Newer psychodynamic psychologists disagree with some of Freud’s ideas.",
        "Changing a theory is a normal part of science.",
      ],
      [
        "If a man admits anger, that supports the theory, and if he denies it, that shows repression.",
        null,
      ],
    ],
    "B",
    "When every possible result counts as support, no result could show that the theory is incorrect.",
    "A scientific claim must be falsifiable. Identify the example in which nothing could count against it.",
  ),
  question(
    "growth",
    2,
    "hard",
    "A researcher wants to test whether unconditional positive regard helps people grow. What is the primary methodological difficulty that must be resolved first?",
    [
      ["Finding clear ways to measure both ideas", null],
      [
        "Finding participants who are willing to be accepted",
        "Most people would agree to this.",
      ],
      [
        "Making sure that no participant has a self-actualizing tendency",
        "The theory says that everyone has one.",
      ],
      [
        "Showing that the unconscious mind exists",
        "This belongs to psychodynamic theory.",
      ],
    ],
    "C",
    "“Regard” and “growth” need operational definitions, such as counts of accepting statements and scores on a questionnaire.",
    "Before you can test a relationship, you have to say how each variable will be measured.",
  ),
]);
