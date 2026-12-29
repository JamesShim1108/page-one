import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "How organized groups get a hearing in Washington, and why some are heard more than others.",
  minutes: 9,
  learningGoals: [
    "5.6.A Explain the benefits and potential problems of interest-group influence on elections and policy making.",
    "5.6.B Explain how variation in types and resources of interest groups affects their ability to influence elections and policy making.",
  ],
  bigIdea:
    "Interest groups do not run for office. They bring information, votes, and money to the people who do.",
  context:
    "The most missed question in this unit asks for the difference between an iron triangle and an issue network. Learn the picture.",
  sections: [
    section(
      "tools",
      "What groups do",
      [
        table(
          "The tools of an interest group",
          ["Tool", "Who receives it", "Example"],
          [
            ["Lobbying", "Lawmakers and officials", "A meeting with a senator’s staff"],
            ["Drafting bills", "Lawmakers", "Model wording for a new law"],
            ["Grassroots work", "The public", "Asking members to call Congress"],
            ["Amicus briefs", "Courts", "A written argument in a Supreme Court case"],
            ["Campaign help", "Candidates", "Endorsements and money through a PAC"],
          ],
        ),
        "Lobbying means trying to persuade officials directly. Its main tool is information. A lawmaker cannot be an expert on farming, banking, and medicine at once, and lobbyists know their field well. They also have a side.",
        sort(
          "Which tool?",
          "Name the tool that each group uses.",
          ["Lobbying", "Grassroots", "Amicus brief"],
          [
            [
              "A nurses’ group sends its lawyer to talk with members of a House committee.",
              0,
              "It goes straight to lawmakers.",
            ],
            [
              "A hunting group emails a million members and asks them to write to their senators.",
              1,
              "It moves the public to act.",
            ],
            [
              "A civil liberties group files a brief in a case in which it is not a party.",
              2,
              "This is a “friend of the court” argument.",
            ],
            [
              "A trade group gives the staff of an agency a report on costs.",
              0,
              "It gives information to officials.",
            ],
            [
              "A climate group holds rallies in twenty cities.",
              1,
              "It shows public support.",
            ],
          ],
        ),
      ],
      "Lobby officials, move the public, and write to courts.",
    ),
    section(
      "triangle",
      "Iron triangle or issue network?",
      [
        image(
          "triangle-network",
          "On top, a triangle with three corners: an interest group, a congressional committee, and an agency. Arrows on each side show what they trade. Below, a loose web links many dots: groups, reporters, scholars, staff, and officials.",
          "On top, an iron triangle. Below, an issue network.",
          [
            "What does the agency get from the committee? What does the interest group get from the agency?",
            "The committee gives the agency its budget. The agency gives the group rules and contracts that the group likes.",
          ],
        ),
        table(
          "How to tell them apart",
          ["Feature", "Iron triangle", "Issue network"],
          [
            [
              "Members",
              "Three: a group, a committee, an agency",
              "Many: also media, scholars, and other groups",
            ],
            ["How long it lasts", "For years", "Until the issue fades"],
            ["Do they agree?", "Yes. Each gains.", "Often not"],
          ],
        ),
        [
          "A quick test",
          "Count the corners. If the prompt names one committee, one agency, and one group that help each other for years, it is an iron triangle. If it names reporters or experts who come together over one issue, it is a network.",
        ],
      ],
      "Three partners that last, or many that come and go.",
    ),
    section(
      "power",
      "Why some groups win",
      [
        table(
          "Resources",
          ["Resource", "What it buys"],
          [
            ["Money", "Staff, advertising, and campaign gifts"],
            ["Members", "Votes and calls to lawmakers"],
            ["Expertise", "Trust from busy lawmakers"],
            ["Access", "Meetings that others cannot get"],
          ],
        ),
        "Groups also have to get people to join. Suppose that a group wins cleaner air. Everyone breathes it, and nonmembers gain as much as members. Someone who takes the benefit and does not help is a free rider. Large groups that seek a benefit for everyone have the worst free-rider problem.",
        "One answer is a selective benefit, something that only members receive, such as insurance, a magazine, or discounts.",
      ],
      "Money, members, expertise, access, and a cure for free riders.",
    ),
    section(
      "good-or-bad",
      "Good for democracy?",
      [
        table(
          "Two views",
          ["Benefit", "Problem"],
          [
            [
              "Gives people a voice between elections",
              "Groups with more money may speak louder",
            ],
            ["Teaches voters and lawmakers", "The information favors one side"],
            [
              "Many groups check each other, as pluralists say",
              "Some interests have no group at all",
            ],
          ],
        ),
        "This is Madison’s problem in Federalist No. 10. To ban factions would destroy liberty. So he let them compete. Whether the contest is fair is the question that people still argue about.",
      ],
      "More voices, but not equal ones.",
    ),
  ],
  terms: {
    "Interest group":
      "An organization that tries to influence policy without running candidates.",
    Lobbying: "Trying to persuade officials directly.",
    "Iron triangle":
      "A long alliance of an interest group, a congressional committee, and an agency.",
    "Issue network": "A loose and temporary set of people who care about one issue.",
    "Free rider": "A person who gets a group’s benefit without helping the group.",
    "Selective benefit": "A benefit that only members of a group receive.",
    "Amicus brief":
      "A written argument to a court from someone who is not a party to the case.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Name the relationship",
      body: "For thirty years, a House subcommittee has funded a farm agency. The agency runs programs that corn growers like. The corn growers’ association gives to the campaigns of the subcommittee’s members.",
      transferQuestion:
        "What is this called? How would it change if scientists, food companies, and reporters joined a public fight over corn?",
      feedback:
        "It is an iron triangle: three partners, a long time, and a gain for each. A public fight with many voices would make it an issue network, and the three would have less control over the result.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "federalist"],
});
