import { bank as build, question, stimulus, table } from "../../../kit.js";

const helpers = stimulus(
  table(
    "Percent of participants who went for help within two minutes (data made up for practice)",
    [
      "Number of people the participant believed could hear the emergency",
      "Went for help",
    ],
    [
      ["Only the participant", "84%"],
      ["The participant and 1 other", "60%"],
      ["The participant and 4 others", "33%"],
    ],
  ),
);

export const bank = build("4.3", [
  question(
    "in-groups",
    1,
    "easy",
    "Four students share one grade for a project. Each does less work than he or she would do alone. What does this demonstrate?",
    [
      [
        "Social facilitation",
        "This is better performance on easy tasks in front of others.",
      ],
      ["Group polarization", "This concerns opinions that become more extreme."],
      ["Social loafing", null],
      [
        "Conformity",
        "They are not changing to match an opinion or an action of the group.",
      ],
    ],
    "A",
    "Each person’s effort drops because the work and the grade are shared.",
    "A loaf is lazy time. Loafing is less effort in a group.",
  ),
  question(
    "persuasion",
    1,
    "easy",
    "A volunteer asks a neighbor to sign a short petition. A week later, she asks the neighbor to spend a Saturday helping. Which technique is she using?",
    [
      ["Foot-in-the-door", null],
      ["Door-in-the-face", "This starts with a request that is too large."],
      [
        "The central route",
        "This concerns careful thought rather than the order of requests.",
      ],
      [
        "The halo effect",
        "This is about one good quality affecting your view of others.",
      ],
    ],
    "B",
    "She begins with a small request and follows it with a larger one.",
    "A foot in the door is a small start. A door in the face is a refusal.",
  ),
  question(
    "norms-and-influence",
    1,
    "easy",
    "At a formal dinner, Sam does not know which fork to use, so he watches the other guests and copies them. What does this demonstrate best?",
    [
      ["Obedience to authority", "No one gave him an order."],
      [
        "Normative social influence",
        "This would be copying them in order to be liked, though he knew the answer.",
      ],
      ["Deindividuation", "He is very aware of himself and of what he is doing."],
      ["Informational social influence", null],
    ],
    "B",
    "He is unsure, and he uses the behavior of others as information about what is correct.",
    "Determine why he copies them: to be right or to be liked?",
  ),
  question(
    "helping",
    3,
    "medium",
    "Participants in a study heard what they believed was an emergency in the next room. What do the results demonstrate best?",
    [
      [
        "Social facilitation, because others were present",
        "Helping fell when others were present, and it was not a practiced task.",
      ],
      ["The bystander effect", null],
      [
        "The social reciprocity norm",
        "The participants had received no help from the person.",
      ],
      ["Groupthink", "There was no group decision or wish for harmony."],
    ],
    "A",
    "As the number of people who could help rose from 1 to 5, the percent who helped fell from 84% to 33%.",
    "Read the trend: more people present, less help.",
    helpers,
  ),
  question(
    "norms-and-influence",
    1,
    "medium",
    "A participant hears six people give an answer that is clearly wrong. He gives the same answer aloud but writes down the correct one in private. What does this demonstrate best?",
    [
      ["Normative social influence", null],
      [
        "Informational social influence",
        "In private he gives the correct answer, so he was not convinced.",
      ],
      ["The false consensus effect", "He knows that the others do not agree with him."],
      ["Group polarization", "The group did not discuss an opinion that it shared."],
    ],
    "B",
    "He goes along in public to avoid standing out, but his real opinion has not changed.",
    "A difference between public and private answers points to the wish to be accepted.",
  ),
  question(
    "in-groups",
    1,
    "medium",
    "A beginner at darts throws worse than usual when a crowd gathers, but an expert throws better. Which idea explains both results?",
    [
      [
        "Social loafing",
        "This predicts less effort in shared work rather than different results for experts.",
      ],
      [
        "Deindividuation",
        "Both players know that they are being watched as individuals.",
      ],
      ["Social facilitation", null],
      ["The bystander effect", "No one here needs help."],
    ],
    "A",
    "An audience improves performance on well-learned tasks and hurts it on new or difficult ones.",
    "The effect of an audience depends on how well the task has been learned.",
  ),
  question(
    "in-groups",
    1,
    "medium",
    "Members of a committee privately doubt a plan, but no one speaks up, because the leader is excited and the group is proud of getting along. The plan fails. What does this demonstrate?",
    [
      [
        "Group polarization",
        "Their opinions did not become more extreme. They hid their doubts.",
      ],
      ["A social trap", "No one gained anything personally at the expense of the group."],
      [
        "Diffusion of responsibility",
        "This concerns who should act. Here the problem is silence for the sake of harmony.",
      ],
      ["Groupthink", null],
    ],
    "A",
    "The wish for harmony kept the members from questioning the plan.",
    "In polarization people say more extreme things. In groupthink they say nothing.",
  ),
  question(
    "persuasion",
    2,
    "medium",
    "A researcher compares two ads for the same phone. One lists test results, and the other shows a popular singer holding the phone. Attitudes are measured at once and again a month later. What does the elaboration likelihood model predict?",
    [
      [
        "Change from the ad with test results will last longer in people who think about it.",
        null,
      ],
      [
        "Change from the ad with the singer will last longer, because it is easier to remember.",
        "The peripheral route usually produces change that fades sooner.",
      ],
      [
        "Only the ad with the singer will change any attitudes at all.",
        "Both routes can change attitudes.",
      ],
      [
        "The two ads will have the same effect, because the phone is the same.",
        "The model says that the route matters.",
      ],
    ],
    "B",
    "Test results invite careful thought, which is the central route. Change through this route usually lasts.",
    "The model compares how people process a message rather than how much they like it.",
  ),
  question(
    "norms-and-influence",
    2,
    "hard",
    "Obedience studies like Milgram’s could not be repeated today in their original form. Which ethical problem is the primary reason?",
    [
      [
        "The participants were paid a small amount for their time.",
        "Payment is allowed.",
      ],
      ["The participants suffered great distress and were pushed to continue.", null],
      [
        "The researchers did not use a random sample of all adults.",
        "This limits generalization, but it is not an ethical problem.",
      ],
      [
        "The participants knew the true purpose of the study.",
        "They did not know it. They were deceived.",
      ],
    ],
    "C",
    "Current guidelines require protection from harm and a real chance to stop at any time.",
    "Separate problems of ethics from problems of sampling.",
  ),
  question(
    "in-groups",
    4,
    "hard",
    "A student argues, “Two rival clubs will get along better if they simply spend time together.” Which evidence best challenges this argument?",
    [
      [
        "Members of each club have friends in other schools.",
        "This does not address the two clubs.",
      ],
      [
        "The clubs became friendlier after they raised money for a shared bus.",
        "This supports working together, and it also involves time together.",
      ],
      [
        "Rival groups at a camp fought more when they only ate and watched films together.",
        null,
      ],
      [
        "The clubs have been rivals for more than twenty years.",
        "The length of the rivalry does not test the effect of time together.",
      ],
    ],
    "B",
    "If contact alone made things worse, then contact alone is not enough. Superordinate goals are what helped in such studies.",
    "The evidence must test contact without a shared goal.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "helping",
    1,
    "easy",
    "A neighbor once helped Dana move. Now Dana feels that she should help the neighbor move. Which norm explains this?",
    [
      [
        "The social responsibility norm",
        "This norm is about helping those in need, even if they can never repay us.",
      ],
      ["The bystander effect", "This effect makes people less likely to help."],
      ["The social reciprocity norm", null],
      [
        "Altruism",
        "Altruism is help that expects nothing in return, and it is not a norm about returning favors.",
      ],
    ],
    "A",
    "The social reciprocity norm says that we should help those who have helped us.",
    "Look for the favor that came first.",
    { bookOnly: true },
  ),
]);
