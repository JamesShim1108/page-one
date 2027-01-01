import { bank as build, question, stimulus, table } from "../../../kit.js";

const agency = stimulus(
  table(
    "One agency under two presidents (made up for practice)",
    ["Year", "President", "Budget", "Inspections"],
    [
      ["Year 1", "President A", "$900 million", "14,000"],
      ["Year 4", "President A", "$950 million", "15,200"],
      ["Year 6", "President B", "$940 million", "6,100"],
    ],
  ),
);

export const bank = build("2.14", [
  question(
    "congress",
    1,
    "easy",
    "What is congressional oversight?",
    [
      ["The power of the president to veto bills", "This is a check on Congress."],
      ["The power of courts to review laws", "Courts, not Congress, do this."],
      ["The review by Congress of what agencies do", null],
      [
        "The right of voters to remove a senator early",
        "There is no such right in the Constitution.",
      ],
    ],
    "B",
    "Congress checks that laws are carried out as it intended.",
    "“Oversight” means watching over.",
  ),
  question(
    "congress",
    1,
    "easy",
    "Which is an example of the power of the purse?",
    [
      ["A committee cuts an agency’s budget.", null],
      ["A president dismisses a secretary.", "This is a power of the president."],
      ["A judge strikes down a rule.", "This is judicial review."],
      ["A senator filibusters a nominee.", "This concerns debate."],
    ],
    "C",
    "Money is one of the strongest tools that Congress has.",
    "Identify money.",
  ),
  question(
    "president",
    1,
    "easy",
    "How can a president influence what an agency does?",
    [
      ["By writing the agency’s budget into law alone", "Congress passes the budget."],
      ["By confirming the agency’s leaders", "The Senate confirms them."],
      ["By striking down the agency’s rules in court", "Judges do this."],
      ["By choosing a leader who shares the president’s goals", null],
    ],
    "A",
    "The head of an agency decides what comes first.",
    "Who selects the people in charge?",
  ),
  question(
    "president",
    3,
    "medium",
    "Which explanation best fits the data?",
    [
      ["Congress ended the agency in Year 6.", "It still had a budget."],
      ["The new president made inspections a lower priority.", null],
      ["The agency ran out of money in Year 6.", "The budget hardly changed."],
      ["The law was repealed in Year 4.", "Inspections rose in that year."],
    ],
    "C",
    "The money remained about the same, but inspections fell by more than half under a new president.",
    "What changed between Year 4 and Year 6, and what did not?",
    agency,
  ),
  question(
    "congress",
    1,
    "medium",
    "Members of Congress believe that the agency in the table is not enforcing the law in Year 6. What could they do first?",
    [
      ["Call its director to a public hearing", null],
      [
        "Dismiss its director by a vote of the House",
        "Only impeachment and conviction could do this.",
      ],
      [
        "Order its inspectors to visit certain factories",
        "Congress does not command agency workers.",
      ],
      ["Ask the Supreme Court to run the agency", "Courts do not run agencies."],
    ],
    "B",
    "A hearing brings out facts and puts pressure on the agency.",
    "Start with the tool that asks questions.",
    agency,
  ),
  question(
    "compliance",
    1,
    "medium",
    "How might compliance monitoring slow down a policy?",
    [
      ["It lets agencies spend money without telling anyone.", "It prevents this."],
      ["It allows any citizen to cancel a program.", "It gives no such power."],
      ["It takes staff time to document each step.", null],
      ["It moves the program to the courts.", "It occurs inside the executive branch."],
    ],
    "A",
    "Reports and reviews protect public money, and they use hours that could go to the work itself.",
    "Consider the cost of careful record keeping.",
  ),
  question(
    "congress",
    1,
    "hard",
    "How does oversight of an agency also act as a check on the president?",
    [
      [
        "Agencies are part of the legislative branch, so the president cannot use them.",
        "They are in the executive branch.",
      ],
      [
        "Presidents must resign if an agency is criticized in a hearing.",
        "Nothing requires this.",
      ],
      [
        "Oversight lets Congress choose who will replace the president.",
        "Congress gains no such choice.",
      ],
      ["Presidents act through agencies, so limits on agencies limit them.", null],
    ],
    "A",
    "If Congress denies money or changes an agency’s job, the president loses a way to carry out a plan.",
    "Determine how a president turns an idea into action.",
  ),
  question(
    "president",
    5,
    "hard",
    "Which pair of facts would best support the claim that agencies answer to both elected branches?",
    [
      [
        "Agencies hire through the merit system, and most workers are not political.",
        "This shows their independence.",
      ],
      ["Presidents name their leaders, and Congress approves their budgets.", null],
      [
        "Agencies write rules, and companies must follow the rules.",
        "This shows their power over others.",
      ],
      [
        "Courts can review their rules, and states can sue them.",
        "Neither is an elected branch of the national government.",
      ],
    ],
    "D",
    "One fact shows control by the president, and the other shows control by Congress.",
    "“Both elected branches” means one fact for each.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "compliance",
    1,
    "medium",
    "Which statement gives both a benefit and a cost of close monitoring of federal agencies?",
    [
      [
        "It prevents waste, and it increases public trust.",
        "Both parts of this statement are benefits.",
      ],
      ["It keeps spending within the law, but it can slow the work.", null],
      [
        "It removes the need for courts, but it lets agencies write laws.",
        "Monitoring does neither of these.",
      ],
      [
        "It slows the work, and it uses up staff time.",
        "Both parts of this statement are costs.",
      ],
    ],
    "A",
    "Agencies must document what they do. This limits abuse, and it takes time.",
    "Check that one half is good and the other half is not.",
    { bookOnly: true },
  ),
]);
