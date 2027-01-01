import { bank as build, question } from "../../../kit.js";

export const bank = build("2.15", [
  question(
    "access",
    1,
    "easy",
    "How does dividing power among three branches help people who want to change a policy?",
    [
      ["It gives them only one place to go.", "It gives them several."],
      ["It gives them more places to try.", null],
      ["It guarantees that they will succeed.", "Nothing guarantees success."],
      [
        "It allows them to vote on each regulation.",
        "People do not vote on regulations.",
      ],
    ],
    "C",
    "Each branch is an access point.",
    "Count the doors.",
  ),
  question(
    "three-watchers",
    1,
    "easy",
    "How can federal courts hold an agency accountable?",
    [
      ["By cutting its budget", "Congress does this."],
      ["By naming its director", "The president does this."],
      ["By confirming its leaders after hearings and a vote", "The Senate does this."],
      ["By striking down rules that go beyond the law", null],
    ],
    "A",
    "Courts decide whether an agency has remained within its power.",
    "What do courts do in general?",
  ),
  question(
    "slow",
    1,
    "easy",
    "Which effect does the sharing of powers have on national policymaking?",
    [
      ["It tends to slow it down.", null],
      ["It puts the president fully in charge of it.", "Power is shared."],
      ["It leaves all of it to the states.", "This confuses it with federalism."],
      ["It removes the courts from it.", "Courts can block policies."],
    ],
    "B",
    "Several groups must agree before anything occurs.",
    "Think of each branch as a lock.",
  ),
  question(
    "access",
    1,
    "medium",
    "A group’s bill on clean rivers fails to pass Congress. Which is the best use of another access point?",
    [
      ["Wait 10 years for a new census", "This would not change the policy."],
      ["Ask the House to overrule the Senate", "One chamber cannot overrule the other."],
      ["Ask the EPA to write a stronger rule under a law that exists", null],
      [
        "Ask a governor to sign the bill in place of the president and Congress",
        "Governors cannot do this.",
      ],
    ],
    "D",
    "Agencies have discretion under laws that have already been passed.",
    "Identify a body that already has the power to act.",
  ),
  question(
    "three-watchers",
    1,
    "medium",
    "A president orders an agency to stop enforcing a rule. Congress wants it enforced. Which action could Congress take?",
    [
      ["Issue its own executive order", "Only presidents issue these."],
      ["Hold hearings and write the rule into law", null],
      ["Dismiss the president’s advisers", "Congress cannot do this."],
      [
        "Order the Supreme Court to enforce it",
        "Courts do not take orders from Congress.",
      ],
    ],
    "C",
    "A law is stronger than an order, and hearings bring public attention.",
    "What can Congress do that a president cannot simply cancel?",
  ),
  question(
    "slow",
    1,
    "medium",
    "Why did the Supreme Court rule against the legislative veto in 1983?",
    [
      ["Congress has no power to pass laws about agencies.", "It has a great deal."],
      [
        "Presidents must personally approve every rule that an agency writes.",
        "This was not the reason.",
      ],
      ["Agencies are part of the judicial branch.", "They are in the executive branch."],
      ["It let Congress act without both chambers and the president.", null],
    ],
    "A",
    "The Constitution sets out how Congress makes law, and there was no shortcut in it.",
    "Remember the steps that a bill must go through.",
  ),
  question(
    "slow",
    5,
    "hard",
    "Which of the following claims could be supported with both Federalist No. 51 and an example of gridlock?",
    [
      ["Shared powers prevent hasty laws but can also block needed ones.", null],
      [
        "Shared powers were added to the Constitution by an amendment.",
        "They were in the original text.",
      ],
      [
        "Shared powers allow the president to act without any limits.",
        "They create limits.",
      ],
      [
        "Shared powers have no effect on how the nation is governed.",
        "Both sources show an effect.",
      ],
    ],
    "C",
    "Madison explains the benefit of checks, and gridlock shows the cost.",
    "The claim must have room for a benefit and a cost.",
  ),
  question(
    "three-watchers",
    1,
    "hard",
    "Which scenario best shows competing interests among the branches in controlling an agency?",
    [
      [
        "Congress and the president both praise an agency’s director.",
        "Their interests agree.",
      ],
      [
        "A court declines to hear a case about an agency’s hiring.",
        "Only one branch acts, and it steps aside.",
      ],
      [
        "The president backs a rule that Congress will not fund and a court has paused.",
        null,
      ],
      [
        "An agency asks the public for comments on a new rule, and few people reply to it.",
        "This involves the public and the agency.",
      ],
    ],
    "D",
    "All three branches act on the same rule, and they do not want the same thing.",
    "Identify more than one branch and a conflict.",
  ),
]);
