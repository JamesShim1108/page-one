import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.7", {
  summary:
    "Movements, single-issue groups, and agencies all push on policy. See how each one does it, and when it works.",
  minutes: 7,
  learningGoals: [
    "5.7.A Explain how various political actors influence public policy outcomes.",
  ],
  bigIdea:
    "Policy changes when a group makes officials care, by offering votes, by offering facts, or by making an issue too loud to ignore.",
  context:
    "The Letter from a Birmingham Jail is the best evidence for this topic. It explains why a movement creates tension on purpose.",
  sections: [
    section(
      "kinds",
      "Four kinds of actors",
      [
        table(
          "Who pushes, and for what",
          ["Kind", "What it wants", "Example"],
          [
            [
              "Single-issue group",
              "One narrow goal",
              "The National Rifle Association on guns, or Mothers Against Drunk Driving",
            ],
            [
              "Ideological group",
              "A broad set of beliefs",
              "Heritage Action on the right, or Americans for Democratic Action on the left",
            ],
            [
              "Social movement",
              "A large change in society",
              "The civil rights movement, or the women’s movement",
            ],
            [
              "Protest movement",
              "Attention to a complaint",
              "The Tea Party in 2009, or Occupy Wall Street in 2011",
            ],
          ],
        ),
        sort(
          "Group or movement?",
          "A group has an office and members. A movement is wider and looser.",
          ["Single-issue group", "Ideological group", "Social movement"],
          [
            [
              "Millions march over many years for equal treatment, without one leader or one office.",
              2,
              "It is broad, and it seeks a large change.",
            ],
            [
              "An organization works only on laws about animal testing.",
              0,
              "It has one issue.",
            ],
            [
              "An organization rates each member of Congress from liberal to conservative on fifty votes.",
              1,
              "It covers many issues from one set of beliefs.",
            ],
            [
              "An organization judges candidates only by their votes on guns.",
              0,
              "Nothing else counts for it.",
            ],
          ],
        ),
      ],
      "One issue, one ideology, or a whole society.",
    ),
    section(
      "protest",
      "How protest changes policy",
      [
        "In 1963, Martin Luther King Jr. wrote from a jail in Birmingham, Alabama. Local clergy had called the protests “unwise and untimely.” He answered that a protest creates tension so that a town that refuses to talk has to face the issue.",
        order(
          "From Birmingham to a law",
          "Put the steps in order.",
          [
            "Black residents of Birmingham are kept out of stores, schools, and polling places.",
            "Marchers fill the streets, and police use dogs and fire hoses on them.",
            "Pictures of this reach homes across the country.",
            "Public pressure on Congress grows.",
            "Congress passes the Civil Rights Act of 1964.",
          ],
          "The media, the public, Congress, and the president all had a part. The movement got them to act.",
        ),
      ],
      "Tension brings attention, and attention brings action.",
    ),
    section(
      "budget",
      "The fight over the budget",
      [
        "The national budget is where many groups meet at once, because money given to one program cannot go to another.",
        table(
          "Who wants what",
          ["Actor", "What it does"],
          [
            ["The president", "Sends Congress a budget proposal"],
            ["Agencies", "Defend their own programs and ask for more"],
            ["Committees in Congress", "Decide how much each program gets"],
            ["Interest groups", "Lobby to protect the programs that help their members"],
            ["Voters", "Reward or punish at the next election"],
          ],
        ),
        [
          "Why programs seldom end",
          "The people who gain from a program know it, and they organize. The cost is spread over all taxpayers, and each pays little. So one side fights harder.",
        ],
      ],
      "Everyone meets at the budget.",
    ),
    section(
      "elections",
      "When elections change policy",
      [
        "A large win can also move policy. After a realignment, a new majority often passes major laws. In the 1930s, Democrats passed the New Deal. When control of the government is divided, change tends to come in small steps.",
        table(
          "What helps a group win",
          ["Condition", "Why it helps"],
          [
            ["The public already agrees", "Officials risk little"],
            ["The issue is in the news", "Officials cannot ignore it"],
            ["The group’s allies hold power", "They control the agenda"],
            ["No strong group is opposed", "There is no one to block it"],
          ],
        ),
      ],
      "Allies in power, a loud issue, and weak opponents.",
    ),
  ],
  terms: {
    "Single-issue group": "A group that works on one narrow question.",
    "Ideological group": "A group that works on many issues from one set of beliefs.",
    "Social movement": "A large and loose effort by many people to change society.",
    "Protest movement":
      "People who gather in public to show that they object to something.",
    "Direct action": "Marches, sit-ins, and boycotts that put pressure on people to act.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Two groups, one bill",
      body: "A bill would end a tax break for owners of private jets. A group for jet owners has 3,000 rich members. A group for taxpayers has 200,000 members who each give five dollars.",
      transferQuestion:
        "Which group has the advantage in money? In votes? Which condition could decide the result?",
      feedback:
        "The jet owners have money and care a great deal, since each would lose a lot. The taxpayers have votes, but each gains only a little, so few may act. If the issue gets into the news, the taxpayers’ numbers matter more. If no one is watching, the owners’ lobbying is likely to win.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
