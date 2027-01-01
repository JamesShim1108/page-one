import { bank as build, question, stimulus, table } from "../../../kit.js";

const requests = stimulus(
  table(
    "Money that a national congress asked four states for, and what it received (data made up for practice)",
    ["State", "Asked for", "Received"],
    [
      ["A", "$100,000", "$38,000"],
      ["B", "$80,000", "$20,000"],
      ["C", "$60,000", "$0"],
      ["D", "$60,000", "$32,000"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "weak-by-design",
    1,
    "easy",
    "Which power did the national government lack under the Articles of Confederation?",
    [
      ["The power to declare war", "Congress did have this power under the Articles."],
      ["The power to make treaties", "Congress did have this power under the Articles."],
      ["The power to collect taxes", null],
      ["The power to meet as a Congress", "The government was a one-house Congress."],
    ],
    "B",
    "Congress could only ask the states for money.",
    "The Articles gave Congress some duties, but not the money to carry them out.",
  ),
  question(
    "shays",
    1,
    "easy",
    "What did Shays’ Rebellion show about the national government?",
    [
      ["It could not raise a force to put down an uprising.", null],
      [
        "It had grown too powerful and had to be broken up.",
        "The trouble was weakness rather than strength.",
      ],
      [
        "It favored farmers over the states’ courts.",
        "It did little for either side, because it had few powers.",
      ],
      ["It had too many judges to act quickly.", "There was no national court system."],
    ],
    "B",
    "With no money and no real army, Congress could not respond.",
    "Determine what the national government did during the rebellion. The answer is almost nothing.",
  ),
  question(
    "the-fix",
    1,
    "easy",
    "Under the Articles, states taxed goods from other states. Which part of the Constitution was meant to fix this problem?",
    [
      ["The Bill of Rights", "This protects individuals."],
      ["The Electoral College", "This is how a president is chosen."],
      ["The Tenth Amendment", "This keeps some powers for the states."],
      ["The Commerce Clause", null],
    ],
    "C",
    "It gives Congress the power to regulate trade among the states.",
    "The problem is about trade between states, so look for the clause about trade.",
  ),
  question(
    "weak-by-design",
    3,
    "medium",
    "Which of the following conclusions does the table best support?",
    [
      [
        "Every state paid at least half of what it was asked for.",
        "State A paid 38 percent, and state C paid nothing.",
      ],
      ["A congress that can only ask for money cannot count on getting it.", null],
      [
        "The four states had no more money that they could give to the congress.",
        "The table shows what they gave rather than what they had.",
      ],
      [
        "Larger requests led states to pay a larger share.",
        "State D was asked for less and paid the largest share.",
      ],
    ],
    "C",
    "The four states sent $90,000 of the $300,000 that was requested.",
    "Do not give a reason that the table does not show.",
    requests,
  ),
  question(
    "weak-by-design",
    1,
    "medium",
    "Why was it difficult to correct the weaknesses of the Articles by amendment?",
    [
      [
        "The Supreme Court had to approve every amendment.",
        "There was no national court.",
      ],
      ["The president could veto any amendment.", "There was no president."],
      ["All 13 states had to agree to an amendment.", null],
      [
        "Voters had to approve each amendment in an election.",
        "Amendments went to the state legislatures.",
      ],
    ],
    "D",
    "One state could stop a change that the other 12 wanted.",
    "Two of the incorrect answers name offices that did not exist yet.",
  ),
  question(
    "the-fix",
    4,
    "medium",
    "A writer in 1787 says, “We have a government that can make requests but cannot make anyone obey.” Which change would answer this complaint most directly?",
    [
      ["Creating an executive branch to enforce the laws", null],
      [
        "Giving every state one vote in Congress",
        "This was already the rule under the Articles.",
      ],
      [
        "Adding a list of individual rights",
        "This would limit government more than it would help it to act.",
      ],
      [
        "Requiring all of the states to approve every new law",
        "This would make it even harder to act.",
      ],
    ],
    "C",
    "“Cannot make anyone obey” is a complaint that there is no enforcement.",
    "Find the word that names the problem, and match it to a branch.",
  ),
  question(
    "weak-by-design",
    1,
    "hard",
    "Why did the states create such a weak national government in the first place?",
    [
      [
        "They hoped that the states would return to British rule within a few years.",
        "They were fighting a war to leave it.",
      ],
      [
        "They had never governed themselves and lacked experience.",
        "The colonies had had their own assemblies for a long time.",
      ],
      [
        "They wanted large states to control the small ones.",
        "Each state had one vote, which protected the small ones.",
      ],
      ["They feared that a strong central power would act as the king had.", null],
    ],
    "B",
    "The weakness was a choice, made by people who had just rebelled against a distant and powerful government.",
    "Consider what these leaders had just been through.",
  ),
  question(
    "the-fix",
    5,
    "hard",
    "Which argument would an Anti-Federalist most likely make about the failures of the Articles?",
    [
      [
        "The Articles worked well, and no change was needed.",
        "Many Anti-Federalists agreed that some repair was needed.",
      ],
      [
        "The Articles needed repair, but the Constitution gives away too much state power.",
        null,
      ],
      [
        "The Articles failed because they gave Congress too much power to tax.",
        "Congress could not tax at all under the Articles.",
      ],
      [
        "The Articles failed because the states were too willing to cooperate.",
        "The states often did not cooperate.",
      ],
    ],
    "A",
    "Their main objection was to how far the new plan went.",
    "Opposing one cure is not the same as denying that there was a problem.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "shays",
    1,
    "medium",
    "How did Shays’ Rebellion affect the debate over the Articles of Confederation?",
    [
      [
        "It showed that the national army was too powerful.",
        "The national government had no real army to send.",
      ],
      [
        "It ended the debate, because the farmers won and wrote a new constitution.",
        "The rebellion was put down, and delegates wrote the Constitution in 1787.",
      ],
      ["It strengthened the case for a stronger national government.", null],
      [
        "It led Congress to use its tax power to pay for troops.",
        "Congress had no power to tax under the Articles.",
      ],
    ],
    "A",
    "The national government could not respond, which made its weaknesses look like an emergency.",
    "Ask what the national government was unable to do.",
    { bookOnly: true },
  ),
]);
