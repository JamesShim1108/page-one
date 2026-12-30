import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "The weaknesses of the Articles of Confederation that led to the Constitutional Convention.",
  minutes: 6,
  learningGoals: [
    "1.4.A Explain the relationship between key provisions of the Articles of Confederation and the debate over granting the national government greater power formerly reserved to the states.",
  ],
  bigIdea:
    "After fighting a king, the states built a government that could not order them around. It could not solve their shared problems either.",
  context:
    "To understand why the Constitution gives the national government the powers that it does, look at what the government before it could not do.",
  sections: [
    section(
      "weak-by-design",
      "A league of friends.",
      [
        "Under the Articles of Confederation (1781–1789), the national government was a one-house Congress. Each state had one vote, whatever its size. There was no president and no national court.",
        "Most power stayed with the states. Important laws needed 9 of 13 states, and changing the Articles needed all 13. One state could block a repair that the other 12 wanted.",
        table(
          "What the national government could not do",
          ["It could not…", "So…"],
          [
            ["Tax", "It had to ask the states for money, and they often did not pay"],
            ["Regulate trade between states", "States taxed one another’s goods"],
            ["Enforce its own laws", "It had no executive branch to do it"],
            ["Settle disputes in national courts", "It had no national court system"],
            ["Control money by itself", "States printed their own"],
          ],
        ),
      ],
      "No taxes, no trade power, no executive, no courts.",
    ),
    section(
      "shays",
      "A rebellion with no one to answer it.",
      [
        "In 1786 and 1787, farmers in Massachusetts who were in debt rose up under Daniel Shays. They closed courts to stop them from taking farms. The national government had no money and no real army to send. The state had to rely on a force paid for by private citizens.",
        order(
          "From Shays’ Rebellion to a new constitution",
          "Put the events in order.",
          [
            "Farmers lose land to pay debts and taxes",
            "Shays’ Rebellion closes courts in Massachusetts",
            "Congress cannot raise an army to help",
            "Leaders decide that the Articles are too weak",
            "Delegates meet in Philadelphia in 1787",
          ],
          "The rebellion did not cause every problem. It showed them all at once.",
        ),
      ],
      "Shays’ Rebellion turned a list of weaknesses into an emergency.",
    ),
    section(
      "the-fix",
      "Each weakness has an answer.",
      [
        "You can read much of the Constitution as a list of repairs. When a question asks why Congress has a power, look for the weakness that it fixes.",
        sort(
          "Which problem does it fix?",
          "Match each part of the Constitution to a weakness of the Articles.",
          ["No power to tax", "No control of trade", "No one to enforce or judge"],
          [
            [
              "Congress may “lay and collect Taxes”",
              0,
              "The government could now pay its own bills.",
            ],
            [
              "The Commerce Clause",
              1,
              "Congress could now regulate trade between states.",
            ],
            [
              "Article II creates a president",
              2,
              "Someone now had the job of carrying out the laws.",
            ],
            [
              "Article III creates a Supreme Court",
              2,
              "National courts could now settle disputes.",
            ],
            [
              "Congress may borrow money and pay debts",
              0,
              "It is the same problem: money.",
            ],
          ],
        ),
      ],
      "The Constitution’s powers are answers to the Articles’ failures.",
    ),
  ],
  terms: {
    "Articles of Confederation":
      "The first constitution of the United States, in effect from 1781 to 1789.",
    Confederation: "A union in which the member states keep most of the power.",
    "Shays’ Rebellion":
      "An uprising of indebted farmers in Massachusetts in 1786 and 1787 that showed the weakness of the national government.",
    "Interstate commerce": "Trade between states.",
  },
  connections: [
    {
      type: "Compare",
      title: "Brutus and the Articles",
      body: "Anti-Federalists did not claim that the Articles were perfect. Many agreed that they needed repair. Their question was whether the cure went too far.",
      transferQuestion:
        "How could someone support stronger national trade powers and still oppose the Constitution?",
      feedback:
        "They could want a small set of added powers, but fear that broad clauses, such as the Necessary and Proper Clause, would let the national government take far more.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
