import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.8", {
  summary:
    "What makes people in one part of a country say, “We would be better off without you”?",
  minutes: 7,
  learningGoals: ["SPS-4.A Define factors that lead to the devolution of states."],
  bigIdea:
    "Regions pull away when they are cut off, are different, are treated badly, or think that they pay too much.",
  context:
    "The next three lessons are one story. This one gives the causes, the next one the challenges to the state, and the last one the results.",
  sections: [
    section(
      "define",
      "Terms that sound alike",
      [
        "Devolution is the movement of power downward, from the center to regions. It can be peaceful and partial, as when Scotland received its own parliament in 1999. It can also end in the breakup of the state.",
        table(
          "Three terms to keep apart",
          ["Term", "Who acts?", "What do they want?"],
          [
            [
              "Ethnic separatism",
              "a group inside a state",
              "to leave, or to govern itself",
            ],
            [
              "Ethnic cleansing",
              "a government or an armed group",
              "to drive out or destroy a people",
            ],
            [
              "Irredentism",
              "a neighboring state, or people who want to join it",
              "to take in land where its own people live",
            ],
          ],
        ),
      ],
      "Leave, drive out, or take in.",
    ),
    section(
      "factors",
      "What pulls a region away",
      [
        sort(
          "Find the factor",
          "Choose the factor that each case shows best.",
          [
            "Physical geography",
            "Ethnic separatism",
            "Economic or social problems",
            "Terrorism",
            "Irredentism",
          ],
          [
            [
              "The region is a chain of islands, a day by boat from the capital.",
              0,
              "Distance and water cut it off.",
            ],
            [
              "The richest region complains that its taxes pay for everyone else.",
              2,
              "Catalonia and northern Italy have both said so.",
            ],
            [
              "A group with its own language holds a vote on independence.",
              1,
              "A shared identity drives the demand.",
            ],
            [
              "A state sends troops across its border to “protect” people who speak its language.",
              4,
              "Russia gave this reason in Crimea in 2014.",
            ],
            [
              "Bombs in the capital push the government to talk with an armed group.",
              3,
              "Violence against civilians is used to win a political goal.",
            ],
          ],
        ),
        "Look for more than one. Catalonia has its own language, a strong economy, and a long history of self-rule. In Scotland, a separate identity met an argument about North Sea oil. A single factor seldom breaks up a state.",
        "Physical geography works quietly. The Basque country is hilly, and its people were hard to reach, which helped their language to survive. The language then became a reason to want self-rule.",
      ],
      "Most real cases have two or three factors.",
    ),
  ],
  terms: {
    "Ethnic separatism":
      "The wish of an ethnic group to separate from a larger state or to govern itself.",
    "Ethnic cleansing":
      "The removal of an ethnic group from an area by force, threats, or killing.",
    Irredentism:
      "A claim to land in another state because people of one’s own nation live there.",
    Terrorism: "Violence against civilians to spread fear and reach a political goal.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the place",
      body: "A question asks you to explain ONE factor that can lead to devolution.",
      transferQuestion:
        "Write an answer that has the factor, a real place, and the link to devolution.",
      feedback:
        "“Economic differences can lead to devolution. In Spain, many Catalans believe that their rich region pays more in taxes than it receives. This feeds demands for more control over their own money, and even for independence.” Without the last sentence, you have described a complaint and not devolution.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
