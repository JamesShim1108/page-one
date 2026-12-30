import { bank as build, question } from "../../../kit.js";

export const bank = build("2.11", [
  question(
    "activism-restraint",
    1,
    "easy",
    "Which of the following statements best describes judicial restraint?",
    [
      [
        "Courts should correct every unfair law that they find.",
        "This is closer to activism.",
      ],
      ["Courts should defer to elected branches in most cases.", null],
      [
        "Courts should never hear cases about the Constitution.",
        "Restraint does not mean refusing cases.",
      ],
      [
        "Courts should rule the way that the public wants.",
        "Restraint concerns the judge’s role rather than polls.",
      ],
    ],
    "D",
    "Judges who practice restraint strike down a law only when it clearly breaks the Constitution.",
    "“Restraint” means holding back.",
  ),
  question(
    "five-checks",
    1,
    "easy",
    "Which action could undo a ruling that the Constitution does not allow a certain tax?",
    [
      ["An executive order", "An order cannot change the Constitution."],
      ["A vote of the House alone", "One chamber cannot do it."],
      ["A constitutional amendment", null],
      ["A letter from the governors", "This has no legal force."],
    ],
    "A",
    "Once the text changes, the reason for the ruling is gone.",
    "This is how the income tax became lawful.",
  ),
  question(
    "court-packing",
    1,
    "easy",
    "What did Franklin Roosevelt’s court-packing plan propose?",
    [
      ["Adding more justices to the Supreme Court", null],
      ["Moving the Supreme Court out of Washington", "The plan did not relate to place."],
      ["Ending life tenure for all federal judges", "It did not end life tenure."],
      ["Letting Congress overrule the Court by a vote", "This was not part of the plan."],
    ],
    "C",
    "He could then have appointed people who would uphold New Deal laws.",
    "“Packing” means filling with more.",
  ),
  question(
    "five-checks",
    1,
    "medium",
    "The Court rules that a federal law does not cover workers in small companies. The ruling is about what the words of the law mean. What is the simplest way for Congress to respond?",
    [
      [
        "Propose an amendment to the Constitution",
        "The ruling is not about the Constitution, so this is more than is needed.",
      ],
      [
        "Impeach the justices in the majority",
        "A ruling that Congress dislikes is not a crime.",
      ],
      [
        "Ask the president to ignore the ruling",
        "This would raise a much larger conflict.",
      ],
      ["Pass a new law that clearly covers those workers", null],
    ],
    "A",
    "When the Court interprets a statute, Congress can rewrite it.",
    "Is the problem in the law, or in the Constitution?",
  ),
  question(
    "five-checks",
    1,
    "medium",
    "After Brown v. Board of Education, many Southern districts kept separate schools for years. Which limit on the Court does this illustrate?",
    [
      ["Congress can remove a type of case from the Court.", "Congress did not do this."],
      ["The Court depends on others to carry out its rulings.", null],
      ["The Senate can reject a nominee to the Court.", "This was not about a nominee."],
      ["The Court must wait for an amendment to act.", "It had already ruled."],
    ],
    "C",
    "Without help from officials, a ruling can stay on paper.",
    "Remember what Hamilton said about the sword.",
  ),
  question(
    "activism-restraint",
    1,
    "medium",
    "A court that critics call “too conservative” strikes down a law that Congress passed last year. What does this demonstrate about judicial activism?",
    [
      ["Activism can lead to results that either side favors.", null],
      [
        "Activism always leads to liberal results.",
        "The example shows that it does not.",
      ],
      [
        "Activism means that a court refuses to strike down laws.",
        "This is closer to restraint.",
      ],
      [
        "Activism is possible only in state courts.",
        "Any court with judicial review can be active.",
      ],
    ],
    "C",
    "The term describes how a court uses its power rather than which party likes the result.",
    "Separate the method from the outcome.",
  ),
  question(
    "five-checks",
    2,
    "hard",
    "The Supreme Court rules that the Constitution protects a certain type of speech. Congress passes a law that bans the same speech. What will most likely happen?",
    [
      [
        "The law will replace the ruling, because it is newer.",
        "A law cannot override the Constitution.",
      ],
      [
        "The law will take effect only in states that approve it.",
        "States do not vote on federal laws.",
      ],
      ["Courts will strike down the law.", null],
      [
        "The president will have to amend the Constitution.",
        "Presidents have no formal role in amendments.",
      ],
    ],
    "A",
    "A ruling on what the Constitution means cannot be undone by an ordinary law.",
    "Compare this with a ruling on what a statute means.",
  ),
  question(
    "court-packing",
    5,
    "hard",
    "Which evidence best supports the claim that political pressure can limit the Court even when a formal check fails?",
    [
      [
        "The Court has had nine justices since 1869.",
        "This does not show an effect of pressure.",
      ],
      [
        "Roosevelt was elected president four times.",
        "This is not about the Court’s decisions.",
      ],
      [
        "Congress has the power to set the size of the Court.",
        "This describes a formal check.",
      ],
      ["The Court began to uphold New Deal laws while the plan was debated.", null],
    ],
    "C",
    "The plan did not pass, and the rulings changed nonetheless. Historians disagree about how much one caused the other.",
    "Identify a change in what the Court did.",
  ),
]);
