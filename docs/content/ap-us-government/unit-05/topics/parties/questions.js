import { bank as build, question, quote } from "../../../kit.js";

const madison = quote(
  "By a faction, I understand a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest",
  "James Madison, Federalist No. 10 (1787)",
);

export const bank = build("5.3", [
  question(
    "linkage",
    1,
    "easy",
    "Which of the following is a linkage institution?",
    [
      ["The Supreme Court", "The courts are one of the three branches."],
      ["The media", null],
      ["The Senate", "This is half of Congress, and so it is the government itself."],
      ["The cabinet", "It advises the president."],
    ],
    "C",
    "The four are parties, interest groups, elections, and the media.",
    "It must stand between the people and the government.",
  ),
  question(
    "jobs",
    1,
    "easy",
    "Which task is done by parties and not by interest groups?",
    [
      ["Nominating candidates for office", null],
      ["Giving money to campaigns", "Both may do this within the law."],
      ["Trying to change public opinion", "Both do this."],
      ["Working for laws that they favor", "Both do this."],
    ],
    "B",
    "Only a party runs candidates under its own name.",
    "What does a party put on a ballot?",
  ),
  question(
    "jobs",
    1,
    "medium",
    "Before an election, a party sends volunteers to help people register and to remind them to vote. Which party function does this illustrate?",
    [
      ["Writing a platform", "A platform is a list of positions."],
      ["Organizing the legislature", "This occurs after the election."],
      ["Recruiting candidates", "This means finding people to run."],
      ["Mobilizing voters", null],
    ],
    "C",
    "To mobilize is to get people to take part.",
    "Who is being moved to act?",
  ),
  question(
    "jobs",
    1,
    "medium",
    "After an election, the party with more seats in the House chooses the Speaker and leads every committee. What does this demonstrate?",
    [
      [
        "Parties are part of the judicial branch.",
        "The House is in the legislative branch.",
      ],
      [
        "The minority party has no members on committees.",
        "It has members, though fewer.",
      ],
      ["Parties organize the work of the government.", null],
      [
        "Voters choose the Speaker directly in a national election.",
        "Members of the House do.",
      ],
    ],
    "B",
    "Party control shapes who sets the agenda and what comes to a vote.",
    "Identify the role that parties play inside the government.",
  ),
  question(
    "linkage",
    4,
    "medium",
    "Under this definition, could a political party be a faction?",
    [
      [
        "No, because a party has too many members to be a faction.",
        "Madison says that a faction may be a majority.",
      ],
      ["Yes, because its members are united by a common interest.", null],
      [
        "No, because Madison was writing only about religious groups.",
        "He writes of any common passion or interest.",
      ],
      [
        "Yes, because every party breaks the law.",
        "He does not mention breaking the law.",
      ],
    ],
    "A",
    "Size does not matter in the definition. A shared interest does.",
    "Test each part of the definition against a party.",
    madison,
  ),
  question(
    "jobs",
    1,
    "medium",
    "A state party asks a well-known sheriff to run for Congress and offers to help her raise money. Which two functions does this illustrate?",
    [
      ["Recruiting candidates and managing campaigns", null],
      ["Writing a platform and educating voters", "Neither is in the story."],
      [
        "Organizing the legislature and writing a platform",
        "She has not been elected yet.",
      ],
      [
        "Educating voters and choosing a committee chair",
        "The voters are not in the story.",
      ],
    ],
    "B",
    "Asking her to run is recruiting, and raising money is part of campaigning.",
    "Take the two actions one at a time.",
  ),
  question(
    "linkage",
    1,
    "hard",
    "A city’s only newspaper closes. How is this most likely to weaken the link between people and their city government?",
    [
      [
        "The city can no longer hold elections.",
        "Elections do not depend on a newspaper.",
      ],
      ["Residents can no longer form interest groups.", "They still can."],
      ["The city council loses its power to pass laws.", "Its power comes from law."],
      ["Residents learn less about what the council is doing.", null],
    ],
    "B",
    "The media are a linkage institution, and voters cannot judge what they do not hear about.",
    "What does the media carry from the government to the people?",
  ),
  question(
    "jobs",
    5,
    "hard",
    "Which evidence best supports the claim that parties make it easier for voters to hold the government responsible?",
    [
      [
        "Both major parties raise large sums of money.",
        "This does not help a voter judge anyone.",
      ],
      [
        "Many voters say that they belong to no party.",
        "This suggests that the link is weaker.",
      ],
      [
        "A party label tells voters which team was in charge, so they can reward it or replace it.",
        null,
      ],
      [
        "Some members of Congress vote against their own party’s leaders on major bills.",
        "This makes it harder to know who is responsible.",
      ],
    ],
    "D",
    "Few voters know every official, but a label allows them to judge a group by its results.",
    "Consider retrospective voting.",
  ),
]);
