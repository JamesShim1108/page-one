import { graph, lesson as build, section, sort, table } from "../../../kit.js";

const TURNOUT = [
  [2002, 40.5],
  [2004, 60.7],
  [2006, 41.3],
  [2008, 62.2],
  [2010, 41.8],
  [2012, 58.6],
  [2014, 36.7],
  [2016, 60.1],
  [2018, 50],
  [2020, 66.6],
  [2022, 46.2],
  [2024, 63.9],
];

export const lesson = build("5.2", {
  summary:
    "Even in a big year, about one eligible person in three stays home. Here is who, and why.",
  minutes: 8,
  learningGoals: [
    "5.2.A Explain the roles that individual choice and state laws play in voter turnout in elections.",
  ],
  bigIdea:
    "Turnout depends on two things: how hard it is to vote, and how much a person thinks that voting matters.",
  context:
    "This topic is a favorite for the Quantitative Analysis question. Say what the data show before you explain them.",
  sections: [
    section(
      "zigzag",
      "The zigzag",
      [
        "Voter turnout is the share of eligible people who cast a ballot. The graph shows every national election from 2002 to 2024.",
        graph(
          "Turnout as a percent of eligible voters. Data: U.S. Elections Project and the University of Florida Election Lab.",
          "A line that zigzags. Presidential years are high, from 59 to 67 percent. Midterm years are low, from 37 to 50 percent. The highest point is 66.6 percent in 2020, and the lowest is 36.7 percent in 2014.",
          [2000, 2026],
          [0, 80],
          {
            ticks: {
              x: [2004, 2008, 2012, 2016, 2020, 2024].map((year) => ({
                at: year,
                label: String(year),
              })),
              y: [20, 40, 60].map((percent) => ({ at: percent, label: `${percent}%` })),
            },
            axisLabels: { x: "year", y: "turnout" },
            segments: TURNOUT.slice(1).map((point, index) => ({
              from: TURNOUT[index],
              to: point,
            })),
            points: [
              { at: [2020, 66.6], label: "2020: 66.6%", position: "n" },
              { at: [2014, 36.7], label: "2014: 36.7%", position: "s" },
            ],
            height: 280,
          },
        ),
        "The peaks are presidential elections. The low points are midterms, when Congress is on the ballot and the president is not. Midterms get less attention and less spending, so fewer people come.",
      ],
      "Presidential years are high, and midterms are low.",
    ),
    section(
      "rules",
      "State rules",
      [
        "States run elections, even national ones. Their rules can make voting easier or harder. A rule that keeps some eligible people from voting is called a structural barrier.",
        sort(
          "Which way does it push turnout?",
          "Think about the time and trouble that each rule adds or removes.",
          ["Likely higher", "Likely lower"],
          [
            [
              "Voters may register on Election Day.",
              0,
              "There is no early deadline to miss.",
            ],
            [
              "Registration closes 30 days before the election.",
              1,
              "People who start to pay attention late are shut out.",
            ],
            [
              "Every voter gets a ballot in the mail.",
              0,
              "No one needs to travel or take time off work.",
            ],
            [
              "A county cuts the number of its polling places in half.",
              1,
              "Trips and lines get longer.",
            ],
            [
              "Polls stay open for two weeks before Election Day.",
              0,
              "There are more times to choose from.",
            ],
          ],
        ),
        [
          "Two sides of voter ID",
          "Many states ask voters to show identification. Supporters say that this prevents fraud and builds trust. Opponents say that it keeps away eligible people who have no ID. Studies have found effects on turnout that are small or hard to detect.",
        ],
      ],
      "Registration, hours, places, mail, and ID are set mostly by the states.",
    ),
    section(
      "who-votes",
      "Who votes?",
      [
        table(
          "Share of adult citizens who said that they voted in 2024 (U.S. Census Bureau)",
          ["Group", "Voted"],
          [
            ["Age 18–29", "about 51%"],
            ["Age 30–44", "about 62%"],
            ["Age 45–64", "about 70%"],
            ["Age 65 and over", "about 75%"],
            ["High school graduate, no college", "about 53%"],
            ["Bachelor’s degree", "about 77%"],
          ],
        ),
        "Age and education are strong predictors. So is political efficacy, the belief that your vote and your voice can make a difference. Someone who thinks “it won’t matter” is less likely to go. In 2024, this was the most common reason that registered people gave for not voting.",
        [
          "Registered is not the same as voted",
          "Registration puts your name on the list. Turnout counts the ballots. Many registered people do not vote.",
        ],
      ],
      "Older, more educated, and more confident people vote more.",
    ),
    section(
      "vote-choice",
      "And whom do they choose?",
      [
        "Whether someone votes is one question. Whom they choose is another. The best single predictor of the second is party identification, the party that a person feels close to.",
        table(
          "What shapes a voter’s choice",
          ["Factor", "Example"],
          [
            [
              "Party identification",
              "A lifelong Republican votes for the Republican nominee.",
            ],
            ["Candidate characteristics", "A voter trusts one candidate’s experience."],
            ["Issues", "A farmer votes on trade policy."],
            [
              "Demographics",
              "Groups by religion, race, gender, and age tend to lean one way.",
            ],
          ],
        ),
      ],
      "Party first, and then the candidate, the issues, and the voter’s background.",
    ),
  ],
  terms: {
    "Voter turnout": "The share of eligible voters who cast a ballot.",
    "Political efficacy":
      "The belief that taking part in politics can make a difference.",
    "Structural barrier":
      "A rule or condition that makes it harder for some people to vote.",
    "Midterm election":
      "A national election held two years after a presidential one, when Congress is chosen.",
    "Party identification": "A person’s lasting sense of belonging to a party.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Same state, two years",
      body: "In a state, 68% of eligible voters took part in 2020, and 47% did in 2022. The voting laws did not change between the two elections.",
      transferQuestion: "What best explains the drop? What can you rule out?",
      feedback:
        "The type of election. The year 2020 had a presidential race, and 2022 was a midterm. You can rule out new state rules, since the laws were the same. Always check whether the two years are the same kind of election before you look for another cause.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "census-2024", "turnout"],
});
