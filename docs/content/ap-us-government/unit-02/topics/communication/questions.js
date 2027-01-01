import { bank as build, question, stimulus, table } from "../../../kit.js";

const speech = stimulus(
  table(
    "Public opinion before and after a president’s speech on clean water (made up for practice)",
    ["Measure", "Week before", "Week after"],
    [
      ["Say that water is a top issue (%)", "9", "31"],
      ["Support the president’s bill (%)", "46", "49"],
      ["News stories about water", "120", "1,450"],
    ],
  ),
);

export const bank = build("2.7", [
  question(
    "agenda",
    1,
    "easy",
    "What is meant by the president’s “bully pulpit”?",
    [
      [
        "The power to threaten members of Congress with jail",
        "Presidents have no such power.",
      ],
      ["A position from which the president can speak to the entire nation", null],
      [
        "The right to preach in any place of worship",
        "“Pulpit” is a figure of speech here.",
      ],
      ["The room in which the Cabinet meets each week", "It is not a room."],
    ],
    "A",
    "“Bully” meant “excellent” to Theodore Roosevelt.",
    "The word has changed its meaning since 1900.",
  ),
  question(
    "tools",
    1,
    "easy",
    "How did radio change the way that presidents reached the public in the 1930s?",
    [
      ["It let them speak straight to people at home.", null],
      ["It let voters answer the president at once.", "Radio went only one way."],
      [
        "It ended the need for a speech to Congress.",
        "Presidents still address Congress.",
      ],
      [
        "It gave the press control over what they said.",
        "It gave presidents more control.",
      ],
    ],
    "C",
    "Families heard the president’s own voice, without a reporter in between.",
    "Determine who stood between the president and the listener.",
  ),
  question(
    "agenda",
    1,
    "easy",
    "What does it mean to set the agenda?",
    [
      ["To pass a law without a vote", "Laws need votes."],
      [
        "To choose the members of a congressional committee",
        "Party leaders in Congress do this.",
      ],
      ["To count the votes in an election", "This is unrelated to it."],
      ["To shape which issues people pay attention to", null],
    ],
    "B",
    "It is about what is discussed more than what is decided.",
    "An agenda is a list of what a meeting will talk about.",
  ),
  question(
    "agenda",
    3,
    "medium",
    "Which of the following conclusions about the speech do the data best support?",
    [
      [
        "It changed most people’s minds about the bill.",
        "Support rose by only 3 points.",
      ],
      [
        "It caused the bill to pass both chambers.",
        "The table does not say what Congress did.",
      ],
      ["It raised attention to the issue far more than support for the bill.", null],
      [
        "It had no effect that anyone could measure.",
        "Attention and news stories rose sharply.",
      ],
    ],
    "D",
    "The share who called water a top issue more than tripled, but support hardly moved.",
    "Separate “What should we talk about?” from “Do you agree?”",
    speech,
  ),
  question(
    "agenda",
    1,
    "medium",
    "Why might a president speak to the public on television instead of only to members of Congress?",
    [
      [
        "Members of Congress are not allowed to meet with the president.",
        "They meet often.",
      ],
      ["Voters may press their members to support the president’s plan.", null],
      [
        "The Constitution requires a speech on television each month.",
        "It requires only information “from time to time.”",
      ],
      [
        "Members of Congress must vote as the president asks on television.",
        "They are free to vote as they choose.",
      ],
    ],
    "C",
    "Members care about being reelected, so pressure from voters can move them.",
    "Follow the pressure from the president to the voter to the member.",
  ),
  question(
    "limits",
    1,
    "medium",
    "How could social media make it harder for a president to win over people who disagree?",
    [
      ["Many people see mostly views that they already share.", null],
      ["Presidents are not allowed to use social media.", "They use it often."],
      [
        "Social media posts may be seen only by members of Congress.",
        "Anyone can see them.",
      ],
      ["Posts must be approved by the Supreme Court.", "There is no such rule."],
    ],
    "C",
    "The message may be loud and still not reach the people whom it is meant to persuade.",
    "Consider who follows whom.",
  ),
  question(
    "tools",
    4,
    "hard",
    "The Gettysburg Address asked Congress for nothing. Why is it still an example of the power of presidential communication?",
    [
      [
        "It ended the Civil War on the day it was given.",
        "The war went on for more than a year.",
      ],
      ["It ordered the states to free all enslaved people.", "It gave no order."],
      [
        "It was heard live by most Americans.",
        "Only the crowd heard it. Others read it.",
      ],
      ["It gave the war a larger purpose in the public’s mind.", null],
    ],
    "B",
    "Lincoln tied the war to the idea of equality and to government by the people.",
    "Determine what changed in how people thought.",
  ),
  question(
    "agenda",
    5,
    "hard",
    "Which evidence would best support the claim that modern communication has strengthened the presidency compared with Congress?",
    [
      [
        "Members of Congress also have social media accounts and staff to run them.",
        "This points the other way.",
      ],
      [
        "Presidents since 1900 have each given many speeches in every state.",
        "This does not compare the two branches.",
      ],
      ["One president gets far more news coverage than all 535 members combined.", null],
      [
        "Presidents have had to work with Congress since the Constitution was adopted.",
        "This does not address communication.",
      ],
    ],
    "A",
    "It compares the two branches directly on how much attention they get.",
    "The claim is a comparison, so the evidence should be one as well.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "limits",
    1,
    "medium",
    "A president speaks on national television every night for a month, but a bill still fails in Congress. Which explanation fits best?",
    [
      ["Reaching an audience does not guarantee that it is persuaded.", null],
      [
        "Congress must pass any bill that a president supports in public.",
        "Congress is free to vote against the president.",
      ],
      [
        "Presidents are not allowed to speak in public about bills.",
        "Presidents often use the bully pulpit to support bills.",
      ],
      [
        "Television reaches too few people to affect politics.",
        "Television can reach a large audience. Reaching people is only the first step.",
      ],
    ],
    "C",
    "The bully pulpit depends on the president’s popularity and on whether listeners change their minds.",
    "Separate being heard from being believed.",
    { bookOnly: true },
  ),
]);
