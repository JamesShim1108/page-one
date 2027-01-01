import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "The compromises that made ratification possible, and the issues they left unresolved.",
  minutes: 9,
  learningGoals: [
    "1.5.A Explain the ongoing impact of political negotiation and compromise at the Constitutional Convention on the development of the constitutional system.",
  ],
  bigIdea:
    "The Constitution was not written by people who agreed. It is a set of bargains, and you can still see the marks of each one.",
  context:
    "Topic 1.4 showed why the delegates came to Philadelphia. This topic shows what they had to trade to leave with a plan.",
  sections: [
    section(
      "the-bargains",
      "Five bargains.",
      [
        table(
          "Compromises over the Constitution",
          ["Compromise", "The argument", "The deal"],
          [
            [
              "Great (Connecticut)",
              "Large states against small states",
              "House by population, and Senate with two for each state",
            ],
            [
              "Three-Fifths",
              "How to count enslaved people",
              "Three-fifths of them counted for House seats and taxes",
            ],
            [
              "Slave trade",
              "Ban it, or protect it",
              "Congress could not ban it before 1808",
            ],
            [
              "Electoral College",
              "How to choose a president",
              "Electors, chosen as each state decides",
            ],
            [
              "Bill of Rights",
              "Is a list of rights needed?",
              "Added soon after ratification",
            ],
          ],
        ),
        "The Three-Fifths Compromise gave states with slavery more seats in the House and more electoral votes. The people who were counted could not vote and were not free. The Thirteenth and Fourteenth Amendments later ended both slavery and the formula.",
        sort(
          "Which compromise?",
          "Choose the one that each fact describes.",
          ["Great Compromise", "Three-Fifths Compromise", "Electoral College"],
          [
            [
              "Wyoming and California each have two senators.",
              0,
              "Every state is equal in the Senate.",
            ],
            [
              "It raised the number of House seats for states with slavery.",
              1,
              "More people were counted, so more seats were given.",
            ],
            [
              "A candidate can win the most votes in the nation and still lose.",
              2,
              "Electoral votes are what decide.",
            ],
            [
              "Congress has two houses with different rules for seats.",
              0,
              "This is the heart of the deal.",
            ],
            [
              "States decide how their electors are chosen.",
              2,
              "The Constitution leaves this to each state.",
            ],
          ],
        ),
      ],
      "Two houses, electors, and a promised list of rights all came from bargains.",
    ),
    section(
      "amending",
      "How to change it.",
      [
        "The Articles could be changed only if every state agreed. Article V of the Constitution is easier than that, but it is still hard on purpose.",
        order(
          "The usual path for an amendment",
          "Put the steps in order.",
          [
            "An amendment is introduced in Congress",
            "Two-thirds of the House and two-thirds of the Senate propose it",
            "It goes to the states",
            "Three-fourths of the states ratify it",
          ],
          "Two-thirds to propose, and three-fourths to ratify. The president has no formal part.",
        ),
        [
          "A second way to propose",
          "Two-thirds of the state legislatures can ask Congress to call a convention to propose amendments. This has never been used.",
        ],
      ],
      "Propose with two-thirds. Ratify with three-fourths.",
    ),
    section(
      "unfinished",
      "What was left open.",
      [
        "The compromises did not settle how strong the national government should be compared with the states, or how much power it should have over individuals. Those questions return in each generation.",
        "The CED gives two modern examples. One is the debate over how far the government may go in watching people’s communications after the attacks of September 11, 2001. The other is the debate over the national government’s role in public schools.",
        "In each case, notice the two things that are being weighed. For surveillance, they are security and individual liberty. For schools, they are national standards and state control.",
      ],
      "The bargains ended the convention and not the argument.",
    ),
  ],
  terms: {
    "Great (Connecticut) Compromise":
      "The deal that created a House based on population and a Senate with two members for each state.",
    "Three-Fifths Compromise":
      "The deal to count three-fifths of a state’s enslaved people for representation and taxes.",
    "Electoral College":
      "The system in which electors chosen by the states elect the president.",
    "Article V": "The part of the Constitution that explains how to amend it.",
    Ratify: "To approve formally.",
    "Bill of Rights": "The first ten amendments, added in 1791.",
  },
  connections: [
    {
      type: "Today",
      title: "Few amendments, many proposals",
      body: "Members of Congress have introduced more than 11,000 proposals to amend the Constitution. Only 27 have been ratified. The high bar in Article V does what it was designed to do.",
      transferQuestion:
        "If amending is so hard, how else does the meaning of the Constitution change over time?",
      feedback:
        "Courts interpret its words, as you will see in Topic 1.8. Congress and presidents also shape practice through laws and actions.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
