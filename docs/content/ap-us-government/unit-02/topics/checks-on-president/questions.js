import { bank as build, question, stimulus, table } from "../../../kit.js";

const judges = stimulus(
  table(
    "Nominees for federal courts (made up for practice)",
    [
      "Period",
      "Party in the White House and the Senate",
      "Percent confirmed",
      "Average days to a vote",
    ],
    [
      ["Years 1–2", "Same", "88", "95"],
      ["Years 3–4", "Different", "61", "210"],
    ],
  ),
);

export const bank = build("2.5", [
  question(
    "confirm",
    1,
    "easy",
    "Who must confirm a president’s choice for the Supreme Court?",
    [
      ["The House of Representatives", "The House has no role in confirming nominees."],
      ["The other justices of the Court", "They have no vote on it."],
      ["The governors of the states", "States have no role in it."],
      ["The Senate", null],
    ],
    "A",
    "The Constitution calls this “advice and consent.”",
    "Only one chamber votes on people.",
  ),
  question(
    "confirm",
    1,
    "easy",
    "Which appointment is likely to have the longest effect?",
    [
      ["A federal judge", null],
      ["A secretary of state", "Cabinet members seldom outlast the president."],
      ["An ambassador to France", "Ambassadors usually change with the president."],
      [
        "A White House press secretary",
        "Staff members leave with the president or before.",
      ],
    ],
    "B",
    "Federal judges serve for life.",
    "Determine who remains when the president leaves.",
  ),
  question(
    "other-checks",
    1,
    "easy",
    "How can Congress use the power of the purse to check a president?",
    [
      [
        "By lowering the president’s pay at any time",
        "The Constitution does not allow the pay to change during a term.",
      ],
      ["By printing its own money", "This is not how the check works."],
      ["By refusing to fund a program", null],
      [
        "By taxing the states that support the president",
        "This is not a check, and it would not be lawful.",
      ],
    ],
    "A",
    "A policy that has no money cannot be carried out.",
    "The purse is the budget.",
  ),
  question(
    "confirm",
    3,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "The president named fewer judges in years 3 and 4.",
        "The table does not give the number of nominees.",
      ],
      ["Divided government was linked to slower and fewer confirmations.", null],
      [
        "The nominees in years 3 and 4 were less qualified.",
        "The table does not measure this.",
      ],
      [
        "The Senate refused to vote on any nominee in years 3 and 4.",
        "61 percent were confirmed.",
      ],
    ],
    "A",
    "When a different party led the Senate, the share confirmed fell and the wait grew.",
    "Consider what changed between the two rows.",
    judges,
  ),
  question(
    "other-checks",
    1,
    "medium",
    "What does the War Powers Resolution require of a president who sends troops into conflict?",
    [
      ["To ask the Supreme Court for permission first", "Courts have no role in it."],
      [
        "To wait until Congress has declared war",
        "It allows some action without a declaration.",
      ],
      [
        "To pay for the action without any help from Congress",
        "Money comes from Congress.",
      ],
      ["To tell Congress within 48 hours", null],
    ],
    "B",
    "Without approval, the troops must also leave within about 60 days.",
    "The law tries to limit quick action without forbidding it.",
  ),
  question(
    "around",
    1,
    "medium",
    "Congress refuses to pass a president’s bill on work safety. The president then orders federal agencies to buy only from companies that meet a higher standard. Of which concept is this an example?",
    [
      ["Using an executive order to pursue an agenda", null],
      ["Using a pocket veto to stop a bill", "No bill reached the president."],
      ["Using a treaty to avoid the House", "No other country is involved."],
      ["Using impeachment to pressure Congress", "Presidents cannot impeach."],
    ],
    "D",
    "Presidents can direct how the executive branch buys things, even when Congress will not act.",
    "Ask whom the president is directing.",
  ),
  question(
    "other-checks",
    1,
    "hard",
    "Which response best explains how the Senate can check the president’s foreign policy?",
    [
      [
        "The Senate is part of Congress, which has many checks on the president.",
        "This is too general.",
      ],
      [
        "The Senate can reject a treaty.",
        "This names the check and does not explain it.",
      ],
      [
        "If fewer than two thirds approve a treaty, it does not take effect, so the president must bargain.",
        null,
      ],
      [
        "The Senate can declare war without the House, so the president must follow its foreign policy.",
        "Both chambers must vote to declare war.",
      ],
    ],
    "B",
    "It gives the vote that is needed, what happens, and how that changes what the president does.",
    "“Explain” needs a how and a result.",
  ),
  question(
    "around",
    5,
    "hard",
    "A student claims that executive orders upset the balance between the branches. Which would be the best rebuttal?",
    [
      [
        "Executive orders have been used by presidents of both political parties.",
        "This shows that they are common, not that they are balanced.",
      ],
      ["Courts can block them, and Congress can pass laws or withhold money.", null],
      [
        "The Constitution lists executive orders among the president’s powers.",
        "It does not mention them.",
      ],
      [
        "Most Americans have never read the full text of an executive order.",
        "This does not touch the claim.",
      ],
    ],
    "A",
    "It answers the claim directly: other branches still have checks on them.",
    "A rebuttal must deal with the reason behind the claim.",
  ),
]);
