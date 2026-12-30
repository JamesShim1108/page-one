import { bank as build, question, quote } from "../../../kit.js";

const ambition = quote(
  "Ambition must be made to counteract ambition. The interest of the man must be connected with the constitutional rights of the place.",
  "James Madison, Federalist No. 51, 1788",
);

export const bank = build("1.6", [
  question(
    "two-ideas",
    1,
    "easy",
    "The president vetoes a bill. Which principle does this illustrate?",
    [
      ["Federalism", "This divides power between the nation and the states."],
      ["Popular sovereignty", "This concerns power coming from the people."],
      ["Checks and balances", null],
      ["Judicial review", "This is a power of the courts."],
    ],
    "D",
    "One branch is limiting the action of another.",
    "Separation gives out jobs. A veto is one branch stepping into the work of another, which is a check.",
  ),
  question(
    "effects",
    1,
    "easy",
    "Which body can impeach a president?",
    [
      ["The House of Representatives", null],
      ["The Senate", "The Senate holds the trial after impeachment."],
      [
        "The Supreme Court",
        "The chief justice presides at a president’s trial, but the Court does not impeach.",
      ],
      ["The state legislatures", "The states have no part in impeachment."],
    ],
    "B",
    "The House brings the charge by a majority vote.",
    "House charges, and Senate tries.",
  ),
  question(
    "federalist-51",
    4,
    "easy",
    "What is the main argument of Federalist No. 51?",
    [
      [
        "A large republic with many groups controls the effects of factions.",
        "This is Federalist No. 10.",
      ],
      ["A small republic protects liberty best.", "This is closer to Brutus No. 1."],
      [
        "A single, energetic executive makes government effective.",
        "This is Federalist No. 70.",
      ],
      ["Separate branches that check one another prevent abuse of power.", null],
    ],
    "A",
    "Madison wanted the structure of government to control the government itself.",
    "No. 10 is about citizens in groups. No. 51 is about branches.",
  ),
  question(
    "federalist-51",
    4,
    "medium",
    "Which action best shows the idea in this passage?",
    [
      [
        "Voters choose a new president after four years.",
        "This is a check by voters rather than by one official’s ambition against another’s.",
      ],
      ["Senators reject a nominee because the president has ignored the Senate.", null],
      [
        "A state legislature sets its own speed limits.",
        "This is a reserved power and does not involve two branches.",
      ],
      [
        "A president and a Congress of the same party work together to pass a bill.",
        "Here, no ambition is being set against another.",
      ],
    ],
    "A",
    "The senators are guarding the power of their own office, just as Madison expected.",
    "Identify officials who defend their own branch against another.",
    ambition,
  ),
  question(
    "effects",
    1,
    "medium",
    "An environmental group’s bill fails to pass Congress. It then sues in federal court and asks its state to pass a law. What does this demonstrate?",
    [
      ["The system gives groups many access points to influence policy.", null],
      [
        "The system lets groups pass laws without elected officials.",
        "Judges and state lawmakers would still make the decisions.",
      ],
      [
        "The system stops groups from acting once Congress has voted.",
        "The group is still acting in other places.",
      ],
      [
        "The system gives courts control over Congress’s schedule.",
        "A lawsuit does not control the schedule of Congress.",
      ],
    ],
    "B",
    "Power is divided among branches and levels, so there are several places to try.",
    "Count the places where the group tries to have influence.",
  ),
  question(
    "effects",
    1,
    "medium",
    "The House votes to impeach an official, and 60 of 100 senators vote to convict. What is the result?",
    [
      [
        "The official is removed, because a majority of senators voted to convict.",
        "A majority is enough in the House, but not in the Senate.",
      ],
      [
        "The official is removed, because impeachment by the House removes from office.",
        "Impeachment is only the charge.",
      ],
      [
        "The official remains in office, because conviction needs a two-thirds vote.",
        null,
      ],
      [
        "The official remains in office until the Supreme Court reviews the case.",
        "The Senate has the only power to try impeachments.",
      ],
    ],
    "A",
    "Two-thirds of 100 is at least 67 votes.",
    "The two steps have two different bars.",
  ),
  question(
    "two-ideas",
    5,
    "hard",
    "Which example best supports the claim that the branches share power as well as divide it?",
    [
      ["Congress sets its own rules for debate.", "This is one branch acting alone."],
      [
        "The Supreme Court decides which cases to hear.",
        "This is one branch acting alone.",
      ],
      [
        "The president gives a speech to the nation about the state of the economy.",
        "This uses no shared power.",
      ],
      ["The president negotiates a treaty, and the Senate must approve it.", null],
    ],
    "B",
    "Neither branch can complete a treaty by itself.",
    "Identify one job that needs two branches.",
  ),
  question(
    "federalist-51",
    4,
    "hard",
    "Madison wrote that a government must first be able to control the governed, “and in the next place oblige it to control itself.” Which feature is intended to accomplish the second task?",
    [
      ["The power of Congress to tax the people", "This helps to govern the people."],
      ["The division of Congress into two houses", null],
      [
        "The power of the president to command the military",
        "This gives power and does not limit it.",
      ],
      [
        "The power of states to run their own schools",
        "This helps states to govern and is not a control on the national government itself.",
      ],
    ],
    "D",
    "Splitting the strongest branch makes it harder for government to act without agreement inside it.",
    "Sort each choice: does it give power, or hold power back?",
  ),
]);
