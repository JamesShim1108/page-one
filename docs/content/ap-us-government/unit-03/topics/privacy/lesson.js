import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary:
    "The Constitution never says “privacy.” The Court found it there, built on it, and then took part of it down.",
  minutes: 8,
  learningGoals: [
    "3.9.A Explain the extent to which the government is limited by substantive due process from infringing upon individual rights.",
  ],
  bigIdea:
    "Procedural due process asks how the government acts. Substantive due process asks whether it may act at all.",
  context:
    "This is the most-missed topic of the unit in practice data, at about 44 percent. You need three cases: Griswold, Roe, and Dobbs.",
  sections: [
    section(
      "two-kinds",
      "Two kinds of due process.",
      [
        table(
          "The same clause, two questions",
          ["Compare", "Procedural", "Substantive"],
          [
            [
              "Asks",
              "Were the steps fair?",
              "Is this something that the government may do at all?",
            ],
            ["Example", "He had no lawyer", "The state banned a private choice"],
            ["Case", "Gideon v. Wainwright", "Griswold v. Connecticut"],
          ],
        ),
        sort(
          "Which kind?",
          "Choose the question that each complaint raises.",
          ["Procedural", "Substantive"],
          [
            [
              "“They took my license and never gave me a hearing.”",
              0,
              "The complaint is about a missing step.",
            ],
            [
              "“The state has no business telling me whom I may marry.”",
              1,
              "The complaint is about the law itself.",
            ],
            [
              "“The judge refused to let me call a witness.”",
              0,
              "The complaint is about the way the trial was run.",
            ],
            [
              "“No law should forbid parents to send a child to a private school.”",
              1,
              "The complaint is that the state may not make this choice.",
            ],
          ],
        ),
      ],
      "Procedural: how. Substantive: whether.",
    ),
    section(
      "where-from",
      "Where does privacy come from?",
      [
        "In 1965, the Court struck down a Connecticut law that made it a crime to use birth control, even for married couples. In Griswold v. Connecticut, it said that the Constitution protects a right to privacy. The justices gave more than one reason.",
        table(
          "Arguments for a right that is not named",
          ["Source", "The argument"],
          [
            [
              "Other amendments",
              "The First, Third, Fourth, and Fifth all protect private life in some way, so privacy is implied",
            ],
            ["Ninth Amendment", "People have rights that are not listed"],
            [
              "Fourteenth Amendment",
              "“Liberty” in the due process clause includes private choices",
            ],
          ],
        ),
        "Critics answer that judges should not protect rights that the text does not name. If the people want such a right, they say, they can pass a law or an amendment. This disagreement is at the center of the whole topic.",
      ],
      "Unenumerated means “not on the list.”",
    ),
    section(
      "roe-dobbs",
      "From Roe to Dobbs.",
      [
        order(
          "Privacy at the Court",
          "Put these cases in order, earliest first.",
          [
            "Griswold v. Connecticut: privacy for married couples",
            "Roe v. Wade: privacy extends to abortion",
            "Obergefell v. Hodges: same-sex couples may marry",
            "Dobbs v. Jackson Women’s Health Organization: Roe is overturned",
          ],
          "The dates are 1965, 1973, 2015, and 2022.",
        ),
        table(
          "The two rulings on abortion",
          ["Compare", "Roe v. Wade (1973)", "Dobbs (2022)"],
          [
            [
              "Ruling",
              "The right to privacy includes abortion, though states may set some limits later in pregnancy",
              "The Constitution gives no right to abortion",
            ],
            [
              "Reasoning",
              "“Liberty” in the Fourteenth Amendment covers this choice",
              "The right is not in the text and is not deeply rooted in the nation’s history",
            ],
            [
              "Who decides now",
              "Courts set the limits",
              "Legislatures, above all in the states",
            ],
          ],
        ),
        [
          "What Dobbs did not do",
          "Dobbs did not ban abortion. It let each state decide, and state laws now differ widely. The majority also said that its ruling did not cast doubt on Griswold or Obergefell. The dissenting justices feared that it would.",
        ],
      ],
      "Roe: the Court decides. Dobbs: legislatures decide.",
    ),
  ],
  terms: {
    "Substantive due process":
      "The idea that some liberties are so basic that the government may not take them away, however fair its methods.",
    "Unenumerated rights": "Rights that the Constitution protects but does not name.",
    "Right to privacy":
      "An unenumerated right to make certain personal choices without interference by the government.",
    "Griswold v. Connecticut": "The 1965 case that found a right to privacy.",
    "Roe v. Wade":
      "The 1973 case that extended privacy to abortion. It was overturned in 2022.",
    "Dobbs v. Jackson Women’s Health Organization":
      "The 2022 case that overturned Roe and left abortion law to legislatures.",
  },
  connections: [
    {
      type: "Links in the course",
      title: "Precedent under pressure",
      body: "Roe was the law for 49 years. In Topic 2.9, you learned that courts usually stand by what they have decided.",
      transferQuestion: "What would each side in Dobbs say about stare decisis?",
      feedback:
        "The dissent said that people had relied on Roe for two generations and that nothing had changed except the members of the Court. The majority said that stare decisis is not absolute, that Roe had been badly reasoned from the start, and that the Court had corrected other mistakes, such as Plessy.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
