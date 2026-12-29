import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How strong should one person be? Americans have argued about it since before there was a president.",
  minutes: 7,
  learningGoals: [
    "2.6.A Explain how presidents have interpreted and justified their use of formal and informal powers.",
  ],
  bigIdea:
    "In a crisis, people ask for a strong president. Afterward, they ask how to make the office weaker again.",
  context:
    "Federalist No. 70 is the required document here. It is often paired with No. 51 in the argument essay.",
  sections: [
    section(
      "federalist-70",
      "One pair of hands.",
      [
        "Some people in 1788 wanted more than one president, so that no one would become a king. In Federalist No. 70, Alexander Hamilton said no.",
        [
          "Alexander Hamilton, Federalist No. 70 (1788)",
          "“Energy in the Executive is a leading character in the definition of good government.”",
        ],
        "By energy he meant the power to act quickly and with force. One person can decide fast and keep a secret. One person can also be blamed. If there were two presidents, each could point to the other.",
        table(
          "What Hamilton said an energetic executive protects",
          ["Goal", "How a single president helps"],
          [
            ["Defense against attack", "Fast decisions"],
            ["Steady enforcement of the laws", "One clear direction"],
            ["Protection of property", "Order"],
            ["Security of liberty", "One person for the public to watch"],
          ],
        ),
      ],
      "One executive: quick, firm, and easy to hold responsible.",
    ),
    section(
      "two-views",
      "Two ways to read Article II.",
      [
        table(
          "How much may a president do?",
          ["Limited view", "Expansive view"],
          [
            [
              "Only what the Constitution or a law allows",
              "Anything that is not forbidden, if the nation needs it",
            ],
            ["Example: William Howard Taft", "Example: Theodore Roosevelt"],
            [
              "Fear: a president who acts like a king",
              "Fear: a government that cannot act",
            ],
          ],
        ),
        "Power has usually grown in emergencies. Lincoln suspended the right of habeas corpus in the Civil War. Franklin Roosevelt led the government into the economy in the Great Depression. After the attacks of September 11, 2001, George W. Bush claimed wide powers over national security. Each time, some people said that the nation needed it, and others said that it went too far.",
        sort(
          "Which view?",
          "Decide which view each statement fits.",
          ["Limited", "Expansive"],
          [
            [
              "“If Article II does not say it, the president cannot do it.”",
              0,
              "The power has to be written down.",
            ],
            [
              "“In a crisis, the president must act first and explain later.”",
              1,
              "Need justifies the action.",
            ],
            [
              "“The president should wait for Congress to vote.”",
              0,
              "It puts Congress first.",
            ],
            [
              "“The president is the steward of the whole people.”",
              1,
              "This was Theodore Roosevelt’s idea of the office.",
            ],
          ],
        ),
      ],
      "Limited: show me where it is written. Expansive: show me where it is forbidden.",
    ),
    section(
      "push-back",
      "Pushing back.",
      [
        "Franklin Roosevelt was elected four times. In 1951, the Twenty-Second Amendment limited presidents to two elected terms. It is a clear sign that the country worried about how much power one person could gather over time.",
        "Courts push back too. In 1952, President Truman took over the nation’s steel mills to prevent a strike during the Korean War. The Supreme Court ruled that he could not do it without a law. In 1974, the Court ordered President Nixon to hand over tape recordings, in spite of his claim of executive privilege.",
        [
          "On the argument essay",
          "Hamilton in No. 70 wants a strong executive. Madison in No. 51 wants each branch to be able to resist the others. They do not have to conflict. A president can be energetic and still be checked.",
        ],
      ],
      "Term limits and court rulings show the worry about growing power.",
    ),
  ],
  terms: {
    "Federalist No. 70": "Hamilton’s argument for a single and energetic president.",
    "Energetic executive":
      "Hamilton’s term for a president who can act quickly and firmly.",
    "Twenty-Second Amendment":
      "The 1951 amendment that limits a president to two elected terms.",
    "Executive privilege":
      "A president’s claim of a right to keep some communications secret from the other branches.",
    "Inherent powers": "Powers that presidents claim come from the nature of the office.",
  },
  connections: [
    {
      type: "Write now",
      title: "Two documents, one paragraph",
      body: "Prompt: Should presidents have more freedom to act in an emergency? You may use Federalist No. 70 or Federalist No. 51.",
      transferQuestion:
        "Write a claim, and one sentence of evidence from either document.",
      feedback:
        "One answer: “Presidents need freedom to act quickly in an emergency, but only until Congress can meet. In Federalist No. 70, Hamilton argues that energy in the executive is essential to protect the nation against foreign attacks, which shows why waiting for a vote could be dangerous in the first hours of a crisis.”",
    },
  ],
  sourceIds: ["federalist", "fiveable-2", "albert-2"],
});
