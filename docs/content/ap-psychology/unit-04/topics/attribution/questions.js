import { bank as build, question, stimulus, table } from "../../../kit.js";

const teachers = stimulus(
  table(
    "Mean gain in reading score over one year (data made up for practice)",
    ["What teachers were told about students", "Mean gain"],
    [
      ["“Expected to improve quickly”", "14 points"],
      ["Nothing", "8 points"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "attributions",
    1,
    "easy",
    "Mr. Ortiz sees a student asleep in class and thinks, “He must have worked a late shift.” What type of attribution is this?",
    [
      [
        "Dispositional",
        "This would explain the sleep by a personal quality, such as laziness.",
      ],
      ["Situational", null],
      [
        "Self-serving",
        "He is explaining the behavior of another person rather than his own.",
      ],
      ["Pessimistic", "This describes a style of explaining bad events as lasting."],
    ],
    "A",
    "A late shift is a circumstance outside the student.",
    "Determine where the cause is. A work schedule is not part of his personality.",
  ),
  question(
    "locus-of-control",
    1,
    "easy",
    "Dana believes that her grades depend mostly on luck and on which teacher she gets. What does this demonstrate?",
    [
      [
        "An internal locus of control",
        "With an internal locus, she would believe that her own effort decides.",
      ],
      ["The mere exposure effect", "This concerns liking what is familiar."],
      ["An upward social comparison", "She is not comparing herself with anyone."],
      ["An external locus of control", null],
    ],
    "A",
    "She believes that forces outside herself decide what happens.",
    "Internal means “it depends on me.” Luck and teachers are outside her.",
  ),
  question(
    "person-perception",
    1,
    "easy",
    "At first Leo did not care about a new logo. After he saw it every day for a month, he began to like it. Which effect is this?",
    [
      ["The mere exposure effect", null],
      ["A self-fulfilling prophecy", "No belief about a person brought out a behavior."],
      ["Relative deprivation", "Leo does not feel that he has less than others."],
      ["The self-serving bias", "He is not explaining a success or a failure."],
    ],
    "B",
    "Repeated exposure alone made him like the logo more.",
    "Nothing about the logo changed. Only the number of times he saw it did.",
  ),
  question(
    "biases",
    1,
    "medium",
    "A soccer player says, “We won on Saturday because I trained hard. We lost on Sunday because the field was wet.” Which bias does this illustrate best?",
    [
      [
        "The actor/observer bias",
        "This compares explanations of one’s own behavior with those of other people.",
      ],
      [
        "The fundamental attribution error",
        "This concerns explaining the behavior of others.",
      ],
      ["The self-serving bias", null],
      [
        "A pessimistic explanatory style",
        "With a pessimistic style, the loss would be seen as personal and lasting.",
      ],
    ],
    "A",
    "The player takes credit for the win and blames the situation for the loss.",
    "The comparison is between success and failure rather than between self and others.",
  ),
  question(
    "biases",
    1,
    "medium",
    "A waiter brings the wrong order, and a customer decides that he is not very bright. She does not notice that he is serving twelve tables alone. What does this demonstrate?",
    [
      ["The fundamental attribution error", null],
      [
        "The actor/observer bias",
        "The customer does not explain any behavior of her own.",
      ],
      [
        "Downward social comparison",
        "She is explaining his behavior rather than measuring herself against him.",
      ],
      [
        "A situational attribution",
        "She ignores the situation, which is the twelve tables.",
      ],
    ],
    "B",
    "She gives too much weight to a personal quality and too little to the situation.",
    "The actor/observer bias needs both sides: me and them. Here there is only them.",
  ),
  question(
    "person-perception",
    3,
    "medium",
    "In a study, students were chosen at random, and their teachers were told that these students would improve quickly. What do the results suggest?",
    [
      [
        "The chosen students had more ability at the start.",
        "They were chosen at random, so the groups should have been alike.",
      ],
      [
        "Students improve more when they are told that they are gifted.",
        "The teachers were told, not the students.",
      ],
      [
        "Teachers’ expectations had no effect on the gains.",
        "The mean gain was 14 points compared with 8.",
      ],
      ["Teachers’ expectations may have brought about what they expected.", null],
    ],
    "B",
    "The groups differed only in what the teachers believed. This fits a self-fulfilling prophecy.",
    "Read who received the information. The belief was in the teachers’ minds.",
    teachers,
  ),
  question(
    "person-perception",
    1,
    "medium",
    "Priya was happy with her $500 bonus until she learned that everyone else on her team had received $800. What does her new feeling show?",
    [
      ["Mere exposure", "This concerns growing to like something familiar."],
      ["Relative deprivation", null],
      [
        "Downward social comparison",
        "Her teammates received more, so the comparison is upward.",
      ],
      ["An optimistic explanatory style", "She is not explaining the cause of an event."],
    ],
    "C",
    "The amount did not change. She now feels that she has less than she deserves compared with others.",
    "“Relative” is the clue. Her feeling depends on what others have.",
  ),
  question(
    "biases",
    2,
    "medium",
    "A researcher wants to test whether people use more dispositional attributions for others than for themselves. Which measure fits best?",
    [
      [
        "Count personality words when participants explain their own late arrivals and those of others",
        null,
      ],
      [
        "Ask participants to rate how much they like late people in general",
        "Liking is not an attribution, and there is no comparison with the self.",
      ],
      [
        "Record how many minutes late each participant arrives at the laboratory on two days",
        "This measures lateness rather than explanations of it.",
      ],
      [
        "Ask participants how often they think that other people arrive late to events",
        "This measures a belief about how often, not about why.",
      ],
    ],
    "D",
    "The hypothesis compares explanations of one’s own behavior with explanations of other people’s behavior. The measure must capture both.",
    "The dependent variable is the type of explanation.",
  ),
  question(
    "locus-of-control",
    3,
    "hard",
    "A study of 300 adults finds a correlation of r = +0.45 between internal locus of control and hours of exercise each week. Which of the following conclusions is supported?",
    [
      [
        "An internal locus of control causes people to exercise more.",
        "A correlation cannot show which one causes the other.",
      ],
      ["People with a more internal locus tended to exercise more.", null],
      [
        "People with an external locus never exercise.",
        "The correlation is moderate, so many people do not fit the pattern.",
      ],
      [
        "Exercise causes 45% of a person’s locus of control.",
        "A correlation is not a percent and does not show a cause.",
      ],
    ],
    "A",
    "A positive correlation means that the two variables tend to rise together. It does not show why.",
    "“Tended to” describes a relationship. “Causes” claims more than the design allows.",
  ),
  question(
    "person-perception",
    4,
    "hard",
    "A principal claims, “Grouping students by ability at age 6 can create the differences that it is meant to serve.” Which evidence would best support this claim?",
    [
      [
        "Students in the high group had higher scores before the groups were made.",
        "This would suggest that the differences came first.",
      ],
      [
        "Most parents say that they approve of ability groups.",
        "Approval does not show what the groups do to students.",
      ],
      [
        "Students placed at random in the high group later scored higher than those placed in the low group.",
        null,
      ],
      [
        "Students in both of the groups improved by the same amount in one year.",
        "This would count against the claim.",
      ],
    ],
    "A",
    "Random placement makes the groups alike at the start. A later difference would come from the grouping, as in a self-fulfilling prophecy.",
    "To show that the grouping created the difference, there must be no difference before it.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "attributions",
    1,
    "medium",
    "After one low grade, a student says, “I am bad at everything, and it will always be this way.” Which term describes this?",
    [
      ["A pessimistic explanatory style", null],
      [
        "A situational attribution",
        "The student blames something inside the self, not the circumstances.",
      ],
      [
        "An optimistic explanatory style",
        "With this style, the grade would be temporary and have a specific cause.",
      ],
      [
        "Diffusion of responsibility",
        "This is a reason that people in a crowd do not help.",
      ],
    ],
    "B",
    "The student sees the cause as lasting and as a sign that everything will go badly.",
    "Ask whether the cause is described as temporary or lasting, and as specific or general.",
    { bookOnly: true },
  ),
]);
