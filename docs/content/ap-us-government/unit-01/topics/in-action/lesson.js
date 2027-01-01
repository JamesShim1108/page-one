import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.9", {
  summary:
    "How federalism affects the making of policy and creates multiple points of access.",
  minutes: 6,
  learningGoals: [
    "1.9.A Explain how the distribution of powers among three federal branches and between national and state governments impacts policymaking.",
  ],
  bigIdea:
    "When power is divided, no one can act alone. That gives people more places to be heard, and it gives opponents more places to say no.",
  context:
    "This topic puts the unit together. You will use federalism and checks and balances at the same time to explain what happens to a policy.",
  sections: [
    section(
      "many-doors",
      "Many doors.",
      [
        "Suppose that you want cleaner rivers. You could ask Congress for a law, ask an agency for a rule, go to court, or ask your state or city to act. Each one is an access point. If one door is closed, another may be open.",
        "This helps groups with different strengths. A small local group may have more influence at a city council than in Congress. A group with good lawyers may do better in court.",
        sort(
          "Which door?",
          "Choose where the group is trying to have influence.",
          ["National: Congress or president", "National: courts", "State or local"],
          [
            [
              "Parents ask the city council for a crosswalk.",
              2,
              "The council is a local government.",
            ],
            [
              "A group argues that a law violates the First Amendment.",
              1,
              "Courts decide such claims.",
            ],
            [
              "Voters write to their senators about a bill.",
              0,
              "Senators vote on national laws.",
            ],
            [
              "Nurses ask the governor to sign a bill.",
              2,
              "The governor is a state official.",
            ],
            [
              "A company asks the president to veto a bill.",
              0,
              "The veto belongs to the president.",
            ],
          ],
        ),
      ],
      "Divided power means many access points.",
    ),
    section(
      "limits-on-washington",
      "Why national policy meets limits.",
      [
        "Many powers are concurrent, so the states are already acting where the national government would like to. Congress has to work with them, pay them, or persuade them. It often cannot simply order them.",
        table(
          "How divided power shapes a policy",
          ["Effect", "Good for", "Hard for"],
          [
            [
              "States can try different ideas",
              "Learning what works",
              "People who want one rule everywhere",
            ],
            ["Many groups can block a plan", "Protecting minorities", "Acting quickly"],
            [
              "States carry out national programs",
              "Fitting local needs",
              "Getting the same results everywhere",
            ],
          ],
        ),
        [
          "“Laboratories of democracy”",
          "People often use this phrase for the states. One state can try a policy, and others can copy it or avoid its mistakes.",
        ],
      ],
      "Concurrent powers mean that national policy often needs the states.",
    ),
    section(
      "explain-it",
      "How to explain it on the exam.",
      [
        "A concept application question gives you a short story. To earn an “explain” point, do three things: name the principle, point to the detail in the story, and say how one leads to the other.",
        table(
          "Building an answer about a disaster",
          ["Step", "Example"],
          [
            [
              "Name the principle",
              "Federalism divides power between levels of government",
            ],
            [
              "Point to the detail",
              "The governor had to ask before national troops came",
            ],
            [
              "Link them",
              "So the national government could not act alone, and help was delayed",
            ],
          ],
        ),
      ],
      "Principle, detail, link.",
    ),
  ],
  terms: {
    "Access point": "A place in government where people can try to influence policy.",
    Policymaking: "The process by which government decides what to do about a problem.",
    "Laboratories of democracy":
      "A phrase for states that try out policies that others may copy.",
  },
  connections: [
    {
      type: "Pull it together",
      title: "One story, the whole unit",
      body: "Think of a national rule on air pollution. The Commerce Clause gives Congress its power. States carry out much of the work. Groups on each side go to agencies and courts. Voters choose the people who write the next version.",
      transferQuestion: "Which four devices from Topic 1.1 can you find in that story?",
      feedback:
        "Federalism (states carry it out), separation of powers (Congress, agencies, courts), checks and balances (courts can block a rule), and republicanism (voters elect the lawmakers).",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
