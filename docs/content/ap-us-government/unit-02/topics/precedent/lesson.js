import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "How precedent and judicial philosophy influence the decisions of the Supreme Court.",
  minutes: 5,
  learningGoals: [
    "2.9.A Explain the role of legal precedent in judicial decision making.",
  ],
  bigIdea:
    "A precedent tells you what the law will probably be tomorrow. It does not promise.",
  context:
    "The SCOTUS Comparison question gives you a new case and asks how it is like an old one. That is the work of precedent.",
  sections: [
    section(
      "stare-decisis",
      "Let the decision stand.",
      [
        "A precedent is an earlier ruling that guides later cases with similar facts. The habit of following precedent is called stare decisis, Latin for “to stand by things decided.”",
        table(
          "Why follow the past?",
          ["Reason", "What it gives"],
          [
            ["Fairness", "Similar cases end in similar ways"],
            ["Stability", "People can plan, because they know the rules"],
            ["Trust", "Rulings seem to come from law and not from a judge’s wishes"],
          ],
        ),
        "Lower courts must follow the Supreme Court. The Supreme Court usually follows itself, but it can change its mind.",
      ],
      "Similar facts, similar ruling.",
    ),
    section(
      "same-or-different",
      "Is this case like that one?",
      [
        "Lawyers do not usually ask a court to throw out a precedent. They argue that it does not fit. One side says, “This is the same.” The other says, “Look at what is different.” The second move is called distinguishing a case.",
        sort(
          "Follow, distinguish, or overturn?",
          "Decide what the court is doing with the earlier ruling.",
          ["Follow", "Distinguish", "Overturn"],
          [
            [
              "“That case was about a public school. This one is about a private club, so it does not control us.”",
              1,
              "The old ruling stays, but it does not fit.",
            ],
            [
              "“The facts are nearly the same, and so is our answer.”",
              0,
              "It applies the precedent.",
            ],
            [
              "“We were wrong then, and that decision is no longer the law.”",
              2,
              "It ends the precedent.",
            ],
            [
              "“We see no reason to depart from what we held in 1985.”",
              0,
              "It stands by the earlier decision.",
            ],
          ],
        ),
      ],
      "Compare the facts first, and then the rule.",
    ),
    section(
      "change",
      "When the Court changes its mind.",
      [
        table(
          "Two rulings that were overturned",
          ["Old ruling", "New ruling", "Change"],
          [
            [
              "Plessy v. Ferguson (1896)",
              "Brown v. Board of Education (1954)",
              "“Separate but equal” schools are not allowed",
            ],
            [
              "Roe v. Wade (1973)",
              "Dobbs v. Jackson Women’s Health Organization (2022)",
              "The Constitution does not protect a right to abortion",
            ],
          ],
        ),
        "Why does this happen? Sometimes society has changed, or an old rule has not worked. Often the justices have changed. When presidents appoint new members with a different view of the Constitution, the balance of the Court can shift, and old precedents may be at risk.",
        [
          "It is rare",
          "In more than 200 years, the Court has overturned its own rulings only a few hundred times. Most precedents last.",
        ],
      ],
      "New justices can mean new precedents.",
    ),
  ],
  terms: {
    Precedent:
      "A past court ruling that guides decisions in later cases with similar facts.",
    "Stare decisis": "The practice of following precedent.",
    "Distinguish a case":
      "To show that an earlier ruling does not apply because the facts are different.",
    "Overturn a precedent": "To rule that an earlier decision is no longer the law.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "The SCOTUS Comparison in one line",
      body: "The question gives you a new case and a required one. It asks what is similar in the two, and then why the rulings differ or agree.",
      transferQuestion:
        "Baker v. Carr was about unequal state legislative districts. A new case is about unequal districts for a city council. What would you compare?",
      feedback:
        "Compare the problem and the clause: both concern voters whose votes count for less because of unequal districts, which raises equal protection. Then ask if a city council is different enough from a state legislature to matter.",
    },
  ],
  sourceIds: ["fiveable-2"],
});
