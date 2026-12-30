import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.8", {
  summary:
    "How constitutional clauses and Supreme Court decisions have changed the balance of power between the nation and the states.",
  minutes: 9,
  learningGoals: [
    "1.8.A Explain how the appropriate balance of power between national and state governments has been interpreted differently over time.",
  ],
  bigIdea:
    "The words of the Constitution have hardly changed, but the balance of power has. Much of that change came from how the Supreme Court read a few short clauses.",
  context:
    "Topic 1.7 gave you the kinds of power. This topic is about disputes: what happens when both levels claim the same ground.",
  sections: [
    section(
      "four-clauses",
      "Four clauses to know by name.",
      [
        table(
          "Clauses that shape federalism",
          ["Clause", "What it says, in short"],
          [
            ["Commerce", "Congress may regulate trade among the states"],
            [
              "Necessary and Proper",
              "Congress may make laws needed to carry out its listed powers",
            ],
            [
              "Supremacy",
              "The Constitution and valid national laws are above state laws",
            ],
            [
              "Due Process and Equal Protection",
              "States may not deny people fair treatment (Fourteenth Amendment)",
            ],
          ],
        ),
        "The Tenth Amendment pulls the other way. Powers that are not given to the national government are reserved to the states or to the people.",
        sort(
          "Which clause?",
          "Choose the clause that the argument relies on.",
          ["Commerce", "Necessary and Proper", "Supremacy"],
          [
            [
              "Congress may regulate trucks that carry goods across state lines.",
              0,
              "This is trade among the states.",
            ],
            [
              "A state may not enforce a law that conflicts with a valid national law.",
              2,
              "National law wins in a conflict.",
            ],
            [
              "Congress may create a tax agency, though none is listed.",
              1,
              "An agency is a means of using the listed power to tax.",
            ],
            [
              "The sale of goods in several states can be regulated by Congress.",
              0,
              "Sales in many states are interstate commerce.",
            ],
          ],
        ),
      ],
      "Commerce and Necessary and Proper stretch national power. Supremacy settles conflicts.",
    ),
    section(
      "mcculloch",
      "McCulloch v. Maryland (1819).",
      [
        "Congress had created a national bank. Maryland put a tax on it, and James McCulloch, who worked at the bank, refused to pay.",
        table(
          "The two questions",
          ["Question", "Answer", "Based on"],
          [
            [
              "May Congress create a bank?",
              "Yes. It is an implied power",
              "Necessary and Proper Clause",
            ],
            ["May a state tax it?", "No. National law is supreme", "Supremacy Clause"],
          ],
        ),
        "Chief Justice John Marshall reasoned that a bank is a useful means of collecting taxes, borrowing, and paying for armies, which are listed powers. He added that a power to tax is a power to destroy, so a state could not be allowed to tax the nation’s bank.",
      ],
      "McCulloch: implied powers exist, and states may not get in their way.",
    ),
    section(
      "lopez",
      "United States v. Lopez (1995).",
      [
        "Congress had made it a crime to have a gun in a school zone. It relied on the Commerce Clause. Alfonso Lopez, a high school student in Texas, was charged under this law.",
        "The Court ruled 5–4 that the law went too far. Having a gun near a school is not an economic activity, and the link to trade among the states was too weak. The Court had not limited the Commerce Clause in this way for almost 60 years.",
        [
          "Do not swap the clauses",
          "McCulloch is about Necessary and Proper, and Supremacy. Lopez is about Commerce. One expanded national power, and the other limited it.",
        ],
        "Together, the two cases show that the line moves. Neither case is the final word.",
      ],
      "Lopez: the Commerce Clause has limits.",
    ),
  ],
  terms: {
    "Commerce Clause": "The clause that lets Congress regulate trade among the states.",
    "Necessary and Proper Clause":
      "The clause that lets Congress make laws needed to carry out its listed powers. Also called the Elastic Clause.",
    "Supremacy Clause":
      "The clause that puts the Constitution and valid national laws above state laws.",
    "Tenth Amendment":
      "The amendment that reserves other powers to the states or the people.",
    "McCulloch v. Maryland":
      "The 1819 case that upheld implied powers and barred a state from taxing the national bank.",
    "United States v. Lopez":
      "The 1995 case that said Congress had gone past its power under the Commerce Clause.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Comparing cases",
      body: "One free-response question describes a case that you have not studied and asks you to compare it with a required one. Start with what they share, which is usually a clause. Then explain why the results were the same or different, using facts from both.",
      transferQuestion:
        "Suppose that a new case is about a national law on what crops a farmer may sell in another state. Which required case is the better comparison, and why?",
      feedback:
        "Lopez, because both cases turn on the Commerce Clause. Selling crops across state lines is economic, so the result would probably differ from Lopez.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
