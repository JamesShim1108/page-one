import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.7", {
  summary:
    "How the location and quality of infrastructure affect the development of cities.",
  minutes: 5,
  learningGoals: [
    "IMP-6.B Explain how a city’s infrastructure relates to local politics, society, and the environment.",
  ],
  bigIdea:
    "Where a city puts its infrastructure shapes who can prosper, for a very long time.",
  context:
    "The course description has one sentence on this topic: the location and quality of infrastructure affect patterns of economic and social development. Everything here explains that sentence.",
  sections: [
    section(
      "what",
      "The systems under the city",
      [
        "Infrastructure is the set of basic systems that a city needs: water, sewers, power, roads, transit, internet, schools, and hospitals. It is easier to provide where people live close together. A mile of pipe costs about the same whether it serves 20 homes or 2,000.",
      ],
      "Dense cities get more homes from each mile.",
    ),
    section(
      "effects",
      "Build it, and things follow",
      [
        "Land near a new station or highway exit becomes more valuable. Shops, offices, and apartments follow. In 1950, few people had a reason to go to the farmland west of Washington. Then came an interstate highway and an airport, and an edge city grew there.",
        table(
          "Three areas of one city (hypothetical data)",
          ["Area", "Buses per hour", "Adults with a job", "Typical income"],
          [
            ["North", "12", "78%", "$61,000"],
            ["Center", "9", "71%", "$48,000"],
            ["South", "2", "58%", "$29,000"],
          ],
        ),
        [
          "Be careful with cause",
          "Buses may help people to reach jobs. It is also possible that the city runs more buses where wealthier voters live. The table shows a pattern. Your explanation has to supply the reason.",
        ],
      ],
      "Access raises value.",
    ),
    section(
      "fair",
      "Who gets it?",
      [
        "In many fast-growing cities, wealthy areas have clean water from a tap, and poorer areas buy it from trucks at several times the price.",
        "In the United States, planners of the 1950s and 1960s ran highways through many Black neighborhoods. Overtown in Miami and Rondo in St. Paul lost homes, shops, and much of their community. People there had little power to stop it.",
        sort(
          "What kind of effect is it?",
          "Sort each effect of a new sewer system in a poor district.",
          ["Social", "Economic", "Environmental"],
          [
            [
              "Fewer children miss school because of illness.",
              0,
              "Health and schooling are social effects.",
            ],
            [
              "The river near the district becomes cleaner.",
              2,
              "Less waste flows into it.",
            ],
            [
              "A small food factory opens, now that it can get rid of its wastewater.",
              1,
              "Business depends on infrastructure.",
            ],
            [
              "The value of homes goes up.",
              1,
              "This is good for owners and hard on renters.",
            ],
          ],
        ),
      ],
      "Pipes and roads are political.",
    ),
  ],
  terms: {
    Infrastructure:
      "The basic systems that a city needs, such as water, power, roads, and transit.",
    "Public transportation":
      "Buses, trains, and other services that move many people for a fare.",
    "Social development":
      "Improvement in people’s health, education, and quality of life.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow the pipe",
      body: "A city paves the roads into an informal settlement and brings in electricity.",
      transferQuestion:
        "Give one economic and one social effect, with the link for each.",
      feedback:
        "Economic: trucks can deliver goods and workers can get to jobs, so small shops open and incomes rise. Social: ambulances can reach the area and children can study after dark, so health and schooling improve. The link is what earns the point.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
