import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const v = stimulus(excerpts.veilPorch);

export const bank = build("7.2", [
  question(
    "crowd",
    1,
    "easy",
    "What do the people of the village notice about Mr. Hooper?",
    [
      ["He has come to the wrong building.", "He is walking to his own meeting-house."],
      ["He is wearing a black veil over his face.", null],
      ["He has not brushed his clothes.", "He is dressed “with due clerical neatness.”"],
      [
        "He is walking much faster than he usually does.",
        "He walks “at a slow and quiet pace.”",
      ],
    ],
    "A",
    "Everything else about him is as it should be. “There was but one thing remarkable in his appearance.”",
    "What is hanging from his forehead?",
    v,
  ),
  question(
    "crowd",
    1,
    "easy",
    "What does Goodman Gray say about the minister?",
    [
      [
        "“I can’t really feel as if good Mr. Hooper’s face was behind that piece of crape.”",
        "The sexton says this.",
      ],
      [
        "“He has changed himself into something awful only by hiding his face.”",
        "An old woman says this.",
      ],
      ["“Of a certainty it is good Mr. Hooper.”", "The sexton says this."],
      ["“Our parson has gone mad!”", null],
    ],
    "A",
    "Three people speak, and each goes a step beyond the last: from doubt, to dislike, to a verdict.",
    "Which speaker cries out?",
    v,
  ),
  question(
    "crowd",
    1,
    "easy",
    "How can a group act as a character in a story?",
    [
      ["By wanting, fearing, or judging as one.", null],
      ["Only if the group is larger than ten people.", "No number is needed."],
      ["Only if every member of the group has a name.", "The members may be nameless."],
      [
        "By speaking in the same words at the same time.",
        "This can happen, but it is not needed.",
      ],
    ],
    "C",
    "A town, a family, or a crowd may have an attitude of its own, and it can push against the main character as hard as any person.",
    "Consider a school, or a neighborhood. Can it have an opinion?",
  ),
  question(
    "attitude",
    1,
    "medium",
    "The veil “seemed to consist of two folds of crape.” The narrator says that the cause of the amazement “may appear sufficiently slight.” Why does the narrator point this out?",
    [
      [
        "to show that the villagers cannot see very well from where they are standing",
        "They see it clearly.",
      ],
      [
        "to show that the veil had cost very little and was badly made",
        "Its price is not the point.",
      ],
      ["to make us notice how large the reaction is, compared with its cause", null],
      [
        "to show that the minister has worn the veil for many years",
        "It is new, and this is why they stare.",
      ],
    ],
    "A",
    "A little cloth has upset a whole village. If the cloth is not the reason, the reason must be in the village.",
    "Which is larger, the veil or the fuss?",
    v,
  ),
  question(
    "attitude",
    1,
    "medium",
    "“With one accord they started.” What does this phrase tell us about the villagers?",
    [
      [
        "that they had agreed beforehand to surprise the minister",
        "They are the ones who are surprised.",
      ],
      [
        "that they all began to walk home at the same moment",
        "“Started” here means jumped.",
      ],
      [
        "that they were musicians who had been waiting to begin",
        "“Accord” here means agreement.",
      ],
      ["that they respond as though they were a single body", null],
    ],
    "A",
    "Nobody decides to be shocked. The shock passes through them all at once.",
    "How many people jump, and how many times?",
    v,
  ),
  question(
    "attitude",
    1,
    "medium",
    "Mr. Hooper nods “kindly” to the people on the steps, but “his greeting hardly met with a return.” What does this demonstrate?",
    [
      [
        "that Mr. Hooper has been unkind to his people in the past",
        "They call him “good Mr. Hooper.”",
      ],
      [
        "that he has not changed toward them, while they have already changed toward him",
        null,
      ],
      [
        "that the villagers have not seen him, because they are looking at the ground",
        "They cannot stop looking at him.",
      ],
      [
        "that it was not the custom to greet a minister on a Sunday",
        "The passage suggests that it was.",
      ],
    ],
    "A",
    "He behaves as he always has. The distance has come from their side.",
    "Who has moved away from whom?",
    v,
  ),
  question(
    "reveal",
    1,
    "medium",
    "The sexton asks, “But what has good Parson Hooper got upon his face?” Nobody puts the question to the minister himself. What does this suggest about the group?",
    [
      [
        "that they already know the answer and do not want to say it",
        "They are truly puzzled.",
      ],
      [
        "that they think that the minister cannot hear them",
        "He is walking toward them.",
      ],
      ["that they would rather talk about him than talk to him", null],
      [
        "that they have decided to forgive him for what he has done",
        "They have not thought about forgiving.",
      ],
    ],
    "D",
    "The question goes around the porch and never reaches the only person who could answer it.",
    "Whom do they ask? Whom could they have asked?",
    v,
  ),
  question(
    "reveal",
    1,
    "medium",
    "A family stops talking whenever the youngest son comes into the room. What does this tell a careful reader?",
    [
      ["that the group has a secret, or a judgment, that shuts him out", null],
      [
        "that the family has nothing interesting to talk about",
        "They were talking until he came in.",
      ],
      [
        "that the son has a loud voice and likes to interrupt",
        "The silence comes from the family.",
      ],
      [
        "that the author has forgotten to write any dialogue for this scene",
        "The silence has been put there on purpose.",
      ],
    ],
    "C",
    "How a group treats a person shows what the group believes about him, and it may soon change what he believes about himself.",
    "When do people stop talking as you come in?",
  ),
  question(
    "reveal",
    1,
    "hard",
    "“He has changed himself into something awful only by hiding his face.” What does the old woman’s remark reveal, perhaps more than she knows?",
    [
      [
        "that she has always disliked the minister and is glad of an excuse to say so",
        "Nothing suggests an old dislike.",
      ],
      [
        "that what frightens her is not anything she sees, but that something is being kept from her",
        null,
      ],
      [
        "that she has guessed the reason for the veil and will not tell anyone",
        "She has no explanation.",
      ],
      [
        "that the minister’s face had been frightening before he covered it",
        "They knew it and liked it.",
      ],
    ],
    "D",
    "The word “only” gives it away. He has done nothing but cover himself. The awful thing is supplied by the person who looks.",
    "What has he added to himself? What has she added?",
    v,
  ),
  question(
    "reveal",
    7,
    "hard",
    "Which of the following claims about the villagers is the strongest?",
    [
      [
        "The villagers are important characters, because they appear at the beginning of the story.",
        "Position alone does not make them important.",
      ],
      [
        "The villagers are surprised, confused, and a little afraid when they see the black veil.",
        "This lists their feelings.",
      ],
      [
        "The villagers represent society, and society often judges people who are different.",
        "This could be said about many stories.",
      ],
      [
        "Hawthorne lets the village show us its face at the very moment when the minister hides his.",
        null,
      ],
    ],
    "A",
    "It turns the scene around. We are meant to be looking at the veil, and we learn about the people who are staring.",
    "Which one says something surprising that the passage can prove?",
    v,
  ),
]);
