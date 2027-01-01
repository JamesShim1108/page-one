import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "How attitudes form and change, including stereotypes, prejudice, and cognitive dissonance.",
  minutes: 10,
  learningGoals: [
    "4.2.A Explain how stereotypes and implicit attitudes contribute to the behaviors and mental processes of prejudice and discrimination.",
    "4.2.B Explain how belief perseverance and cognitive dissonance apply to attitude formation and change.",
  ],
  bigIdea:
    "Attitudes save us thinking time, and that is their danger. We keep them without checking, and we defend them when we should not.",
  context:
    "The last topic was about judging one person. This one is about judging whole groups, and about holding on to a judgment.",
  sections: [
    section(
      "thought-feeling-action",
      "A thought, a feeling, and an action.",
      [
        "A stereotype is a general idea about a group. Stereotypes make thinking easier, because you do not have to study each person. But they are often wrong about the person in front of you.",
        table(
          "Three words that are easy to confuse",
          ["Word", "What it is", "Example"],
          [
            ["Stereotype", "A thought about a group", "“Teenagers are bad drivers.”"],
            [
              "Prejudice",
              "A feeling or attitude toward a group, usually negative",
              "Disliking teenagers",
            ],
            [
              "Discrimination",
              "An action against members of a group",
              "Refusing to rent a car to a careful 19-year-old",
            ],
          ],
        ),
        "These can lead from one to the next, but they do not have to. A person can know a stereotype and refuse to act on it.",
      ],
      "Stereotype: thought. Prejudice: attitude. Discrimination: behavior.",
    ),
    section(
      "implicit-attitudes",
      "Attitudes that we may not know we have.",
      [
        "An implicit attitude is one that a person holds without being aware of it, or does not admit. It can still show in quick choices, such as where to sit or whom to call on.",
        sort(
          "Which pattern is it?",
          "Match each thought with its name.",
          [
            "Just-world phenomenon",
            "Out-group homogeneity bias",
            "In-group bias",
            "Ethnocentrism",
          ],
          [
            [
              "“He was robbed. He must have done something to deserve it.”",
              0,
              "It assumes that people get what they deserve.",
            ],
            [
              "“We are all different, but they are all the same.”",
              1,
              "The other group looks more alike than one’s own.",
            ],
            [
              "“I would pick someone from my own school for the job.”",
              2,
              "It favors a member of one’s own group.",
            ],
            [
              "“They eat with their hands? That is the wrong way to eat.”",
              3,
              "It uses one’s own culture as the standard for others.",
            ],
          ],
        ),
        [
          "Why the just-world idea is attractive",
          "If bad things happen only to people who deserve them, then you are safe. The belief protects us, but it also leads us to blame victims.",
        ],
      ],
      "Our own group seems varied and right. Other groups seem alike and strange.",
    ),
    section(
      "keep-or-change",
      "Why attitudes stay, and why they change.",
      [
        "Belief perseverance is holding on to a belief after the evidence has turned against it. Confirmation bias helps: we look for facts that agree with us, and we pass over the rest.",
        "Cognitive dissonance works the other way. It is the discomfort of holding two thoughts that conflict, or of acting against your beliefs. To feel better, people change one of them. Often it is easier to change the attitude than to undo the action.",
        order(
          "Follow the dissonance",
          "Nia believes that fast fashion is harmful. Then she buys five cheap shirts. Put the steps in order.",
          [
            "She holds a belief: fast fashion is harmful",
            "She acts against it by buying the shirts",
            "She feels uncomfortable, because the two do not fit",
            "She looks for a way to make them fit",
            "She changes her attitude: “One order does not matter”",
          ],
          "She could also reduce the discomfort by returning the shirts. Either way, dissonance is what pushes her to change.",
        ),
        [
          "Opposite directions",
          "Perseverance keeps a belief the same in spite of evidence. Dissonance makes a belief or a behavior change because of a conflict.",
        ],
      ],
      "Perseverance resists change. Dissonance pushes for it.",
    ),
  ],
  terms: {
    Stereotype: "A general idea about a group of people.",
    Prejudice:
      "An unfair attitude or feeling, usually negative, toward a group and its members.",
    Discrimination: "Unfair behavior toward members of a group.",
    "Implicit attitude": "An attitude that a person is not aware of or does not admit.",
    "Just-world phenomenon": "The belief that people get what they deserve.",
    "Out-group homogeneity bias":
      "Seeing members of other groups as more alike than they are.",
    "In-group bias": "Favoring members of one’s own group.",
    Ethnocentrism: "Judging other cultures by the standards of one’s own.",
    "Belief perseverance": "Holding on to a belief in spite of evidence against it.",
    "Confirmation bias":
      "Looking for and noticing evidence that agrees with what one believes.",
    "Cognitive dissonance":
      "Discomfort caused by a conflict between thoughts, or between a belief and an action.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the conflict",
      body: "To earn a point for cognitive dissonance, name both sides of the conflict, the discomfort, and the change that reduces it. “He felt bad” is not enough.",
      transferQuestion:
        "A student who thinks that cheating is wrong copies one answer. Later she says, “Everyone does it.” Explain this with cognitive dissonance.",
      feedback:
        "Her belief (cheating is wrong) conflicts with her action (copying). The conflict is uncomfortable, so she changes her attitude to make copying seem acceptable.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
