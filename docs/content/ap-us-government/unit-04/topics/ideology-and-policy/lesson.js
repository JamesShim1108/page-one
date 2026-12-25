import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.8", {
  summary:
    "Laws reflect the beliefs of the people who take part. Many of the hardest fights are between liberty and order.",
  minutes: 6,
  learningGoals: [
    "4.8.A Explain how U.S. political culture influences the formation, goals, and implementation of public policy over time.",
  ],
  bigIdea:
    "Policy follows the people who show up. When different people take part, or when their minds change, policy changes too.",
  context:
    "Link this topic with Unit 3. The same balance of liberty and order that courts weigh in cases is what lawmakers weigh in bills.",
  sections: [
    section(
      "who-shows-up",
      "Policy follows participation.",
      [
        "The United States is a democracy with a diverse society. So public policy at any moment reflects the attitudes and beliefs of the citizens who choose to take part at that time.",
        table(
          "How beliefs become law",
          ["Step", "Example: welfare in the 1990s"],
          [
            [
              "Beliefs shift",
              "More voters come to think that aid should be linked with work.",
            ],
            [
              "People act",
              "They vote, write, and give money. Both parties’ candidates respond.",
            ],
            [
              "Law changes",
              "In 1996, a Republican Congress passes a welfare law with work requirements and time limits. A Democratic president signs it.",
            ],
            [
              "Carrying it out",
              "States get block grants and write many of their own rules.",
            ],
          ],
        ),
        [
          "Who is missing?",
          "Older people vote more often than younger people. This is one reason that few lawmakers want to cut Social Security. A group that stays home has less effect on policy, even if polls show what it wants.",
        ],
      ],
      "Those who take part shape the policy.",
    ),
    section(
      "liberty-order",
      "Liberty and order.",
      [
        "Many policies trade some individual liberty for some social order, or the reverse. People draw the line in different places, and the line moves over time.",
        sort(
          "Which way does it lean?",
          "Decide what each policy gives more weight to.",
          ["Individual liberty", "Social order"],
          [
            [
              "Police may stop cars at random to check for drunk drivers.",
              1,
              "Safety on the road is put ahead of being left alone.",
            ],
            [
              "Police need a warrant to search a phone.",
              0,
              "Privacy is put ahead of speed.",
            ],
            [
              "A city sets a curfew for everyone after three nights of riots.",
              1,
              "It limits movement in order to restore calm.",
            ],
            [
              "A state lets adults use marijuana at home.",
              0,
              "It leaves the choice to each person.",
            ],
            [
              "Travelers must walk through a body scanner at the airport.",
              1,
              "It gives up some privacy for safety.",
            ],
          ],
        ),
        table(
          "The balance has moved",
          ["Time", "Policy", "Direction"],
          [
            [
              "1919",
              "In Schenck, the Court allows punishment for wartime speech.",
              "Toward order",
            ],
            [
              "1960s",
              "The Court strengthens the rights of people who are accused of crimes.",
              "Toward liberty",
            ],
            ["2001", "The USA PATRIOT Act expands the power to watch.", "Toward order"],
            [
              "2015",
              "The USA FREEDOM Act ends the bulk collection of phone records by the government.",
              "Toward liberty",
            ],
          ],
        ),
        [
          "Neither party owns liberty or order",
          "A conservative may choose liberty on guns and order on drugs. A liberal may choose liberty on speech at a protest and order on guns. A libertarian usually chooses liberty. Name the issue before you name the side.",
        ],
      ],
      "Every law on safety asks how much freedom to give up.",
    ),
  ],
  terms: {
    "Public policy": "What the government chooses to do, or not to do, about an issue.",
    "Social order": "A state of public safety and stability.",
    "Individual liberty":
      "The freedom of each person to choose without government control.",
    "Personal Responsibility and Work Opportunity Act":
      "The 1996 law that set work requirements and time limits for welfare. It is an example and is not required for the exam.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Turnout and policy",
      body: "In a town, 70% of homeowners and 20% of renters vote. The council cuts the property tax and ends a program that helps renters fight eviction.",
      transferQuestion: "How does this show the main idea of the topic?",
      feedback:
        "The policy matches the interests of the people who took part. Homeowners pay the property tax directly and vote in large numbers. Renters may be just as many, but few of them voted, so the council had less reason to protect the program.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
