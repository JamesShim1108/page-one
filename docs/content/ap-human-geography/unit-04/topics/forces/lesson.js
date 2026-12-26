import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.10", {
  summary:
    "Every state is in a tug-of-war with itself. Some things pull people together, and others pull them apart.",
  minutes: 7,
  learningGoals: [
    "SPS-4.C Explain how the concepts of centrifugal and centripetal forces apply at the state scale.",
  ],
  bigIdea:
    "Centripetal forces hold a state together, and centrifugal forces pull it apart. The same thing can be either one.",
  context:
    "This is the end of the story that began with devolution. It asks what becomes of the state.",
  sections: [
    section(
      "two-forces",
      "In or out?",
      [
        "Physics students have met these words. If you spin a ball on a string, the string pulls it toward the center. That is centripetal. Centrifugal is the pull that you feel outward. In geography, the center is the state.",
        sort(
          "Together or apart?",
          "Sort each one by its most likely effect on the state.",
          ["Centripetal", "Centrifugal"],
          [
            [
              "A national health service that everyone uses and trusts",
              0,
              "People share something of value.",
            ],
            [
              "Two regions with different languages and separate newspapers",
              1,
              "They have little contact with each other.",
            ],
            [
              "A football team with players from every region wins a championship",
              0,
              "People celebrate as one country.",
            ],
            [
              "Oil money that stays with a few families in the capital",
              1,
              "Other regions feel cheated.",
            ],
            [
              "A new railway to a poor, distant province",
              0,
              "It brings jobs and contact.",
            ],
            [
              "A government that bans a minority’s language in schools",
              1,
              "It may be meant to unite people but often makes the minority angry.",
            ],
          ],
        ),
        [
          "It depends on the place",
          "Religion holds Poland together and divided Yugoslavia. Language unites Japan and divides Belgium. Never write that a factor “is” centripetal without saying where and why.",
        ],
      ],
      "Centripetal: toward the center. Centrifugal: away.",
    ),
    section(
      "apart",
      "When the center does not hold",
      [
        "Strong centrifugal forces can lead to uneven development, since a government may spend money only on the regions that support it. They can lead to ethnic movements and to stateless nations that want a state.",
        "In the worst case, the result is a failed state. The government cannot keep order, collect taxes, or run schools, and armed groups take over. Somalia had no working central government for most of the 1990s and 2000s.",
      ],
      "Unequal, divided, or failed.",
    ),
    section(
      "together",
      "When it does",
      [
        "Governments try to build centripetal forces. They set up national holidays, put roads and power lines into poor regions, and teach a common history. If this works, services are more equal, and people share more of a culture.",
        "There is a dark side. Ethnonationalism is strong loyalty to one ethnic group. It can unite the majority and tell everyone else that they do not belong. A force that is centripetal for most of the people can be centrifugal for the rest.",
        order(
          "Follow the chain",
          "Put this story in order, from the cause to the result.",
          [
            "A mining region pays high taxes but gets few roads or schools.",
            "People there begin to feel that the state does not serve them.",
            "A regional party that uses the local language wins votes.",
            "The region demands its own parliament.",
            "The state gives it control of its schools and some of its taxes.",
          ],
          "A centrifugal force led to devolution. On the exam, give each step of a chain like this one.",
        ),
      ],
      "Ask who is brought together and who is left out.",
    ),
  ],
  terms: {
    "Centripetal force": "Something that unites the people of a state.",
    "Centrifugal force": "Something that divides the people of a state.",
    "Failed state":
      "A state whose government can no longer control its territory or provide basic services.",
    Ethnonationalism:
      "Strong loyalty to one’s own ethnic group as the basis of a nation.",
    "Uneven development": "Great differences in wealth and services between regions.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Same factor, two answers",
      body: "A country has one official language. It is the first language of 70 percent of the people.",
      transferQuestion:
        "Explain how the language can be a centripetal force and also a centrifugal one.",
      feedback:
        "Centripetal: a shared language lets people from all regions work, study, and vote together. Centrifugal: the other 30 percent may find it harder to get jobs or be treated fairly in court, and they may turn to leaders who promise self-rule. Say for whom each effect holds.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
