import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.10", {
  summary:
    "Fourteen words in the Fourteenth Amendment gave movements a promise to hold the country to.",
  minutes: 7,
  learningGoals: [
    "3.10.A Explain how constitutional provisions have supported and motivated social movements.",
  ],
  bigIdea:
    "Movements do not only ask for new rights. They point to a promise and ask why it has not been kept.",
  context:
    "One required document is here: Martin Luther King Jr.’s “Letter from a Birmingham Jail.”",
  sections: [
    section(
      "the-clause",
      "Equal protection.",
      [
        "No state shall “deny to any person within its jurisdiction the equal protection of the laws.” This is the equal protection clause of the Fourteenth Amendment. It was written after the Civil War to protect people who had been enslaved. Since then, many other groups have used it.",
        table(
          "Three movements, one clause",
          ["Movement", "What it asked", "A result"],
          [
            [
              "Civil rights",
              "An end to segregation and to barriers to voting",
              "Brown v. Board of Education (1954); the Civil Rights Act of 1964",
            ],
            [
              "Women’s rights",
              "Equal treatment at work, in school, and in law",
              "Reed v. Reed (1971); Title IX (1972)",
            ],
            [
              "LGBTQ rights",
              "An end to laws against same-sex relationships, and the right to marry",
              "Lawrence v. Texas (2003); Obergefell v. Hodges (2015)",
            ],
          ],
        ),
      ],
      "One clause, used again and again.",
    ),
    section(
      "letter",
      "“Letter from a Birmingham Jail.”",
      [
        "In April 1963, King was jailed for leading a march without a permit in Birmingham, Alabama. Eight white clergymen had written that the protests were “unwise and untimely.” His letter is an answer to them.",
        table(
          "The argument of the letter",
          ["They said", "King answers"],
          [
            [
              "You are an outsider.",
              "Injustice in one place threatens justice in every place.",
            ],
            [
              "You should wait.",
              "Black Americans have waited for more than 340 years, and “wait” has almost always meant “never.”",
            ],
            [
              "You are breaking the law.",
              "There are just laws and unjust laws. One has a duty to disobey an unjust law, openly, and to accept the penalty.",
            ],
            [
              "You are causing tension.",
              "Direct action brings to the surface a tension that was already there, so that it can be dealt with.",
            ],
          ],
        ),
        [
          "How to use it on the exam",
          "It is one of the documents that you can use in the Argument Essay. It works well for claims about participation, equal protection, and why people act outside elections.",
        ],
      ],
      "Peaceful, open, and willing to pay the price.",
    ),
    section(
      "groups",
      "Groups on many sides.",
      [
        "Movements work through organizations. The National Organization for Women, founded in 1966, pressed for equal treatment at work and in law. After Roe, both the pro-life and the pro-choice movements organized to win elections, laws, and court cases.",
        sort(
          "What did they rely on?",
          "Choose the tool that each group is using.",
          ["The courts", "Congress or a legislature", "Direct action"],
          [
            [
              "The NAACP brings a case on behalf of a third-grade student.",
              0,
              "Brown began in this way.",
            ],
            [
              "Students sit at a lunch counter that will not serve them.",
              2,
              "They break an unjust rule in public.",
            ],
            [
              "Women’s groups push for a law on equal pay.",
              1,
              "A law is made by Congress.",
            ],
            [
              "A pro-life group asks a state to pass new limits on abortion.",
              1,
              "It works through the legislature.",
            ],
            ["A couple sues for the right to marry.", 0, "Obergefell was a lawsuit."],
          ],
        ),
      ],
      "Courts, laws, and the street: most movements use all three.",
    ),
  ],
  terms: {
    "Equal protection clause":
      "The part of the Fourteenth Amendment that bars states from denying equal treatment under the law.",
    "Letter from a Birmingham Jail":
      "King’s 1963 defense of nonviolent direct action against unjust laws.",
    "Civil disobedience":
      "Breaking a law openly and peacefully to protest that it is unjust.",
    "National Organization for Women":
      "A group founded in 1966 to work for equal rights for women.",
    "Social movement":
      "Many people acting together over time to change society or the law.",
  },
  connections: [
    {
      type: "Compare",
      title: "Just and unjust laws",
      body: "King says that a law is unjust if a majority forces it on a minority but does not follow it itself, or if the minority had no part in making it because it could not vote.",
      transferQuestion:
        "How does this connect to the ideas of the Declaration of Independence?",
      feedback:
        "The Declaration says that governments get their just powers “from the consent of the governed.” People who were kept from voting in Alabama had not consented. King uses the founders’ own test, so his readers have to accept his point or give up theirs.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
