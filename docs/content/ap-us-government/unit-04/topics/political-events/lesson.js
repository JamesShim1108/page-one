import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "Wars, scandals, and hard times can change what a whole country expects of its leaders.",
  minutes: 7,
  learningGoals: [
    "4.4.A Explain how cultural factors influence political attitudes and socialization.",
  ],
  bigIdea:
    "Major events are a form of political socialization. They hit everyone at once, and they hit the young the hardest.",
  context:
    "You do not need to memorize a list of events. You need to explain how one event could change what people believe about government.",
  sections: [
    section(
      "events",
      "Events that taught lessons.",
      [
        "An event changes ideology in two steps. First it changes an attitude, such as trust in the president. Then the new attitude shapes what people want the government to do.",
        table(
          "From event to attitude to policy",
          ["Event", "Attitude that it encouraged", "Policy that many then supported"],
          [
            [
              "Great Depression (1930s)",
              "Markets can fail, and people may need help",
              "Social Security and bank rules",
            ],
            [
              "Vietnam War (1960s and 1970s)",
              "Leaders may not tell the truth about a war",
              "Limits on the president’s power to send troops",
            ],
            [
              "Watergate (1972 to 1974)",
              "Presidents may break the law",
              "New ethics and campaign finance laws",
            ],
            [
              "Attacks of September 11 (2001)",
              "The country must be kept safe",
              "The USA PATRIOT Act and airport security",
            ],
            [
              "Financial crisis (2008)",
              "Big banks and Washington failed ordinary people",
              "For some, more rules for banks. For others, less spending and debt.",
            ],
          ],
        ),
        [
          "One event, two lessons",
          "Look at the last row. The same crisis moved some people to the left and others to the right. An event does not carry its own meaning. People read it through what they already believe.",
        ],
      ],
      "Event, then attitude, then policy.",
    ),
    section(
      "trust",
      "What happened to trust.",
      [
        "Since 1958, polls have asked Americans how often they can trust the government in Washington to do what is right. The graph shows the share who said “just about always” or “most of the time.”",
        graph(
          "Percent of Americans who trust the national government always or most of the time. Data: Pew Research Center, with early polls by the National Election Study.",
          "A line graph from 1958 to 2025. Trust starts at 73 percent in 1958, peaks at 77 in 1964, and falls to 36 in 1974 and 25 in 1980. It rises to 44 in 1984, falls to 22 in 1994, rises to 55 in 2002, and falls to 31 in 2008 and 17 in 2025.",
          [1954, 2029],
          [0, 90],
          {
            ticks: {
              x: [1960, 1980, 2000, 2020].map((year) => ({
                at: year,
                label: String(year),
              })),
              y: [20, 40, 60, 80].map((percent) => ({
                at: percent,
                label: `${percent}%`,
              })),
            },
            axisLabels: { x: "year", y: "percent" },
            segments: [
              [1958, 73],
              [1964, 77],
              [1968, 62],
              [1970, 54],
              [1972, 53],
              [1974, 36],
              [1976, 33],
              [1978, 29],
              [1980, 25],
              [1984, 44],
              [1990, 28],
              [1994, 22],
              [1998, 40],
              [2002, 55],
              [2004, 46],
              [2008, 31],
              [2013, 19],
              [2019, 17],
              [2024, 22],
              [2025, 17],
            ].flatMap((point, index, all) =>
              index ? [{ from: all[index - 1], to: point }] : [],
            ),
            points: [
              { at: [1964, 77], label: "1964: 77%", position: "e" },
              { at: [1974, 36], label: "1974: 36%", position: "sw" },
              { at: [2002, 55], label: "2002: 55%", position: "n" },
              { at: [2025, 17], label: "2025: 17%", position: "sw" },
            ],
            height: 280,
          },
        ),
        order(
          "Match the line to history",
          "Put these moments in order, earliest first.",
          [
            "Trust reaches its highest point in the graph.",
            "Trust falls by half as Vietnam and then Watergate fill the news.",
            "Trust recovers in part during the 1980s.",
            "Trust jumps after the attacks of September 11.",
            "Trust falls after the Iraq War and the financial crisis, and it stays low.",
          ],
          "A crisis can raise trust or lower it. After an attack, many people rally around the government. After a scandal or a failure, they pull away.",
        ),
        [
          "Read with care",
          "The graph shows when trust fell. It does not prove why. To name a cause, link the event to a reason that people would trust less.",
        ],
      ],
      "Trust fell from about three in four people to fewer than one in five.",
    ),
  ],
  terms: {
    "Political event":
      "Something that happens in public life and shapes how people see government, such as a war or a scandal.",
    Watergate:
      "The scandal over a break-in and its cover-up that led President Nixon to resign in 1974.",
    "Public trust":
      "The share of people who believe that the government usually does what is right.",
    "USA PATRIOT Act":
      "The 2001 law that gave the government more power to search and watch in order to prevent terrorism.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Same event, different ages",
      body: "Two people watched the news of September 11, 2001. One was 17, and the other was 60.",
      transferQuestion:
        "Which one’s ideology would you expect it to shape more, and why?",
      feedback:
        "The 17-year-old’s, most likely. Her views were still forming, so a great event could become part of how she sees government. The 60-year-old had decades of other events behind him. This is why major events often lead to generational effects.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "pew-trust"],
});
