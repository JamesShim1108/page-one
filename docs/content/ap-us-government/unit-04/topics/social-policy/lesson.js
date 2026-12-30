import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.10", {
  summary:
    "How ideology influences views on social policy and the level of government responsible for it.",
  minutes: 7,
  learningGoals: [
    "4.10.A Explain how political ideologies vary on the role of the government in addressing social issues.",
    "4.10.B Explain how political ideologies influence policy on social issues.",
  ],
  bigIdea:
    "On social issues, people disagree about two things: what is right, and which government, if any, should decide.",
  context:
    "The question of level is the part that students leave out. Many answers turn on whether the nation or the states should act.",
  sections: [
    section(
      "who-decides",
      "Who should decide?",
      [
        table(
          "Three views on social issues such as education and public health",
          ["Ideology", "Tends to favor", "Reason"],
          [
            [
              "Liberal",
              "More action by the national government",
              "People should have the same rights and services in every state.",
            ],
            [
              "Conservative",
              "More responsibility for the states",
              "States and communities know their own people and values best.",
            ],
            [
              "Libertarian",
              "Little action by any government, beyond protecting property and liberty",
              "Each person should decide.",
            ],
          ],
        ),
        sort(
          "Who is speaking?",
          "Choose the ideology that best fits the statement.",
          ["Liberal", "Conservative", "Libertarian"],
          [
            [
              "“A child’s schooling should not depend on the state she is born in. We need national standards.”",
              0,
              "She wants equal services across the country.",
            ],
            [
              "“Let each state set its own standards. Parents can hold their state leaders to account.”",
              1,
              "He wants states to be responsible.",
            ],
            [
              "“The state should not run schools at all. Families should choose and pay for their own.”",
              2,
              "She wants no government role.",
            ],
            [
              "“Whom a person marries is no business of any government.”",
              2,
              "He wants the government to have no role in the choice.",
            ],
            [
              "“The national government should make sure that every person can see a doctor.”",
              0,
              "It calls for a national program.",
            ],
          ],
        ),
      ],
      "Liberal: nation. Conservative: states. Libertarian: the person.",
    ),
    section(
      "in-the-courts",
      "Ideas that became policy.",
      [
        "Policy on a social issue shows which ideas have won for now, in elections, in legislatures, or in court. The cases below are examples. You are not required to know them for the exam.",
        table(
          "Three examples",
          ["Case", "Ruling", "Which view gained"],
          [
            [
              "Zelman v. Simmons-Harris (2002)",
              "A city may give parents vouchers that they can use at religious schools.",
              "Conservatives and libertarians who favor school choice",
            ],
            [
              "Obergefell v. Hodges (2015)",
              "States must allow same-sex couples to marry.",
              "Liberals and libertarians who favor equal treatment and private choice",
            ],
            [
              "Dobbs v. Jackson (2022)",
              "The Constitution does not protect a right to abortion, so elected lawmakers may decide.",
              "Conservatives who wanted the states to be able to ban it",
            ],
          ],
        ),
        [
          "Watch what changed",
          "Dobbs did not ban abortion. It let states decide, and they have chosen very different laws. When you describe a ruling, say who has the power after it.",
        ],
      ],
      "Winning can mean a national rule, or it can mean that the states decide.",
    ),
    section(
      "over-time",
      "Policy moves with the parties.",
      [
        "When one party holds power, its ideas shape policy. When power changes hands, policy can turn. The national role in schools is a good example.",
        table(
          "The nation’s role in schools",
          ["Year", "Law", "Direction"],
          [
            [
              "1965",
              "Elementary and Secondary Education Act: national money for schools with many poor students",
              "Larger national role",
            ],
            [
              "2002",
              "No Child Left Behind Act: yearly tests as a condition of national money. Both parties supported it.",
              "Larger national role",
            ],
            [
              "2015",
              "Every Student Succeeds Act: states choose many of their own goals. Both parties supported it.",
              "More power for states",
            ],
          ],
        ),
        "Notice that a Republican president signed the law of 2002, and a Democratic president signed the law of 2015. Each went against what you might expect. Ideology shapes policy, but bargains, elections, and results shape it too.",
      ],
      "Ideology is a guide to policy, and not a guarantee.",
    ),
  ],
  terms: {
    "Social policy":
      "What the government does about issues such as education, health, and family life.",
    "Social issue":
      "A public question about how people live and what is right, such as marriage or drug use.",
    "School voucher": "Public money that a family can use to pay for a private school.",
    "School choice":
      "Policies that let families choose a school other than the public school near their home.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Same wish, different level",
      body: "Two governors both want fewer young people to vape. One asks Congress to ban flavored products in the whole country. The other says that each state should write its own law.",
      transferQuestion: "What do they agree on? What does each one’s ideology add?",
      feedback:
        "They agree that vaping by young people is a problem and that a government may act. The first takes a position more typical of liberals: one national rule protects everyone. The second takes a position more typical of conservatives: states should be responsible. A libertarian might say that adults, at least, should decide for themselves.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
