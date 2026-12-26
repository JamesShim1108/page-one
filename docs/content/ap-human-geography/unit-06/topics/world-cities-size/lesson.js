import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "In 1950, most of the largest cities were in rich countries. Look at a list today, and you will be in Asia, Africa, and Latin America.",
  minutes: 7,
  learningGoals: [
    "PSO-6.A Explain the processes that initiate and drive urbanization and suburbanization.",
  ],
  bigIdea:
    "The largest cities are growing in poorer countries, and in rich ones the growth is at the edges.",
  context:
    "Two stories run side by side in this topic. One is about cities that grow very large, and the other is about cities that spread very wide.",
  sections: [
    section(
      "mega",
      "Very large: megacities",
      [
        "A megacity has more than 10 million people. A metacity has more than 20 million. There are now more than 30 megacities. Most are in the periphery and semiperiphery, the poorer and middle-income parts of the world economy.",
        "They grow for two reasons. People arrive from the countryside, and those already in the city are young and have children. Lagos, Dhaka, and Kinshasa add hundreds of thousands of people each year. No government can lay pipes that fast, so many newcomers build their own homes on land that they do not own.",
        [
          "Large does not mean powerful",
          "A megacity is defined by its population. A world city, in the next lesson, is defined by its influence. Kinshasa has more people than London but far less power in the world economy.",
        ],
      ],
      "10 million: mega. 20 million: meta.",
    ),
    section(
      "edges",
      "Very wide: the edges",
      [
        "In the United States, cars and highways let people live far from the center. Shops followed them, and then offices did too. The result has its own vocabulary.",
        table(
          "At the edge of the city",
          ["Term", "What it is"],
          [
            ["Suburb", "a mostly residential area just outside a city"],
            ["Sprawl", "the spread of low-density building over open land"],
            [
              "Edge city",
              "a center of offices, shops, and hotels near a highway, outside the old downtown",
            ],
            ["Exurb", "a community beyond the suburbs, partly rural, with long commutes"],
            ["Boomburb", "a suburb that grew quickly to more than 100,000 people"],
          ],
        ),
        sort(
          "Name the place",
          "Choose the best term for each description.",
          ["Megacity", "Edge city", "Exurb", "Boomburb"],
          [
            [
              "Office towers and a mall stand beside two highways, 12 miles from downtown.",
              1,
              "Tysons, Virginia, is like this.",
            ],
            [
              "Houses on 5-acre lots stand between farms. The drive to work takes 70 minutes.",
              2,
              "It is beyond the suburbs.",
            ],
            [
              "A suburb had 15,000 people in 1970 and has 260,000 today.",
              3,
              "It boomed, and it is still a suburb.",
            ],
            [
              "More than 20 million people live in and around the city.",
              0,
              "At this size, it is a metacity too.",
            ],
          ],
        ),
        "Decentralization is the general word for what is happening. People, jobs, and shops move away from one center. The costs include long drives, lost farmland, and long roads and pipes that serve few homes.",
      ],
      "Suburb, edge city, exurb: farther out each time.",
    ),
  ],
  terms: {
    Megacity: "A city with more than 10 million people.",
    Metacity: "A city with more than 20 million people.",
    "Edge city":
      "A center of offices and shops at the edge of a large city, usually near a highway.",
    Exurb: "A partly rural community beyond the suburbs whose people commute to work.",
    Boomburb: "A suburb that has grown quickly to more than 100,000 people.",
    Sprawl: "The spread of low-density building outward from a city.",
    Decentralization:
      "The movement of people, jobs, and shops away from the center of a city.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Same growth, different causes",
      body: "Dhaka and Phoenix have both grown quickly since 1970.",
      transferQuestion:
        "Give one difference in the reasons for their growth and one in its shape.",
      feedback:
        "Reasons: many people came to Dhaka because of floods, small farms, and jobs in clothing factories. People moved to Phoenix from other U.S. cities for jobs, warm weather, and cheaper homes. Shape: Dhaka is extremely dense, while Phoenix spreads out along its highways.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
