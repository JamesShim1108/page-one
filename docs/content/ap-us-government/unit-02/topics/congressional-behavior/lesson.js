import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "How partisanship, constituents, and theories of representation influence congressional behavior.",
  minutes: 8,
  learningGoals: [
    "2.3.A Explain how congressional behavior is influenced by election processes, partisanship, and divided government.",
  ],
  bigIdea:
    "Before a member of Congress can do anything else, the member has to be elected again.",
  context:
    "Two of the required Supreme Court cases, Baker and Shaw, belong to this topic. Learn what is different about them.",
  sections: [
    section(
      "models",
      "Three ways to represent people.",
      [
        table(
          "Trustee, delegate, politico",
          ["Model", "Votes for…", "Would say"],
          [
            [
              "Trustee",
              "What he or she thinks is best",
              "“You chose me for my judgment.”",
            ],
            ["Delegate", "What the voters want", "“I am your voice.”"],
            [
              "Politico",
              "Sometimes one, sometimes the other",
              "“It depends on how much you care.”",
            ],
          ],
        ),
        sort(
          "Which model?",
          "Decide how each member is acting.",
          ["Trustee", "Delegate", "Politico"],
          [
            [
              "She polls her district and votes with the majority.",
              1,
              "She follows the voters’ wishes.",
            ],
            [
              "He backs an unpopular treaty because he has studied it and thinks that it is right.",
              0,
              "He follows his own judgment.",
            ],
            [
              "She votes as farmers want on farm bills and uses her own judgment on space policy.",
              2,
              "She does both, depending on the issue.",
            ],
            [
              "He says, “I dislike this bill, but 80 percent of you want it, so I will vote yes.”",
              1,
              "The voters’ view wins over his own.",
            ],
          ],
        ),
      ],
      "Trustee: my judgment. Delegate: your wishes. Politico: both.",
    ),
    section(
      "party",
      "Party, polarization, and gridlock.",
      [
        "Most members vote with their party nearly all of the time. When the two parties move farther apart in their ideas, which is called polarization, fewer members are left in the middle to make a deal. The result can be gridlock, when little gets done.",
        "Divided government means that one party holds the White House and the other holds at least one chamber of Congress. It makes conflict more likely. The Senate may delay a president’s nominees, above all late in a term, when the president is a lame duck.",
        [
          "Likely is not certain",
          "Divided government does not always cause gridlock. Large laws have passed with power divided, when both parties saw something to gain. Write “makes it more likely.”",
        ],
      ],
      "Farther apart, and divided: gridlock becomes more likely.",
    ),
    section(
      "maps",
      "Drawing the map.",
      [
        "After each census, states redraw their House districts. Gerrymandering is drawing them to help one party or group. A safe seat changes behavior: a member who cannot lose to the other party worries more about a challenge from within his or her own.",
        table(
          "Two required cases",
          ["Case", "Question", "Ruling"],
          [
            [
              "Baker v. Carr (1962)",
              "Can federal courts hear cases about unequal districts?",
              "Yes. This led to “one person, one vote”",
            ],
            [
              "Shaw v. Reno (1993)",
              "Can a state draw a strangely shaped district based on race?",
              "Voters may challenge it, and the state must have a very strong reason",
            ],
          ],
        ),
        [
          "Keep them apart",
          "Baker is about the number of people in districts. Shaw is about race in drawing them. Both rest on the equal protection clause of the Fourteenth Amendment.",
        ],
      ],
      "Baker: equal numbers. Shaw: race.",
    ),
  ],
  terms: {
    Trustee: "A representative who votes by his or her own judgment.",
    Delegate: "A representative who votes as the voters want.",
    Politico:
      "A representative who acts as a trustee on some issues and as a delegate on others.",
    Polarization: "The movement of the two parties away from each other in their ideas.",
    Gridlock: "A situation in which conflict keeps the government from acting.",
    "Divided government":
      "A time when one party holds the presidency and the other controls at least one chamber of Congress.",
    "Lame duck": "An official near the end of a term who will not serve another.",
    Gerrymandering: "Drawing the lines of a district to help one party or group.",
    Redistricting: "Redrawing the lines of voting districts, usually after a census.",
    "One person, one vote":
      "The principle that districts should have about the same number of people.",
  },
  connections: [
    {
      type: "Try it",
      title: "Five districts, one state",
      body: "A made-up state has 50 voters: 30 Purple and 20 Orange. It must have 5 districts of 10. If each district has 6 Purple and 4 Orange voters, Purple wins all 5.",
      transferQuestion: "Can you draw it so that Orange, with fewer voters, wins 3 of 5?",
      feedback:
        "Yes. Pack Purple voters into two districts: 9 and 9, with 1 Orange voter in each. That leaves 12 Purple and 18 Orange for three districts, or 4 Purple and 6 Orange in each. Orange wins those three. The voters did not change, and only the lines did.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
