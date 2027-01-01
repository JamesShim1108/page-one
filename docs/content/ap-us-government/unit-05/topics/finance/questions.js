import { bank as build, question, quote } from "../../../kit.js";

export const bank = build("5.11", [
  question(
    "citizens-united",
    2,
    "easy",
    "On which part of the Constitution did the Court rely in Citizens United v. FEC?",
    [
      [
        "The equal protection clause",
        "This is in the Fourteenth Amendment and was not the basis.",
      ],
      ["The commerce clause", "The case concerns speech."],
      ["The free exercise clause", "This concerns religion."],
      ["The free speech clause", null],
    ],
    "B",
    "The Court treated independent political spending as speech.",
    "What did the Court say that spending is a form of?",
  ),
  question(
    "history",
    1,
    "easy",
    "What did the Bipartisan Campaign Reform Act of 2002 ban?",
    [
      ["Soft money given to the national parties", null],
      ["All campaign ads on television and radio", "Ads are still allowed."],
      ["Every contribution from individuals", "Individuals may give up to a limit."],
      ["Primary elections in small states", "It did not deal with primaries."],
    ],
    "D",
    "Soft money had been given without limits for “party building.”",
    "It was a type of money that escaped the limits.",
  ),
  question(
    "pacs",
    1,
    "medium",
    "Which action is a super PAC not allowed to take?",
    [
      ["Spending ten million dollars on ads", "It has no limit on independent spending."],
      ["Accepting a large gift from a corporation", "It may accept gifts of any size."],
      ["Planning its ads together with a candidate’s campaign", null],
      [
        "Running ads that attack a candidate by name on television",
        "This is what many of them do.",
      ],
    ],
    "D",
    "Its freedom to spend rests on being independent.",
    "What does “independent” rule out?",
  ),
  question(
    "citizens-united",
    2,
    "medium",
    "After Citizens United, which of the following is still limited by federal law?",
    [
      ["A union’s own spending on an ad about a candidate", "The ruling protects this."],
      ["The amount that a person may give to a candidate", null],
      [
        "The number of ads that a corporation may buy by itself",
        "The ruling protects this.",
      ],
      ["The amount that a super PAC may spend on its own", "There is no limit on it."],
    ],
    "C",
    "The case was about independent spending, and limits on contributions remained.",
    "Separate giving to a candidate from spending alone.",
  ),
  question(
    "citizens-united",
    2,
    "medium",
    "Which argument would a supporter of the dissent in Citizens United make?",
    [
      [
        "Spending on politics is speech, whoever the speaker is.",
        "This is the majority’s view.",
      ],
      [
        "The government must not choose which speakers or which messages voters may hear.",
        "This is also the majority’s view.",
      ],
      [
        "Voters can judge a message for themselves, whoever pays.",
        "This supports the majority.",
      ],
      ["Money from corporations can drown out the voices of ordinary citizens.", null],
    ],
    "A",
    "The dissent worried about distortion and about the loss of public trust.",
    "What harm did the dissent see?",
  ),
  question(
    "give-or-spend",
    1,
    "medium",
    "Why has the Court allowed limits on contributions but not on independent expenditures?",
    [
      [
        "Contributions are not mentioned in any national law.",
        "Federal law limits them.",
      ],
      ["Independent spending is always smaller.", "It is often much larger."],
      ["A gift to a candidate has a greater risk of corruption.", null],
      ["Only candidates have a right to free speech.", "The right belongs to all."],
    ],
    "B",
    "A gift could be traded for a favor, while independent spending is not under the candidate’s control.",
    "What evil may the government try to prevent?",
  ),
  question(
    "citizens-united",
    4,
    "hard",
    "Which policy would the author of this passage most likely oppose?",
    [
      ["A law that bars a union from paying for a political film", null],
      [
        "A rule that a group must name its donors",
        "The Court upheld disclosure in the same case.",
      ],
      [
        "A limit on gifts to a candidate’s campaign",
        "The passage concerns speech by a speaker, and the case left these limits in place.",
      ],
      [
        "A law that fines candidates for lying about their income",
        "This is not about who may speak.",
      ],
    ],
    "B",
    "It would take the right to speak from one type of speaker.",
    "Who may not be silenced, according to the passage?",
    quote(
      "Government may not suppress political speech on the basis of the speaker’s corporate identity.",
      "Justice Anthony Kennedy, Citizens United v. FEC (2010), from the majority opinion",
    ),
  ),
  question(
    "history",
    5,
    "hard",
    "Which evidence best supports the claim that court rulings have shaped how campaigns are paid for?",
    [
      [
        "Congress created the Federal Election Commission in 1974.",
        "This was an act of Congress rather than of a court.",
      ],
      [
        "Super PACs appeared in the same year as Citizens United and soon spent hundreds of millions of dollars.",
        null,
      ],
      [
        "Presidential campaigns now begin almost two years before the election.",
        "This concerns length.",
      ],
      [
        "Most Americans say that money has too much influence in politics, whatever party they support.",
        "An opinion does not show the effect of a ruling.",
      ],
    ],
    "D",
    "It links a ruling with a change in who spends and how much.",
    "Identify a ruling and its effect.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "give-or-spend",
    1,
    "medium",
    "A woman spends $2 million of her own money on ads for a candidate and does not work with the campaign. Which statement describes the law?",
    [
      [
        "Her spending is limited, because it helps a candidate.",
        "Limits apply to what is given to a candidate, not to independent spending.",
      ],
      [
        "Her spending is illegal, because only PACs may buy ads.",
        "Individuals may also pay for political ads.",
      ],
      ["Her spending cannot be limited, because it is independent.", null],
      [
        "Her spending counts as a contribution to the candidate.",
        "It would count as a contribution only if she coordinated with the campaign.",
      ],
    ],
    "A",
    "The Court treats an independent expenditure as speech. It is not given to the candidate.",
    "Ask whether the money went to the candidate.",
    { bookOnly: true },
  ),
  question(
    "pacs",
    1,
    "medium",
    "Which group may give money directly to a candidate, up to a limit?",
    [
      [
        "A corporation that uses its own funds",
        "Corporations may spend independently, but they may not give to federal candidates.",
      ],
      ["A nonconnected PAC", null],
      ["A foreign company", "Foreign contributions to American campaigns are banned."],
      ["A super PAC", "A super PAC may not give to candidates."],
    ],
    "D",
    "Connected and nonconnected PACs may give to candidates up to a limit. Super PACs may not give at all.",
    "A group with no limit on what it raises may not give to candidates.",
    { bookOnly: true },
  ),
]);
