import { bank as build, question } from "../../../kit.js";

export const bank = build("3.5", [
  question(
    "heller-mcdonald",
    2,
    "easy",
    "What did McDonald v. Chicago add to Heller?",
    [
      [
        "It found that the right belongs only to militias.",
        "Both cases treat it as an individual right.",
      ],
      ["It applied the Second Amendment to the states.", null],
      ["It banned handguns in large cities.", "It ruled against such a ban."],
      [
        "It ended all limits on guns in the United States.",
        "The Court said that some limits are lawful.",
      ],
    ],
    "D",
    "Heller was about the District of Columbia. McDonald reached states and cities.",
    "Chicago is in a state. Washington, D.C., is not.",
  ),
  question(
    "the-text",
    1,
    "easy",
    "Which words support reading the Second Amendment as an individual right?",
    [
      ["“A well regulated Militia”", "These words support the collective reading."],
      [
        "“The security of a free State”",
        "These words give a purpose and do not say who holds the right.",
      ],
      ["“Being necessary”", "This phrase concerns the militia."],
      ["“The right of the people”", null],
    ],
    "A",
    "The same phrase is used in the First and Fourth Amendments for rights that each person has.",
    "Which phrase says who has the right?",
  ),
  question(
    "heller-mcdonald",
    2,
    "easy",
    "Through which amendment did the Court apply the Second Amendment to the states?",
    [
      ["The Fourteenth", null],
      ["The Tenth", "It keeps some powers for the states."],
      ["The Thirteenth", "It ended slavery."],
      ["The Ninth", "It speaks of rights that are not listed."],
    ],
    "B",
    "Its due process clause limits what states may do.",
    "Which amendment begins “No State shall”?",
  ),
  question(
    "limits",
    1,
    "medium",
    "According to the Court in Bruen, what must the government show to defend a gun law?",
    [
      ["That most voters in the state support it", "Rights do not depend on a vote."],
      [
        "That it will lower crime by a certain amount",
        "The Court turned away from this type of weighing.",
      ],
      ["That it fits the nation’s history of regulating guns", null],
      [
        "That the state’s own constitution allows it",
        "A state law cannot override a federal right.",
      ],
    ],
    "B",
    "The test looks to history and tradition.",
    "Consider what judges now have to look up.",
  ),
  question(
    "limits",
    1,
    "medium",
    "Which of the following statements best describes the Court’s view since 2008?",
    [
      ["There is an individual right, and some limits on it are lawful.", null],
      [
        "There is an individual right, and no limits on it are lawful.",
        "In Rahimi, the Court upheld a limit.",
      ],
      [
        "There is no individual right, but states may create one.",
        "Heller found an individual right.",
      ],
      [
        "There is a right only for people who are in the armed forces.",
        "This is close to the collective reading, which the Court rejected.",
      ],
    ],
    "B",
    "Heller found the right and said that it is not unlimited. Rahimi upheld a law that disarms dangerous people.",
    "Find the answer that fits both Heller and Rahimi.",
  ),
  question(
    "heller-mcdonald",
    1,
    "medium",
    "Why did Heller leave open the question of what states could do?",
    [
      [
        "The case was sent back to a state court.",
        "It began in federal court in Washington.",
      ],
      ["The District of Columbia is not a state.", null],
      ["The Court ruled that the law in question was valid.", "It struck the law down."],
      [
        "The Second Amendment names the states and omits cities.",
        "It does not name either as bound by it.",
      ],
    ],
    "D",
    "The District is under the national government, so the ruling limited only that government.",
    "What type of place is Washington, D.C.?",
  ),
  question(
    "limits",
    2,
    "hard",
    "A state bans guns for people whom a judge has found to be a threat to a partner. It is challenged. Which case best supports the state, and why?",
    [
      [
        "McDonald, because it held that states are free to ignore the amendment",
        "It held the opposite.",
      ],
      [
        "Bruen, because it upheld a law on who may carry a gun in public",
        "It struck the law down.",
      ],
      [
        "Heller, because it upheld a complete ban on handguns in the home",
        "It struck the ban down.",
      ],
      ["Rahimi, because it upheld a law that disarms people found to be dangerous", null],
    ],
    "B",
    "In Rahimi, the Court found a tradition of disarming people who threaten others.",
    "Which case did the government win?",
  ),
  question(
    "the-text",
    5,
    "hard",
    "Two scholars disagree about the Second Amendment. One says, “The first clause explains the whole sentence.” The other says, “The first clause gives one reason, but it does not limit the right.” What does the second scholar believe?",
    [
      [
        "The right exists only while militias exist.",
        "This is what the first scholar would say.",
      ],
      ["The amendment protects no one today.", "Neither scholar says this."],
      ["The right belongs to people who are not in a militia as well.", null],
      [
        "The states may decide which clause of the amendment to follow in their laws.",
        "Neither statement concerns the states.",
      ],
    ],
    "A",
    "If the militia is only one reason for the right, the right can go on without it. This is the view that the Court took in Heller.",
    "Determine what happens to the right if there is no militia.",
  ),
]);
