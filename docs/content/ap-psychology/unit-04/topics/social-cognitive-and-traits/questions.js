import { bank as build, question, stimulus, table } from "../../../kit.js";

const factors = stimulus(
  table(
    "Correlations between answers to four test items (data made up for practice)",
    ["Items", "Correlation"],
    [
      ["“I like parties” and “I talk a lot”", "+0.72"],
      ["“I keep my desk neat” and “I finish work on time”", "+0.68"],
      ["“I like parties” and “I keep my desk neat”", "+0.03"],
      ["“I talk a lot” and “I finish work on time”", "−0.05"],
    ],
  ),
);

export const bank = build("4.5", [
  question(
    "the-self",
    1,
    "easy",
    "Before a race, Imani thinks, “I have trained for this, and I can finish it.” What does her thought show?",
    [
      [
        "High self-esteem",
        "This is a judgment of overall worth rather than of one task.",
      ],
      ["High agreeableness", "This concerns being kind and cooperative."],
      [
        "Reciprocal determinism",
        "This concerns how thoughts, behavior, and environment affect each other.",
      ],
      ["High self-efficacy", null],
    ],
    "A",
    "She believes that she can succeed at a certain task.",
    "Efficacy is about a task. Esteem is about worth.",
  ),
  question(
    "big-five",
    1,
    "easy",
    "Chloe plans her week in advance, turns in work early, and keeps her promises. On which Big Five trait would she most likely score high?",
    [
      ["Openness to experience", "This concerns curiosity and new ideas."],
      ["Conscientiousness", null],
      ["Extraversion", "This concerns energy around other people."],
      ["Emotional stability", "This concerns being calm and secure."],
    ],
    "A",
    "She is organized and dependable.",
    "Conscientious people do what they said they would do.",
  ),
  question(
    "reciprocal",
    1,
    "easy",
    "Which example shows reciprocal determinism?",
    [
      [
        "Ali likes art, so he joins an art club, and the club makes him like art more.",
        null,
      ],
      [
        "Ali was born with a talent for art, which nothing in his life has changed.",
        "There is no two-way influence here.",
      ],
      [
        "Ali is afraid of failure because of a memory that he is not aware of.",
        "This is a psychodynamic explanation.",
      ],
      [
        "Ali scores high in openness on two tests taken a year apart.",
        "This shows a stable trait.",
      ],
    ],
    "D",
    "His thoughts affect his behavior, his behavior changes his environment, and the environment affects his thoughts.",
    "Identify influence that comes back to where it started.",
  ),
  question(
    "big-five",
    3,
    "medium",
    "A psychologist uses factor analysis on answers to a questionnaire. Based on the table, which of the following conclusions fits best?",
    [
      [
        "All four items measure one trait.",
        "The two pairs have almost no relationship with each other.",
      ],
      [
        "Each item measures a different trait.",
        "Two pairs of items are strongly related.",
      ],
      ["The items measure two different traits.", null],
      [
        "Liking parties causes people to talk a lot.",
        "A correlation does not show a cause.",
      ],
    ],
    "A",
    "Answers about parties and talking go together, and answers about neatness and deadlines go together. The two groups are not related.",
    "Group the items with strong correlations. Then count the groups.",
    factors,
  ),
  question(
    "the-self",
    1,
    "medium",
    "Diego describes himself as “a good friend, a goalkeeper, and someone who loves old movies.” What is he describing?",
    [
      ["His self-concept", null],
      ["His self-efficacy", "He is not saying that he can succeed at a task."],
      ["His locus of control", "He is not saying who controls what happens to him."],
      [
        "His self-actualizing tendency",
        "This is a push to grow rather than a description.",
      ],
    ],
    "B",
    "Self-concept is how a person sees himself or herself.",
    "It answers the question “Who am I?”",
  ),
  question(
    "big-five",
    2,
    "medium",
    "How do trait theorists usually assess personality?",
    [
      [
        "With unclear pictures that a person describes",
        "This is a projective test, used in psychodynamic theory.",
      ],
      [
        "With open conversations about personal growth",
        "This is typical of humanistic psychologists.",
      ],
      [
        "With brain scans taken while a person rests",
        "Scans are not the usual way to measure traits.",
      ],
      ["With questionnaires that have fixed answers", null],
    ],
    "A",
    "Personality inventories ask everyone the same items, so scores can be compared.",
    "Match the method with the theory: hidden thoughts, growth, or traits.",
  ),
  question(
    "reciprocal",
    1,
    "medium",
    "A shy teenager avoids parties. As a result, she gets little practice in talking with new people, and she feels even less sure of herself. Which theory best explains this cycle?",
    [
      [
        "Trait theory",
        "It would describe her as low in extraversion, but it would not explain a cycle.",
      ],
      ["Psychodynamic theory", "It would look for an unconscious conflict."],
      ["Social-cognitive theory", null],
      [
        "Humanistic theory",
        "It would look at whether she is accepted without conditions.",
      ],
    ],
    "A",
    "Her thoughts, her behavior, and her environment keep influencing each other.",
    "A cycle with thoughts, actions, and surroundings points to reciprocal determinism.",
  ),
  question(
    "big-five",
    3,
    "medium",
    "In a study, extraversion scores at age 20 and at age 50 have a correlation of +0.60. Which of the following statements is best supported?",
    [
      [
        "A person’s level of extraversion does not change at all after age 20.",
        "A correlation of +0.60 leaves room for a good deal of change.",
      ],
      ["People who were more extraverted at 20 tended to be so at 50.", null],
      [
        "60% of people had the same score at both ages.",
        "A correlation is not a percent of people.",
      ],
      [
        "Becoming older causes people to be more extraverted.",
        "The correlation compares positions within the group and shows no cause.",
      ],
    ],
    "A",
    "A strong positive correlation means that people tended to keep their place compared with others.",
    "The trait is fairly stable, but it is not fixed.",
  ),
  question(
    "the-self",
    2,
    "hard",
    "A researcher wants to raise self-efficacy for math. Students are randomly assigned to solve either problems that slowly become harder or problems that are very difficult from the start. What should she measure to test her idea most directly?",
    [
      ["How much the students like themselves as people", "This is self-esteem."],
      ["How sure the students are that they can solve new math problems", null],
      [
        "How outgoing the students are with all of the others in their math class",
        "This is extraversion.",
      ],
      [
        "How many years of math the students have already taken",
        "This describes the students before the study.",
      ],
    ],
    "A",
    "Self-efficacy is a belief about success at a certain task, so the measure must ask about math problems.",
    "The measure should match the definition of the concept word for word.",
  ),
  question(
    "big-five",
    4,
    "hard",
    "A critic of trait theory says, “Behavior depends on the situation and not on traits.” Which finding best defends trait theory against this claim?",
    [
      [
        "Most people act more politely at a job interview than at home.",
        "This supports the critic.",
      ],
      [
        "People can name the trait words that best describe their friends.",
        "Naming traits does not show that they predict behavior.",
      ],
      [
        "Some people’s behavior is different on two different days.",
        "This also supports the critic.",
      ],
      ["Trait scores predict a person’s average behavior over many situations.", null],
    ],
    "B",
    "A trait may not predict what a person does in one moment. If it predicts the average, then it describes something real and lasting.",
    "The defense must show consistency across situations.",
  ),
]);
