import { bank as build, question, stimulus, table } from "../../../kit.js";

const letters = stimulus(
  table(
    "Mean life satisfaction from 1 to 10 in a study with random assignment (data made up for practice)",
    ["Group", "Before", "After 1 week", "After 6 months"],
    [
      ["Wrote one thank-you letter", "6.1", "7.4", "6.2"],
      ["Listed three good things every week", "6.0", "6.7", "7.1"],
      ["Wrote about daily events", "6.1", "6.2", "6.1"],
    ],
  ),
);

export const bank = build("5.2", [
  question(
    "the-field",
    1,
    "easy",
    "What do positive psychologists study?",
    [
      [
        "The causes and symptoms of the major psychological disorders",
        "This is the work of clinical researchers.",
      ],
      ["The unconscious conflicts of childhood", "This belongs to psychodynamic theory."],
      ["The factors that lead to well-being and resilience", null],
      [
        "The reflexes that animals are born with",
        "This belongs to biology and learning.",
      ],
    ],
    "A",
    "The field studies what helps people live well.",
    "It asks what goes right rather than what goes wrong.",
  ),
  question(
    "what-helps",
    1,
    "easy",
    "After a serious accident, Mateo says that he feels closer to his family and enjoys small things more than before. What does he describe?",
    [
      ["Posttraumatic growth", null],
      [
        "Eustress",
        "This is stress that motivates. He describes a lasting change after a trauma.",
      ],
      [
        "Subjective well-being",
        "This is a judgment of one’s life in general rather than a change after trauma.",
      ],
      ["Problem-focused coping", "He is not describing steps to solve a problem."],
    ],
    "C",
    "He reports positive changes after a trauma.",
    "The name gives the order: after (post) a trauma comes growth.",
  ),
  question(
    "what-helps",
    1,
    "easy",
    "According to research, which activity is likely to raise subjective well-being?",
    [
      [
        "Comparing yourself with people who have more",
        "Upward comparison often lowers well-being.",
      ],
      [
        "Avoiding all stressful situations",
        "Some stress is useful, and avoidance can limit a person’s life.",
      ],
      [
        "Thinking about past mistakes each night",
        "Going over mistakes again and again is linked with lower mood.",
      ],
      ["Expressing gratitude", null],
    ],
    "B",
    "People who express thanks tend to report greater well-being.",
    "The question asks about an activity that has been tested, and gratitude is the best-known example.",
  ),
  question(
    "what-helps",
    1,
    "medium",
    "Sofia is proud of her love of learning, and she feels most like herself when she reads about new subjects. In positive psychology, what does love of learning represent for her?",
    [
      ["A defense mechanism", "It does not protect her from anxiety."],
      ["A signature strength", null],
      [
        "An extrinsic motivation",
        "She reads for her own pleasure rather than for a reward.",
      ],
      [
        "A stage of the general adaptation syndrome",
        "This concerns the body’s response to stress.",
      ],
    ],
    "A",
    "It is a good quality that she sees as part of who she is.",
    "A signature is personal. The strength feels like “the real me.”",
  ),
  question(
    "what-helps",
    3,
    "medium",
    "Which of the following statements about the results is best supported?",
    [
      [
        "The letter had a large effect that lasted for six months.",
        "The letter group returned to 6.2, close to its starting score.",
      ],
      [
        "Writing about daily events raised life satisfaction the most.",
        "That group hardly changed.",
      ],
      ["The weekly list had a smaller early effect, but its effect lasted.", null],
      [
        "None of the activities changed life satisfaction.",
        "Two groups rose after one week.",
      ],
    ],
    "A",
    "The list group rose by 0.7 after a week, less than the letter group’s 1.3. After six months it was at 7.1, while the letter group was back at 6.2.",
    "Read across each row, and compare the last column with the first.",
    letters,
  ),
  question(
    "the-field",
    2,
    "medium",
    "Why did the researchers in the study of letters and lists include a group that wrote about daily events?",
    [
      ["To see whether writing of any kind raises life satisfaction", null],
      [
        "To make sure that the sample represented all adults",
        "This depends on how participants were chosen.",
      ],
      ["To give some participants an easier task", "Ease was not the purpose."],
      [
        "To measure life satisfaction in a different way",
        "All the groups were measured with the same scale.",
      ],
    ],
    "B",
    "This is a control group. It also writes, so a difference must come from what the others wrote about.",
    "A good control group does everything that the others do, except the part that is being tested.",
    letters,
  ),
  question(
    "the-field",
    1,
    "medium",
    "Two people have the same income, health, and family situation. One rates her life 9 out of 10, and the other rates his 5. What does this demonstrate about well-being?",
    [
      [
        "One of them must be giving a false answer to the researchers’ question.",
        "Two people can see similar lives in different ways.",
      ],
      [
        "Well-being depends only on income and health.",
        "These are the same for both, but the ratings differ.",
      ],
      [
        "Ratings cannot be used in research on well-being.",
        "Self-reports are the usual way to measure it.",
      ],
      ["It is subjective, because each person judges his or her own life.", null],
    ],
    "C",
    "Subjective well-being is a personal judgment, so equal conditions do not lead to equal ratings.",
    "Subjective does not mean false. It means that it is seen from the inside.",
  ),
  question(
    "what-helps",
    1,
    "medium",
    "Which example fits the virtue of temperance?",
    [
      [
        "A firefighter enters a burning house to save a child.",
        "Bravery belongs to courage.",
      ],
      ["A student forgives a friend who broke a promise.", null],
      [
        "A scientist spends years studying one type of bird.",
        "Curiosity and love of learning belong to wisdom.",
      ],
      [
        "A captain divides the work fairly among the team.",
        "Fairness and leadership belong to justice.",
      ],
    ],
    "D",
    "Temperance includes forgiveness and self-control, which keep a person from going too far.",
    "Temperance is about holding back, as when a person lets go of anger.",
  ),
  question(
    "the-field",
    2,
    "hard",
    "A study finds that people who are more grateful sleep better. The researchers measured both with questionnaires on one day. Which limitation matters most for the claim “gratitude improves sleep”?",
    [
      ["The study had no independent variable that the researchers controlled.", null],
      [
        "The participants knew that they were in a study.",
        "This is true of most studies and does not decide the question of cause.",
      ],
      [
        "Gratitude cannot be measured with a questionnaire.",
        "Questionnaires are a common measure of gratitude.",
      ],
      [
        "The researchers did not include any people with psychological disorders.",
        "This limits who the result applies to rather than the claim about cause.",
      ],
    ],
    "D",
    "This is a correlation. Better sleep might make people more grateful, or something else might cause both.",
    "The word “improves” claims a cause, so ask whether anything was manipulated.",
  ),
  question(
    "what-helps",
    4,
    "hard",
    "A school plans to teach students to use their signature strengths. A critic says that any gain will be only a short-term effect of trying something new. Which evidence best answers the critic?",
    [
      [
        "Students say that the first lesson was more fun than their usual classes.",
        "This is what the critic would expect.",
      ],
      [
        "Teachers believe that students have many strengths.",
        "A belief does not show an effect.",
      ],
      [
        "Students in the program had higher well-being after one year than a group that tried another new activity.",
        null,
      ],
      [
        "The program is used by more than one hundred schools in the country.",
        "Popularity does not show that it works.",
      ],
    ],
    "A",
    "The comparison group also did something new, and the gain lasted for a year. Therefore, novelty is not a good explanation.",
    "The critic makes two points: short-term, and new. The evidence must answer both.",
  ),
]);
