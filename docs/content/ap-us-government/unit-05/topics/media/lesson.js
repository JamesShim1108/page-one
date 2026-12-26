import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.12", {
  summary:
    "The media seldom tell people what to think. They have a great deal to do with what people think about.",
  minutes: 6,
  learningGoals: ["5.12.A Explain the media’s role as a linkage institution."],
  bigIdea:
    "Reporters choose what to cover, whom to follow, and what to dig into. Each choice changes what voters and officials pay attention to.",
  context:
    "Questions describe news coverage and ask for the role that it shows. Horse-race journalism is the one that comes up most.",
  sections: [
    section(
      "roles",
      "Three jobs",
      [
        table(
          "What the media do",
          ["Role", "What it means", "Example"],
          [
            [
              "Gatekeeper",
              "Decides which stories are told",
              "Papers put school lunches on the front page.",
            ],
            [
              "Scorekeeper",
              "Tracks who is up and who is down",
              "“Ortiz leads by 4 in a new poll.”",
            ],
            [
              "Watchdog",
              "Looks for wrongdoing",
              "Reporters find that a mayor’s brother got a contract.",
            ],
          ],
        ),
        "By choosing which stories to tell, the media do agenda setting. An issue that is on every screen becomes one that officials have to talk about.",
        sort(
          "Which job?",
          "Match each story with a role.",
          ["Gatekeeper", "Scorekeeper", "Watchdog"],
          [
            [
              "A network runs stories on opioid deaths every night for a month.",
              0,
              "It puts an issue on the agenda.",
            ],
            ["A site shows a daily average of the polls.", 1, "It keeps the score."],
            [
              "A reporter gets secret memos on unsafe water.",
              2,
              "The story exposes a failure.",
            ],
            [
              "An editor drops a story about trade in favor of one about a storm.",
              0,
              "The editor decides what people hear about.",
            ],
            [
              "“The senator’s campaign is losing steam.”",
              1,
              "This is about winning and losing.",
            ],
          ],
        ),
      ],
      "Gatekeeper, scorekeeper, watchdog.",
    ),
    section(
      "horse-race",
      "The horse race",
      [
        "Horse-race journalism covers a campaign like a race: who is ahead, who is falling back, who raised more money. It is easy to report, and polls give it something new each day.",
        table(
          "Why critics worry",
          ["Effect", "Explanation"],
          [
            [
              "Less about policy",
              "Voters may know who is ahead and not know what either candidate would do.",
            ],
            [
              "Bandwagon",
              "Some people move toward the candidate who seems to be winning.",
            ],
            [
              "Money and exits",
              "Donors leave a candidate who is behind, and the candidate may drop out.",
            ],
          ],
        ),
        [
          "How to spot it",
          "Read the headline. If it could be about a football game, it is horse-race journalism.",
        ],
      ],
      "Coverage of who is winning, and not of what they would do.",
    ),
    section(
      "forms",
      "News, analysis, and opinion",
      [
        "Old and new forms of media now sit side by side: newspapers, radio, television, websites, podcasts, and social media. They also mix kinds of content.",
        table(
          "Three kinds of content",
          ["Kind", "What it does", "Example"],
          [
            [
              "Reporting",
              "Says what happened",
              "“The Senate passed the bill, 52 to 48.”",
            ],
            [
              "Analysis",
              "Explains why, or what may follow",
              "“The bill passed because three senators changed sides.”",
            ],
            ["Commentary", "Argues for a view", "“The Senate made a serious mistake.”"],
          ],
        ),
      ],
      "What happened, why it happened, and what someone thinks of it.",
    ),
  ],
  terms: {
    "Agenda setting": "The media’s power to decide which issues people think about.",
    Gatekeeper: "The media’s role in choosing which stories are told.",
    Watchdog: "The media’s role in finding and reporting wrongdoing.",
    "Horse-race journalism":
      "Coverage of who is winning a campaign in place of what the candidates propose.",
    "Bandwagon effect": "The tendency to support the candidate who seems to be winning.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Two front pages",
      body: "The day after a debate, one paper leads with “Lee Gains Ground After Strong Night.” Another leads with “Lee and Costa Split on How to Fund Schools.”",
      transferQuestion:
        "Which one is horse-race journalism? What would a reader of only that paper miss?",
      feedback:
        "The first. Its reader learns who seemed to win, and nothing about what either candidate would do for schools. The second helps voters to choose on policy.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
