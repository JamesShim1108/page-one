import { bank as build, question } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "liberties-or-rights",
    1,
    "easy",
    "What do civil liberties protect people from?",
    [
      ["Unfair prices in private stores", "This is a matter for other laws."],
      ["Interference by the government", null],
      [
        "Discrimination by other private citizens",
        "This is the concern of civil rights laws.",
      ],
      ["Harm from enemies in other countries", "This is national defense."],
    ],
    "C",
    "They are limits on what the government may do to a person.",
    "Who is being told “hands off”?",
  ),
  question(
    "the-list",
    1,
    "easy",
    "Which amendment protects against unreasonable searches?",
    [
      ["First", "It protects expression and religion."],
      ["Fifth", "It protects people from having to testify against themselves."],
      ["Eighth", "It limits punishments."],
      ["Fourth", null],
    ],
    "B",
    "The police usually need a warrant based on probable cause.",
    "It is the first step when a person meets the criminal justice system.",
  ),
  question(
    "the-list",
    1,
    "easy",
    "Which is protected by the First Amendment?",
    [
      ["The right to petition the government", null],
      ["The right to a trial by jury", "This is in the Sixth and Seventh."],
      ["The right to remain silent", "This comes from the Fifth."],
      ["The right to keep and bear arms", "This is the Second."],
    ],
    "C",
    "The five freedoms are religion, speech, press, assembly, and petition.",
    "Which one is a way to speak to those in power?",
  ),
  question(
    "liberties-or-rights",
    1,
    "medium",
    "A state permits men, but not women, to serve on juries. What is the best way to describe the problem?",
    [
      [
        "It is mainly a civil liberties issue, because a trial is involved.",
        "The unfairness concerns who may serve rather than how the trial is run.",
      ],
      [
        "It is mainly a question of federalism, because a state made the rule.",
        "The state’s power is not the heart of the complaint.",
      ],
      ["It is mainly a civil rights issue, because a group is treated unequally.", null],
      [
        "It is no constitutional issue at all, because serving on a jury is a duty.",
        "Shutting a group out of a duty is still unequal treatment.",
      ],
    ],
    "A",
    "The law treats people differently because of sex, which raises the question of equal protection.",
    "Is the question “too much power?” or “equal treatment?”",
  ),
  question(
    "who-decides",
    1,
    "medium",
    "Why do the meanings of the first ten amendments keep changing in practice?",
    [
      ["Courts apply broad words to new situations.", null],
      [
        "Congress rewrites the amendments every ten years.",
        "The words have not been changed since 1791.",
      ],
      [
        "Each president may choose which ones to enforce.",
        "Presidents must uphold the Constitution.",
      ],
      ["The states vote on them again after each census.", "They were ratified once."],
    ],
    "C",
    "Words such as “unreasonable” and “cruel” must be read by judges in every new case.",
    "Who decides what “unreasonable” means?",
  ),
  question(
    "the-list",
    1,
    "medium",
    "Which amendment would a lawyer use to argue that people have a right that the Constitution does not name?",
    [
      ["The Third", "It deals with housing soldiers."],
      ["The Seventh", "It deals with juries in civil cases."],
      ["The Sixth", "It lists rights at a criminal trial."],
      ["The Ninth", null],
    ],
    "C",
    "It says that the list of rights is not complete.",
    "Which one speaks of rights that are not listed?",
  ),
  question(
    "who-decides",
    5,
    "hard",
    "Which of the following claims is best supported by the history of the Bill of Rights?",
    [
      [
        "It was written to give the national government more power over the states.",
        "It limits the national government.",
      ],
      ["It was a response to people who feared a strong national government.", null],
      [
        "It was added after the Civil War to protect formerly enslaved people.",
        "The amendments after the Civil War are the Thirteenth to the Fifteenth.",
      ],
      [
        "It was forced on the states by the Supreme Court in its first years.",
        "Congress proposed it, and the states ratified it.",
      ],
    ],
    "A",
    "Anti-Federalists demanded a list of rights, and supporters of the Constitution promised to add one.",
    "Recall the debate over ratification.",
  ),
  question(
    "liberties-or-rights",
    5,
    "hard",
    "“Protecting liberty sometimes means that the government should do less, and protecting equality sometimes means that it should do more.” Which pair best illustrates this statement?",
    [
      [
        "Banning a book, and banning a protest",
        "Both are cases of the government doing more to limit expression.",
      ],
      ["Building a road, and lowering a tax", "Neither concerns liberty or equality."],
      [
        "Letting a critic speak, and stopping a restaurant from refusing Black customers",
        null,
      ],
      [
        "Letting police search every car, and letting a school refuse some students because of religion",
        "The first weakens liberty, and the second weakens equality.",
      ],
    ],
    "D",
    "In the first, the government holds back. In the second, it steps in so that people are treated equally.",
    "Find one case of holding back and one of stepping in.",
  ),
]);
