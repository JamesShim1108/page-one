import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "Party leaders once chose the candidates in private. Now candidates run on their own, and parties run to keep up.",
  minutes: 7,
  learningGoals: ["5.4.A Explain why and how political parties change and adapt."],
  bigIdea:
    "Parties change because they want to win. When the voters, the rules, or the tools change, a party changes too, or it loses.",
  context:
    "Expect to explain a cause and an effect here. Name what changed, and then say what the party did about it.",
  sections: [
    section(
      "candidate-centered",
      "From the party to the candidate",
      [
        "For a long time, party leaders picked nominees. Since the 1970s, most have been picked by voters in primaries. A candidate with a strong following can now win without the leaders’ support.",
        table(
          "Then and now",
          ["Question", "Party-centered", "Candidate-centered"],
          [
            [
              "Who picks the nominee?",
              "Party leaders at a convention",
              "Voters in primaries and caucuses",
            ],
            [
              "Who talks to the voters?",
              "Local party workers",
              "The candidate, through television and social media",
            ],
            [
              "Who raises the money?",
              "Mostly the party",
              "Mostly the candidate and outside groups",
            ],
            ["What do voters look at?", "The party label", "The label and the person"],
          ],
        ),
        [
          "Weaker, not gone",
          "Parties have less control over nominations. They still supply money, voter data, volunteers, and a label that most voters follow.",
        ],
      ],
      "Primaries and new media moved power from party leaders to candidates.",
    ),
    section(
      "coalitions",
      "Building a coalition",
      [
        "No single group is large enough to win a national election. So each party puts together a coalition, a team of groups that vote for it. Parties change their policies and their messages to appeal to groups that they want to gain or keep.",
        sort(
          "What is the party responding to?",
          "Name the cause of each change.",
          ["Voters", "Laws", "Technology"],
          [
            [
              "A party adds Spanish-language ads as the number of Latino voters grows.",
              0,
              "The make-up of the electorate changed.",
            ],
            [
              "A party builds a database that predicts who will vote.",
              2,
              "New tools changed how it campaigns.",
            ],
            [
              "After a ban on soft money, donors give to outside groups.",
              1,
              "The rules on money changed.",
            ],
            [
              "A party softens a position after losing young voters twice.",
              0,
              "It wants a group back.",
            ],
            [
              "Volunteers send texts in place of knocking on doors.",
              2,
              "A new way to reach people replaced an old one.",
            ],
          ],
        ),
      ],
      "Parties follow voters, laws, and technology.",
    ),
    section(
      "critical-elections",
      "Critical elections",
      [
        "Sometimes a crisis breaks up the old coalitions. In a critical election, large groups change sides and stay there. The lasting shift is called a realignment.",
        table(
          "Two critical elections",
          ["Year", "Crisis", "What changed"],
          [
            [
              "1860",
              "Slavery",
              "The new Republican Party won, and the parties split by region.",
            ],
            [
              "1932",
              "The Great Depression",
              "Workers, immigrants, Black voters in the North, and the South came together behind Democrats for a generation.",
            ],
          ],
        ),
        order(
          "How a realignment happens",
          "Put the steps in order.",
          [
            "A crisis arises that the party in power cannot solve.",
            "Large groups of voters change parties in one election.",
            "They stay with the new party in later elections.",
            "The new majority passes major new policies.",
          ],
          "The third step matters most. If voters go back at the next election, it was a one-time swing.",
        ),
        "The South later moved from the Democrats to the Republicans. This took decades, and many scholars call it a gradual realignment. Others use the word dealignment for voters who leave both parties and call themselves independent.",
      ],
      "In a critical election, groups switch and stay.",
    ),
  ],
  terms: {
    "Candidate-centered campaign":
      "A campaign that is run by the candidate and built on the candidate’s own image.",
    Primary: "An election in which voters choose a party’s nominee.",
    Coalition: "A set of groups that join together to support a party.",
    "Critical election":
      "An election in which large groups of voters change parties and stay.",
    Realignment: "A lasting change in which groups support which party.",
    Dealignment: "A movement of voters away from both parties.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Realignment or not?",
      body: "In one election, a party wins 60% of rural voters, up from 45%. In the next three elections, it wins 61%, 63%, and 64%.",
      transferQuestion:
        "Is this evidence of a realignment? What if the figures had gone back to 46%?",
      feedback:
        "Yes. The group moved and then stayed for several elections. If the next result had been 46%, the first one would look like a one-time swing, perhaps because of a popular candidate.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
