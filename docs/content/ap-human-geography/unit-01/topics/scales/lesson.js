import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How the scale of analysis affects the patterns and conclusions that data reveal.",
  minutes: 7,
  learningGoals: [
    "1.6 (PSO-1.C) Define scales of analysis used by geographers.",
    "1.6 (PSO-1.D) Explain what scales of analysis reveal.",
  ],
  bigIdea:
    "An average is a summary of differences. When you change the scale, you decide which differences can be seen.",
  context:
    "At least one free-response question on the exam asks you to work across scales. This topic is where you learn how.",
  sections: [
    section(
      "four-scales",
      "Four scales.",
      [
        table(
          "Scales of analysis",
          ["Scale", "The data describe", "Example"],
          [
            ["Global", "The whole world", "World birth rate"],
            [
              "Regional",
              "A group of countries or states",
              "Birth rate in Western Europe",
            ],
            ["National", "One country", "Birth rate in Kenya"],
            ["Local", "A city, county, or neighborhood", "Birth rate in one county"],
          ],
        ),
        [
          "Map scale is a different thing",
          "Map scale compares distance on the map with distance on the ground. Scale of analysis is the level at which the data are grouped. A map of the whole world can use data at the national scale.",
        ],
        "To find the scale of analysis, ignore how much of Earth the map shows. Ask what each color or each number stands for. If every country has one color, the scale of analysis is national.",
        sort(
          "Which scale of analysis?",
          "Ask what each piece of data describes.",
          ["Local", "National", "Global"],
          [
            [
              "A world map with one color for each country",
              1,
              "Each value describes a country.",
            ],
            [
              "A map of the United States with one color for each county",
              0,
              "Each value describes a county.",
            ],
            [
              "One number for the average life expectancy of all people",
              2,
              "It describes the whole world.",
            ],
            [
              "A table of rents in ten neighborhoods of Chicago",
              0,
              "Each value describes a neighborhood.",
            ],
            ["A chart of exports for 40 countries", 1, "Each value describes a country."],
          ],
        ),
      ],
      "Ask what one piece of data stands for.",
    ),
    section(
      "what-changes",
      "What a different scale shows.",
      [
        "Suppose that a country has an average income of $40,000. At the national scale, it looks comfortable. Look at its states, and one may have $62,000 and another $24,000. Look at counties, and even the rich state has poor corners.",
        table(
          "Unemployment in one country (hypothetical data)",
          ["Scale", "What you see"],
          [
            ["National", "5%"],
            ["By region", "3% in the north and 8% in the south"],
            ["Local, in the south", "From 4% in the capital to 17% in mining towns"],
          ],
        ),
        "None of these is wrong. Each one answers a different question. A national bank may need the first, and a mayor needs the last.",
      ],
      "Broad averages hide variation. Smaller units reveal it.",
    ),
    section(
      "explain-across",
      "How to write about scale.",
      [
        "On the exam, do three things: say what the pattern is at one scale, say what it is at another, and explain why they differ.",
        "“At the national scale, the country’s population is growing. At the local scale, many rural counties are losing people. The two differ because young adults leave the countryside for jobs in cities, so growth is concentrated there.”",
        [
          "A process can cross scales",
          "A change in world oil prices is global. A lost job at an oil field is local. When you can trace a chain from one scale to another, you are doing geography.",
        ],
      ],
      "One scale, another scale, and the reason for the difference.",
    ),
  ],
  terms: {
    "Scale of analysis":
      "The level at which data are grouped and studied, such as local or national.",
    Global: "At the scale of the whole world.",
    Regional:
      "At the scale of a group of countries or states, or of a region within a country.",
    National: "At the scale of one country.",
    Local: "At the scale of a city, county, or neighborhood.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Do not judge a person by an average",
      body: "A state may vote mostly for one party, while many people in it vote for the other. What is true of a group is not always true of each member. Geographers call the mistake of assuming so the ecological fallacy.",
      transferQuestion:
        "A country has a high average level of education. What can you say about a person from one of its villages?",
      feedback:
        "Very little. The average describes the country, and villages may have far fewer schools. You would need data at the local scale, and even then you could not be sure about one person.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
