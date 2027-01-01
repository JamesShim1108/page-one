import { bank as build, question, stimulus, table } from "../../../kit.js";

const spending = stimulus(
  table(
    "How one candidate’s campaign spent its money (made up for practice)",
    ["Use", "2004", "2024"],
    [
      ["Television and radio", "62%", "38%"],
      ["Digital ads", "1%", "29%"],
      ["Staff and consultants", "17%", "20%"],
      ["Mail and signs", "20%", "13%"],
    ],
  ),
);

export const bank = build("5.10", [
  question(
    "targeting",
    1,
    "easy",
    "A campaign shows one ad to young renters and a different ad to retired homeowners. What is this called?",
    [
      ["Front-loading", "This concerns the dates of primaries."],
      ["Franking", "This is free mail for members of Congress."],
      ["Microtargeting", null],
      ["Realignment", "This is a lasting shift in who supports which party."],
    ],
    "A",
    "Data lets the campaign match the message to the group.",
    "The target is small.",
  ),
  question(
    "four-features",
    3,
    "easy",
    "Which use grew the most as a share of spending?",
    [
      ["Digital ads", null],
      ["Staff and consultants", "It grew by 3 points."],
      ["Television and radio", "It fell."],
      ["Mail and signs", "It fell."],
    ],
    "B",
    "It went from 1% to 29%.",
    "Subtract the first column from the second.",
    spending,
  ),
  question(
    "four-features",
    1,
    "medium",
    "Which is a criticism of the high cost of campaigns?",
    [
      [
        "Voters hear too little from the candidates about policy.",
        "High spending makes the messages more frequent.",
      ],
      ["Officials spend time raising money in place of governing.", null],
      [
        "Candidates can no longer hire consultants.",
        "The cost comes partly from hiring them.",
      ],
      ["Parties are no longer allowed to help candidates.", "They are allowed."],
    ],
    "C",
    "Someone must ask for the money, and it is usually the candidate.",
    "Consider how an official spends the day.",
  ),
  question(
    "long",
    1,
    "medium",
    "Why has a state such as South Carolina an interest in holding its primary early?",
    [
      [
        "States with early primaries receive more electors.",
        "Electors depend on seats in Congress.",
      ],
      [
        "The Constitution rewards the first state to vote.",
        "It does not address primaries.",
      ],
      ["Turnout in November is counted from the date of the primary.", "It is not."],
      ["Candidates and reporters pay more attention to it.", null],
    ],
    "C",
    "Early results decide who receives coverage and money afterward.",
    "What do candidates do in the first states?",
  ),
  question(
    "targeting",
    1,
    "medium",
    "Which action is meant to mobilize voters and not to persuade them?",
    [
      ["Buying an ad that attacks a rival’s record", "This tries to change opinions."],
      ["Holding a debate for undecided voters", "This is persuasion."],
      ["Reminding known supporters that the polls close at 7 p.m.", null],
      [
        "Giving a speech on trade to a group of voters from the other party",
        "This is persuasion.",
      ],
    ],
    "D",
    "Supporters already agree, and the campaign needs them to vote.",
    "Do the people already agree with the candidate?",
  ),
  question(
    "four-features",
    1,
    "medium",
    "How does social media most clearly change the relationship between candidates and the press?",
    [
      ["Candidates can speak to voters directly, without going through reporters.", null],
      [
        "Candidates must get approval from reporters before they post anything.",
        "They need no approval.",
      ],
      ["Reporters may no longer cover campaigns.", "They still do."],
      ["Candidates have stopped giving interviews.", "They still give them."],
    ],
    "C",
    "The press has less control over what voters see.",
    "Who used to stand between the candidate and the public?",
  ),
  question(
    "four-features",
    3,
    "hard",
    "Which of the following conclusions goes beyond what the table can show?",
    [
      [
        "The campaign spent a smaller share on television in 2024.",
        "The table shows 62% and 38%.",
      ],
      ["Digital ads won the election for the candidate in 2024.", null],
      [
        "Television was still the largest single use in 2024.",
        "The table shows 38%, the largest share.",
      ],
      [
        "The share for mail and signs fell between the two years.",
        "It fell from 20% to 13%.",
      ],
    ],
    "C",
    "The table shows how money was spent, not what it achieved.",
    "Which statement is about a result that is not in the table?",
    spending,
  ),
  question(
    "long",
    5,
    "hard",
    "Which evidence best supports the claim that long campaigns help voters?",
    [
      [
        "Many voters say that they are tired of the campaign by October.",
        "This is a cost.",
      ],
      ["Candidates must raise more money for a longer race.", "This is a cost."],
      [
        "Other democracies choose leaders after campaigns that last only a few weeks.",
        "This suggests that a short one can work.",
      ],
      ["Little-known candidates have time to become known through early debates.", null],
    ],
    "B",
    "With more time, voters can learn about more people than those who are already famous.",
    "Find something that voters gain.",
  ),
]);
