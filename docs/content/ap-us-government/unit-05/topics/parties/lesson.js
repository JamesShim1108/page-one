import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Parties connect what voters want with what the government does. They are one of four links that do so.",
  minutes: 6,
  learningGoals: [
    "5.3.A Describe linkage institutions.",
    "5.3.B Explain the function and impact of political parties on the electorate and government.",
  ],
  bigIdea:
    "A party has two jobs that meet: it helps voters choose a government, and it helps the government run.",
  context:
    "Pair this topic with Federalist No. 10. Madison worried about factions, and parties are the largest factions that we have.",
  sections: [
    section(
      "linkage",
      "Four links",
      [
        "A linkage institution is a channel that lets people send their wishes to the government. The course names four.",
        image(
          "linkage",
          "The government is at the top and the people are at the bottom. Four channels join them: parties, interest groups, elections, and media. Each channel has an arrow up and an arrow down.",
          "Each link carries messages both ways.",
          [
            "What does an election carry up to the government? What does it carry down to the people?",
            "Up: a choice of leaders and a judgment on the last ones. Down: the results, and promises from candidates.",
          ],
        ),
        table(
          "Linkage institutions",
          ["Institution", "How it links people with the government"],
          [
            ["Parties", "Gather many people behind one set of candidates and positions"],
            ["Interest groups", "Press for one cause or for one kind of member"],
            ["Elections", "Let voters choose and remove leaders"],
            ["Media", "Tell people what leaders do, and tell leaders what people think"],
          ],
        ),
        [
          "What is not a linkage institution?",
          "Congress, the president, and the courts are the government itself. A link has to stand between the people and them.",
        ],
      ],
      "Parties, interest groups, elections, and media.",
    ),
    section(
      "jobs",
      "What parties do",
      [
        table(
          "The work of a party",
          ["Job", "Example"],
          [
            [
              "Mobilize and educate voters",
              "Volunteers knock on doors and offer rides to the polls.",
            ],
            [
              "Write a platform",
              "Delegates agree on a list of positions at the national convention.",
            ],
            [
              "Recruit candidates",
              "Party leaders ask a popular mayor to run for Congress.",
            ],
            [
              "Manage campaigns",
              "The party raises money, shares voter data, and buys ads.",
            ],
            [
              "Organize the legislature",
              "Members choose a leader and fill committee seats.",
            ],
          ],
        ),
        sort(
          "Party or interest group?",
          "Who is most likely doing this?",
          ["Political party", "Interest group"],
          [
            [
              "Puts its own candidates on the ballot under its name",
              0,
              "Only a party nominates candidates.",
            ],
            [
              "Works on gun laws and nothing else",
              1,
              "Interest groups have a narrow focus.",
            ],
            [
              "Chooses the Speaker of the House",
              0,
              "The majority party’s members do this.",
            ],
            [
              "Speaks for dentists in every state",
              1,
              "It stands for one kind of member.",
            ],
            [
              "Takes positions on taxes, schools, war, and health care",
              0,
              "Parties cover nearly every issue.",
            ],
          ],
        ),
        [
          "The difference in one line",
          "A party wants to win offices and run the government. An interest group wants to influence whoever wins.",
        ],
      ],
      "Mobilize, platform, recruit, campaign, and organize.",
    ),
  ],
  terms: {
    "Linkage institution":
      "A channel that connects people with the government: parties, interest groups, elections, and media.",
    "Political party":
      "An organization that tries to win elections and control the government.",
    "Party platform": "A party’s official statement of its positions.",
    Mobilization: "Getting people to take part, especially to vote.",
    "National convention":
      "The meeting at which a party approves its platform and its nominee for president.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Madison looks at a party",
      body: "In Federalist No. 10, Madison defined a faction as citizens united by a common interest that is against the rights of others or the good of the whole. He thought that a large republic would hold so many factions that no one of them could rule.",
      transferQuestion:
        "Does a modern national party fit his definition? Does his cure still work?",
      feedback:
        "A critic would say yes: a party unites people behind a shared interest and may ignore everyone else. A defender would say that a national party must join many groups to win, so it has to compromise, much as Madison hoped. The two-party system does test his cure, because one party can win control of a whole branch.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "federalist"],
});
