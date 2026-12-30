import { bank as build, question } from "../../../kit.js";

export const bank = build("2.9", [
  question(
    "stare-decisis",
    1,
    "easy",
    "What is stare decisis?",
    [
      ["The power to strike down a law", "This is judicial review."],
      ["The practice of following earlier rulings", null],
      ["The right to appeal to a higher court", "This is a step in a case."],
      ["The vote of four justices to hear a case", "This is the rule of four."],
    ],
    "A",
    "Courts stand by what has been decided.",
    "Think of “decisis” as “decisions.”",
  ),
  question(
    "stare-decisis",
    1,
    "easy",
    "Which courts must follow a precedent set by the U.S. Supreme Court?",
    [
      [
        "Only the courts in Washington, D.C.",
        "Its rulings on federal law apply across the nation.",
      ],
      [
        "Only the courts that heard the case earlier",
        "The rule applies to later cases everywhere.",
      ],
      [
        "No courts, since each judge is independent",
        "Judges are independent but are bound by higher courts.",
      ],
      ["All lower courts", null],
    ],
    "C",
    "On questions of federal law, the Supreme Court has the last word.",
    "Consider the pyramid of courts from the top down.",
  ),
  question(
    "change",
    2,
    "easy",
    "Which precedent did Brown v. Board of Education reject for public schools?",
    [
      ["The “separate but equal” rule of Plessy v. Ferguson", null],
      [
        "The power of judicial review from Marbury v. Madison",
        "The Court used this power in Brown.",
      ],
      ["The “one person, one vote” rule", "This came after Brown."],
      ["The right to a lawyer from Gideon v. Wainwright", "This case came after Brown."],
    ],
    "C",
    "The Court held that separate schools are not equal.",
    "Recall what the law allowed before 1954.",
  ),
  question(
    "same-or-different",
    2,
    "medium",
    "A court writes, “The earlier case was about a newspaper. This one is about a student in a public school, so the rule does not apply.” What has the court done?",
    [
      ["Overturned the earlier case", "The old ruling is still the law for newspapers."],
      ["Followed the earlier case", "It says that the rule does not apply."],
      ["Distinguished the earlier case", null],
      [
        "Granted certiorari in the earlier case",
        "This concerns agreeing to hear a case.",
      ],
    ],
    "A",
    "It left the old rule alone and explained why the facts are different.",
    "Is the old ruling dead, or does it only not fit?",
  ),
  question(
    "change",
    1,
    "medium",
    "Which event is most likely to lead the Supreme Court to reconsider its precedents?",
    [
      [
        "The Court moves its sessions to a new building.",
        "This does not change how it decides.",
      ],
      ["Congress raises the pay of federal judges.", "This does not change their views."],
      ["A lower court follows one of its rulings.", "This supports the precedent."],
      ["New justices change its ideological balance.", null],
    ],
    "B",
    "Justices with a different view of the Constitution may see old cases in a new way.",
    "Consider who is deciding.",
  ),
  question(
    "stare-decisis",
    1,
    "medium",
    "How does following precedent help the Court to keep public trust?",
    [
      ["It shows that rulings rest on law and not on personal wishes.", null],
      [
        "It lets the public vote on the outcome of each case.",
        "The public does not vote on cases.",
      ],
      ["It guarantees that every ruling will be popular.", "Many are not."],
      [
        "It keeps the other branches from knowing how the Court will rule.",
        "It makes rulings easier to predict.",
      ],
    ],
    "C",
    "If similar cases end in the same way whoever the judges are, the law seems fair.",
    "Determine what people would think if the rules changed with each new judge.",
  ),
  question(
    "same-or-different",
    2,
    "hard",
    "A state draws a district that winds across 200 miles to join Latino voters. Voters sue. Which required case is the closest precedent, and why?",
    [
      [
        "Baker v. Carr, because the districts have unequal numbers of people",
        "The problem here is race and shape rather than numbers.",
      ],
      [
        "Marbury v. Madison, because a law is being challenged",
        "This is true of a great many cases.",
      ],
      ["Shaw v. Reno, because race seems to have shaped the district", null],
      [
        "McCulloch v. Maryland, because a state has acted",
        "McCulloch was about a national bank and state taxes.",
      ],
    ],
    "A",
    "Shaw also concerned an oddly shaped district that seemed to be drawn by race.",
    "Match the facts, and not only the subject of voting.",
  ),
  question(
    "change",
    5,
    "hard",
    "Which is the strongest argument for overturning a precedent, even though stability matters?",
    [
      [
        "The precedent is more than fifty years old.",
        "Age alone does not show that it is wrong.",
      ],
      ["The precedent has denied people equal rights under the Constitution.", null],
      ["The precedent was decided by a vote of nine to zero.", "This makes it stronger."],
      [
        "The precedent is mentioned in many other rulings of the courts.",
        "This makes it more costly to change.",
      ],
    ],
    "D",
    "This was the heart of the case against Plessy. Stability is a weak reason to keep a rule that is unjust and mistaken.",
    "Weigh the harm of keeping the rule against the harm of changing it.",
  ),
]);
