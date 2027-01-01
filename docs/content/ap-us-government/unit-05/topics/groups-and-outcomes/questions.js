import { bank as build, question, quote } from "../../../kit.js";

export const bank = build("5.7", [
  question(
    "kinds",
    1,
    "easy",
    "Which is the best example of a single-issue group?",
    [
      ["A national political party", "It takes positions on nearly everything."],
      ["A group that works only to lower the drinking age", null],
      [
        "A group that rates lawmakers on fifty different votes",
        "This is an ideological group.",
      ],
      ["The House Committee on Agriculture", "It is part of the government."],
    ],
    "A",
    "It has one narrow goal.",
    "Count the issues.",
  ),
  question(
    "protest",
    1,
    "easy",
    "According to the Letter from a Birmingham Jail, why did protesters create tension?",
    [
      ["To force the city to face an issue that it had refused to discuss", null],
      ["To persuade Black voters to leave Birmingham", "The letter does not say this."],
      [
        "To win control of a national political party",
        "The aim was to change laws and customs.",
      ],
      [
        "To show that peaceful protest does not work in the South",
        "King defends peaceful protest.",
      ],
    ],
    "C",
    "King writes that direct action opens the door to negotiation.",
    "What had the city’s leaders not been willing to do?",
  ),
  question(
    "budget",
    1,
    "medium",
    "Why are government programs seldom ended, even when many voters say that spending is too high?",
    [
      [
        "The Constitution bars Congress from cutting a program that it has started.",
        "Congress may cut spending.",
      ],
      ["Only the president can end a program.", "Ending one takes an act of Congress."],
      [
        "Interest groups are not allowed to lobby on the budget.",
        "They lobby on it every year.",
      ],
      ["The people who benefit organize to protect it.", null],
    ],
    "B",
    "Each of them would lose a great deal, while each taxpayer saves only a little.",
    "Who would care most if the program ended?",
  ),
  question(
    "kinds",
    1,
    "medium",
    "How does a social movement differ from an interest group?",
    [
      [
        "A movement is against the law, and an interest group is legal.",
        "The First Amendment protects both.",
      ],
      [
        "A movement may give money to candidates, and an interest group may not.",
        "Interest groups give through PACs.",
      ],
      ["A movement is broader and has no single organization in charge.", null],
      [
        "A movement seeks to change policy, and an interest group does not.",
        "Both seek to change policy.",
      ],
    ],
    "D",
    "A movement may contain many interest groups.",
    "Who is the director of the civil rights movement?",
  ),
  question(
    "protest",
    4,
    "medium",
    "Which later event best shows the approach that this passage describes?",
    [
      [
        "A donor gives a large sum of money to a senator’s campaign for reelection.",
        "This works through money rather than through pressure from the public.",
      ],
      [
        "Students sit in at a lunch counter that will not serve them until the owner agrees to talk.",
        null,
      ],
      [
        "A company hires a lobbyist to explain a tax rule to the staff of a House committee, in private.",
        "This is quiet, direct lobbying.",
      ],
      [
        "A court rules on a case about how a state pays for its schools.",
        "This is a legal decision.",
      ],
    ],
    "A",
    "The sit-in makes the problem impossible to ignore, so the owner must negotiate.",
    "Identify direct action that leads to talk.",
    quote(
      "… create a situation so crisis-packed that it will inevitably open the door to negotiation",
      "Martin Luther King Jr., Letter from a Birmingham Jail (1963), on the aim of direct action",
    ),
  ),
  question(
    "elections",
    1,
    "medium",
    "Under which condition is a major change in policy most likely?",
    [
      [
        "Each house of Congress is controlled by a different party.",
        "Divided control slows change.",
      ],
      [
        "Strong groups on both sides have lobbied for years.",
        "They tend to block each other.",
      ],
      ["Few people have heard of the issue.", "Officials feel little pressure to act."],
      ["One party wins large majorities after a crisis.", null],
    ],
    "C",
    "The New Deal followed such an election in 1932.",
    "Who can block a bill in each case?",
  ),
  question(
    "budget",
    1,
    "hard",
    "The president proposes to cut an agency’s budget. Which response would be most typical of the agency?",
    [
      ["It works with a friendly committee and interest groups to save its funds.", null],
      [
        "It votes against the president’s budget in the Senate.",
        "Agencies have no vote in Congress.",
      ],
      [
        "It passes a law of its own that sets the size of its budget.",
        "Only Congress can pass a law.",
      ],
      [
        "It asks the Supreme Court to order Congress to raise its budget.",
        "Courts do not write budgets.",
      ],
    ],
    "B",
    "These are the three corners of an iron triangle.",
    "Who else gains from the agency’s work?",
  ),
  question(
    "protest",
    5,
    "hard",
    "Which evidence best supports the claim that the civil rights movement affected policy by changing public opinion?",
    [
      [
        "Leaders of the movement disagreed in public about tactics and about how fast to move.",
        "This concerns the movement itself.",
      ],
      [
        "The Fourteenth Amendment, which promises equal protection of the laws, was ratified in 1868.",
        "This came almost a century before.",
      ],
      [
        "After news from Birmingham in 1963, more Americans named civil rights as the top national problem, and the House passed a major bill within a year.",
        null,
      ],
      [
        "Several Southern governors promised in public speeches that they would never accept a national law on civil rights.",
        "This shows resistance, not a change in opinion.",
      ],
    ],
    "D",
    "It links an event, a shift in opinion, and an action by Congress in the correct order.",
    "You need the event, the opinion, and the policy.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "elections",
    1,
    "medium",
    "An interest group wants a new law. Which condition would help it most?",
    [
      [
        "The public is opposed to its position.",
        "Officials take a risk when they go against public opinion.",
      ],
      ["Its allies hold a majority and control the agenda.", null],
      [
        "Its issue has not been in the news.",
        "Officials can easily ignore an issue that no one talks about.",
      ],
      [
        "A strong group with more money is organized against it.",
        "A strong opponent can block the law.",
      ],
    ],
    "C",
    "Officials who agree with the group can choose which bills come up for a vote.",
    "Ask who decides what gets a vote.",
    { bookOnly: true },
  ),
]);
