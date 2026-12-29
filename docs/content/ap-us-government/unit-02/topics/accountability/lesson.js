import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.14", {
  summary:
    "Who watches the agencies? Congress with a budget, and the president with a phone.",
  minutes: 6,
  learningGoals: [
    "2.14.A Explain how Congress uses its oversight power in its relationship with the executive branch.",
    "2.14.B Explain how the president ensures that executive branch agencies and departments carry out their responsibilities in concert with the goals of the administration.",
  ],
  bigIdea: "Agencies serve two bosses. The trouble starts when the bosses disagree.",
  context:
    "For any question about an agency, have one check by Congress and one by the president ready.",
  sections: [
    section(
      "congress",
      "How Congress watches.",
      [
        table(
          "Tools of oversight",
          ["Tool", "How it works"],
          [
            [
              "Hearings and investigations",
              "A committee calls officials to answer questions in public",
            ],
            ["Power of the purse", "Congress gives an agency money, or cuts it"],
            ["Reviews and reports", "Agencies must send reports, and staff check them"],
            ["New laws", "Congress can change an agency’s job or end it"],
            ["Confirmation", "The Senate votes on an agency’s leaders"],
          ],
        ),
        "Oversight also checks the president, because agencies are the president’s hands. A committee that asks why a law was not enforced is asking about the White House too.",
        sort(
          "Which tool?",
          "Match each action to a tool.",
          ["Hearing", "Power of the purse", "New law"],
          [
            [
              "The head of an agency is asked under oath about a failed program.",
              0,
              "It is a public investigation.",
            ],
            [
              "An agency’s travel budget is cut in half.",
              1,
              "Congress controls the money.",
            ],
            [
              "Two agencies are joined into one.",
              2,
              "Changing an agency’s structure takes a law.",
            ],
            [
              "A committee gives no funds for a new rule.",
              1,
              "Without money, the rule cannot be enforced.",
            ],
          ],
        ),
      ],
      "Ask questions, control money, and change the law.",
    ),
    section(
      "president",
      "How the president steers.",
      [
        table(
          "Tools of the president",
          ["Tool", "Example"],
          [
            ["Appoint leaders", "Choose a secretary who shares the president’s goals"],
            ["Remove leaders", "Dismiss an official who will not cooperate"],
            ["Executive orders", "Tell agencies what to put first"],
            ["Budget proposal", "Ask Congress to raise or cut an agency’s money"],
          ],
        ),
        "In 1965, President Lyndon Johnson signed Executive Order 11246. It told agencies to require companies with federal contracts to take steps against discrimination in hiring. Congress did not pass this rule. An order made it part of how the government did business, until a later president revoked it in 2025.",
        "Ideology matters. The same law can be enforced with energy under one president and with little interest under the next.",
      ],
      "Appoint, remove, order, and propose a budget.",
    ),
    section(
      "compliance",
      "Checking the checkers.",
      [
        "Compliance monitoring means making sure that money is spent as the law says and that rules are followed. It prevents waste and abuse. It also takes time. An agency that has to document each step may move slowly when speed is needed.",
        [
          "A cost and a benefit",
          "On the exam, you may be asked how accountability affects policy. Give both sides: it keeps agencies within the law, and it can slow them down.",
        ],
      ],
      "Watching costs time, and not watching costs trust.",
    ),
  ],
  terms: {
    "Congressional oversight":
      "The power of Congress to watch over the executive branch.",
    "Committee hearing": "A meeting in which a committee questions witnesses.",
    "Compliance monitoring":
      "Checking that agencies spend money properly and follow the rules.",
    Appropriation: "Money that Congress sets aside for a purpose.",
  },
  connections: [
    {
      type: "Case",
      title: "After September 11",
      body: "After the attacks of 2001, Congress held hearings on why intelligence agencies had not shared what they knew. A commission made recommendations. Congress then created a new director over all of the agencies.",
      transferQuestion: "Which tools of oversight can you find in this story?",
      feedback:
        "There are hearings and investigations, and then a new law that changed how the agencies were organized. The Senate also gained a new official to confirm.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
