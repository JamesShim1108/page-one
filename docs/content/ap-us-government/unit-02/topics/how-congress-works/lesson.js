import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary: "How the structure and rules of Congress affect the policy-making process.",
  minutes: 8,
  learningGoals: [
    "2.2.A Explain how the structure, powers, and functions of both houses of Congress affect the policymaking process.",
  ],
  bigIdea: "A bill has to win many times. It has to lose only once.",
  context:
    "This is one of the three topics that Fiveable students miss most in the unit. The rules of each chamber are the hard part.",
  sections: [
    section(
      "committees",
      "The work is done in committee.",
      [
        "Thousands of bills are introduced in each Congress. Only a few hundred become law. Each bill goes to a committee, whose members hold hearings, debate, and mark it up, which means that they change its words. Most bills never leave.",
        "The party with the most seats in a chamber chooses the leaders of its committees. A chair can decide which bills get a hearing. That is one reason a few seats can change a great deal.",
        order(
          "How a bill becomes law",
          "Put the steps in order.",
          [
            "A member introduces the bill",
            "A committee holds hearings and marks it up",
            "The full chamber debates and votes",
            "The other chamber passes its own version",
            "A conference committee settles the differences, and both chambers vote again",
            "The president signs it",
          ],
          "It has to pass in the same words in both chambers before it can go to the president.",
        ),
      ],
      "Committees decide which bills live.",
    ),
    section(
      "rules",
      "Different rules, different politics.",
      [
        table(
          "Tools of each chamber",
          ["Chamber", "Tool", "What it does"],
          [
            ["House", "Speaker", "Leads the chamber and shapes what comes to a vote"],
            [
              "House",
              "Rules Committee",
              "Sets how long debate lasts and which changes are allowed",
            ],
            [
              "House",
              "Discharge petition",
              "Lets a majority pull a bill out of committee, though it is rare",
            ],
            ["Senate", "Unanimous consent", "Moves business along if nobody objects"],
            ["Senate", "Hold", "One senator signals an objection"],
            ["Senate", "Filibuster", "Long debate that delays or stops a vote"],
            ["Senate", "Cloture", "60 votes to end debate"],
          ],
        ),
        "The House has 435 members, so it needs a traffic officer. That is the Rules Committee. In the Senate, a few members can slow things down, so leaders have to bargain, often with the other party.",
        sort(
          "House or Senate?",
          "Where does this happen?",
          ["House", "Senate"],
          [
            [
              "A member speaks for 15 hours to delay a vote.",
              1,
              "Only the Senate allows a filibuster.",
            ],
            [
              "Debate on a bill is limited to one hour.",
              0,
              "The Rules Committee can set this.",
            ],
            ["Sixty members vote to end debate.", 1, "This is cloture."],
            [
              "218 members sign a petition to force a vote.",
              0,
              "This is a discharge petition, and 218 is a majority of 435.",
            ],
          ],
        ),
      ],
      "The House runs on rules. The Senate runs on agreement.",
    ),
    section(
      "money",
      "Where the money goes.",
      [
        "Mandatory spending is required by laws already on the books, mostly for Social Security, Medicare, and Medicaid. Congress does not vote on it each year. Discretionary spending is voted on each year. It pays for defense, education, and roads.",
        "As the population ages, mandatory spending grows. Unless taxes go up or the government borrows more, there is less left for everything else.",
        table(
          "Two ways that members bargain",
          ["Term", "Meaning"],
          [
            [
              "Pork-barrel spending",
              "Money for a local project, placed in a larger bill",
            ],
            ["Logrolling", "“Vote for my bill, and I will vote for yours”"],
          ],
        ),
      ],
      "Mandatory is automatic. Discretionary is voted on each year.",
    ),
  ],
  terms: {
    "Speaker of the House": "The leader of the House, elected by its members.",
    "Rules Committee": "The House committee that sets the terms of debate on a bill.",
    "Committee of the Whole":
      "A form in which the House meets with looser rules so that it can debate faster.",
    "Discharge petition":
      "A petition by a majority of the House to bring a bill out of committee.",
    Filibuster: "Extended debate in the Senate that is meant to delay or prevent a vote.",
    Cloture: "A vote of 60 senators to end debate.",
    Hold: "A senator’s request to keep a bill or nominee from coming to the floor.",
    "Conference committee": "Members of both chambers who write one version of a bill.",
    "Mandatory spending": "Spending that existing law requires, such as Social Security.",
    "Discretionary spending":
      "Spending that Congress approves each year, such as for defense.",
    "Pork-barrel spending": "Money for local projects in a member’s district or state.",
    Logrolling: "The trading of votes between members of Congress.",
  },
  connections: [
    {
      type: "Two sides",
      title: "Should the filibuster stay?",
      body: "Supporters say that the filibuster protects the minority and forces compromise. Critics say that it lets 41 senators block what a majority wants. It is a rule of the Senate and is not in the Constitution.",
      transferQuestion: "Which side could use Federalist No. 10, and how?",
      feedback:
        "Supporters could. Madison worried about a majority that tramples the rights of others, and the filibuster makes a majority bargain. But a critic could answer that Madison also said that a minority faction can be defeated by a regular vote, and that the filibuster prevents one.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
