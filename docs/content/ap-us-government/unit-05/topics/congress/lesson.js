import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.9", {
  summary:
    "Many Americans say that Congress does a bad job. Then they send the same people back.",
  minutes: 6,
  learningGoals: [
    "5.9.A Explain how the different processes work in United States congressional elections.",
  ],
  bigIdea:
    "In a race for Congress, the person who already holds the seat usually wins. In a midterm, the president’s party usually loses ground.",
  context:
    "Students miss this topic more than most in the unit. Keep the reasons for incumbency separate from the reasons for midterm losses.",
  sections: [
    section(
      "basics",
      "Who runs, and when",
      [
        table(
          "The two houses",
          ["Feature", "House", "Senate"],
          [
            ["Term", "2 years", "6 years"],
            [
              "Up for election",
              "All 435 seats every two years",
              "About a third every two years",
            ],
            ["Voters", "One district", "The whole state"],
            ["Redistricting", "Yes, after each census", "No"],
          ],
        ),
        "In most places, a candidate first wins a primary and then the general election. In a district where one party is much stronger, the primary is the real contest. Such a seat is called safe.",
        [
          "Safe seats and primaries",
          "A member with a safe seat has little to fear in November. The danger is a challenger from the same party. This gives the member a reason to please the party’s most loyal voters.",
        ],
      ],
      "All of the House and a third of the Senate, every two years.",
    ),
    section(
      "incumbency",
      "Why incumbents win",
      [
        "In most years, more than 90% of House members who run again win. Senators win a little less often, because a whole state is harder to hold than one district and because Senate races draw stronger challengers.",
        sort(
          "An advantage of holding the office?",
          "Decide whether the fact helps because of the office itself.",
          ["Comes from holding the office", "Does not"],
          [
            ["Voters know the member’s name.", 0, "The office brings attention."],
            [
              "The staff helps a voter get a lost Social Security check.",
              0,
              "This is casework, a service to constituents.",
            ],
            [
              "Donors give more to someone who is likely to win.",
              0,
              "Incumbents raise far more money.",
            ],
            [
              "The member may send mail to voters at public expense.",
              0,
              "This is the franking privilege.",
            ],
            ["The candidate is a good speaker.", 1, "A challenger may be one too."],
            [
              "A new bridge is named in the member’s press release.",
              0,
              "Members take credit for projects at home.",
            ],
          ],
        ),
      ],
      "Name, casework, money, mail, and credit.",
    ),
    section(
      "midterms",
      "The midterm penalty",
      [
        "In midterms, the president’s party almost always loses seats in the House. The only exceptions since the Second World War are 1998 and 2002.",
        table(
          "Why it happens",
          ["Reason", "Explanation"],
          [
            [
              "Lower turnout",
              "Some of the president’s voters stay home when the president is not on the ballot.",
            ],
            [
              "Angry voters come",
              "People who dislike the president have more reason to vote.",
            ],
            [
              "No coattails",
              "In a presidential year, a popular candidate can help others in the party win. Two years later, this help is gone.",
            ],
          ],
        ),
        [
          "The coattail effect",
          "Picture weak candidates holding on to the coat of a strong one. The president’s name at the top of the ballot pulls them in.",
        ],
      ],
      "The president’s party loses seats in most midterms.",
    ),
  ],
  terms: {
    "Incumbency advantage":
      "The benefits in an election that come from already holding the office.",
    "Safe seat": "A seat that one party is almost sure to win.",
    Casework: "Help that a member’s staff gives to individual constituents.",
    "Franking privilege":
      "The right of members of Congress to send mail to voters without paying postage.",
    "Coattail effect": "Help that a popular candidate gives to others of the same party.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Low marks, high odds",
      body: "In a year when only 18% of adults approve of Congress, 94% of the House members who run again are reelected.",
      transferQuestion: "How can both figures be true?",
      feedback:
        "People judge Congress as a whole, but they vote only on their own member, whom they often like. That member has name recognition, casework, and money. Many districts are also safe for one party, so the other side has little chance.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "midterm-seats"],
});
