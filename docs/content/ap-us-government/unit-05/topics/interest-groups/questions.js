import { bank as build, question } from "../../../kit.js";

export const bank = build("5.6", [
  question(
    "triangle",
    1,
    "easy",
    "Which three are the parts of an iron triangle?",
    [
      ["The president, Congress, and the courts", "These are the three branches."],
      ["An interest group, a congressional committee, and an agency", null],
      ["Voters, parties, and the media", "These are linked to linkage institutions."],
      ["A candidate, a party, and a donor", "These belong to a campaign."],
    ],
    "A",
    "Each one gives something to the other two.",
    "One is outside the government, one is in Congress, and one is in the bureaucracy.",
  ),
  question(
    "power",
    1,
    "easy",
    "A union wins higher pay for all workers at a plant. Dan receives the raise but has never joined or paid dues. Which term describes Dan?",
    [
      ["A lobbyist", "He is not trying to persuade officials."],
      ["A delegate", "A delegate represents others."],
      ["An incumbent", "This is a person who holds an office."],
      ["A free rider", null],
    ],
    "C",
    "He receives the benefit without sharing in the cost.",
    "He rides without paying the fare.",
  ),
  question(
    "triangle",
    1,
    "medium",
    "Doctors, reporters, a tobacco company, two senators, and several professors argue over a new rule on vaping. The group breaks up after the rule is made. Which concept does this illustrate?",
    [
      ["An issue network", null],
      ["An iron triangle", "This has three partners who agree and remain together."],
      ["A political party", "It does not nominate candidates."],
      [
        "A conference committee",
        "This is composed of members of the House and the Senate.",
      ],
    ],
    "B",
    "It has many types of members, they disagree, and it does not last.",
    "Count the members, and ask how long they stay.",
  ),
  question(
    "tools",
    1,
    "medium",
    "Which action by an interest group is an example of grassroots lobbying?",
    [
      ["Filing an amicus brief with the Supreme Court", "This is aimed at a court."],
      [
        "Giving a House committee the first draft of a bill",
        "This is direct work with lawmakers.",
      ],
      ["Asking its members to call their representatives", null],
      ["Meeting with the head of an agency", "This is direct lobbying."],
    ],
    "B",
    "The pressure comes up from ordinary people.",
    "Roots are at the bottom.",
  ),
  question(
    "power",
    1,
    "medium",
    "A group for drivers gives its members free towing and hotel discounts. How does this help the group?",
    [
      ["It lets the group nominate its own candidates.", "Parties nominate candidates."],
      ["It gives people a reason to join in place of being free riders.", null],
      [
        "It makes the group part of an iron triangle.",
        "This would take a committee and an agency.",
      ],
      ["It allows the group to vote in Congress.", "No interest group can do this."],
    ],
    "D",
    "These are selective benefits, which only members receive.",
    "Can a nonmember receive the towing?",
  ),
  question(
    "tools",
    1,
    "medium",
    "Why do members of Congress often welcome lobbyists?",
    [
      [
        "The Constitution requires them to meet with every lobbyist.",
        "They may refuse to meet anyone.",
      ],
      [
        "Lobbyists have the power to block a bill from reaching the floor.",
        "Congressional leaders do.",
      ],
      [
        "Lobbyists can remove a member from a committee.",
        "Party leaders decide on committees.",
      ],
      ["Lobbyists supply detailed information on technical subjects.", null],
    ],
    "B",
    "Lawmakers vote on many subjects and cannot be experts in all of them.",
    "What does a lobbyist have that a busy lawmaker lacks?",
  ),
  question(
    "triangle",
    1,
    "hard",
    "In an iron triangle, what does the congressional committee most likely receive from the interest group?",
    [
      ["Campaign support and information", null],
      ["Rules that are easy to follow", "The group receives these from the agency."],
      ["Its yearly budget", "The agency receives this from Congress."],
      ["Expert staff who carry out the law", "This is what the agency does."],
    ],
    "D",
    "Members of the committee want to be reelected, and the group can help.",
    "What do members of Congress need most?",
  ),
  question(
    "good-or-bad",
    5,
    "hard",
    "Which of the following statements would a pluralist use to defend interest groups?",
    [
      ["Wealthy groups win on nearly every issue.", "This is closer to an elite view."],
      [
        "Groups should be banned, because they divide the nation.",
        "Madison rejected this cure.",
      ],
      ["Many groups compete, so no single one controls policy for long.", null],
      [
        "Most people do not belong to any group that lobbies, so groups should not be allowed to speak for them.",
        "This is a criticism of groups.",
      ],
    ],
    "B",
    "Pluralists see competition among groups as a type of check.",
    "Consider Federalist No. 10.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "good-or-bad",
    4,
    "medium",
    "In Federalist No. 10, why does Madison not want to ban factions?",
    [
      [
        "Factions are too small to cause any harm.",
        "Madison fears that a large faction could control the government.",
      ],
      [
        "Factions always work for the common good.",
        "Madison warns that factions can act against the rights of others.",
      ],
      [
        "The Constitution gives factions seats in Congress.",
        "It does not. Seats belong to representatives of the people and the states.",
      ],
      ["A ban would destroy liberty.", null],
    ],
    "B",
    "Madison says that the cure would be worse than the disease, so he would let many factions compete.",
    "Madison wants to control the effects, not the causes.",
    { bookOnly: true },
  ),
]);
