import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "In 1992, almost one voter in five chose Ross Perot. He won no electoral votes. The reason is in the rules.",
  minutes: 6,
  learningGoals: [
    "5.5.A Explain how structural barriers impact third-party and independent candidate success.",
  ],
  bigIdea:
    "Third parties seldom lose because their ideas are unpopular. They lose because second place wins nothing.",
  context:
    "The word “structural” is the key to this topic. The answer is in the rules of the election and not in the quality of the candidate.",
  sections: [
    section(
      "winner-take-all",
      "Second place gets nothing",
      [
        "Almost every American election uses single-member districts with a winner-take-all rule. One seat, one winner. The candidate with the most votes gets it, even with less than half. Everyone else gets nothing.",
        image(
          "third-party",
          "Five boxes stand for five districts. In each one, Party A or Party B has the most votes, and Party C has 20 percent. Below, a bar labeled winner-take-all shows seats: Party A 3, Party B 2, Party C 0. A second bar labeled proportional shows Party A 2, Party B 2, Party C 1.",
          "Party C has one vote in five everywhere, and it wins no seat. Under a proportional rule, it would win one seat of the five.",
          [
            "How could Party C win a seat under winner-take-all with the same total number of votes?",
            "It would need its voters to live in one district. A party with support spread evenly everywhere wins nowhere.",
          ],
        ),
        table(
          "The election of 1992",
          ["Candidate", "Popular vote", "Electoral votes"],
          [
            ["Bill Clinton (Democrat)", "43%", "370"],
            ["George H. W. Bush (Republican)", "37%", "168"],
            ["Ross Perot (independent)", "19%", "0"],
          ],
        ),
        "In a proportional system, which many other democracies use, a party with 20% of the votes gets about 20% of the seats. Small parties last longer there.",
      ],
      "One seat per district, and the most votes take it.",
    ),
    section(
      "other-barriers",
      "More hurdles",
      [
        table(
          "What else stands in the way",
          ["Barrier", "How it works"],
          [
            [
              "“Wasted vote”",
              "Voters fear that a vote for a third party will help the major candidate whom they like least.",
            ],
            [
              "Ballot access",
              "Major parties get on the ballot easily. Others may have to collect many signatures in each state.",
            ],
            [
              "Debates",
              "Candidates often need a certain level in the polls to be invited.",
            ],
            [
              "Money and coverage",
              "Donors and reporters pay attention to those who can win.",
            ],
          ],
        ),
        sort(
          "Structural, or not?",
          "A structural barrier comes from the rules.",
          ["Structural barrier", "Something else"],
          [
            [
              "Only the first-place candidate wins the district’s seat.",
              0,
              "This is the election rule itself.",
            ],
            ["The candidate gives dull speeches.", 1, "This is about the person."],
            [
              "A state requires 50,000 signatures from new parties.",
              0,
              "It is a rule on ballot access.",
            ],
            [
              "All of a state’s electoral votes go to one candidate.",
              0,
              "It is the winner-take-all rule for electors.",
            ],
            [
              "Voters disagree with the party on taxes.",
              1,
              "This is about its positions.",
            ],
          ],
        ),
      ],
      "Rules on ballots, debates, and electors add to the problem.",
    ),
    section(
      "absorbed",
      "When a big party takes the idea",
      [
        "Third parties matter even when they lose. They can bring up an issue that the major parties ignore. If it proves popular, a major party often adopts it, and the third party loses its reason to exist.",
        table(
          "Ideas that moved",
          ["Third party", "Idea", "What happened"],
          [
            [
              "Populists (1890s)",
              "Direct election of senators",
              "Both parties later backed it, and it became the Seventeenth Amendment.",
            ],
            [
              "Perot (1992)",
              "Balancing the budget",
              "Both major parties made the deficit a leading issue.",
            ],
          ],
        ),
        [
          "Success that looks like failure",
          "A third party may get its policy and lose its voters. The exam calls this the incorporation of its agenda into a major party’s platform.",
        ],
      ],
      "The big parties borrow the idea and keep the voters.",
    ),
  ],
  terms: {
    "Winner-take-all":
      "A rule that gives the whole prize to the candidate with the most votes.",
    "Single-member district": "A district that elects one representative.",
    "Proportional representation":
      "A system in which a party’s share of seats matches its share of votes.",
    "Third party": "Any party other than the two major ones.",
    "Structural barrier": "An obstacle that comes from the rules of the system.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Change the rule",
      body: "A state decides to elect all ten of its representatives in one statewide vote and to give each party seats in proportion to its votes.",
      transferQuestion:
        "How would this affect a party that has the support of 15% of the state’s voters?",
      feedback:
        "It would probably win one or two of the ten seats. Under winner-take-all, it could win none if its voters are spread out. Because a vote for it would now count toward a seat, more people might be willing to vote for it.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
