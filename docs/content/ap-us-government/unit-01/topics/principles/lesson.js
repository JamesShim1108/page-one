import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How separation of powers and checks and balances limit each branch of government.",
  minutes: 8,
  learningGoals: [
    "1.6.A Explain the constitutional principles of separation of powers and checks and balances.",
    "1.6.B Explain the implications of separation of powers and checks and balances for the U.S. political system.",
  ],
  bigIdea:
    "Madison did not expect leaders to be saints. He set their ambitions against one another, so that each branch would guard its own power.",
  context:
    "Federalist No. 10 was about controlling groups of citizens. Federalist No. 51 is about controlling the government itself.",
  sections: [
    section(
      "two-ideas",
      "Dividing power, and then checking it.",
      [
        "Separation of powers gives each branch its own job. Congress makes laws, the president carries them out, and the courts interpret them. Checks and balances then give each branch some control over the work of the others.",
        image(
          "checks",
          "Three boxes in a triangle: Congress, the president, and the courts. Arrows between them show checks, such as the veto, override and impeachment, appointments, confirmation, and judicial review.",
          "Each arrow is one branch checking another.",
          [
            "Which two branches have a part in choosing a federal judge?",
            "The president nominates, and the Senate, which is part of Congress, confirms or rejects.",
          ],
        ),
        sort(
          "Who is checking whom?",
          "Choose the branch that is doing the checking.",
          ["Congress", "President", "Courts"],
          [
            ["A bill is vetoed.", 1, "The president checks Congress."],
            [
              "A veto is overridden by two-thirds of both houses.",
              0,
              "Congress checks the president.",
            ],
            [
              "A law is struck down as unconstitutional.",
              2,
              "The courts check Congress and the president who signed it.",
            ],
            [
              "The Senate rejects a nominee for the cabinet.",
              0,
              "The Senate checks the president’s appointments.",
            ],
            [
              "A new justice is nominated.",
              1,
              "The president shapes the courts by choosing nominees.",
            ],
          ],
        ),
      ],
      "Separation gives each branch a job. Checks give each branch a way to say no.",
    ),
    section(
      "federalist-51",
      "“Ambition must be made to counteract ambition.”",
      [
        "In Federalist No. 51, Madison explains why this works. “If men were angels, no government would be necessary,” he writes. People are not angels, so a government must be able to control the governed, and it must also be made to control itself.",
        "His method is to give each branch the means and the motive to resist the others. Congress, as the strongest branch, is split into two houses. Power is divided again between the nation and the states. He calls this a “double security” for the rights of the people.",
        [
          "Do not mix up 10 and 51",
          "No. 10: factions, controlled by a large republic. No. 51: abuse of power by government, controlled by separate branches that check each other.",
        ],
      ],
      "No. 51 is about the structure of government controlling itself.",
    ),
    section(
      "effects",
      "What it means in practice.",
      [
        "Because power is divided, there are many places to influence policy. A group that loses in Congress can try the courts, an agency, or a state. These places are called access points.",
        "Checks also give a way to deal with officials who abuse their power. The House can impeach by a majority vote, which is a formal charge. The Senate then holds a trial, and two-thirds must vote to convict before the official is removed.",
        table(
          "Impeachment has two steps",
          ["Step", "Who", "Vote needed"],
          [
            ["Impeach (charge)", "House", "Majority"],
            ["Convict and remove", "Senate", "Two-thirds"],
          ],
        ),
        [
          "Impeached is not removed",
          "Three presidents have been impeached by the House: Andrew Johnson, Bill Clinton, and Donald Trump. The Senate convicted none of them. Richard Nixon resigned before the House voted.",
        ],
      ],
      "Many access points, and a way to hold officials to account.",
    ),
  ],
  terms: {
    "Separation of powers":
      "The division of lawmaking, enforcing, and judging among three branches.",
    "Checks and balances": "Powers that let each branch limit the others.",
    "Federalist No. 51":
      "Madison’s essay on how separate branches and checks keep the government from abusing its power.",
    "Access point":
      "A place in the system where people and groups can try to influence policy.",
    Impeachment: "A formal charge against an official, made by a majority of the House.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The cost of checks",
      body: "Checks make it harder to abuse power, and they also make it harder to act quickly. Unit 2 looks at gridlock, which is what happens when branches or parties block one another.",
      transferQuestion:
        "Name one advantage and one disadvantage of having many access points.",
      feedback:
        "An advantage is that more people and groups can be heard. A disadvantage is that a policy can be blocked in many places, so change is slow.",
    },
  ],
  sourceIds: ["fiveable", "albert", "federalist"],
});
