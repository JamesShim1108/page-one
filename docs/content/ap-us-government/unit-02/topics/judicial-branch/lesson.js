import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "How Article III, Federalist No. 78, and Marbury v. Madison established the power of the judicial branch.",
  minutes: 7,
  learningGoals: [
    "2.8.A Explain the principle of judicial review and how it checks the power of other branches and state governments.",
  ],
  bigIdea:
    "Courts have no army and no money. Their power is that people accept their judgment.",
  context:
    "Marbury v. Madison and Federalist No. 78 are both required. They make almost the same argument, fifteen years apart.",
  sections: [
    section(
      "federalist-78",
      "The least dangerous branch.",
      [
        "Article III creates one Supreme Court and lets Congress create lower courts. Judges serve “during good behaviour,” which in practice means for life. In Federalist No. 78, Hamilton explained why this was safe.",
        [
          "Alexander Hamilton, Federalist No. 78 (1788)",
          "“The judiciary, on the contrary, has no influence over either the sword or the purse…. It may truly be said to have neither FORCE nor WILL, but merely judgment.”",
        ],
        "The sword is the army, which belongs to the president. The purse is money, which belongs to Congress. Because courts have neither, they need independence. Judges who could be fired or have their pay cut might rule out of fear.",
      ],
      "No sword and no purse, so judges need life terms to stay independent.",
    ),
    section(
      "marbury",
      "Marbury and judicial review.",
      [
        "Judicial review is the power of courts to decide if a law or an executive action breaks the Constitution. The Constitution does not state it. The Supreme Court claimed it in Marbury v. Madison (1803).",
        table(
          "Marbury v. Madison in four lines",
          ["Part", "What happened"],
          [
            [
              "Facts",
              "William Marbury was named a judge, but the new administration would not give him his papers",
            ],
            ["Question", "Could the Supreme Court order it to?"],
            [
              "Ruling",
              "No. The law that gave the Court this power went against the Constitution",
            ],
            [
              "Why it matters",
              "The Court struck down an act of Congress for the first time",
            ],
          ],
        ),
        [
          "He lost, and the Court won",
          "Chief Justice John Marshall gave up a small power, the power to issue this order, and claimed a much larger one.",
        ],
      ],
      "Marbury established judicial review.",
    ),
    section(
      "courts",
      "How a case climbs.",
      [
        image(
          "courts",
          "A pyramid with three levels. At the bottom, 94 district courts hold trials. In the middle, 13 courts of appeals review the trials. At the top is one Supreme Court, which chooses its cases. Arrows point upward.",
          "Most federal cases end at the bottom.",
          [
            "Which level is the only one that uses witnesses and juries?",
            "The district courts, where trials are held. The higher courts look at whether the law was applied correctly.",
          ],
        ),
        "The Supreme Court is asked to hear thousands of cases a year and takes about 60 or 70. It agrees by granting a writ of certiorari. By custom, four of the nine justices must want the case. This is called the rule of four.",
        sort(
          "Which court?",
          "Match each event to a level.",
          ["District court", "Court of appeals", "Supreme Court"],
          [
            [
              "A jury hears a witness in a federal drug case.",
              0,
              "Trials are held here.",
            ],
            [
              "Three judges review whether a trial judge made a legal error.",
              1,
              "Appeals courts usually sit in groups of three.",
            ],
            ["Four justices vote to take a case.", 2, "This is the rule of four."],
            [
              "A lawsuit under a federal law begins.",
              0,
              "Most federal cases start here.",
            ],
          ],
        ),
      ],
      "District, appeals, Supreme. Trials happen only at the bottom.",
    ),
  ],
  terms: {
    "Judicial review":
      "The power of courts to decide whether laws and executive actions follow the Constitution.",
    "Marbury v. Madison":
      "The 1803 case in which the Supreme Court claimed the power of judicial review.",
    "Federalist No. 78":
      "Hamilton’s argument for an independent judiciary with life terms.",
    "Judicial independence":
      "The freedom of judges to rule without fear of the other branches or of voters.",
    "Original jurisdiction": "The power to hear a case first.",
    "Appellate jurisdiction": "The power to review the decision of a lower court.",
    "Writ of certiorari": "An order by which the Supreme Court agrees to review a case.",
  },
  connections: [
    {
      type: "Think it through",
      title: "What if nobody obeys?",
      body: "Hamilton wrote that courts depend on the executive to carry out their rulings. In 1957, the governor of Arkansas used soldiers to keep Black students out of a high school in Little Rock, in spite of Brown v. Board of Education. President Eisenhower sent federal troops to protect the students.",
      transferQuestion: "How does this event support Hamilton’s point about the sword?",
      feedback:
        "The Court had made its judgment, but it had no force of its own. The ruling took effect in Little Rock only when the president used the sword to enforce it.",
    },
  ],
  sourceIds: ["federalist", "fiveable-2", "albert-2"],
});
