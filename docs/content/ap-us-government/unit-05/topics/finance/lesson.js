import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.11", {
  summary:
    "Is spending money a form of speech? The Supreme Court’s answer shapes every campaign.",
  minutes: 9,
  learningGoals: [
    "5.11.A Explain how the organization, finance, and strategies of national political campaigns affect the election process.",
  ],
  bigIdea:
    "The law treats giving money to a candidate and spending money by yourself as two different things. It may limit the first. It may not limit the second.",
  context:
    "Citizens United v. FEC (2010) is a required case. The exam may give you a new case and ask how the two are alike and different.",
  sections: [
    section(
      "give-or-spend",
      "Giving and spending",
      [
        image(
          "money-paths",
          "Two paths. On top, a donor gives to a candidate’s campaign, which buys ads. A barrier marked limit stands between the donor and the campaign. Below, a donor gives to a super PAC with no limit, and it buys ads. A note says: no planning with the campaign.",
          "Both paths end in ads. Only one has a limit.",
          [
            "Why does the rule about planning with the campaign matter so much?",
            "If a group could plan its ads with the candidate, its money would work like a gift, and the limit on gifts would mean little.",
          ],
        ),
        table(
          "The line that the Court has drawn",
          ["Kind of money", "May the law limit it?", "Why"],
          [
            [
              "A contribution to a candidate",
              "Yes",
              "A large gift could buy a favor, which is corruption.",
            ],
            [
              "An independent expenditure",
              "No",
              "It is speech, and it is not given to the candidate.",
            ],
          ],
        ),
        "An independent expenditure is money that a person or group spends to support or oppose a candidate without working with the candidate. The Court first drew this line in 1976, in Buckley v. Valeo, which is not a required case.",
        sort(
          "Contribution or independent expenditure?",
          "Ask who controls the money.",
          ["Contribution", "Independent expenditure"],
          [
            [
              "Ana gives $100 to a senator’s campaign.",
              0,
              "The campaign will decide how to use it.",
            ],
            [
              "A union pays for its own ad and does not talk with the campaign.",
              1,
              "It spends its own money by itself.",
            ],
            [
              "A company’s PAC sends a check to a candidate.",
              0,
              "It is a gift to the campaign, and it has a limit.",
            ],
            [
              "A super PAC buys billboards against a governor without telling her rival.",
              1,
              "There is no coordination.",
            ],
          ],
        ),
      ],
      "Give to a candidate: limited. Spend alone: not limited.",
    ),
    section(
      "history",
      "How the rules changed",
      [
        order(
          "Put these in order",
          "From the oldest rule to the newest ruling.",
          [
            "Congress creates the Federal Election Commission to enforce limits.",
            "Buckley v. Valeo upholds limits on contributions but not on independent spending.",
            "The Bipartisan Campaign Reform Act bans soft money.",
            "Citizens United lets corporations and unions spend independently.",
            "NRSC v. FEC ends limits on what parties spend together with their candidates.",
          ],
          "The dates are 1974, 1976, 2002, 2010, and 2026.",
        ),
        table(
          "The Bipartisan Campaign Reform Act of 2002 (BCRA)",
          ["What it did", "What that means"],
          [
            [
              "Banned soft money to national parties",
              "Soft money was given to parties without limits, for “party building.”",
            ],
            [
              "Required “I approve this message”",
              "Candidates must stand behind their own ads.",
            ],
            [
              "Barred some ads by corporations and unions near an election",
              "Citizens United struck down this part.",
            ],
          ],
        ),
      ],
      "BCRA in 2002 tightened the rules. Citizens United in 2010 loosened them.",
    ),
    section(
      "citizens-united",
      "Citizens United v. FEC (2010)",
      [
        table(
          "The case",
          ["Part", "What to know"],
          [
            [
              "Facts",
              "A nonprofit corporation wanted to offer a film that attacked Hillary Clinton shortly before the 2008 primaries. BCRA did not allow it.",
            ],
            [
              "Question",
              "May the government bar corporations and unions from spending their own money on political speech?",
            ],
            ["Clause", "The free speech clause of the First Amendment"],
            [
              "Holding",
              "No, by 5 to 4. Independent political spending is protected speech, whoever the speaker is.",
            ],
            [
              "Dissent",
              "Corporations are not citizens. Their money can distort elections and make people lose trust in them.",
            ],
          ],
        ),
        [
          "What it did not do",
          "It did not remove limits on contributions. A corporation still may not give money from its own funds to a candidate for federal office. It also did not end disclosure rules, which the Court upheld by 8 to 1.",
        ],
      ],
      "Independent spending by corporations and unions is protected speech.",
    ),
    section(
      "pacs",
      "PACs and super PACs",
      [
        table(
          "Three kinds",
          ["Kind", "May give to candidates?", "Limits on what it raises"],
          [
            [
              "Connected PAC",
              "Yes, up to a limit",
              "It may ask only its own members or employees, up to a limit.",
            ],
            [
              "Nonconnected PAC",
              "Yes, up to a limit",
              "It may ask anyone, up to a limit.",
            ],
            ["Super PAC", "No", "None, but it may not coordinate with a candidate."],
          ],
        ),
        "Super PACs began in 2010, after Citizens United and a lower court’s ruling that relied on it. They must report their donors. Some nonprofit groups that also spend on politics do not have to, and critics call this dark money.",
        [
          "New in 2026: parties and their candidates",
          "In NRSC v. FEC, decided on June 30, 2026, the Court struck down limits on what a party may spend in coordination with its own candidates. It overruled a decision from 2001. Limits on contributions to candidates and disclosure rules remain. You are not required to know this case, but older books will describe the limits as if they still existed.",
        ],
      ],
      "Super PACs: no limits, no gifts to candidates, no coordination.",
    ),
  ],
  terms: {
    "Hard money":
      "Contributions to candidates and parties that are limited by federal law.",
    "Soft money":
      "Unlimited gifts to parties for “party building,” banned at the national level in 2002.",
    "Independent expenditure":
      "Money spent for or against a candidate without working with a candidate.",
    "Political action committee (PAC)":
      "A group that raises money and gives it to candidates.",
    "Super PAC":
      "A group that may raise and spend without limit but may not give to or coordinate with a candidate.",
    "Bipartisan Campaign Reform Act (BCRA)":
      "The 2002 law that banned soft money to national parties.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Compare a new case",
      body: "In McCutcheon v. FEC (2014), a donor wanted to give to many candidates. He stayed within the limit for each one, but a law also capped the total that he could give to all candidates. The Court struck down the cap on the total.",
      transferQuestion:
        "Which clause do this case and Citizens United share? How do the two rulings differ?",
      feedback:
        "Both rest on the free speech clause of the First Amendment, and in both the Court said that the government may act only to prevent corruption. Citizens United is about independent spending by corporations and unions. McCutcheon is about contributions by a person. The limit on a gift to any one candidate still stands.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "nrsc"],
});
