import { bank as build, question, stimulus, table } from "../../../kit.js";

const pacts = stimulus(
  table(
    "Agreements with other countries, by period (made up for practice)",
    ["Period", "Treaties", "Executive agreements"],
    [
      ["1789–1889", "270", "260"],
      ["1939–1989", "700", "11,000"],
      ["1990–2020", "400", "7,000"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "formal-informal",
    1,
    "easy",
    "Which is an informal power of the president?",
    [
      ["Vetoing a bill", "This is in Article I, Section 7."],
      ["Commanding the armed forces", "This is in Article II."],
      ["Persuading members of Congress", null],
      ["Naming federal judges", "This is in Article II."],
    ],
    "D",
    "It is a tool of politics that the Constitution does not list.",
    "Ask if you could point to it in the Constitution.",
  ),
  question(
    "veto",
    1,
    "easy",
    "How can Congress override a regular veto?",
    [
      ["With a two-thirds vote in both chambers", null],
      [
        "With a majority vote in the Senate",
        "It takes more than a majority, and it takes both chambers.",
      ],
      ["With a ruling from the Supreme Court", "Courts have no part in it."],
      [
        "With the approval of three fourths of the states",
        "This is needed for an amendment.",
      ],
    ],
    "B",
    "The bill then becomes law without the president’s signature.",
    "Remember the fraction and the number of chambers.",
  ),
  question(
    "orders",
    1,
    "easy",
    "What does an executive order do?",
    [
      ["It changes the Constitution.", "Only an amendment can."],
      [
        "It creates a law that Congress must obey.",
        "Congress makes laws, and an order directs the executive branch.",
      ],
      ["It removes a judge from office.", "Judges are removed only through impeachment."],
      ["It tells federal agencies how to act.", null],
    ],
    "B",
    "It directs the branch that the president leads.",
    "Determine who has to follow it.",
  ),
  question(
    "formal-informal",
    3,
    "medium",
    "What do the data suggest about presidents and other countries?",
    [
      [
        "Presidents stopped making treaties after 1889.",
        "The table shows treaties in every period.",
      ],
      ["Presidents have relied more on tools that need no Senate vote.", null],
      [
        "The Senate has rejected most of the treaties signed since 1939.",
        "The table does not show how the Senate voted.",
      ],
      [
        "Executive agreements have no legal force today.",
        "The table does not address this, and they do have force.",
      ],
    ],
    "C",
    "Executive agreements went from about as common as treaties to many times more common.",
    "Compare the two columns in each row.",
    pacts,
  ),
  question(
    "veto",
    1,
    "medium",
    "A president receives a bill six days before Congress adjourns and does not sign it. What happens?",
    [
      [
        "It becomes law without a signature.",
        "This occurs only if Congress remains in session.",
      ],
      [
        "It returns to Congress, which can override.",
        "This occurs after a regular veto.",
      ],
      ["It dies, and Congress cannot override.", null],
      ["It goes to the Supreme Court for a decision.", "Courts have no part in this."],
    ],
    "A",
    "This is a pocket veto. Congress was gone before the ten days were over.",
    "Compare the number of days with the date on which Congress leaves.",
  ),
  question(
    "orders",
    1,
    "medium",
    "On her first day, a new president cancels 12 executive orders of the president before her. What does this demonstrate about executive orders?",
    [
      ["They cannot be canceled without a vote in Congress.", "She has just done it."],
      [
        "They apply only to the president who signed them.",
        "They remain in force until someone cancels them.",
      ],
      ["They are always struck down by the courts.", "Most are not."],
      ["They are easier to make than laws, and easier to undo.", null],
    ],
    "B",
    "What one president can do alone, the next can undo alone.",
    "Compare this with what it takes to repeal a law.",
  ),
  question(
    "formal-informal",
    1,
    "hard",
    "The Senate is unlikely to approve a treaty on fishing rights. What could the president do instead, and what is the cost?",
    [
      [
        "Sign an executive agreement, which a later president could more easily drop",
        null,
      ],
      [
        "Use a pocket veto, which would end the fishing without any vote at all",
        "A pocket veto applies to bills.",
      ],
      [
        "Ask the Supreme Court to approve the treaty in place of the Senate",
        "Only the Senate can do this.",
      ],
      [
        "Order the Senate to hold a vote, which would require a two-thirds majority",
        "A president cannot order the Senate to vote.",
      ],
    ],
    "B",
    "An agreement avoids the two-thirds vote, but it has weaker support behind it.",
    "Identify a tool that needs no Senate vote, with a real drawback.",
  ),
  question(
    "orders",
    4,
    "hard",
    "Lincoln’s Emancipation Proclamation applied only to areas in rebellion. Which reason best explains this limit?",
    [
      [
        "Congress had passed a law that freed everyone in the other areas.",
        "It had not. Slavery there ended with state action and the Thirteenth Amendment.",
      ],
      [
        "The Supreme Court had ordered Lincoln to omit the border states.",
        "There was no such order.",
      ],
      ["He based it on his war powers as commander in chief.", null],
      [
        "He believed that slavery was legal and right in every state.",
        "He thought that it was wrong.",
      ],
    ],
    "A",
    "As a war measure, it could reach only places that were at war with the United States.",
    "Determine which power he was using, and how far it reached.",
  ),
]);
