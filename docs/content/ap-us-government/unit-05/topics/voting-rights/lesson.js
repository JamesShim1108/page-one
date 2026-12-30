import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "How constitutional amendments expanded voting rights, and how models explain voting behavior.",
  minutes: 8,
  learningGoals: [
    "5.1.A Describe the voting rights protections in the Constitution and in legislation.",
    "5.1.B Describe different models of voting behavior.",
  ],
  bigIdea:
    "The Constitution of 1787 left voting to the states. Amendments and laws have since taken away one reason after another for turning a voter away.",
  context:
    "Learn each amendment with the barrier that it removed. On the exam, the voting models usually come inside a short story about one voter.",
  sections: [
    section(
      "amendments",
      "Six amendments",
      [
        table(
          "What each one did for voters",
          ["Amendment", "Year", "Change"],
          [
            [
              "Fourteenth",
              "1868",
              "Made everyone born here a citizen, with equal protection of the laws",
            ],
            ["Fifteenth", "1870", "No denying the vote because of race"],
            ["Seventeenth", "1913", "Voters, and not state legislatures, elect senators"],
            ["Nineteenth", "1920", "No denying the vote because of sex"],
            ["Twenty-fourth", "1964", "No poll taxes in federal elections"],
            ["Twenty-sixth", "1971", "The vote at age 18"],
          ],
        ),
        [
          "“No denying” is not “everyone may”",
          "Most of these amendments say what a state may not use as a reason. For almost a century after the Fifteenth, Southern states used other means, such as literacy tests, to keep Black citizens from voting. An amendment needs enforcement.",
        ],
        order(
          "Which came first?",
          "Put these changes in order.",
          [
            "States may not deny the vote because of race.",
            "Voters elect their senators.",
            "Women may vote in every state.",
            "Eighteen-year-olds may vote.",
          ],
          "The last change came during the Vietnam War, when many people said that anyone old enough to be drafted was old enough to vote.",
        ),
      ],
      "14 citizenship, 15 race, 17 senators, 19 sex, 24 poll tax, 26 age.",
    ),
    section(
      "vra",
      "The Voting Rights Act",
      [
        "In 1965, Congress passed the Voting Rights Act to carry out the Fifteenth Amendment. It suspended literacy tests and sent federal officials to register voters. It also made some states and counties get approval from the national government before they changed their voting rules. This step was called preclearance.",
        table(
          "What the Supreme Court has done with it",
          ["Case", "Result"],
          [
            [
              "Shelby County v. Holder (2013)",
              "The formula for choosing which places needed preclearance was out of date, so preclearance stopped.",
            ],
            [
              "Louisiana v. Callais (2026)",
              "It is now harder to use the law to require districts where a minority group is the majority.",
            ],
          ],
        ),
        "Neither case is on the required list. Both show that Congress, the states, and the courts share control over voting.",
      ],
      "The law put force behind the Fifteenth Amendment. The Court has since narrowed it.",
    ),
    section(
      "models",
      "Four ways to decide",
      [
        table(
          "Models of voting behavior",
          ["Model", "The voter asks"],
          [
            ["Rational choice", "Which candidate is best for me and my interests?"],
            ["Retrospective", "How have things gone under the people in power?"],
            ["Prospective", "Who will do better in the future?"],
            ["Straight ticket", "Who belongs to my party? I will vote for all of them."],
          ],
        ),
        sort(
          "Name the model",
          "Match each voter with a model.",
          ["Rational choice", "Retrospective", "Prospective", "Straight ticket"],
          [
            [
              "“Prices went up under this president, so I am voting for the other side.”",
              1,
              "She looks back at a record.",
            ],
            [
              "“Her plan for clean energy will create jobs in ten years.”",
              2,
              "He looks ahead to what she may do.",
            ],
            [
              "“I own a small shop, and he would cut taxes on small shops.”",
              0,
              "The vote serves the voter’s own interest.",
            ],
            [
              "“I do not know the candidates for judge, but I know my party.”",
              3,
              "Party decides every race.",
            ],
            [
              "“The governor fixed the roads, as he said he would. He has my vote.”",
              1,
              "He rewards what was done.",
            ],
          ],
        ),
        [
          "Retro means back",
          "A retrospective voter looks back, as in the word “retro.” A prospective voter looks forward, as a gold prospector hopes for what is ahead.",
        ],
      ],
      "Me, the past, the future, or my party.",
    ),
  ],
  terms: {
    "Fifteenth Amendment":
      "The 1870 amendment that bars denying the vote because of race.",
    "Nineteenth Amendment":
      "The 1920 amendment that bars denying the vote because of sex.",
    "Twenty-fourth Amendment":
      "The 1964 amendment that bans poll taxes in federal elections.",
    "Rational choice voting":
      "Voting for the candidate who best serves the voter’s own interests.",
    "Retrospective voting":
      "Voting based on how the party or candidate in power has done.",
    "Prospective voting": "Voting based on what a candidate is expected to do.",
    "Straight-ticket voting": "Voting for all of the candidates of one party.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "One voter, two models",
      body: "Dee voted for the senator six years ago. Since then, the factory in her town has closed. This year she votes against him and for a challenger who promises to bring in new industry.",
      transferQuestion:
        "Which two models can explain her vote? Which detail belongs to each?",
      feedback:
        "Retrospective voting: she blames the senator for what happened during his term, when the factory closed. Prospective voting: she expects the challenger to bring new industry. A real voter may use more than one model.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5", "callais", "princeton"],
});
