import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "When girls stay in school and women can earn, families change, and so does the whole population.",
  minutes: 6,
  learningGoals: [
    "2.8 (SPS-2.B) Explain how the changing role of females has demographic consequences in different parts of the world.",
  ],
  bigIdea:
    "Of all the things that lower birth rates, few work as steadily as a girl’s years in school.",
  context:
    "Topic 2.5 said that birth rates fall in stage 3. This topic says who makes that happen, and why.",
  sections: [
    section(
      "fertility",
      "Why fertility falls.",
      [
        "In almost every part of the world, women with more schooling have fewer children, on average. School delays marriage. It leads to jobs, so that time spent raising children has a cost. It gives knowledge about health and birth control, and more say at home.",
        table(
          "Four changes and how they work",
          ["Change", "Link to fertility"],
          [
            ["Education", "Later marriage, and so fewer years to have children"],
            ["Jobs", "Leaving work for a child costs income"],
            ["Health care", "More babies live, so families do not plan for losses"],
            ["Contraception", "Couples can choose when and how many"],
          ],
        ),
        [
          "It is about choice",
          "Do not write that school “makes” women want fewer children. Write that it widens their choices, and that many then choose smaller families.",
        ],
      ],
      "More schooling and more choices lead to fewer births.",
    ),
    section(
      "mortality",
      "Mortality falls too.",
      [
        "Where women can see a doctor and are treated as equals, fewer die in childbirth. Their children live longer as well. A mother who can read can follow the directions on a medicine bottle.",
        "Where girls are valued less than boys, the opposite can be seen. Girls may get less food or care, and the sex ratio becomes uneven.",
        sort(
          "Which rate is affected most?",
          "Sort each change.",
          ["Fertility", "Mortality", "Migration"],
          [
            [
              "Women marry at 27 and not at 18.",
              0,
              "They have fewer years in which to have children.",
            ],
            ["Every village has a trained midwife.", 1, "Fewer mothers and babies die."],
            ["Hospitals abroad hire women as nurses.", 2, "Women move for the jobs."],
            [
              "Birth control is free at every clinic.",
              0,
              "Couples can choose to have fewer children.",
            ],
          ],
        ),
      ],
      "Better care for women saves mothers and children.",
    ),
    section(
      "migration",
      "Women on the move.",
      [
        "In the 1880s, E. G. Ravenstein studied migration in Britain. Among his “laws,” he noted that women moved more than men within their own country, while men more often went abroad.",
        table(
          "Some of Ravenstein’s laws",
          ["Law", "In plain words"],
          [
            ["Distance", "Most people move a short way"],
            ["Steps", "People often move in stages, from village to town to city"],
            ["Long moves", "People who go far usually go to a big city"],
            [
              "Counterflow",
              "Each stream of people has a smaller one going the other way",
            ],
            [
              "Women and men",
              "Women moved more within the country, and men moved more abroad",
            ],
          ],
        ),
        "That last law is less true today. About half of the world’s international migrants are women, and many move for their own careers. When roles change, patterns change.",
      ],
      "Ravenstein’s pattern for women has changed because their roles have changed.",
    ),
  ],
  terms: {
    "Gender roles": "The behavior and work that a society expects of men and of women.",
    Contraception: "Methods of preventing pregnancy. Also called birth control.",
    "Ravenstein’s laws of migration":
      "Statements from the 1880s about common patterns in who migrates and how far.",
    "Maternal mortality":
      "The death of women from causes linked to pregnancy or childbirth.",
  },
  connections: [
    {
      type: "Place to know",
      title: "Bangladesh",
      body: "In the early 1970s, women in Bangladesh had about seven children on average. Today they have about two. Health workers, many of them women, went from door to door with birth control. More girls went to school, and clothing factories gave jobs to millions of young women.",
      transferQuestion:
        "Bangladesh was still a poor country when its fertility fell. What does that suggest about the demographic transition model?",
      feedback:
        "It suggests that a country does not have to become rich first. Schooling, health care, and jobs for women can lower birth rates even where incomes are low.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
