import { bank as build, question, stimulus, table } from "../../../kit.js";

const retest = stimulus(
  table(
    "Invented data for practice: a new test of problem-solving given to 100 adults",
    ["Check", "Correlation (r)"],
    [
      ["Scores in March and scores in April", "+0.92"],
      ["Scores on the test and ratings of problem-solving at work", "+0.07"],
    ],
  ),
);

export const bank = build("2.8", [
  question(
    "measuring",
    1,
    "easy",
    "A test gives people nearly the same score each time they take it. Which property does the test have?",
    [
      ["Validity", "Consistent scores can still measure the wrong thing."],
      ["Reliability", null],
      ["A growth mindset", "This is a belief that a person holds about ability."],
      [
        "General intelligence",
        "This is an ability that a person might have rather than a quality of a test.",
      ],
    ],
    "A",
    "Reliability is consistency. Getting similar scores twice is test-retest reliability.",
    "Consistent is reliable. Accurate is valid.",
  ),
  question(
    "achievement",
    1,
    "easy",
    "Which is an achievement test?",
    [
      [
        "A test used to predict who will do well in flight school",
        "This looks ahead, so it is an aptitude test.",
      ],
      [
        "A test of whether a person believes that ability can grow",
        "This measures a belief.",
      ],
      [
        "A test meant to show how fast a person could learn a new language",
        "This predicts future learning, so it is an aptitude test.",
      ],
      ["A final exam on the material in a chemistry course", null],
    ],
    "C",
    "Achievement tests measure what someone has already learned.",
    "Achievement looks back. Aptitude looks ahead.",
  ),
  question(
    "theories",
    1,
    "medium",
    "Spearman found that people who did well on one type of mental test tended to do well on others. What did he conclude?",
    [
      ["A single general ability underlies performance on many tasks", null],
      [
        "People have several separate intelligences, such as musical and spatial",
        "This is closer to Gardner’s view.",
      ],
      [
        "Intelligence has analytical, creative, and practical parts",
        "This is Sternberg’s view.",
      ],
      [
        "Mental tests cannot measure ability at all",
        "He used the tests as evidence for a general ability.",
      ],
    ],
    "B",
    "He called this general ability g.",
    "Scores that rise and fall together point to something shared. Separate intelligences would not predict that.",
  ),
  question(
    "measuring",
    1,
    "medium",
    "On an early intelligence test, a 10-year-old performs as well as a typical 12-year-old. Using the original formula, what is the child’s IQ?",
    [
      ["83", "This divides chronological age by mental age."],
      ["102", "This adds the 2-year difference to 100."],
      ["120", null],
      ["122", "This adds the two ages to 100."],
    ],
    "A",
    "IQ = mental age ÷ chronological age × 100 = 12 ÷ 10 × 100 = 120.",
    "Mental age goes on top. Performing above your age gives a number above 100.",
  ),
  question(
    "scores-and-society",
    1,
    "medium",
    "Average IQ scores rose in many countries over the twentieth century. Which explanation do psychologists consider most likely?",
    [
      [
        "Genes for intelligence spread quickly through the population",
        "Genes change far too slowly to explain a rise over a few generations.",
      ],
      [
        "Tests became easier each time that they were revised",
        "The rise appears when people of different generations take the same test.",
      ],
      [
        "People who took the tests knew the answers in advance",
        "This could not explain a steady rise in many countries.",
      ],
      ["Nutrition, health care, and schooling improved", null],
    ],
    "A",
    "This is the Flynn effect. Changes in the environment can happen within a few generations.",
    "Match the speed of the change with the cause. Environments change faster than genes do.",
  ),
  question(
    "measuring",
    3,
    "medium",
    "Based on the table, which of the following statements about the test is best supported?",
    [
      [
        "It is valid but not reliable.",
        "The correlation between the two dates is high, so it is reliable.",
      ],
      ["It is reliable but shows little evidence of validity.", null],
      [
        "It is both reliable and valid.",
        "Its scores have almost no relationship with problem-solving at work.",
      ],
      [
        "It is neither reliable nor valid.",
        "A correlation of +0.92 between two dates shows strong reliability.",
      ],
    ],
    "C",
    "Scores are consistent over a month (r = +0.92) but have almost no relationship to problem-solving at work (r = +0.07).",
    "Read each row as a separate question: is it consistent, and does it measure what it claims to?",
    retest,
  ),
  question(
    "measuring",
    2,
    "hard",
    "A school gives the same reasoning test in a quiet library to one class and in a noisy cafeteria to another, and then compares the classes. What is the main problem?",
    [
      ["The test was not given under standardized conditions", null],
      [
        "The test measures achievement and not aptitude",
        "The type of test is not what makes the comparison unfair.",
      ],
      ["The test has split-half reliability", "This would be a strength of the test."],
      [
        "The classes were not told their scores",
        "Learning the scores later has no effect on the comparison.",
      ],
    ],
    "B",
    "Different settings could cause the scores to differ. Standardization keeps the procedure and conditions the same for all.",
    "The problem is how the test was given rather than what type of test it is.",
  ),
  question(
    "scores-and-society",
    1,
    "medium",
    "Before a difficult math test, students in one group are reminded of a negative stereotype about their group’s math ability. They score lower than similar students who were not reminded. Which concept explains this?",
    [
      ["The Flynn effect", "This is a rise in scores over generations."],
      [
        "Stereotype lift",
        "This is a boost that comes from a negative stereotype about a different group.",
      ],
      ["Stereotype threat", null],
      ["Predictive validity", "This is how well a test predicts something else."],
    ],
    "B",
    "Worry about confirming a negative stereotype takes up attention and can lower performance.",
    "Threat lowers the scores of the group in the stereotype. Lift raises the scores of others.",
  ),
  question(
    "scores-and-society",
    4,
    "hard",
    "Someone claims, “This group’s average score is lower, so I know that this person from the group will score low.” Which response reasons best from what psychologists know?",
    [
      [
        "The claim is correct, because an average describes every member of a group.",
        "An average describes a group as a whole rather than each member.",
      ],
      [
        "The claim is correct, because group differences in scores are genetic.",
        "Environmental factors such as poverty and schooling affect scores, and this does not follow from an average.",
      ],
      [
        "The claim is incorrect, because intelligence tests never give the same result twice.",
        "Many intelligence tests are highly reliable.",
      ],
      [
        "The claim is incorrect, because scores vary far more within groups than between them.",
        null,
      ],
    ],
    "C",
    "With so much variation inside each group, knowing a person’s group tells you very little about that person’s score.",
    "The problem is the step from a group to one person. It is not that the tests are inconsistent.",
  ),
  question(
    "achievement",
    1,
    "hard",
    "After failing a quiz, Dee says, “I haven’t found a way to study this yet. I’ll try practice questions.” Her friend says, “I’m just not a science person.” Which of the following statements describes the two students best?",
    [
      [
        "Dee shows a fixed mindset, and her friend shows a growth mindset.",
        "This is reversed. Dee expects that a new strategy can change the result.",
      ],
      ["Dee shows a growth mindset, and her friend shows a fixed mindset.", null],
      [
        "Both show a growth mindset, because both want to do well.",
        "The friend treats ability in science as something that cannot change.",
      ],
      [
        "Both show stereotype threat, because both are worried about a quiz.",
        "Neither one mentions a stereotype about a group.",
      ],
    ],
    "C",
    "A growth mindset treats ability as something that can develop. A fixed mindset treats it as set.",
    "Listen for “yet.” It leaves room for change.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "theories",
    1,
    "medium",
    "A teacher says that a student has strong musical intelligence and weaker spatial intelligence. Whose theory does the teacher use?",
    [
      ["Howard Gardner’s multiple intelligences", null],
      [
        "Robert Sternberg’s three intelligences",
        "Sternberg’s three are analytical, creative, and practical.",
      ],
      [
        "Hermann Ebbinghaus’s forgetting curve",
        "This describes memory, not intelligence.",
      ],
      [
        "Charles Spearman’s general intelligence",
        "Spearman proposed one ability behind all tasks.",
      ],
    ],
    "D",
    "Gardner proposed several separate intelligences, including musical, spatial, and interpersonal.",
    "Match the names of the abilities to the theorist.",
    { bookOnly: true },
  ),
]);
