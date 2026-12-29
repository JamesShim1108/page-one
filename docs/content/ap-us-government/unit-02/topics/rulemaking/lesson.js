import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.13", {
  summary: "Congress says “reasonable.” Somebody has to say how much that is.",
  minutes: 5,
  learningGoals: [
    "2.13.A Explain how the federal bureaucracy uses delegated discretionary authority for rulemaking and implementation.",
  ],
  bigIdea: "When Congress hands over the details, it hands over some of its power.",
  context:
    "This topic is about one word: discretion. It means the freedom to choose within limits.",
  sections: [
    section(
      "delegate",
      "Why Congress leaves blanks.",
      [
        "A law about clean air cannot list every chemical. Members of Congress are not chemists, and new chemicals appear each year. So Congress sets the goal and gives an agency the job of working out the details. This is delegated authority.",
        table(
          "Three words that go together",
          ["Term", "Meaning"],
          [
            ["Delegated authority", "Power that Congress has given to an agency"],
            [
              "Discretionary authority",
              "The agency’s freedom to choose how to carry out the law",
            ],
            [
              "Rulemaking authority",
              "The power to write regulations that have the force of law",
            ],
          ],
        ),
        "Congress also gains politically. If a rule is unpopular, a member can blame the agency.",
      ],
      "Congress sets the goal, and the agency fills in the details.",
    ),
    section(
      "how-rules",
      "How a rule is made.",
      [
        order(
          "From law to rule",
          "Put the steps in order.",
          [
            "Congress passes a law with a broad goal",
            "An agency studies the problem and publishes a proposed rule",
            "The public, companies, and groups send in comments",
            "The agency considers them and publishes a final rule",
            "Inspectors enforce the rule, and companies may sue",
          ],
          "The comment period is an access point. Anyone can write to an agency, including you.",
        ),
        [
          "A rule has the force of law",
          "A company that breaks a regulation can be fined, just as if it had broken a law. But a rule must stay inside what the law allows. If it does not, a court can strike it down.",
        ],
      ],
      "Propose, comment, finalize, enforce.",
    ),
    section(
      "agencies",
      "Who decides what.",
      [
        table(
          "Seven to know",
          ["Agency", "What it does"],
          [
            ["Homeland Security", "Borders, airports, and disasters"],
            ["Transportation", "Roads, planes, and trains"],
            ["Veterans Affairs", "Health care and benefits for veterans"],
            ["Education", "Federal money and rules for schools"],
            ["EPA", "Air, water, and waste"],
            ["Federal Election Commission", "Rules on campaign money"],
            ["SEC", "Rules for stocks and the companies that sell them"],
          ],
        ),
        sort(
          "Which agency?",
          "Choose the one in charge.",
          ["EPA", "SEC", "Transportation", "Homeland Security"],
          [
            ["A factory pours waste into a river.", 0, "It protects water."],
            ["A company lies to people who buy its stock.", 1, "It protects investors."],
            [
              "Bags are screened at an airport.",
              3,
              "The TSA is part of Homeland Security.",
            ],
            [
              "Truck drivers must rest after a set number of hours.",
              2,
              "It sets safety rules for roads.",
            ],
          ],
        ),
      ],
      "Match the agency to its subject.",
    ),
  ],
  terms: {
    "Delegated authority": "Power that Congress gives to an agency to carry out a law.",
    "Discretionary authority":
      "An agency’s freedom to decide how to put a law into effect.",
    "Rulemaking authority":
      "An agency’s power to write regulations with the force of law.",
    "Notice and comment":
      "The period in which the public can respond to a proposed rule.",
  },
  connections: [
    {
      type: "Debate",
      title: "Who should decide what a vague law means?",
      body: "For 40 years, courts usually accepted an agency’s reasonable reading of an unclear law. In 2024, in Loper Bright Enterprises v. Raimondo, the Supreme Court ended that practice and said that judges must decide for themselves what a law means.",
      transferQuestion:
        "Which branch gained power from this ruling, and which lost some?",
      feedback:
        "The courts gained, because they now have the last word on unclear laws. The executive branch lost some, because its agencies have less freedom to interpret. Congress may also feel pressure to write clearer laws.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
