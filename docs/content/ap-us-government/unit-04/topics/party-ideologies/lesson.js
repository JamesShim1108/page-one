import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "What liberals, conservatives, and libertarians want, in terms that each group would call fair.",
  minutes: 8,
  learningGoals: [
    "4.7.A Explain how ideologies of the two major parties shape policy debates.",
  ],
  bigIdea:
    "An ideology is a set of beliefs. A party is an organization that wants to win elections. They often match, but they are not the same thing.",
  context:
    "You will see quotations and platforms on the exam and will need to name the ideology behind them. Your own view does not matter here. Describe each side as its supporters would.",
  sections: [
    section(
      "ideologies",
      "Three ideologies.",
      [
        table(
          "What each wants from the national government",
          ["Ideology", "In the economy", "In personal choices"],
          [
            [
              "Liberal",
              "Regulate business and support people in need",
              "Protect privacy and equal treatment",
            ],
            [
              "Conservative",
              "Tax and regulate less, and leave more to markets and states",
              "Act at times to support traditional values and order",
            ],
            ["Libertarian", "Protect property and trade, and do little more", "Stay out"],
          ],
        ),
        table(
          "Why? Each side’s own reason",
          ["Ideology", "Reason that supporters give"],
          [
            ["Liberal", "People are freer when they have security and a fair chance."],
            [
              "Conservative",
              "People are freer when government is limited and communities are strong.",
            ],
            ["Libertarian", "People are freest when they are left alone."],
          ],
        ),
        image(
          "ideology-map",
          "A square map. The side axis runs from less government action in the economy at the bottom to more at the top. The bottom axis runs from less government action in personal and social choices on the left to more on the right. Liberal is at the upper left, conservative at the lower right, and libertarian at the lower left. A note at the center says most people are somewhere in between.",
          "A simple map of ideologies. Real people are spread all over it.",
          [
            "A voter wants low taxes and few rules for business, and wants the government to stay out of private life. Where does she belong?",
            "At the lower left, with the libertarians. She wants less government action on both scales.",
          ],
        ),
        [
          "“Liberal” does not mean “more government everywhere”",
          "Liberals often want less government action in areas such as abortion or police searches. Conservatives often want more in areas such as border security and defense. Ask which issue is being discussed.",
        ],
      ],
      "Liberals: more action in the economy. Conservatives: less. Libertarians: less of everything.",
    ),
    section(
      "platforms",
      "Party platforms.",
      [
        "A platform is a party’s official list of positions. Each national party writes one for a presidential election. The Democratic Party’s platforms generally match liberal positions. The Republican Party’s generally match conservative ones.",
        sort(
          "Which platform is it from?",
          "These lines are made up. Choose the party whose platform is more likely to say each one.",
          ["Democratic", "Republican"],
          [
            [
              "“We will cut taxes and let families keep more of what they earn.”",
              1,
              "Lower taxes are a conservative position.",
            ],
            [
              "“We will expand public health insurance until everyone is covered.”",
              0,
              "A larger national role in health care is a liberal position.",
            ],
            [
              "“We will return control of schools to states and parents.”",
              1,
              "Conservatives tend to prefer state and local control.",
            ],
            [
              "“We will raise the national minimum wage.”",
              0,
              "This is a national rule for businesses.",
            ],
            [
              "“We will protect the right to bear arms from new limits.”",
              1,
              "Republican platforms take this position.",
            ],
            [
              "“We will set stricter limits on pollution from power plants.”",
              0,
              "Liberals tend to support more environmental rules.",
            ],
          ],
        ),
        [
          "Write “generally”",
          "Some Democrats are conservative on some issues, and some Republicans are liberal on others. Parties also change. In the 1800s, Republicans favored high tariffs and a strong national government. Say that a party “generally” or “tends to” hold a view.",
        ],
      ],
      "Democratic and liberal, Republican and conservative: generally, not always.",
    ),
    section(
      "debates",
      "How ideology shapes a debate.",
      [
        "Two parties can look at the same problem and see different causes. This is why they offer different answers.",
        table(
          "One problem: rent is rising",
          ["Step", "Liberal reading", "Conservative reading"],
          [
            [
              "Cause",
              "Owners have too much power, and wages are too low.",
              "Rules make it slow and costly to build.",
            ],
            [
              "Answer",
              "Limit rent increases and pay for public housing.",
              "Cut building rules so that more homes are built.",
            ],
            ["Value behind it", "A fair chance for everyone", "Free enterprise"],
          ],
        ),
        "People can also mix the two. On housing, some liberals now want fewer building rules, and some conservatives support help with rent. A good answer on the exam links the position to the belief behind it.",
      ],
      "Position, then belief, then the link between them.",
    ),
  ],
  terms: {
    "Liberal ideology":
      "A set of beliefs that favors a larger role for the national government in the economy and in reducing inequality.",
    "Conservative ideology":
      "A set of beliefs that favors limited government in the economy, state and local control, and traditional values.",
    "Libertarian ideology":
      "A set of beliefs that favors very little government in the economy and in personal life.",
    "Party platform": "A party’s official statement of its positions.",
    "Political party":
      "An organization that tries to win elections and control government.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Name the ideology",
      body: "A candidate says, “No one should need a license from the state to cut hair. No one should be arrested for what he smokes in his own home. The government has one job: to protect you and your property from others.”",
      transferQuestion: "Which ideology is this? Which sentence rules out the others?",
      feedback:
        "It is libertarian. The first sentence could come from a conservative and the second from a liberal. Together, and with the third, they ask for less government in both the economy and private life.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
