import { bank as build, question, stimulus, table } from "../../../kit.js";

const budget = stimulus(
  table(
    "Share of a national budget, in percent (made up for practice)",
    ["Year", "Mandatory", "Discretionary", "Interest on the debt"],
    [
      ["1970", "31", "62", "7"],
      ["2000", "53", "35", "12"],
      ["2025", "61", "26", "13"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "rules",
    1,
    "easy",
    "How can the Senate end a filibuster?",
    [
      [
        "By a vote of the Rules Committee",
        "The Rules Committee sets debate in the House.",
      ],
      [
        "By an order from the president",
        "The president has no power over debate in the Senate.",
      ],
      ["By a cloture vote of 60 senators", null],
      ["By a discharge petition", "This is a tool of the House."],
    ],
    "A",
    "Cloture limits further debate, so that a vote can occur.",
    "Match each tool to its chamber.",
  ),
  question(
    "committees",
    1,
    "easy",
    "What happens to most bills that are introduced in Congress?",
    [
      ["They die in committee.", null],
      ["They are vetoed by the president.", "Few bills ever reach the president."],
      [
        "They are struck down by the Supreme Court.",
        "The Court reviews laws rather than bills.",
      ],
      ["They pass both chambers in a few weeks.", "Only a small share pass at all."],
    ],
    "B",
    "Committees choose which bills will receive a hearing.",
    "Consider the first place that a bill goes.",
  ),
  question(
    "money",
    1,
    "easy",
    "Which is an example of mandatory spending?",
    [
      ["Repairs to an interstate highway", "Congress decides on this each year."],
      ["Pay for soldiers in the Army", "Defense is part of the yearly budget."],
      ["Grants to local public schools", "Congress decides on these each year."],
      ["Social Security payments", null],
    ],
    "B",
    "The law says who qualifies, and the money has to be paid.",
    "Ask if Congress must vote on it every year.",
  ),
  question(
    "money",
    3,
    "medium",
    "Which of the following statements do the data best support?",
    [
      [
        "Congress spent less money in 2025 than it did in 1970.",
        "The table shows shares rather than amounts.",
      ],
      ["Lawmakers now decide on a smaller part of the budget each year.", null],
      [
        "Mandatory spending will reach 100 percent of the budget by 2050.",
        "The table does not predict the future.",
      ],
      [
        "Interest on the debt was the fastest-growing part of the budget.",
        "Mandatory spending grew by 30 points, and interest by 6.",
      ],
    ],
    "C",
    "Discretionary spending fell from 62 percent to 26 percent.",
    "Which column is voted on each year?",
    budget,
  ),
  question(
    "rules",
    1,
    "medium",
    "Why does a bill usually need support from both parties to pass the Senate?",
    [
      [
        "The Constitution requires a two-thirds vote on all bills.",
        "Bills need a simple majority. Overriding a veto takes two thirds.",
      ],
      [
        "The vice president must approve each bill.",
        "The vice president votes only to break a tie.",
      ],
      ["The majority seldom has the 60 votes that end debate.", null],
      ["Both parties must have the same number of seats.", "One usually has more."],
    ],
    "A",
    "The threat of a filibuster means that 51 votes are often not enough.",
    "Compare the votes needed to pass a bill with the votes needed to reach a vote.",
  ),
  question(
    "committees",
    1,
    "medium",
    "A party wins a majority in the House by three seats. Why is this significant?",
    [
      [
        "The majority party can pass any law without the Senate.",
        "Both chambers must agree.",
      ],
      ["The minority party loses its right to vote on bills.", "Every member votes."],
      [
        "The majority party can remove members of the other party.",
        "Expelling a member takes a two-thirds vote.",
      ],
      ["The majority chooses the Speaker and the committee chairs.", null],
    ],
    "A",
    "Those leaders decide which bills receive a hearing and a vote.",
    "Consider who controls the agenda.",
  ),
  question(
    "money",
    1,
    "hard",
    "A senator agrees to vote for a farm bill if another senator will vote for a dam in her state. Which two terms describe this?",
    [
      ["Logrolling and pork-barrel spending", null],
      ["Cloture and unanimous consent", "Both are about debate."],
      ["Filibuster and hold", "Both are ways to delay."],
      [
        "Mandatory spending and oversight",
        "A dam is discretionary, and no agency is being watched.",
      ],
    ],
    "C",
    "The trade is logrolling, and the local dam is pork.",
    "Name the deal, and then name the prize.",
  ),
  question(
    "rules",
    1,
    "hard",
    "Most House members support a bill, but a committee chair refuses to give it a hearing. What could the supporters do?",
    [
      ["Filibuster until the chair gives in", "The House does not allow a filibuster."],
      ["Sign a discharge petition", null],
      [
        "Ask the Supreme Court to order a vote",
        "Courts do not run the House’s schedule.",
      ],
      ["Send the bill straight to the president", "It must pass both chambers first."],
    ],
    "A",
    "If 218 members sign, the bill can come to the floor without the committee.",
    "Which tool lets a majority go around a committee?",
  ),
]);
