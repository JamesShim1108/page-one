import { bank as build, question, stimulus, table } from "../../../kit.js";

const votes = stimulus(
  table(
    "Votes in which a majority of one party opposed a majority of the other (made up for practice)",
    ["Year", "Percent of all votes", "Bills that became law"],
    [
      ["1975", "42", "640"],
      ["1995", "61", "410"],
      ["2015", "74", "290"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "models",
    1,
    "easy",
    "A representative votes against her own opinion because most voters in her district want her to. Which model is she following?",
    [
      ["Trustee", "A trustee would follow her own judgment."],
      [
        "Politico",
        "A politico mixes the two. Here we see only one vote, and it follows the voters.",
      ],
      ["Partisan", "This would mean voting with her party."],
      ["Delegate", null],
    ],
    "B",
    "She carries out the wishes of the people who elected her.",
    "Whose view decides the vote?",
  ),
  question(
    "party",
    1,
    "easy",
    "Which situation is divided government?",
    [
      ["The House and the Senate meet in separate rooms.", "This is always the case."],
      ["The president and the Senate majority are from different parties.", null],
      ["The states and the national government share power.", "This is federalism."],
      ["The Supreme Court is split five to four on a case.", "This is a split decision."],
    ],
    "C",
    "One party holds the White House, and the other controls a chamber of Congress.",
    "Think of parties and not of levels of government.",
  ),
  question(
    "maps",
    2,
    "easy",
    "What was the main result of Baker v. Carr?",
    [
      ["Federal courts can hear cases about unequal districts.", null],
      ["States can no longer draw their own districts.", "States still draw them."],
      [
        "Race may never be considered in any way.",
        "This is closer to the subject of Shaw, and it goes too far even for that.",
      ],
      [
        "Every state must have the same number of House seats.",
        "Seats depend on population.",
      ],
    ],
    "C",
    "Later cases used this to require districts with equal numbers of people.",
    "Baker opened the courthouse door.",
  ),
  question(
    "party",
    3,
    "medium",
    "What do the data most strongly suggest?",
    [
      [
        "Members of Congress stopped voting with their parties after 1975.",
        "The share of party votes rose.",
      ],
      [
        "The Supreme Court struck down more laws in 2015 than in 1975.",
        "The table does not mention the Court.",
      ],
      ["As party conflict rose, fewer bills became law.", null],
      [
        "Party conflict was caused by the falling number of bills.",
        "The table does not show which one causes the other.",
      ],
    ],
    "D",
    "The first column goes up while the second goes down, which fits the idea of gridlock.",
    "Describe the pattern without claiming a cause.",
    votes,
  ),
  question(
    "maps",
    2,
    "medium",
    "How does Shaw v. Reno differ from Baker v. Carr?",
    [
      [
        "Shaw concerned Senate seats, and Baker concerned the presidency.",
        "Both concerned voting districts.",
      ],
      ["Shaw concerned the use of race, and Baker concerned population.", null],
      [
        "Shaw relied on the First Amendment, and Baker on the Tenth.",
        "Both relied on equal protection.",
      ],
      [
        "Shaw was about state taxes, and Baker was about local schools.",
        "Neither was about these.",
      ],
    ],
    "C",
    "In Shaw, voters challenged a district that seemed to be drawn only by race. In Baker, voters challenged districts with very different numbers of people.",
    "They share a clause and differ in the problem.",
  ),
  question(
    "maps",
    1,
    "medium",
    "A district is drawn so that one party always wins it easily. How will this most likely affect its representative?",
    [
      [
        "The member will worry most about voters from the other party.",
        "Those voters cannot defeat the member.",
      ],
      [
        "The member will no longer need to run for election.",
        "Elections still take place.",
      ],
      [
        "The member will be more likely to compromise with the other party.",
        "This could anger the voters who matter most in a primary.",
      ],
      ["The member will worry most about a primary challenger.", null],
    ],
    "A",
    "The only real contest is inside the party, so the member stays close to its strongest supporters.",
    "Ask which election the member could actually lose.",
  ),
  question(
    "party",
    1,
    "hard",
    "A president with nine months left in office names a judge. The Senate, led by the other party, refuses to hold a hearing. Which two ideas best explain this?",
    [
      ["Judicial review and the pocket veto", "Neither is about Senate hearings."],
      ["Pork-barrel spending and logrolling", "No trade or project is involved."],
      ["Divided government and a lame-duck president", null],
      ["Redistricting and the delegate model", "Neither explains the refusal."],
    ],
    "D",
    "The two branches are held by different parties, and the president’s time is almost up.",
    "Look at who controls what, and at the calendar.",
  ),
  question(
    "models",
    5,
    "hard",
    "Which piece of evidence would best support the claim that members of Congress act as delegates?",
    [
      ["Members vote with district opinion even when their own views differ.", null],
      [
        "Members say in speeches that they respect the people who elected them.",
        "Words are weaker evidence than votes.",
      ],
      [
        "Members serve on committees that match what they studied in college.",
        "This is closer to the trustee model.",
      ],
      [
        "Members vote with their party on most of the bills that reach the floor.",
        "This supports the power of parties.",
      ],
    ],
    "B",
    "It separates the voters’ wishes from the member’s own, and shows which one wins.",
    "To test the model, find cases in which the two views differ.",
  ),
]);
