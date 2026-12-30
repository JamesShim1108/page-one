import { bank as build, question, stimulus, table } from "../../../kit.js";

const boring = stimulus(
  table(
    "Mean rating of a dull task, from 1 (not enjoyable) to 10 (very enjoyable) (data made up for practice)",
    ["Group", "Mean rating"],
    [
      ["Paid $1 to tell the next person that the task was fun", "6.4"],
      ["Paid $20 to tell the next person that the task was fun", "3.5"],
      ["Not asked to say anything", "3.3"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "thought-feeling-action",
    1,
    "easy",
    "A store owner refuses to interview anyone over the age of 50. Of which concept is this an example?",
    [
      ["A stereotype", "A stereotype is a thought, such as “older people are slow.”"],
      ["Discrimination", null],
      ["An implicit attitude", "The owner acts openly. The question describes behavior."],
      [
        "Cognitive dissonance",
        "The information provided does not show a conflict or any discomfort.",
      ],
    ],
    "A",
    "Refusing to interview people because of their group is an action.",
    "Thought, feeling, or action? A refusal is an action.",
  ),
  question(
    "implicit-attitudes",
    1,
    "easy",
    "Fans of one team say, “Our fans are all kinds of people, but fans of the other team are all the same.” What does this demonstrate?",
    [
      [
        "The just-world phenomenon",
        "This is the belief that people get what they deserve.",
      ],
      ["Belief perseverance", "No evidence against the belief is given."],
      ["Out-group homogeneity bias", null],
      ["Cognitive dissonance", "The fans show no conflict between two thoughts."],
    ],
    "B",
    "Members of the other group seem more alike than members of one’s own group.",
    "“Homogeneity” means sameness. The out-group is the group that is not yours.",
  ),
  question(
    "keep-or-change",
    1,
    "easy",
    "Omar sees strong evidence that his favorite diet does not work, but he believes in it as much as before. What does this demonstrate?",
    [
      ["Belief perseverance", null],
      [
        "Cognitive dissonance leading to a change of attitude",
        "His attitude has not changed.",
      ],
      ["Ethnocentrism", "This concerns judging other cultures."],
      ["In-group bias", "This concerns favoring one’s own group."],
    ],
    "B",
    "He holds on to a belief in spite of evidence against it.",
    "To persevere is to keep going. The belief keeps going.",
  ),
  question(
    "keep-or-change",
    1,
    "medium",
    "Ana thinks of herself as kind, but she laughed when a classmate was teased. She now tells herself, “It was only a joke, and he did not mind.” Which concept best explains her new thought?",
    [
      ["The just-world phenomenon", "She does not say that he deserved it."],
      [
        "Confirmation bias",
        "She is not looking for evidence for something she already believed.",
      ],
      ["Out-group homogeneity bias", "She does not describe a group as all alike."],
      ["Cognitive dissonance", null],
    ],
    "B",
    "Her action conflicts with her view of herself. The new thought makes the action seem harmless and reduces the discomfort.",
    "Find the conflict first: “I am kind,” but “I laughed.”",
  ),
  question(
    "implicit-attitudes",
    1,
    "medium",
    "After reading about a family that lost its home, a man says, “They must have been careless with money.” He has no information about the family. What does his comment show best?",
    [
      ["In-group bias", "He does not favor a group of his own."],
      ["The just-world phenomenon", null],
      ["Ethnocentrism", "He is not judging another culture."],
      ["Belief perseverance", "He was not shown evidence against his belief."],
    ],
    "A",
    "He assumes that people who suffer have done something to cause it.",
    "The comment makes the world seem fair by blaming the family.",
  ),
  question(
    "keep-or-change",
    3,
    "medium",
    "Participants did a dull task. Two groups were paid to say that it was fun, and then all rated it. Which explanation best fits the results?",
    [
      [
        "A large reward makes a dull task more enjoyable.",
        "The $20 group rated it almost as low as the group that said nothing.",
      ],
      [
        "Saying aloud that a task is fun always changes a person’s real opinion.",
        "It did not for the $20 group.",
      ],
      ["With little pay to excuse the lie, the $1 group changed its attitude.", null],
      [
        "The $1 group had a more interesting task than the other groups.",
        "All the groups did the same task.",
      ],
    ],
    "B",
    "A payment of $20 explains the lie, so there is little conflict. A payment of $1 does not, so those participants reduced the dissonance by deciding that the task was enjoyable.",
    "Determine who had a good reason for lying. Those without one had to change something else.",
    boring,
  ),
  question(
    "implicit-attitudes",
    2,
    "medium",
    "Why might a researcher use a timed sorting task and not a survey to study implicit attitudes?",
    [
      [
        "Surveys cannot be given to large groups.",
        "Surveys are often used with large groups.",
      ],
      [
        "A timed task can show the researcher what caused the attitude.",
        "A task can measure an attitude, but it does not show its cause.",
      ],
      ["People may not know or may not admit such attitudes.", null],
      [
        "A timed task makes random assignment unnecessary.",
        "The type of measure does not replace random assignment.",
      ],
    ],
    "B",
    "A survey can report only what people are aware of and willing to say. Fast responses are harder to control.",
    "“Implicit” means not stated. A survey asks for statements.",
  ),
  question(
    "thought-feeling-action",
    1,
    "medium",
    "Which sequence correctly progresses from stereotype to prejudice to discrimination?",
    [
      [
        "“Artists are lazy.” Disliking artists. Refusing to rent a room to an artist.",
        null,
      ],
      [
        "Disliking artists. “Artists are lazy.” Refusing to rent a room to an artist.",
        "This starts with the feeling, which is prejudice.",
      ],
      [
        "Refusing to rent a room to an artist. Disliking artists. “Artists are lazy.”",
        "This is the reverse order.",
      ],
      [
        "“Artists are lazy.” Refusing to rent a room to an artist. Disliking artists.",
        "The action comes before the feeling here.",
      ],
    ],
    "D",
    "The thought about a group is the stereotype, the negative feeling is the prejudice, and the unfair act is the discrimination.",
    "Label each part as a thought, a feeling, or an action.",
  ),
  question(
    "keep-or-change",
    2,
    "hard",
    "A researcher predicts that people who write an essay against their own opinion by choice will change their opinion more than people who are ordered to write it. What is the independent variable?",
    [
      ["How much the opinions change", "This is the dependent variable."],
      ["The topic of the essay", "The topic should be the same for both groups."],
      [
        "The opinions held before the study",
        "These are measured for comparison but not manipulated.",
      ],
      ["Whether people chose or were ordered", null],
    ],
    "A",
    "The researcher controls whether people feel that they had a choice. Choice should create more dissonance, since there is no order to blame.",
    "The independent variable is what differs between the groups by design.",
  ),
  question(
    "implicit-attitudes",
    4,
    "hard",
    "A school wants to reduce in-group bias between two clubs. Which finding would best support a plan to have them work together on one project?",
    [
      [
        "Members of both clubs say that they prefer their own club.",
        "This shows the bias but not how to reduce it.",
      ],
      [
        "Rival teams at a camp became friendlier after fixing the camp’s water supply together.",
        null,
      ],
      [
        "Teams that competed in games became less friendly over time.",
        "This concerns competition. It does not show that working together helps.",
      ],
      [
        "Clubs with more members tend to win more of the competitions at the school.",
        "This is not about attitudes toward another group.",
      ],
    ],
    "C",
    "The finding shows that a shared goal, one that needs both groups, can improve attitudes between them.",
    "The evidence should test the plan itself, which is working together.",
  ),
]);
