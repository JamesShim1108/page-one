import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Some of the president’s powers are written down. Many of the most useful ones are not.",
  minutes: 8,
  learningGoals: ["2.4.A Explain how the president can implement a policy agenda."],
  bigIdea:
    "The Constitution gives a president a short list of powers. The rest of the job is getting other people to help.",
  context:
    "On Fiveable, about a third of practice answers on this topic are wrong. The usual trouble is telling formal powers from informal ones.",
  sections: [
    section(
      "formal-informal",
      "Formal and informal powers.",
      [
        table(
          "Two kinds of power",
          ["Formal (in the Constitution)", "Informal (grown from practice)"],
          [
            ["Veto a bill", "Bargain with and persuade Congress"],
            ["Command the armed forces", "Issue executive orders"],
            [
              "Make treaties, with two thirds of the Senate",
              "Make executive agreements, with no Senate vote",
            ],
            ["Name judges, ambassadors, and Cabinet members", "Write signing statements"],
            ["Grant pardons", "Speak straight to the public"],
          ],
        ),
        sort(
          "Formal or informal?",
          "Is the power written in Article II?",
          ["Formal", "Informal"],
          [
            ["The president vetoes a tax bill.", 0, "The veto is in the Constitution."],
            [
              "The president calls ten senators to ask for their votes.",
              1,
              "Persuasion is not listed anywhere.",
            ],
            [
              "The president agrees with another leader on trade rules, with no Senate vote.",
              1,
              "This is an executive agreement.",
            ],
            ["The president pardons a prisoner.", 0, "The pardon is in Article II."],
            [
              "The president signs a bill and adds a note about how he reads it.",
              1,
              "This is a signing statement.",
            ],
          ],
        ),
      ],
      "If it is in Article II, it is formal.",
    ),
    section(
      "veto",
      "Two kinds of veto.",
      [
        "When a bill arrives, the president has ten days, not counting Sundays. The president can sign it, veto it, or do nothing.",
        table(
          "What happens to the bill",
          ["The president…", "Result"],
          [
            ["Signs", "It becomes law"],
            ["Vetoes", "It goes back, and two thirds of both chambers can override"],
            [
              "Does nothing while Congress is in session",
              "It becomes law after ten days",
            ],
            [
              "Does nothing, and Congress adjourns",
              "Pocket veto: the bill dies and cannot be overridden",
            ],
          ],
        ),
        [
          "A threat can be enough",
          "Overrides are rare. So a president who says, “I will veto this,” can often get a bill changed without using the power at all.",
        ],
      ],
      "A regular veto can be overridden. A pocket veto cannot.",
    ),
    section(
      "orders",
      "Orders, agreements, and helpers.",
      [
        "An executive order tells the executive branch how to act. It has the force of law for federal agencies, but it is not a law. Congress did not pass it. A later president can cancel it, and a court can strike it down.",
        "Lincoln’s Emancipation Proclamation (1863), one of the course’s required documents, was an order that he based on his power as commander in chief. It declared free the people held as slaves in areas that were in rebellion.",
        table(
          "Who helps",
          ["Helper", "Job"],
          [
            ["Vice president", "Advises the president, and breaks ties in the Senate"],
            ["Cabinet", "Heads of the 15 departments, such as State and Defense"],
            [
              "Executive Office of the President",
              "Close advisers, such as the budget office and the National Security Council",
            ],
          ],
        ),
      ],
      "An executive order can be undone by the next president.",
    ),
  ],
  terms: {
    "Formal powers": "Powers that the Constitution gives to the president.",
    "Informal powers":
      "Powers that are not in the Constitution but have grown from practice.",
    Veto: "The president’s refusal to sign a bill. Two thirds of both chambers can override it.",
    "Pocket veto":
      "The death of a bill when the president does not sign it and Congress adjourns within ten days.",
    "Executive order": "A directive from the president to the executive branch.",
    "Executive agreement":
      "An agreement between a president and another country that does not need Senate approval.",
    "Signing statement":
      "A president’s written comments on how he or she reads a new law.",
    Cabinet: "The heads of the executive departments, who advise the president.",
    "Commander in chief": "The president’s role as the head of the armed forces.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "“The president made a law”",
      body: "Presidents cannot make laws. They can ask for them, sign them, veto them, and tell agencies how to carry them out. When a headline says that a president has changed a policy “with the stroke of a pen,” it is usually an executive order.",
      transferQuestion:
        "Why might a president prefer an order to a law, and what is the risk?",
      feedback:
        "An order is fast and needs no votes in Congress. The risk is that it does not last. The next president can cancel it, a court can block it, and Congress can refuse to pay for it.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
