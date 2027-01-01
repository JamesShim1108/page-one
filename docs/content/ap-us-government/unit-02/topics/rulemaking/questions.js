import { bank as build, question, stimulus, table } from "../../../kit.js";

const rules = stimulus(
  table(
    "Laws and final rules in one year (made up for practice)",
    ["Source", "Number"],
    [
      ["Laws passed by Congress", "120"],
      ["Final rules from agencies", "3,100"],
      ["Public comments on proposed rules", "1.9 million"],
    ],
  ),
);

export const bank = build("2.13", [
  question(
    "delegate",
    1,
    "easy",
    "What is discretionary authority?",
    [
      ["An agency’s freedom to decide how to carry out a law", null],
      [
        "The president’s freedom to ignore any law",
        "Presidents must carry out the laws.",
      ],
      ["A judge’s power to write a new law", "Judges do not write laws."],
      ["Congress’s power to declare war", "This is an enumerated power."],
    ],
    "B",
    "Discretion means choosing within limits.",
    "Who has the choice, and about what?",
  ),
  question(
    "delegate",
    1,
    "easy",
    "Why does Congress often leave the details of a law to an agency?",
    [
      [
        "The Constitution forbids Congress to write details.",
        "The Constitution has no such rule.",
      ],
      ["Agencies are elected by the public to do this.", "They are not elected."],
      ["Agencies have experts on the subject.", null],
      ["Courts have ordered Congress to do so.", "No court has ordered this."],
    ],
    "B",
    "Members of Congress cannot be experts on every chemical, drug, and airplane part.",
    "Consider time and knowledge.",
  ),
  question(
    "agencies",
    1,
    "easy",
    "Which agency would write a rule about how much lead may be in drinking water?",
    [
      ["The Securities and Exchange Commission", "It deals with stocks."],
      [
        "The Department of Veterans Affairs",
        "It serves people who were in the military.",
      ],
      ["The Federal Election Commission", "It deals with campaign money."],
      ["The Environmental Protection Agency", null],
    ],
    "B",
    "It protects air, water, and land.",
    "Match the subject to the agency’s name.",
  ),
  question(
    "how-rules",
    3,
    "medium",
    "What do the data suggest about where most federal rules come from?",
    [
      [
        "Congress writes more rules than agencies do.",
        "Agencies wrote about 26 times as many.",
      ],
      ["Agencies produce far more rules than Congress passes laws.", null],
      [
        "Courts wrote most of the rules in this year.",
        "The table does not mention courts.",
      ],
      [
        "The public voted on each of the final rules.",
        "People commented. They did not vote.",
      ],
    ],
    "A",
    "A single law can lead to many regulations.",
    "Compare the first two rows.",
    rules,
  ),
  question(
    "how-rules",
    1,
    "medium",
    "How does the comment period act as an access point?",
    [
      ["It lets citizens and groups try to change a rule before it is final.", null],
      [
        "It lets the public vote to repeal a law of Congress.",
        "Comments are not votes, and they concern rules.",
      ],
      [
        "It lets companies ignore a rule until they agree with it.",
        "They must obey final rules.",
      ],
      [
        "It lets members of the House confirm the head of an agency.",
        "The Senate confirms them.",
      ],
    ],
    "C",
    "Agencies must consider what people send in.",
    "An access point is a place where people can influence the government.",
  ),
  question(
    "how-rules",
    1,
    "medium",
    "A company believes that a new regulation goes beyond what the law allows. What can it do?",
    [
      ["Vote to remove the head of the agency", "Companies have no such vote."],
      ["Write its own version of the rule", "Only the agency can write it."],
      ["Challenge the rule in federal court", null],
      ["Refuse to follow it with no risk of a fine", "A rule has the force of law."],
    ],
    "D",
    "Judges can strike down a rule that goes past the power that Congress gave.",
    "Which branch decides what a law permits?",
  ),
  question(
    "delegate",
    5,
    "hard",
    "Which is the strongest argument against giving agencies broad discretion?",
    [
      [
        "Agencies employ scientists, engineers, and other experts.",
        "This supports giving them discretion.",
      ],
      [
        "Agencies can respond to new problems faster than Congress can.",
        "This supports it as well.",
      ],
      [
        "Agencies ask for public comments before they finish writing a rule.",
        "This makes the process more open.",
      ],
      ["Officials whom no one elected make decisions with the force of law.", null],
    ],
    "B",
    "Voters can remove members of Congress for a bad law, but they cannot vote out the head of an agency.",
    "Identify a problem of democracy.",
  ),
  question(
    "delegate",
    1,
    "hard",
    "Congress is unhappy with how an agency has used its discretion. Which response would limit the agency most directly?",
    [
      ["Holding a national vote on the agency’s rule", "There is no such vote."],
      ["Rewriting the law to be more specific", null],
      ["Asking the governors to enforce the rule", "This does not limit the agency."],
      [
        "Waiting for the agency’s workers to retire",
        "This changes little and takes years.",
      ],
    ],
    "C",
    "The more exact a law is, the less there is for an agency to decide.",
    "Discretion lives in the blanks. How can Congress fill them?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "agencies",
    1,
    "easy",
    "A company that sells stock gives investors false information. Which agency is most likely to act?",
    [
      [
        "The Department of Housing and Urban Development (HUD)",
        "This department deals with housing and cities.",
      ],
      ["The Federal Election Commission (FEC)", "This agency deals with campaign money."],
      ["The Securities and Exchange Commission (SEC)", null],
      [
        "The Environmental Protection Agency (EPA)",
        "This agency deals with air, water, and waste.",
      ],
    ],
    "B",
    "The SEC makes and enforces rules for stocks and for the companies that sell them.",
    "Match the subject of the case to the agency.",
    { bookOnly: true },
  ),
]);
