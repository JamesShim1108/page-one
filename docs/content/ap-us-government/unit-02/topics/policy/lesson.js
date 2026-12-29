import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.15", {
  summary:
    "Put the branches together, and see why policy is slow to make and hard to kill.",
  minutes: 6,
  learningGoals: [
    "2.15.A Explain the extent to which governmental branches can hold the bureaucracy accountable given the competing interests of Congress, the president, and the federal courts.",
    "2.15.B Explain how the distribution of powers among the branches affects policymaking.",
  ],
  bigIdea: "With so many doors, it is easy to get in and hard to get everyone to agree.",
  context:
    "This topic closes the unit. It is also the shape of many argument essays: does the sharing of powers help the country or hold it back?",
  sections: [
    section(
      "three-watchers",
      "Three branches, one bureaucracy.",
      [
        table(
          "How each branch holds agencies accountable",
          ["Branch", "Formal tools", "Informal tools"],
          [
            [
              "Congress",
              "Budgets, laws, hearings, and confirmation",
              "Phone calls and public criticism",
            ],
            [
              "President",
              "Appointments, removals, and orders",
              "Persuasion and public statements",
            ],
            [
              "Courts",
              "Rulings on whether an agency broke the law",
              "The threat of a lawsuit",
            ],
          ],
        ),
        sort(
          "Which branch is acting?",
          "Match each action to a branch.",
          ["Congress", "President", "Courts"],
          [
            [
              "A rule on truck engines is struck down because the law did not allow it.",
              2,
              "This is a ruling.",
            ],
            [
              "The director of an agency is asked to resign.",
              1,
              "Presidents control who leads.",
            ],
            [
              "An agency must report its spending every three months.",
              0,
              "A law can require reports.",
            ],
            ["An agency is told to put small farms first.", 1, "This is a directive."],
            [
              "No money may be used to enforce a certain rule.",
              0,
              "This is the power of the purse.",
            ],
          ],
        ),
        "They often pull in different directions. A president may want a rule, Congress may refuse to pay for it, and a court may say that the law does not permit it.",
      ],
      "Each branch has its own handle on the bureaucracy.",
    ),
    section(
      "access",
      "Many doors.",
      [
        "Because power is divided, people who want to change a policy can try in many places. If Congress says no, a group can ask an agency for a rule. If the agency says no, it can sue. Each is an access point.",
        table(
          "One goal, four doors",
          ["Door", "What a group that wants safer trucks might do"],
          [
            ["Congress", "Ask a member to introduce a bill"],
            ["White House", "Ask for an executive order"],
            ["Agency", "Comment on a proposed rule"],
            ["Courts", "Sue because a law is not being enforced"],
          ],
        ),
      ],
      "If one door is shut, try another.",
    ),
    section(
      "slow",
      "And many locks.",
      [
        "The same division makes policy hard to pass. A bill needs two chambers, a signature, money, rules, and sometimes a court’s approval. Any one of them can stop it.",
        [
          "Weigh it both ways",
          "Supporters say that this protects minorities and prevents rash laws. Critics say that it lets a few people block what most want, and that problems go unsolved. Madison would add that it was the plan.",
        ],
        "In 1983, the Supreme Court narrowed one shortcut. Congress had been giving itself a legislative veto, which let one chamber cancel an agency’s action. The Court ruled that Congress must act as the Constitution requires: a vote of both chambers, and a bill sent to the president.",
      ],
      "Shared powers slow the government down, by design.",
    ),
  ],
  terms: {
    "Access point": "A place where people can try to influence policy.",
    "Legislative veto":
      "A vote by one or both chambers to cancel an executive action. The Supreme Court ruled against it in 1983.",
    Policymaking: "The process by which the government decides what to do.",
    Stakeholder: "A person or group that is affected by a decision.",
  },
  connections: [
    {
      type: "Review the unit",
      title: "Follow one rule through every branch",
      body: "Suppose that Congress passes a law for safer trucks. The president names a new head of the agency. The agency writes a rule on brakes. A trucking company sues.",
      transferQuestion:
        "Name one way in which each branch could still change the result.",
      feedback:
        "Congress could rewrite the law or cut the money for inspectors. The president could order the agency to rethink the rule. A court could strike the rule down if the law did not allow it. Until all three let it stand, the policy is not settled.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
