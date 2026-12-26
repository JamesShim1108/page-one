import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.10", {
  summary:
    "Consultants, data, years of fund-raising, and posts aimed at you: what campaigns have become.",
  minutes: 5,
  learningGoals: [
    "5.10.A Explain how campaign organizations and strategies affect the election process.",
  ],
  bigIdea:
    "Modern campaigns can reach voters better than ever. They also take longer and cost more.",
  context: "For each feature, be ready to give one benefit and one drawback.",
  sections: [
    section(
      "four-features",
      "Four features of a modern campaign",
      [
        table(
          "What each one brings",
          ["Feature", "Benefit", "Drawback"],
          [
            [
              "Professional consultants",
              "Skill in polling, ads, and strategy",
              "Candidates may sound alike and tested",
            ],
            [
              "High cost",
              "Voters hear from candidates often",
              "Candidates spend hours each day asking for money",
            ],
            [
              "Long campaigns",
              "More time to learn about candidates",
              "Voters grow tired, and officials govern less",
            ],
            ["Social media", "Cheap, fast, and direct", "False claims spread quickly"],
          ],
        ),
        "In 2020, spending on all federal races passed 14 billion dollars. Much of it went to advertising and to the staff and data that decide whom to advertise to.",
      ],
      "Consultants, cost, length, and social media.",
    ),
    section(
      "targeting",
      "An ad for each voter",
      [
        "A television ad reaches everyone who is watching. A social media ad can go only to parents under 40 in one town. This is called microtargeting. Campaigns use data on age, address, past turnout, and interests.",
        sort(
          "Persuade or mobilize?",
          "Campaigns have two aims. Name the aim of each action.",
          ["Persuade", "Mobilize"],
          [
            [
              "An ad compares the two candidates on taxes for people who have not decided.",
              0,
              "It tries to change minds.",
            ],
            [
              "A text reminds supporters where to vote.",
              1,
              "They already agree. They have to show up.",
            ],
            ["A volunteer drives supporters to the polls.", 1, "This raises turnout."],
            [
              "A candidate explains her record to a group of independents.",
              0,
              "She wants to win them over.",
            ],
          ],
        ),
        [
          "The trade-off",
          "When each voter sees a different message, it is harder for the public, for reporters, and for rivals to check what a candidate has promised.",
        ],
      ],
      "Change minds, or get supporters out.",
    ),
    section(
      "long",
      "Why so long?",
      [
        "Many countries hold national campaigns of a few weeks. In the United States, some candidates for president start almost two years before the election. The causes are in the system: fifty states hold separate primaries over several months, the date of the election is fixed, and candidates need time to raise money.",
        "Early states matter more than their size suggests. A candidate who does well in the first contests gets news coverage and gifts, and one who does badly often leaves. States have moved their primaries earlier to gain influence. This is called front-loading.",
      ],
      "Fixed dates, fifty states, and the need for money.",
    ),
  ],
  terms: {
    "Campaign consultant": "A professional who is paid to plan a campaign.",
    Microtargeting: "Using data to send different messages to small groups of voters.",
    "Front-loading": "Moving primaries earlier in the year to gain influence.",
    "Horse race":
      "News coverage of who is ahead in place of what the candidates propose.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Three thousand doors or one post?",
      body: "A candidate for city council has $5,000. She can print leaflets and have volunteers knock on 3,000 doors, or she can pay for posts that will be seen by 60,000 people in the state.",
      transferQuestion: "What does each choice do well? Which would you choose, and why?",
      feedback:
        "The posts reach more people, but many of them do not live in her city or cannot vote for her. Knocking on doors reaches fewer people, all of them in the city, and personal contact is good at raising turnout. In a small local race, the doors are probably better.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
