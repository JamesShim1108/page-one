import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "A president proposes. The Senate, the budget, and the courts have something to say about it.",
  minutes: 6,
  learningGoals: [
    "2.5.A Explain how the president’s agenda can create tension and frequent confrontations with Congress.",
  ],
  bigIdea:
    "Most presidential powers come with a second key, and someone else is holding it.",
  context: "Topic 2.4 listed what presidents can do. This topic shows who can stop them.",
  sections: [
    section(
      "confirm",
      "The Senate’s second key.",
      [
        "The president names people, and the Senate confirms them by a majority vote. This covers Cabinet members, ambassadors, some staff in the Executive Office, and all federal judges.",
        table(
          "Whose appointment lasts longest?",
          ["Office", "How long"],
          [
            [
              "White House staff",
              "No Senate vote. They serve as long as the president wants them",
            ],
            ["Cabinet member", "Until the president leaves or asks him or her to go"],
            ["Ambassador", "Usually one administration"],
            ["Federal judge", "For life, “during good behaviour”"],
          ],
        ),
        [
          "The longest shadow",
          "A Cabinet secretary leaves with the president. A judge who is confirmed at 48 may still be ruling 35 years later. That is why the fights over judges are the hardest.",
        ],
      ],
      "Judges outlast the presidents who choose them.",
    ),
    section(
      "other-checks",
      "Other ways to say no.",
      [
        table(
          "Checks on the president",
          ["Check", "Who", "How it works"],
          [
            ["Override a veto", "Congress", "Two thirds of both chambers"],
            ["Refuse money", "Congress", "Does not fund the policy"],
            ["Reject a treaty", "Senate", "Fewer than two thirds vote yes"],
            [
              "Impeach and remove",
              "House, then Senate",
              "A majority, and then two thirds",
            ],
            ["Strike down an action", "Courts", "Judicial review"],
          ],
        ),
        "In 1973, after years of war in Vietnam without a formal declaration, Congress passed the War Powers Resolution over a veto. A president must tell Congress within 48 hours of sending troops into conflict and must withdraw them within 60 days, with up to 30 more for a safe exit, unless Congress approves. Presidents of both parties have said that it limits them too much.",
        sort(
          "Who holds the check?",
          "Match each action to a body.",
          ["Senate alone", "Both chambers", "Courts"],
          [
            [
              "Nominee for secretary of labor is voted down, 47 to 53.",
              0,
              "Only the Senate confirms.",
            ],
            [
              "No money is given for a new border program.",
              1,
              "A budget needs both chambers.",
            ],
            [
              "An executive order is found to break a federal law.",
              2,
              "Judges review executive actions.",
            ],
            ["A veto is overridden.", 1, "It takes two thirds of each chamber."],
          ],
        ),
      ],
      "For each power, name the check and say how it works.",
    ),
    section(
      "around",
      "When Congress will not act.",
      [
        "A president whose bills are stuck may turn to executive orders or tell agencies to change how they enforce a law. Supporters call this leadership. Critics call it going around the Constitution. Which word people use often depends on whether they like the policy.",
        [
          "It leads to the next check",
          "Each order invites an answer. Opponents may sue. Congress may hold hearings or cut money. The next president may reverse it. Checks and balances are a cycle and not a single event.",
        ],
      ],
      "Going around Congress is faster, and it is easier to undo.",
    ),
  ],
  terms: {
    Confirmation: "The Senate’s approval of a person whom the president has named.",
    "War Powers Resolution":
      "A 1973 law that limits how long a president can use troops in conflict without the approval of Congress.",
    Override: "To pass a bill in spite of a veto, by a two-thirds vote of both chambers.",
    "Power of the purse": "The power of Congress to decide how public money is spent.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Name it, and then explain it",
      body: "A student answers a question about checks on the president with “Congress can override a veto.” This names a check. It does not explain one.",
      transferQuestion: "Add a sentence that would earn an “explain” point.",
      feedback:
        "One answer: “If two thirds of both chambers vote to override, the bill becomes law without the president’s approval, so the president cannot block a policy that has broad support in Congress.”",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
